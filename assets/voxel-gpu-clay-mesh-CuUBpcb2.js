import{e as te,g as N,s as Me,V as se,eb as Y,b as Se,a0 as ie,c as Ue,dW as Ae,B as ke,a1 as G,_ as Pe}from"./OrbitControls-B90R_IEi.js";import{w as ne,q as Te,r as $,bo as ze,D as X,l as re,C as R}from"./GLTFLoader-CyJOxiOG.js";import"./i18n-iHzSzj9_.js";const Ee=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
// Packed source word, destination index, index count, and arena vertex base.
@group(0) @binding(7) var<storage, read> visibleJobs: array<vec4u>;
@group(0) @binding(8) var<storage, read_write> mergedIndices: array<u32>;

@compute @workgroup_size(64)
fn compactIndices(@builtin(global_invocation_id) id: vec3u) {
  let job = visibleJobs[id.y];
  let first = id.x * 2u;
  if (first >= job.z) { return; }
  let pair = indices[job.x + id.x];
  mergedIndices[job.y + first] = job.w + (pair & 0xFFFFu);
  mergedIndices[job.y + first + 1u] = job.w + (pair >> 16u);
}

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
`,A=64,D=24,fe=28,T=20,Re=16,z=20**3,I=18**3*8,E=17**2,Z=17**3,ue=z+32,de=ue+16,he=de+E*4,pe=Math.ceil(18**3/32),_=Math.ceil((he+pe*4)/16)*16,H=1<<24,Le=1<<25,me=A*4,ye=A*Z*4,J=v=>A*(_+(v?I:0))+me+ye,Ie=160*1024**2,oe=new WeakMap,_e=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],je=X[0]|X[1]<<8|X[2]<<16,Ge=re[0]|re[1]<<8,Q=new Array(27),L=new Uint32Array(324),K=2,ee=[],Oe=(v,e,t,s)=>`lod${s}:${Te(v,e,t)}`,ge=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:Z,maxIndices:16**3*3*6})]);function ae(v,e){return ge.findIndex(t=>v<=t.maxVertices&&e<=t.maxIndices)}function qe(v,e,t,s,n=0){if(!v.maxChunkLevel)return n===0;for(let i=-1;i<=1;i++)for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)if(!v.isLeaf(e+a,t+o,s+i,n))return!1;return!0}function xe(v,e,t,s,n){let i=0;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)Q[i++]=v.getChunk(e+c,t+a,s+o,n)}function Fe(v){L.fill(0);for(let e=0;e<17;e++)for(let t=0;t<17;t++){const s=v[e*17+t];if(!s)continue;const n=s|s<<1,i=e*18+t;L[i]|=n,L[i+1]|=n,L[i+18]|=n,L[i+19]|=n}return L}function De(v,e,t,s,n,i,o,a,c,l){return xe(v,e,t,s,n),be(i,o,a,c,l)}function be(v,e,t,s,n,i=0){const o=Fe(v);let a=!0,c=!1,l=0,r=0,f=-1;s.fill(0);for(let h=0;h<18;h++){const u=h+15>>4;for(let d=0;d<18;d++){const p=h*18+d;let m=o[p];if(!m)continue;const y=u*9+(d+15>>4)*3,g=(h-1&15)<<8|(d-1&15)<<4,x=p*18;let w=0;for(;m;){const C=m&-m,B=31-Math.clz32(C);m^=C;let b=0,M=0;const S=(x+B)*2;if(i)Ye((B-1)*i,(d-1)*i,(h-1)*i,i,e,S),b=e[S],M=e[S+1];else{const U=Q[y+(B+15>>4)];if(U){const P=g|B-1&15,j=P*3,q=P*2,W=U.rgb[j]|U.rgb[j+1]<<8|U.rgb[j+2]<<16;M=U.mat[q]|U.mat[q+1]<<8|(U.flat?.[P]??0)<<16;const Be=U.sdf[P]<0||W!==je||M!==Ge;b=W|(Be?H:0)}e[S]=b,e[S+1]=M}const k=M>>>16;k>=2&&(c=!0),a&&(f<0?f=k:k!==f&&(a=!1),b&H&&(l?(b!==l||M!==r)&&(a=!1):(l=b,r=M),w|=C))}if(a&&w){const C=x>>>5,B=x&31;s[C]|=w<<B,B>14&&(s[C+1]|=w>>>32-B)}}}return t[0]=a?l|Le:0,t[1]=a?r|Math.max(0,f)<<16:0,n&&(n.hasFacetedVertices=c),a}function Ve(v,e,t,s,n,i){xe(v,e,t,s,n),i.fill(127);for(let o=-2;o<18;o++)for(let a=-2;a<18;a++){const c=(o+2)*400+(a+2)*20,l=((o>>4)+1)*9+((a>>4)+1)*3;for(const[r,f,h,u]of _e){const d=Q[l+r]?.sdf;if(!d)continue;const p=$(f,a&15,o&15);i.set(d.subarray(p,p+h),c+u)}}}function O(v){return Math.imul(v>>>7&16843009,16909320)>>>24}function F(v){return v-=v>>>1&1431655765,v=(v&858993459)+(v>>>2&858993459),Math.imul(v+(v>>>4)&252645135,16843009)>>>24}function ce(v,e,t,s,n=0,i=new Uint8Array(z),o=new Uint32Array(E),a=new Uint32Array(E)){return Ve(v,e,t,s,n,i),we(i,o,a)}function ve(v,e,t,s,n,i){const o=n+2;for(let a=-1;a<=n;a++)for(let c=-1;c<=n;c++)for(let l=-1;l<=n;l++){const r=v.getChunk(e*n+l,t*n+c,s*n+a);i?r&&i(r.sdf,l,c,a):ee[l+1+o*(c+1+o*(a+1))]=r}}function We(v,e,t,s,n,i=new Uint8Array(z),o=new Uint32Array(E),a=new Uint32Array(E)){const c=1<<n,l=c-1,r=16/c;return i.fill(Math.round(127/c)),ve(v,e,t,s,c,(f,h,u,d)=>{const p=h*r,m=u*r,y=d*r,g=Math.max(p,-2),x=Math.min(p+r,18);for(let w=Math.max(y,-2);w<Math.min(y+r,18);w++)for(let C=Math.max(m,-2);C<Math.min(m+r,18);C++){const B=(w+2)*400+(C+2)*20+2;let b=$((g-p)*c,(C-m)*c,(w-y)*c);const M=l*16,S=l*256;for(let k=g;k<x;k++,b+=c){const U=f[b]+f[b+l]+f[b+M]+f[b+M+l]+f[b+S]+f[b+S+l]+f[b+S+M]+f[b+S+M+l],P=Math.round(U/(8*c));i[B+k]=U<0?Math.min(-1,P):P}}}),we(i,o,a)}function Ne(v,e,t,s,n,i,o,a,c,l){const r=1<<n;ve(v,e,t,s,r);const f=be(i,o,a,c,l,r);return ee.length=0,f}function Ye(v,e,t,s,n,i){const o=s+2,a=ee[Math.floor(v/16)+1+o*(Math.floor(e/16)+1+o*(Math.floor(t/16)+1))];let c=0,l=0,r=0,f=0,h=0,u=0,d=0,p=0;if(a){const{sdf:m,rgb:y,mat:g,flat:x}=a,w=$(v&15,e&15,t&15),C=s-1;for(let B=0;B<8;B++){const b=w+C*((B&1)+((B&2)<<3)+((B&4)<<6));if(m[b]>=0)continue;c++,l+=y[b*3],r+=y[b*3+1],f+=y[b*3+2],h+=g[b*2],u+=g[b*2+1];const M=x?.[b]??0;d+=+(M===1),p+=+(M>=2)}}n[i]=c?H|Math.round(l/c)|Math.round(r/c)<<8|Math.round(f/c)<<16:0,n[i+1]=c?Math.round(h/c)|Math.round(u/c)<<8|ze(d,p,c)<<16:0}function we(v,e,t){e.fill(0);const s=new Uint32Array(v.buffer,v.byteOffset,z/4);let n=0,i=131071;for(let c=0;c<17;c++)for(let l=0;l<17;l++){const r=(c+2)*100+(l+2)*5,f=(O(s[r])>>>2|O(s[r+1])<<2|O(s[r+2])<<6|O(s[r+3])<<10|O(s[r+4])<<14)&131071;t[c*17+l]=f,n|=f,i&=f}if(!n||i===131071)return{vertexCount:0,edgeCount:0};let o=0;for(let c=0;c<16;c++)for(let l=0;l<16;l++){const r=c*17+l,f=t[r],h=(f^f>>>1)&65535,u=(f^t[r+1])&65535,d=(f^t[r+17])&65535;o+=F(h)+F(u)+F(d);const p=h<<1,m=u|u<<1,y=d|d<<1;e[r]|=p,e[r+1]|=p|m,e[r+17]|=p|y,e[r+18]|=p|m|y}let a=0;for(const c of e)a+=F(c);return{vertexCount:a,edgeCount:o}}class V{static async create(e,t={}){const s=t.materials===!0;return new V(e,await this.compile(e,s),s,t)}static async compile(e,t){const s=e.createShaderModule({code:Ee}),n=(await s.getCompilationInfo()).messages.filter(u=>u.type==="error");if(n.length)throw new Error(n.map(({lineNum:u,message:d})=>[u,d].join(" ")).join(`
`));const i=e.createBindGroupLayout({entries:Array.from({length:t?7:5},(u,d)=>({binding:d,visibility:GPUShaderStage.COMPUTE,buffer:{type:d===0||d===5?"read-only-storage":"storage"}}))}),o=e.createPipelineLayout({bindGroupLayouts:[i]}),a=e.createBindGroupLayout({entries:[3,7,8].map(u=>({binding:u,visibility:GPUShaderStage.COMPUTE,buffer:{type:u===7?"read-only-storage":"storage"}}))}),c=e.createPipelineLayout({bindGroupLayouts:[a]}),l=(u,d)=>e.createComputePipelineAsync({layout:d,compute:{module:s,entryPoint:u}}),[r,f,h]=await Promise.all([l(t?"materialCells":"cells",o),l("edges",o),l("compactIndices",c)]);return{layout:i,cells:r,edges:f,compactLayout:a,compactIndices:h}}constructor(e,t,s,n={}){this.device=e,Object.assign(this,t),this.colors=s,this.compact=n.compact===!0;const i=oe.get(e),o=n.budgetBytes??i?.limit??Ie;if(!Number.isSafeInteger(o)||o<0||i?.bytes>0&&i.limit!==o)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=i??{bytes:0,limit:o},this.budget.limit=o,oe.set(e,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||n.lodEnabled===!0,this.proxyLevels=Array.from({length:K+1},()=>({dirty:new Map,blocked:new Map,meshes:0})),this.proxyBudget=1/0,this.adaptive=!1,this.tiers=ge.map(a=>({...a,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[a.maxVertices*D,a.maxIndices*2,T,...s?[a.maxVertices*fe]:[]]})),this.scan=Array.from({length:A+1},()=>({field:new Uint8Array(z),cellRows:new Uint32Array(E)})),this.signRows=new Uint32Array(E),this.jobUpload=new ArrayBuffer(A*_),this.materialUpload=s?new ArrayBuffer(A*I):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}planGrowth(e,t){const s=[];let n=this.scratch?0:J(this.colors);const{maxBufferSize:i,maxStorageBufferBindingSize:o}=this.device.limits,a=Math.min(i,o);for(const[c,l]of this.tiers.entries()){if(!e[c])continue;const r=Math.max(l.capacity,2**Math.ceil(Math.log2(e[c]))),f=r>l.capacity?l.slotSizes.map(m=>m*r):[],h=f.reduce((m,y)=>m+y,0),u=this.compact&&t[c]*4>(l.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(t[c])):0,d=this.compact&&r>l.capacity?r*Re:0,p=this.compact&&!l.mergedDraw?T:0;if(!(!h&&!u)){if(u>a||d>a||f.some(m=>m>a))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");s.push({tier:l,capacity:r,sizes:f,bytes:h,indexBytes:u,jobBytes:d,drawBytes:p}),n+=h+u+d+p}}if(this.budget.bytes+n>this.budget.limit)throw new RangeError("GPU Clay mesh byte budget exceeded");return s}createScratch(){const e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,t=n=>this.device.createBuffer({size:n,usage:e});this.scratch={jobs:t(A*_),lookup:t(me+ye),materials:this.colors?t(A*I):null};const s=J(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(e,{tier:t,capacity:s,sizes:n,bytes:i}){const o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,a=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],c=n.map((g,x)=>this.device.createBuffer({size:g,usage:o|a[x]})),[l,r,f,h]=c,{jobs:u,lookup:d,materials:p}=this.scratch,m=[u,d,l,r,f,...this.colors?[p,h]:[]],y=this.device.createBindGroup({layout:this.layout,entries:m.map((g,x)=>({binding:x,resource:{buffer:g}}))});if(t.buffers){for(const[g,x]of t.buffers.entries())e.copyBufferToBuffer(x,0,c[g],0,x.size);this.retired.push({buffers:t.buffers,bytes:t.bytes})}this.allocatedBytes+=i-(t.bytes??0),this.budget.bytes+=i,Object.assign(t,{capacity:s,buffers:c,binding:y,bytes:i})}growCompaction({tier:e,indexBytes:t,jobBytes:s,drawBytes:n}){const i=(o,a,c)=>{if(!a)return;const l=e[o];e[o]=this.device.createBuffer({label:`Clay ${e.name} ${o}`,size:a,usage:c}),this.allocatedBytes+=a-(l?.size??0),this.budget.bytes+=a,l&&this.retired.push({buffers:[l],bytes:l.size})};i("mergedIndices",t,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC),i("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),i("mergedDraw",n,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(e.visibleUpload=new Uint32Array(s/4)),e.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,e.buffers[1]],[7,e.visibleJobs],[8,e.mergedIndices]].map(([o,a])=>({binding:o,resource:{buffer:a}}))})}rebuild(e,t,s){const n=this.tiers.map(u=>u.live.size),i=this.tiers.map(u=>u.indexCount),o=e.dirtyColorChunks.size?new Set([...e.dirtyChunks,...e.dirtyColorChunks]):e.dirtyChunks,a=[];this.trackProxies&&this.invalidateProxies(e,o,a);for(const{tierIndex:u,indexCount:d}of a)n[u]--,i[u]-=d;const c=[],l=this.tiers.map(()=>[]);let r=0;for(const u of o){const[d,p,m,y=0]=ne(u),g=this.slots.get(u),x=this.scan[Math.min(r,A)];let w=0,C=0;if(qe(e,d,p,m,y)){if(c.push(u),!this.colors&&!e.dirtyChunks.has(u))continue;(e.chunks.has(u)||(y===0?e.canMeshUniformAirChunk(d,p,m):e.getChunk(d+1,p,m,y)||e.getChunk(d,p+1,m,y)||e.getChunk(d,p,m+1,y)))&&({vertexCount:w,edgeCount:C}=ce(e,d,p,m,y,x.field,x.cellRows,this.signRows))}else e.isLeaf(d,p,m,y)||c.push(u);const B=C*6,b=C?ae(w,B):-1,M=this.tiers[b];g&&g.tier!==M&&(a.push(g),n[g.tierIndex]--,i[g.tierIndex]-=g.indexCount),M&&(g?.tier!==M&&n[b]++,i[b]+=B-(g?.tier===M?g.indexCount:0),l[b].push({record:{key:u,coords:[d,p,m],level:y,tier:M,tierIndex:b,vertexCount:w,indexCount:B},cache:r<A?x:null}),r++)}let f;if(r)try{f=this.planGrowth(n,i)}catch(u){if(!(u instanceof RangeError)||!this.proxySlots.size)throw u;const d=new Set(a);for(const p of this.proxySlots.values())d.has(p)||(a.push(p),n[p.tierIndex]--,i[p.tierIndex]-=p.indexCount,this.proxyLevels[p.coarse].dirty.set(p.key,p.coords));f=this.planGrowth(n,i)}const h=this.commitJobs(e,t,l,a,i,f,s);for(const u of c)e.dirtyChunks.delete(u),e.clearDirtyColor(u);return{updates:r,...h,bytes:r*_+h.materialBytesUploaded,gpuKeys:c}}invalidateProxies(e,t,s){if(e.maxChunkLevel){for(const i of this.proxyLevels)i.dirty.clear(),i.blocked.clear();for(const i of this.proxySlots.values())s.push(i);this.adaptive=!0;return}if(this.adaptive)for(const{coords:i}of this.slots.values())this.dirtyProxyNeighbors(i);this.adaptive=!1,this.retryBlockedProxies();const n=this.proxySlots.size?new Set:null;for(const i of t)this.dirtyProxyNeighbors(ne(i),n);if(n)for(const i of n)s.push(this.proxySlots.get(i))}dirtyProxyNeighbors([e,t,s,n=0],i){const o=1<<n,a=Math.floor(e/o),c=Math.floor(t/o),l=Math.floor(s/o);for(let r=1;r<=K;r++){const f=1<<r,h=2*f/16,u=this.proxyLevels[r].dirty,d=Math.floor((a-h)/f),p=Math.floor((a+1+h)/f),m=Math.floor((c-h)/f),y=Math.floor((c+1+h)/f),g=Math.floor((l-h)/f),x=Math.floor((l+1+h)/f);for(let w=g;w<=x;w++)for(let C=m;C<=y;C++)for(let B=d;B<=p;B++){const b=Oe(B,C,w,r);u.has(b)||u.set(b,[B,C,w]),i&&this.proxySlots.has(b)&&i.add(b)}}}retryBlockedProxies(){for(const{dirty:e,blocked:t}of this.proxyLevels){for(const[s,n]of t)e.set(s,n);t.clear()}}hasProxyWork(e){return e.strokeActive||e.maxChunkLevel||e.dirtyChunks.size||e.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:t,blocked:s})=>t.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(e){const{dirty:t,blocked:s,meshes:n}=this.proxyLevels[e];return n>0&&!t.size&&!s.size}updateProxies(e,t,s=4,n=1/0){if(!this.trackProxies||!this.hasProxyWork(e))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const i=this.tiers.map(f=>f.live.size),o=this.tiers.map(f=>f.indexCount),a=this.tiers.map(()=>[]);let c,l=0,r=0;for(let f=1;f<=K;f++){const{dirty:h,blocked:u}=this.proxyLevels[f];for(const[d,p]of h){if(l>=Math.min(s,A)||l&&performance.now()>=n)break;l++,h.delete(d);const m=this.scan[r],{vertexCount:y,edgeCount:g}=We(e,...p,f,m.field,m.cellRows,this.signRows);if(!g)continue;const x=g*6,w=ae(y,x);i[w]++,o[w]+=x;try{c=this.planGrowth(i,o)}catch(C){if(!(C instanceof RangeError))throw C;i[w]--,o[w]-=x,u.set(d,p);continue}a[w].push({record:{key:d,coords:p,level:0,coarse:f,tier:this.tiers[w],tierIndex:w,vertexCount:y,indexCount:x},cache:m}),r++}}return r&&this.commitJobs(e,t,a,[],o,c),this.proxyBudget=this.budget.bytes,r}commitJobs(e,t,s,n,i,o,a){if(o?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const r of o)r.bytes&&this.growTier(t,r),this.compact&&this.growCompaction(r)}finally{this.device.popErrorScope().then(r=>{r&&(this.failure=r)},r=>{this.failure=r})}}for(const r of n){const{key:f,tier:h,slot:u,indexCount:d,coarse:p}=r;p?(this.proxySlots.delete(f),this.proxyLevels[p].meshes--):(this.slots.delete(f),this.triangles-=d/3),h.live.delete(u),h.free.push(u),h.revision++,t.clearBuffer(h.buffers[2],u*T,T)}const c=s.reduce((r,f)=>r+Math.ceil(f.length/A),0);let l=0;for(const[r,f]of s.entries()){const h=this.tiers[r];h.indexCount=i[r],f.length&&h.revision++;for(const{record:u}of f){const{coarse:d,key:p}=u,m=d?this.proxySlots:this.slots,y=m.get(p),g=y?.slot??h.free.pop()??h.nextSlot++;u.slot=g,m.set(p,u),h.live.set(g,u),d?this.proxyLevels[d].meshes++:this.triangles+=(u.indexCount-(y?.indexCount??0))/3}for(let u=0;u<f.length;u+=A)l+=this.dispatch(e,t,h,f,u,c>1,a)}return{batches:c,materialBytesUploaded:l}}compactVisible(e,t){const{visibleUpload:s,maxIndices:n,maxVertices:i,live:o,mergedDraw:a}=e;let c=0,l=0,r=0;for(const{slot:d}of t){const{indexCount:p}=o.get(d);s[r++]=d*(n/2),s[r++]=c,s[r++]=p,s[r++]=d*i,c+=p,l=Math.max(l,p)}const{queue:f}=this.device;if(this.mergedCommand[0]=c,f.writeBuffer(a,0,this.mergedCommand),!c)return!1;f.writeBuffer(e.visibleJobs,0,s,0,r);const h=this.device.createCommandEncoder(),u=h.beginComputePass({label:"Clay compact indices"});return u.setPipeline(this.compactIndices),u.setBindGroup(0,e.compactionBinding),u.dispatchWorkgroups(Math.ceil(l/128),t.length),u.end(),f.submit([h.finish()]),!0}dispatch(e,t,s,n,i,o,a){const c=Math.min(A,n.length-i),l=c*_,r=this.jobUpload,f=this.materialUpload;let h=0;for(let m=0;m<c;m++){const{record:y,cache:g}=n[i+m],{coords:x,level:w,coarse:C,slot:B}=y,b=m*_,M=new Uint8Array(r,b,z),S=new Uint32Array(r,b+de,E);g?(M.set(g.field),S.set(g.cellRows)):ce(e,...x,w,M,S,this.signRows);const k=C?1<<C:1,U=(k-1)/(2*k);if(new Float32Array(r,b+z,4).set([x[0]*16+U,x[1]*16+U,x[2]*16+U,e.levelVoxelSize(w)*k]),new Uint32Array(r,b+z+16,4).set([B*s.maxVertices,B*s.maxIndices,B,s.maxVertices]),this.colors){const P=new Uint32Array(r,b+ue,4),j=new Uint32Array(r,b+he,pe),q=new Uint32Array(f,h*I,I/4);P[2]=h,(C?Ne:De)(e,...x,C||w,S,q,P,j,y)||h++}}const u=h*I,d=this.scratch;if(o){const m=this.device.createBuffer({size:l+u,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});this.retired.push({buffers:[m],bytes:0});const y=new Uint8Array(m.getMappedRange());y.set(new Uint8Array(r,0,l)),u&&y.set(new Uint8Array(f,0,u),l),m.unmap(),t.copyBufferToBuffer(m,0,d.jobs,0,l),u&&t.copyBufferToBuffer(m,l,d.materials,0,u)}else this.device.queue.writeBuffer(d.jobs,0,r,0,l),u&&this.device.queue.writeBuffer(d.materials,0,f,0,u);t.clearBuffer(d.lookup,0,c*4);const p=t.beginComputePass({timestampWrites:a?.pair("compute")});return p.setBindGroup(0,s.binding),p.setPipeline(this.cells),p.dispatchWorkgroups(Math.ceil(Z/64),c),p.setPipeline(this.edges),p.dispatchWorkgroups(16**3/64,c),p.end(),u}drawAll(e){for(const t of this.tiers){if(!t.live.size)continue;const[s,n,i]=t.buffers;e.setVertexBuffer(0,s),e.setIndexBuffer(n,"uint16");for(const[o,a]of t.live)a.coarse||e.drawIndexedIndirect(i,o*T)}}async read(e){const t=this.slots.get(e)??this.proxySlots.get(e);if(!t)return null;const{tier:s,slot:n,vertexCount:i,indexCount:o}=t,{device:a}=this,[c,l,r]=s.buffers,f=i*D,h=o*2,u=f+h,d=a.createBuffer({size:u+T,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const p=a.createCommandEncoder();p.copyBufferToBuffer(c,n*s.slotSizes[0],d,0,f),p.copyBufferToBuffer(l,n*s.slotSizes[1],d,f,h),p.copyBufferToBuffer(r,n*T,d,u,T),a.queue.submit([p.finish()]),await d.mapAsync(GPUMapMode.READ);const m=d.getMappedRange().slice(0),y=new Uint32Array(m,u,1)[0];return{vertices:new Float32Array(m,0,f/4),vertexStride:D/4,indices:new Uint16Array(m,f,y)}}finally{d.destroy()}}async countTriangles(){const e=this.tiers.filter(i=>i.live.size).map(i=>({commands:i.buffers[2],slots:[...i.live.values()].filter(o=>!o.coarse).map(o=>o.slot)}));if(!e.length)return 0;const t=this.device,s=e.reduce((i,{commands:o})=>i+o.size,0),n=t.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const i=t.createCommandEncoder();let o=0;for(const{commands:l}of e)i.copyBufferToBuffer(l,0,n,o,l.size),o+=l.size;t.queue.submit([i.finish()]),await n.mapAsync(GPUMapMode.READ);const a=new Uint32Array(n.getMappedRange());let c=0;o=0;for(const{commands:l,slots:r}of e){for(const f of r)c+=a[(o+f*T)/4]/3;o+=l.size}return c}finally{n.destroy()}}afterSubmit(){if(!this.retired.length)return;const e=this.retired.splice(0),t=()=>this.release(e);this.device.queue.onSubmittedWorkDone().then(t,t)}release(e){for(const{buffers:t,bytes:s}of e){for(const n of t)n.destroy();this.budget.bytes-=s}}dispose(){const e=this.retired.splice(0);for(const t of this.tiers){t.buffers&&e.push({buffers:t.buffers,bytes:t.bytes});const s=[t.mergedIndices,t.mergedDraw,t.visibleJobs].filter(Boolean);s.length&&e.push({buffers:s,bytes:s.reduce((n,i)=>n+i.size,0)}),t.buffers=null,t.binding=null,t.mergedIndices=t.mergedDraw=t.visibleJobs=t.compactionBinding=t.visibleUpload=null,t.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:t,blocked:s}of this.proxyLevels)t.clear(),s.clear();this.triangles=0,this.scratch&&e.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:J(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(e)}}const le=new WeakMap,Xe="Clay WebGPU surface",Je={destroy(){}};function Ke(v,{buffers:[e,,,t],mergedIndices:s,mergedDraw:n}){const i=D/4,o=fe/4,a=new ie(new Float32Array(i*3),i),c=new ie(new Float32Array(o*3),o),l=new Ue(new Uint32Array(3),1),r=new Ae(new Uint32Array(5),1),f=[[a,e],[c,t],[l,s],[r,n]];for(const[u,d]of f)v.get(u).buffer=d;const h=new ke;return h.setAttribute("position",new G(a,3,0)),h.setAttribute("normal",new G(a,3,3)),h.setAttribute("color",new G(c,3,0)),h.setAttribute("aRoughMetal",new G(c,2,3)),h.setAttribute("aFlatness",new G(c,2,5)),h.setIndex(l),h.setIndirect(r,0),h.boundingSphere=new Pe,{geometry:h,bindings:f}}class Ce{static async create(e,t,s){const{device:n}=e;let i=le.get(n);i||(i=V.compile(n,!0),le.set(n,i));const o=new V(n,await i,!0,{...s,compact:!0});return new Ce(e,t,o,s)}constructor(e,t,s,{lodEnabled:n=!0,lodPixelThreshold:i=2.6}={}){this.backend=e,this.device=e.device,this.material=t,this.surface=s,this.renderTiers=s.tiers.map(o=>({tier:o,slotBounds:new Map,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=n,this.lodPixelThreshold=i,this.lodLevel=0,this.requestedLod=0,this.compactionRuns=0,this.clipMatrix=new te,this.inverseWorld=new te,this.fineBounds=new N,this.bufferSize=new Me,this.cameraPosition=new se,this.eyeTemp=new se,this.eyeFrusta=[new Y,new Y]}get mesh(){return this.renderTiers.find(e=>e.mesh?.visible)?.mesh}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((e,t)=>e+t.renderedTriangles,0)}get failure(){return this.surface.failure}*fineChunksInRegion(e){for(const{tier:t,slotBounds:s}of this.renderTiers)for(const[n,{box:i,coarse:o}]of s)!o&&e(i)&&(yield t.live.get(n))}*raycastChunks(e){for(const t of this.fineChunksInRegion(s=>e.intersectsBox(s)))this.previewKeys?.has(t.key)||(yield t)}update(e,t){if(this.volume=e,this.group=t,!e.dirtyChunks.size&&!e.dirtyColorChunks.size)return[];const{device:s}=this,n=s.createCommandEncoder(),{gpuKeys:i}=this.surface.rebuild(e,n);return s.queue.submit([n.finish()]),this.surface.afterSubmit(),this.syncTiers(),i}hasLodWork(e){return this.lodEnabled&&this.surface.hasProxyWork(e)}updateProxies(e,t=4,s=1/0){if(e!==this.volume||!this.hasLodWork(e))return 0;const n=this.device.createCommandEncoder(),i=this.surface.updateProxies(e,n,t,performance.now()+s);return i&&(this.device.queue.submit([n.finish()]),this.surface.afterSubmit(),this.syncTiers()),i}flushLodProxies(e){if(e!==this.volume)return 0;let t=0;for(;this.hasLodWork(e);)t+=this.updateProxies(e,A);return t}syncTiers(){this.fineBounds.makeEmpty();for(const e of this.renderTiers){const{tier:t}=e;t.buffers&&((e.buffers!==t.buffers||e.mergedIndices!==t.mergedIndices)&&this.registerTier(e,this.group),e.mesh.visible=t.live.size>0,this.updateBounds(e,this.volume),e.mesh.visible||(e.renderedTriangles=0,this.compact(e,[])))}}registerTier(e,t){const{tier:s,registration:n}=e;e.mesh?.removeFromParent(),e.buffers=s.buffers,e.mergedIndices=s.mergedIndices,e.registration=Ke(this.backend,s);const i=e.mesh=new Se(e.registration.geometry,this.material);i.name=Xe,i.userData.clayTier=s.name,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.matrixWorld=t.matrixWorld,i.raycast=()=>{},i.onBeforeRender=(o,a,c)=>this.cull(e,c,o),t.add(i),n&&this.retireRegistration(n)}updateBounds({tier:e,registration:t,slotBounds:s},n){const{geometry:i}=t,o=(i.boundingBox??=new N).makeEmpty();let a=!1;for(const c of s.keys())e.live.has(c)||s.delete(c);for(const[c,{key:l,coords:[r,f,h],level:u,coarse:d=0,hasFacetedVertices:p}]of e.live){a||=p===!0;const m=n.levelVoxelSize(u)*(1<<d);let y=s.get(c);if(y?.key!==l||y.size!==m){const g=y?.box??new N,x=d?(1-1/(1<<d))*.5:0;g.min.set(r*R+x-1,f*R+x-1,h*R+x-1).multiplyScalar(m),g.max.set((r+1)*R+x,(f+1)*R+x,(h+1)*R+x).multiplyScalar(m);const w=(g.min.x+g.max.x)*.5,C=(g.min.y+g.max.y)*.5,B=(g.min.z+g.max.z)*.5;s.set(c,y={key:l,size:m,coarse:d,box:g,cx:w,cy:C,cz:B,distSq:0})}o.union(y.box),d||this.fineBounds.union(y.box)}o.getBoundingSphere(i.boundingSphere),i.userData.hasFacetedVertices=a}selectLod(e,t,s){const{volume:n}=this;if(!this.lodEnabled||n.maxChunkLevel||this.fineBounds.isEmpty())return this.requestedLod=0,0;if(n.dirtyChunks.size||n.dirtyColorChunks.size)return 0;const i=this.surface.proxyReady(1),o=this.surface.proxyReady(2);if(!i&&!o)return 0;const a=t.elements,c=Math.hypot(a[0],a[1],a[2]),l=Math.hypot(a[4],a[5],a[6]),r=Math.hypot(a[8],a[9],a[10]),f=Math.max(c,l,r);if(!f)return 0;const h=Math.min(c,l,r),u=s?.getRenderTarget()?.viewport?.w??s?.getDrawingBufferSize(this.bufferSize).y;this.inverseWorld.copy(t).invert();let d=0;for(const x of e){this.eyeTemp.setFromMatrixPosition(x.matrixWorld).applyMatrix4(this.inverseWorld);const w=Math.max(.05,this.fineBounds.distanceToPoint(this.eyeTemp)*h),B=.5*((x.viewport?.w??u)||2145)*Math.abs(x.projectionMatrix.elements[5]),b=n.voxelSize*f*B;d=Math.max(d,x.isOrthographicCamera?b:b/w)}const p=this.lodPixelThreshold,m=p+.8,y=this.requestedLod,g=(x,w)=>y>=w?x<=m:x<p;return this.requestedLod=g(2*d,2)?2:g(d,1)?1:0,this.requestedLod===2&&o?2:this.requestedLod>=1&&i?1:0}cull(e,t,s){const{mesh:n,slotBounds:i,visibleEntries:o}=e,a=t.isArrayCamera?t.cameras:[t];this.lodLevel=this.previewKeys?0:this.selectLod(a,n.matrixWorld,s),o.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<a.length;l++){const r=a[l];this.clipMatrix.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(n.matrixWorld),(this.eyeFrusta[l]??=new Y).setFromProjectionMatrix(this.clipMatrix,r.coordinateSystem,r.reversedDepth),this.eyeTemp.setFromMatrixPosition(r.matrixWorld),this.cameraPosition.add(this.eyeTemp)}a.length>1&&this.cameraPosition.multiplyScalar(1/a.length);let c=0;for(const[l,r]of i)r.coarse===this.lodLevel&&!this.previewKeys?.has(r.key)&&a.some((f,h)=>this.eyeFrusta[h].intersectsBox(r.box))&&(this.eyeTemp.set(r.cx,r.cy,r.cz).applyMatrix4(n.matrixWorld),r.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),r.slot=l,o.push(r),c+=e.tier.live.get(l).indexCount);e.renderedTriangles=c/3,o.length>1&&o.sort((l,r)=>l.distSq-r.distSq||l.slot-r.slot),this.compact(e,o)}compact(e,t){const{tier:s,compactedSlots:n,compactedRevision:i}=e;if(!(i===s.revision&&n.length===t.length&&t.every(({slot:o},a)=>o===n[a]))){this.surface.compactVisible(s,t)&&this.compactionRuns++,n.length=t.length;for(let o=0;o<t.length;o++)n[o]=t[o].slot;e.compactedRevision=s.revision}}retireRegistration(e){const t=()=>{for(const[s]of e.bindings)this.backend.get(s).buffer=Je;e.geometry.dispose();for(const[s]of e.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(t,t)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration);const e=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>e.dispose(),()=>e.dispose())}}export{Ce as GpuClayMesh};
