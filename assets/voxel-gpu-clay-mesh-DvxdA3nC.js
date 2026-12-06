import{M as Q,V as $,eU as V,k as xe,B as ee,c5 as te,aJ as be,eV as ve,p as we,cp as L,aF as Ce}from"./OrbitControls-LQ9uX4wR.js";import{p as Ae,D as W,a as ne,v as Be,C as k}from"./main-DNW1fxdk.js";const Ue=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
// the chunk of its lower endpoint. Negative-halo cells provide the same dual
// vertices to both owners without sharing mutable vertex slots.
const C: u32 = 16u;
const V: u32 = 4913u;
const MAX_BATCH: u32 = 64u;
const UNIFORM_MATERIAL_FLAG: u32 = 1u << 25u;
struct Job {
  field: array<u32, 2000>,
  origin: vec4f,
  // Vertex base, index base in uint16 elements, draw slot, vertex capacity.
  destination: vec4u,
  // Packed uniform pair, compact mixed-material slot, padding.
  uniformMaterial: vec4u,
  cellRows: array<u32, 289>,
  materialPresence: array<u32, 183>,
}
struct Scratch {
  vertexCounts: array<atomic<u32>, MAX_BATCH>,
  cellToLocal: array<u32>,
}
struct Vertex {
  position: array<f32, 3>,
  normal: array<f32, 3>,
}
struct Draw {
  indexCount: atomic<u32>,
  instanceCount: u32,
  firstIndex: u32,
  baseVertex: i32,
  firstInstance: u32,
}
struct Appearance {
  color: array<f32, 3>,
  roughMetal: array<f32, 2>,
  flatness: array<f32, 2>,
}
struct CellResult {
  index: u32,
  q: vec3f,
}
@group(0) @binding(0) var<storage, read> jobs: array<Job>;
@group(0) @binding(1) var<storage, read_write> scratch: Scratch;
@group(0) @binding(2) var<storage, read_write> vertices: array<Vertex>;
@group(0) @binding(3) var<storage, read_write> indices: array<u32>;
@group(0) @binding(4) var<storage, read_write> draws: array<Draw>;
@group(0) @binding(5) var<storage, read> materials: array<vec2u>;
@group(0) @binding(6) var<storage, read_write> appearance: array<Appearance>;

fn xyz(index: u32, width: u32) -> vec3i {
  return vec3i(i32(index % width), i32((index / width) % width), i32(index / (width * width)));
}

fn sample(job: u32, p: vec3i) -> f32 {
  let q = vec3u(p + vec3i(2));
  let n = q.x + 20u * q.y + 400u * q.z;
  return f32(extractBits(bitcast<i32>(jobs[job].field[n / 4u]), (n % 4u) * 8u, 8u));
}

fn linear(p: vec3i) -> u32 {
  let q = vec3u(p + vec3i(1));
  return q.x + 17u * q.y + 289u * q.z;
}

fn srgbToLinear(color: vec3f) -> vec3f {
  return select(pow((color + .055) / 1.055, vec3f(2.4)), color / 12.92, color <= vec3f(.04045));
}

fn surfaceColors(job: u32, p: vec3i, index: u32, q: vec3f) {
  let uniformMat = jobs[job].uniformMaterial;
  let isUniform = (uniformMat.x & UNIFORM_MATERIAL_FLAG) != 0u;
  var rgb = vec3f(0);
  var material = vec2f(0);
  var flatness = vec2f(0);
  var weight = 0.0;
  for (var c = 0u; c < 8u; c++) {
    let bit = vec3i(i32(c & 1u), i32((c >> 1u) & 1u), i32(c >> 2u));
    let s = vec3u(p + bit + vec3i(1));
    let voxel = s.x + 18u * s.y + 324u * s.z;
    var pair: vec2u;
    if (isUniform) {
      // Reconstruct the corner contribution so weighted f32 sums and the
      // small-weight fallback match the mixed-material path exactly.
      let present = (jobs[job].materialPresence[voxel / 32u] >> (voxel % 32u)) & 1u;
      pair = vec2u((uniformMat.x & 0xffffffu) | (present << 24u), uniformMat.y);
    } else {
      pair = materials[uniformMat.z * 5832u + voxel];
    }
    let f = mix(vec3f(1) - q, q, vec3f(bit));
    let w = f.x * f.y * f.z;
    let lock = (pair.y >> 16u) & 255u;
    if (lock == 1u) { flatness.x += w; }
    if (lock >= 2u) { flatness.y += w; }
    if ((pair.x >> 24u) == 0u) { continue; }
    rgb += w * vec3f(f32(pair.x & 255u), f32((pair.x >> 8u) & 255u), f32((pair.x >> 16u) & 255u));
    material += w * vec2f(f32(pair.y & 255u), f32((pair.y >> 8u) & 255u));
    weight += w;
  }
  if (weight <= 1e-8) {
    rgb = vec3f(123, 196, 247);
    material = vec2f(165, 0);
  } else {
    rgb /= weight;
    material /= weight;
  }
  let color = srgbToLinear(min(rgb / 255.0, vec3f(1)));
  appearance[index] = Appearance(array<f32, 3>(color.r, color.g, color.b),
    array<f32, 2>(material.x / 255.0, material.y / 255.0), array<f32, 2>(flatness.x, flatness.y));
}

fn buildCell(job: u32, cell: u32, p: vec3i) -> CellResult {
  var sdf: array<f32, 8>;
  var negative = 0u;
  for (var c = 0u; c < 8u; c++) {
    sdf[c] = sample(job, p + vec3i(i32(c & 1u), i32((c >> 1u) & 1u), i32(c >> 2u)));
    negative += u32(sdf[c] < 0.0);
  }
  if (negative == 0u || negative == 8u) {
    scratch.cellToLocal[job * V + cell] = 0xffffffffu;
    return CellResult(0u, vec3f(-1));
  }
  let local = atomicAdd(&scratch.vertexCounts[job], 1u);
  let dst = jobs[job].destination;
  scratch.cellToLocal[job * V + cell] = select(local, 0xffffffffu, local >= dst.w);
  if (local >= dst.w) { return CellResult(0u, vec3f(-1)); }
  let index = dst.x + local;
  var sum = vec3f(0);
  var count = 0.0;
  for (var c = 0u; c < 8u; c++) {
    let a = vec3i(i32(c & 1u), i32((c >> 1u) & 1u), i32(c >> 2u));
    for (var axis = 0u; axis < 3u; axis++) {
      let bit = 1u << axis;
      if ((c & bit) != 0u) { continue; }
      let b = c | bit;
      if ((sdf[c] < 0.0) == (sdf[b] < 0.0)) { continue; }
      var point = vec3f(a);
      point[axis] += sdf[c] / (sdf[c] - sdf[b]);
      sum += point;
      count += 1.0;
    }
  }
  let q = clamp(sum / count, vec3f(.00001), vec3f(.99999));
  var grad = vec3f(0);
  for (var c = 0u; c < 8u; c++) {
    let corner = vec3i(i32(c & 1u), i32((c >> 1u) & 1u), i32(c >> 2u));
    let s = p + corner;
    let factors = mix(vec3f(1) - q, q, vec3f(corner));
    let delta = vec3f(
      sample(job, s + vec3i(1,0,0)) - sample(job, s - vec3i(1,0,0)),
      sample(job, s + vec3i(0,1,0)) - sample(job, s - vec3i(0,1,0)),
      sample(job, s + vec3i(0,0,1)) - sample(job, s - vec3i(0,0,1))
    );
    grad += delta * (factors.x * factors.y * factors.z);
  }
  var normal = vec3f(0, 1, 0);
  if (dot(grad, grad) > 1e-12) { normal = normalize(grad); }
  let origin = jobs[job].origin;
  let position = (origin.xyz + vec3f(p) + q) * origin.w;
  vertices[index] = Vertex(array<f32, 3>(position.x, position.y, position.z),
    array<f32, 3>(normal.x, normal.y, normal.z));
  return CellResult(index, q);
}

fn prepareCell(job: u32, cell: u32) -> bool {
  // Each dirty slot is reset before the edge dispatch, including after arena
  // growth and when reusing a removed chunk's slot in the same submission.
  if (cell == 0u) {
    let dst = jobs[job].destination;
    atomicStore(&draws[dst.z].indexCount, 0u);
    draws[dst.z].instanceCount = 1u;
    draws[dst.z].firstIndex = dst.y;
    draws[dst.z].baseVertex = i32(dst.x);
    draws[dst.z].firstInstance = 0u;
  }
  return (jobs[job].cellRows[cell / 17u] & (1u << (cell % 17u))) != 0u;
}

@compute @workgroup_size(64)
fn cells(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= V || !prepareCell(id.y, id.x)) { return; }
  buildCell(id.y, id.x, xyz(id.x, 17u) - vec3i(1));
}

@compute @workgroup_size(64)
fn materialCells(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= V || !prepareCell(id.y, id.x)) { return; }
  let p = xyz(id.x, 17u) - vec3i(1);
  let result = buildCell(id.y, id.x, p);
  if (result.q.x >= 0.0) { surfaceColors(id.y, p, result.index, result.q); }
}

fn position(index: u32) -> vec3f {
  let p = vertices[index].position;
  return vec3f(p[0], p[1], p[2]);
}

fn indexPair(first: u32, second: u32) -> u32 {
  return first | (second << 16u);
}

@compute @workgroup_size(64)
fn edges(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= C * C * C) { return; }
  let job = id.y;
  let dst = jobs[job].destination;
  let p = xyz(id.x, C);
  let inside = sample(job, p) < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    var direction = vec3i(0);
    var u = vec3i(0);
    var v = vec3i(0);
    direction[axis] = 1;
    u[(axis + 1u) % 3u] = 1;
    v[(axis + 2u) % 3u] = 1;
    if (inside == (sample(job, p + direction) < 0.0)) { continue; }
    let lookup = job * V;
    let a = scratch.cellToLocal[lookup + linear(p - u - v)];
    let b = scratch.cellToLocal[lookup + linear(p - v)];
    let c = scratch.cellToLocal[lookup + linear(p)];
    let d = scratch.cellToLocal[lookup + linear(p - u)];
    if (max(max(a, b), max(c, d)) >= dst.w) { continue; }
    let second = select(d, b, inside);
    let fourth = select(b, d, inside);
    let ac = position(dst.x + a) - position(dst.x + c);
    let bd = position(dst.x + b) - position(dst.x + d);
    let at = (dst.y + atomicAdd(&draws[dst.z].indexCount, 6u)) / 2u;
    indices[at] = indexPair(a, second);
    if (dot(ac, ac) <= dot(bd, bd)) {
      indices[at + 1u] = indexPair(c, a);
    } else {
      indices[at + 1u] = indexPair(fourth, second);
    }
    indices[at + 2u] = indexPair(c, fourth);
  }
}
`,B=64,q=24,ae=28,T=20,z=20**3,R=18**3*8,j=17**2,Y=17**3,ce=z+32,le=ce+16,fe=le+j*4,ue=Math.ceil(18**3/32),P=Math.ceil((fe+ue*4)/16)*16,se=1<<24,Se=1<<25,de=B*4,he=B*Y*4,N=g=>B*(P+(g?R:0))+de+he,Te=160*1024**2,re=new WeakMap,Ee=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],ze=W[0]|W[1]<<8|W[2]<<16,Me=ne[0]|ne[1]<<8,X=new Array(27),_=new Uint32Array(324),pe=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:Y,maxIndices:16**3*3*6})]);function ke(g,e){return pe.findIndex(t=>g<=t.maxVertices&&e<=t.maxIndices)}function _e(g,e,t,s,o=0){if(!g.maxChunkLevel)return o===0;for(let n=-1;n<=1;n++)for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)if(!g.isLeaf(e+l,t+c,s+n,o))return!1;return!0}function me(g,e,t,s,o){let n=0;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)X[n++]=g.getChunk(e+u,t+l,s+c,o)}function Re(g){_.fill(0);for(let e=0;e<17;e++)for(let t=0;t<17;t++){const s=g[e*17+t];if(!s)continue;const o=s|s<<1,n=e*18+t;_[n]|=o,_[n+1]|=o,_[n+18]|=o,_[n+19]|=o}return _}function Pe(g,e,t,s,o,n,c,l,u){me(g,e,t,s,o);const d=Re(n);let p=!0,h=0,r=0,i=-1;u.fill(0);for(let f=0;f<18;f++){const a=f+15>>4;for(let m=0;m<18;m++){const y=f*18+m;let x=d[y];if(!x)continue;const b=a*9+(m+15>>4)*3,A=(f-1&15)<<8|(m-1&15)<<4,v=y*18;let w=0;for(;x;){const C=x&-x,U=31-Math.clz32(C);x^=C;const S=X[b+(U+15>>4)];let E=0,M=0;if(S){const G=A|U-1&15,D=G*3,J=G*2,Z=S.rgb[D]|S.rgb[D+1]<<8|S.rgb[D+2]<<16;M=S.mat[J]|S.mat[J+1]<<8|(S.flat?.[G]??0)<<16;const ge=S.sdf[G]<0||Z!==ze||M!==Me;E=Z|(ge?se:0)}const H=(v+U)*2;if(c[H]=E,c[H+1]=M,!p)continue;const K=M>>>16;i<0?i=K:K!==i&&(p=!1),E&se&&(h?(E!==h||M!==r)&&(p=!1):(h=E,r=M),w|=C)}if(p&&w){const C=v>>>5,U=v&31;u[C]|=w<<U,U>14&&(u[C+1]|=w>>>32-U)}}}return l[0]=p?h|Se:0,l[1]=p?r|Math.max(0,i)<<16:0,p}function je(g,e,t,s,o,n){me(g,e,t,s,o),n.fill(127);for(let c=-2;c<18;c++)for(let l=-2;l<18;l++){const u=(c+2)*400+(l+2)*20,d=((c>>4)+1)*9+((l>>4)+1)*3;for(const[p,h,r,i]of Ee){const f=X[d+p]?.sdf;if(!f)continue;const a=Be(h,l&15,c&15);n.set(f.subarray(a,a+r),u+i)}}}function I(g){return Math.imul(g>>>7&16843009,16909320)>>>24}function O(g){return g-=g>>>1&1431655765,g=(g&858993459)+(g>>>2&858993459),Math.imul(g+(g>>>4)&252645135,16843009)>>>24}function ie(g,e,t,s,o=0,n=new Uint8Array(z),c=new Uint32Array(j),l=new Uint32Array(j)){je(g,e,t,s,o,n),c.fill(0);const u=new Uint32Array(n.buffer,n.byteOffset,z/4);let d=0,p=131071;for(let i=0;i<17;i++)for(let f=0;f<17;f++){const a=(i+2)*100+(f+2)*5,m=(I(u[a])>>>2|I(u[a+1])<<2|I(u[a+2])<<6|I(u[a+3])<<10|I(u[a+4])<<14)&131071;l[i*17+f]=m,d|=m,p&=m}if(!d||p===131071)return{vertexCount:0,edgeCount:0};let h=0;for(let i=0;i<16;i++)for(let f=0;f<16;f++){const a=i*17+f,m=l[a],y=(m^m>>>1)&65535,x=(m^l[a+1])&65535,b=(m^l[a+17])&65535;h+=O(y)+O(x)+O(b);const A=y<<1,v=x|x<<1,w=b|b<<1;c[a]|=A,c[a+1]|=A|v,c[a+17]|=A|w,c[a+18]|=A|v|w}let r=0;for(const i of c)r+=O(i);return{vertexCount:r,edgeCount:h}}class F{static async create(e,t={}){const s=t.materials===!0;return new F(e,...await this.compile(e,s),s,t)}static async compile(e,t){const s=e.createShaderModule({code:Ue}),o=(await s.getCompilationInfo()).messages.filter(d=>d.type==="error");if(o.length)throw new Error(o.map(({lineNum:d,message:p})=>[d,p].join(" ")).join(`
`));const n=e.createBindGroupLayout({entries:Array.from({length:t?7:5},(d,p)=>({binding:p,visibility:GPUShaderStage.COMPUTE,buffer:{type:p===0||p===5?"read-only-storage":"storage"}}))}),c=e.createPipelineLayout({bindGroupLayouts:[n]}),[l,u]=await Promise.all([t?"materialCells":"cells","edges"].map(d=>e.createComputePipelineAsync({layout:c,compute:{module:s,entryPoint:d}})));return[n,l,u]}constructor(e,t,s,o,n,c={}){this.device=e,Object.assign(this,{layout:t,cells:s,edges:o,colors:n});const l=re.get(e),u=c.budgetBytes??l?.limit??Te;if(!Number.isSafeInteger(u)||u<0||l?.bytes>0&&l.limit!==u)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=l??{bytes:0,limit:u},this.budget.limit=u,re.set(e,this.budget),this.slots=new Map,this.tiers=pe.map(d=>({...d,capacity:0,nextSlot:0,live:new Map,free:[],slotSizes:[d.maxVertices*q,d.maxIndices*2,T,...n?[d.maxVertices*ae]:[]]})),this.scan=Array.from({length:B+1},()=>({field:new Uint8Array(z),cellRows:new Uint32Array(j)})),this.signRows=new Uint32Array(j),this.jobUpload=new ArrayBuffer(B*P),this.materialUpload=n?new ArrayBuffer(B*R):null,this.retired=[],this.allocatedBytes=0,this.triangles=0}planGrowth(e){const t=[];let s=this.scratch?0:N(this.colors);const{maxBufferSize:o,maxStorageBufferBindingSize:n}=this.device.limits,c=Math.min(o,n);for(const[l,u]of this.tiers.entries()){if(e[l]<=u.capacity)continue;const d=2**Math.ceil(Math.log2(e[l])),p=u.slotSizes.map(r=>r*d);if(p.some(r=>r>c))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");const h=p.reduce((r,i)=>r+i,0);t.push({tier:u,capacity:d,sizes:p,bytes:h}),s+=h}if(this.budget.bytes+s>this.budget.limit)throw new RangeError("GPU Clay mesh byte budget exceeded");return t}createScratch(){const e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,t=o=>this.device.createBuffer({size:o,usage:e});this.scratch={jobs:t(B*P),lookup:t(de+he),materials:this.colors?t(B*R):null};const s=N(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(e,{tier:t,capacity:s,sizes:o,bytes:n}){const c=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,l=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],u=o.map((x,b)=>this.device.createBuffer({size:x,usage:c|l[b]})),[d,p,h,r]=u,{jobs:i,lookup:f,materials:a}=this.scratch,m=[i,f,d,p,h,...this.colors?[a,r]:[]],y=this.device.createBindGroup({layout:this.layout,entries:m.map((x,b)=>({binding:b,resource:{buffer:x}}))});if(t.buffers){for(const[x,b]of t.buffers.entries())e.copyBufferToBuffer(b,0,u[x],0,b.size);this.retired.push({buffers:t.buffers,bytes:t.bytes})}this.allocatedBytes+=n-(t.bytes??0),this.budget.bytes+=n,Object.assign(t,{capacity:s,buffers:u,binding:y,bytes:n})}rebuild(e,t,s){const o=this.tiers.map(r=>r.live.size),n=e.dirtyColorChunks.size?new Set([...e.dirtyChunks,...e.dirtyColorChunks]):e.dirtyChunks,c=[],l=[],u=this.tiers.map(()=>[]);let d=0;for(const r of n){const[i,f,a,m=0]=Ae(r),y=this.slots.get(r),x=this.scan[Math.min(d,B)];let b=0,A=0;if(_e(e,i,f,a,m)){if(l.push(r),!this.colors&&!e.dirtyChunks.has(r))continue;(e.chunks.has(r)||(m===0?e.canMeshUniformAirChunk(i,f,a):e.getChunk(i+1,f,a,m)||e.getChunk(i,f+1,a,m)||e.getChunk(i,f,a+1,m)))&&({vertexCount:b,edgeCount:A}=ie(e,i,f,a,m,x.field,x.cellRows,this.signRows))}else e.isLeaf(i,f,a,m)||l.push(r);const v=A*6,w=A?ke(b,v):-1,C=this.tiers[w];y&&y.tier!==C&&(c.push(y),o[y.tierIndex]--),C&&(y?.tier!==C&&o[w]++,u[w].push({record:{key:r,coords:[i,f,a],level:m,tier:C,tierIndex:w,vertexCount:b,indexCount:v},cache:d<B?x:null}),d++)}if(d){const r=this.planGrowth(o);if(r.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const i of r)this.growTier(t,i)}finally{this.device.popErrorScope().then(i=>{i&&(this.failure=i)},i=>{this.failure=i})}}}for(const r of c){const{key:i,tier:f,slot:a,indexCount:m}=r;this.slots.delete(i),f.live.delete(a),f.free.push(a),this.triangles-=m/3,t.clearBuffer(f.buffers[2],a*T,T)}const p=u.reduce((r,i)=>r+Math.ceil(i.length/B),0);let h=0;for(const[r,i]of u.entries()){const f=this.tiers[r];for(const{record:a}of i){const m=this.slots.get(a.key),y=m?.slot??f.free.pop()??f.nextSlot++;a.slot=y,this.slots.set(a.key,a),f.live.set(y,a),this.triangles+=(a.indexCount-(m?.indexCount??0))/3}for(let a=0;a<i.length;a+=B)h+=this.dispatch(e,t,f,i,a,p>1,s)}for(const r of l)e.dirtyChunks.delete(r),e.clearDirtyColor(r);return{updates:d,batches:p,bytes:d*P+h,materialBytesUploaded:h,gpuKeys:l}}dispatch(e,t,s,o,n,c,l){const u=Math.min(B,o.length-n),d=u*P,p=this.jobUpload,h=this.materialUpload;let r=0;for(let m=0;m<u;m++){const{record:{coords:y,level:x,slot:b},cache:A}=o[n+m],v=m*P,w=new Uint8Array(p,v,z),C=new Uint32Array(p,v+le,j);if(A?(w.set(A.field),C.set(A.cellRows)):ie(e,...y,x,w,C,this.signRows),new Float32Array(p,v+z,4).set([y[0]*16,y[1]*16,y[2]*16,e.levelVoxelSize(x)]),new Uint32Array(p,v+z+16,4).set([b*s.maxVertices,b*s.maxIndices,b,s.maxVertices]),this.colors){const U=new Uint32Array(p,v+ce,4),S=new Uint32Array(p,v+fe,ue),E=new Uint32Array(h,r*R,R/4);U[2]=r,Pe(e,...y,x,C,E,U,S)||r++}}const i=r*R,f=this.scratch;if(c){const m=this.device.createBuffer({size:d+i,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});this.retired.push({buffers:[m],bytes:0});const y=new Uint8Array(m.getMappedRange());y.set(new Uint8Array(p,0,d)),i&&y.set(new Uint8Array(h,0,i),d),m.unmap(),t.copyBufferToBuffer(m,0,f.jobs,0,d),i&&t.copyBufferToBuffer(m,d,f.materials,0,i)}else this.device.queue.writeBuffer(f.jobs,0,p,0,d),i&&this.device.queue.writeBuffer(f.materials,0,h,0,i);t.clearBuffer(f.lookup,0,u*4);const a=t.beginComputePass({timestampWrites:l?.pair("compute")});return a.setBindGroup(0,s.binding),a.setPipeline(this.cells),a.dispatchWorkgroups(Math.ceil(Y/64),u),a.setPipeline(this.edges),a.dispatchWorkgroups(16**3/64,u),a.end(),i}drawAll(e){for(const t of this.tiers){if(!t.live.size)continue;const[s,o,n]=t.buffers;e.setVertexBuffer(0,s),e.setIndexBuffer(o,"uint16");for(const c of t.live.keys())e.drawIndexedIndirect(n,c*T)}}async read(e){const t=this.slots.get(e);if(!t)return null;const{tier:s,slot:o,vertexCount:n,indexCount:c}=t,{device:l}=this,[u,d,p]=s.buffers,h=n*q,r=c*2,i=h+r,f=l.createBuffer({size:i+T,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const a=l.createCommandEncoder();a.copyBufferToBuffer(u,o*s.slotSizes[0],f,0,h),a.copyBufferToBuffer(d,o*s.slotSizes[1],f,h,r),a.copyBufferToBuffer(p,o*T,f,i,T),l.queue.submit([a.finish()]),await f.mapAsync(GPUMapMode.READ);const m=f.getMappedRange().slice(0),y=new Uint32Array(m,i,1)[0];return{vertices:new Float32Array(m,0,h/4),vertexStride:q/4,indices:new Uint16Array(m,h,y)}}finally{f.destroy()}}async countTriangles(){const e=this.tiers.filter(n=>n.live.size).map(n=>({commands:n.buffers[2],slots:[...n.live.keys()]}));if(!e.length)return 0;const t=this.device,s=e.reduce((n,{commands:c})=>n+c.size,0),o=t.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const n=t.createCommandEncoder();let c=0;for(const{commands:d}of e)n.copyBufferToBuffer(d,0,o,c,d.size),c+=d.size;t.queue.submit([n.finish()]),await o.mapAsync(GPUMapMode.READ);const l=new Uint32Array(o.getMappedRange());let u=0;c=0;for(const{commands:d,slots:p}of e){for(const h of p)u+=l[(c+h*T)/4]/3;c+=d.size}return u}finally{o.destroy()}}afterSubmit(){if(!this.retired.length)return;const e=this.retired.splice(0),t=()=>this.release(e);this.device.queue.onSubmittedWorkDone().then(t,t)}release(e){for(const{buffers:t,bytes:s}of e){for(const o of t)o.destroy();this.budget.bytes-=s}}dispose(){const e=this.retired.splice(0);for(const t of this.tiers)t.buffers&&e.push({buffers:t.buffers,bytes:t.bytes}),t.buffers=null,t.binding=null,t.live.clear();this.slots.clear(),this.triangles=0,this.scratch&&e.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:N(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(e)}}const oe=new WeakMap,Le="Clay WebGPU surface";function Ie(g,[e,t,s,o]){const n=q/4,c=ae/4,l=new te(new Float32Array(n*3),n),u=new te(new Float32Array(c*3),c),d=new be(new Uint16Array(3),1),p=new ve(new Uint32Array(5),1),h=[[l,e],[u,o],[d,t],[p,s]];for(const[i,f]of h)g.get(i).buffer=f;const r=new we;return r.setAttribute("position",new L(l,3,0)),r.setAttribute("normal",new L(l,3,3)),r.setAttribute("color",new L(u,3,0)),r.setAttribute("aRoughMetal",new L(u,2,3)),r.setAttribute("aFlatness",new L(u,2,5)),r.setIndex(d),r.setIndirect(p,[]),r.boundingSphere=new Ce,{geometry:r,bindings:h}}class ye{static async create(e,t,s){const{device:o}=e;let n=oe.get(o);n||(n=F.compile(o,!0),oe.set(o,n));const c=new F(o,...await n,!0,s);return new ye(e,t,c)}constructor(e,t,s){this.backend=e,this.device=e.device,this.material=t,this.surface=s,this.renderTiers=s.tiers.map(o=>({tier:o,slotBounds:new Map,drawOffsets:[],visibleEntries:[]})),this.clipMatrix=new Q,this.inverseWorld=new Q,this.cameraLocal=new $,this.eyeTemp=new $,this.eyeFrusta=[new V,new V]}get mesh(){return this.renderTiers.find(e=>e.mesh?.visible)?.mesh}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get failure(){return this.surface.failure}*raycastChunks(e){for(const{tier:t,slotBounds:s}of this.renderTiers)for(const[o,{box:n}]of s)e.intersectsBox(n)&&(yield t.live.get(o))}update(e,t){if(!e.dirtyChunks.size&&!e.dirtyColorChunks.size)return[];const{device:s}=this,o=s.createCommandEncoder(),{gpuKeys:n}=this.surface.rebuild(e,o);s.queue.submit([o.finish()]),this.surface.afterSubmit();for(const c of this.renderTiers){const{tier:l}=c;l.buffers&&(c.buffers!==l.buffers&&this.registerTier(c,t),c.mesh.visible=l.live.size>0,this.updateBounds(c,e))}return n}registerTier(e,t){const{tier:s,registration:o}=e;e.mesh?.removeFromParent(),e.buffers=s.buffers,e.registration=Ie(this.backend,s.buffers);const n=e.mesh=new xe(e.registration.geometry,this.material);n.name=Le,n.userData.clayTier=s.name,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld=t.matrixWorld,n.raycast=()=>{},n.onBeforeRender=(c,l,u)=>this.cull(e,u),t.add(n),o&&this.retireRegistration(o)}updateBounds({tier:e,registration:t,slotBounds:s},o){const{geometry:n}=t,c=(n.boundingBox??=new ee).makeEmpty();for(const l of s.keys())e.live.has(l)||s.delete(l);for(const[l,{key:u,coords:[d,p,h],level:r}]of e.live){const i=o.levelVoxelSize(r);let f=s.get(l);if(f?.key!==u||f.size!==i){const a=f?.box??new ee;a.min.set(d*k-1,p*k-1,h*k-1).multiplyScalar(i),a.max.set((d+1)*k,(p+1)*k,(h+1)*k).multiplyScalar(i);const m=(a.min.x+a.max.x)*.5,y=(a.min.y+a.max.y)*.5,x=(a.min.z+a.max.z)*.5;s.set(l,f={key:u,size:i,box:a,cx:m,cy:y,cz:x,distSq:0})}c.union(f.box)}c.getBoundingSphere(n.boundingSphere)}cull({mesh:e,registration:t,slotBounds:s,drawOffsets:o,visibleEntries:n},c){const l=c.isArrayCamera?c.cameras:[c];o.length=0,n.length=0,this.cameraLocal.set(0,0,0);for(let h=0;h<l.length;h++){const r=l[h];this.clipMatrix.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(e.matrixWorld),(this.eyeFrusta[h]??=new V).setFromProjectionMatrix(this.clipMatrix,r.coordinateSystem,r.reversedDepth),this.eyeTemp.setFromMatrixPosition(r.matrixWorld),this.cameraLocal.add(this.eyeTemp)}l.length>1&&this.cameraLocal.multiplyScalar(1/l.length),this.inverseWorld.copy(e.matrixWorld).invert(),this.cameraLocal.applyMatrix4(this.inverseWorld);const u=this.cameraLocal.x,d=this.cameraLocal.y,p=this.cameraLocal.z;for(const[h,r]of s)if(l.some((i,f)=>this.eyeFrusta[f].intersectsBox(r.box))){const i=r.cx-u,f=r.cy-d,a=r.cz-p;r.distSq=i*i+f*f+a*a,r.slot=h,n.push(r)}n.length>1&&n.sort((h,r)=>h.distSq-r.distSq);for(let h=0;h<n.length;h++)o.push(n[h].slot*T);t.geometry.indirectOffset=o}retireRegistration(e){const t=()=>{e.geometry.dispose();for(const[s]of e.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(t,t)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration);const e=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>e.dispose(),()=>e.dispose())}}export{ye as GpuClayMesh};
