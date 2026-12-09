import{e as ee,g as V,s as Ce,V as te,eb as W,b as Be,a0 as se,c as Me,dW as Se,B as Ue,a1 as j,_ as Ae}from"./OrbitControls-B90R_IEi.js";import{w as ne,q as Pe,r as H,bo as ke,D as N,l as ie,C as R}from"./GLTFLoader-BUNU-DI9.js";import"./i18n-CAWbMUf1.js";const Te=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
`,U=64,D=24,le=28,k=20,ze=16,T=20**3,I=18**3*8,z=17**2,K=17**3,fe=T+32,ue=fe+16,de=ue+z*4,he=Math.ceil(18**3/32),_=Math.ceil((de+he*4)/16)*16,J=1<<24,Ee=1<<25,pe=U*4,me=U*K*4,Y=x=>U*(_+(x?I:0))+pe+me,Re=160*1024**2,re=new WeakMap,Le=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],Ie=N[0]|N[1]<<8|N[2]<<16,_e=ie[0]|ie[1]<<8,$=new Array(27),L=new Uint32Array(324),X=2,Z=[],je=(x,e,t,s)=>`lod${s}:${Pe(x,e,t)}`,ye=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:K,maxIndices:16**3*3*6})]);function oe(x,e){return ye.findIndex(t=>x<=t.maxVertices&&e<=t.maxIndices)}function Ge(x,e,t,s,i=0){if(!x.maxChunkLevel)return i===0;for(let n=-1;n<=1;n++)for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)if(!x.isLeaf(e+a,t+o,s+n,i))return!1;return!0}function xe(x,e,t,s,i){let n=0;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)$[n++]=x.getChunk(e+c,t+a,s+o,i)}function Oe(x){L.fill(0);for(let e=0;e<17;e++)for(let t=0;t<17;t++){const s=x[e*17+t];if(!s)continue;const i=s|s<<1,n=e*18+t;L[n]|=i,L[n+1]|=i,L[n+18]|=i,L[n+19]|=i}return L}function qe(x,e,t,s,i,n,o,a,c){return xe(x,e,t,s,i),ge(n,o,a,c)}function ge(x,e,t,s,i=0){const n=Oe(x);let o=!0,a=0,c=0,l=-1;s.fill(0);for(let r=0;r<18;r++){const u=r+15>>4;for(let p=0;p<18;p++){const f=r*18+p;let d=n[f];if(!d)continue;const h=u*9+(p+15>>4)*3,m=(r-1&15)<<8|(p-1&15)<<4,y=f*18;let g=0;for(;d;){const b=d&-d,v=31-Math.clz32(b);d^=b;let B=0,C=0;const w=(y+v)*2;if(i)We((v-1)*i,(p-1)*i,(r-1)*i,i,e,w),B=e[w],C=e[w+1];else{const S=$[h+(v+15>>4)];if(S){const A=m|v-1&15,P=A*3,E=A*2,O=S.rgb[P]|S.rgb[P+1]<<8|S.rgb[P+2]<<16;C=S.mat[E]|S.mat[E+1]<<8|(S.flat?.[A]??0)<<16;const Q=S.sdf[A]<0||O!==Ie||C!==_e;B=O|(Q?J:0)}e[w]=B,e[w+1]=C}if(!o)continue;const M=C>>>16;l<0?l=M:M!==l&&(o=!1),B&J&&(a?(B!==a||C!==c)&&(o=!1):(a=B,c=C),g|=b)}if(o&&g){const b=y>>>5,v=y&31;s[b]|=g<<v,v>14&&(s[b+1]|=g>>>32-v)}}}return t[0]=o?a|Ee:0,t[1]=o?c|Math.max(0,l)<<16:0,o}function De(x,e,t,s,i,n){xe(x,e,t,s,i),n.fill(127);for(let o=-2;o<18;o++)for(let a=-2;a<18;a++){const c=(o+2)*400+(a+2)*20,l=((o>>4)+1)*9+((a>>4)+1)*3;for(const[r,u,p,f]of Le){const d=$[l+r]?.sdf;if(!d)continue;const h=H(u,a&15,o&15);n.set(d.subarray(h,h+p),c+f)}}}function G(x){return Math.imul(x>>>7&16843009,16909320)>>>24}function q(x){return x-=x>>>1&1431655765,x=(x&858993459)+(x>>>2&858993459),Math.imul(x+(x>>>4)&252645135,16843009)>>>24}function ae(x,e,t,s,i=0,n=new Uint8Array(T),o=new Uint32Array(z),a=new Uint32Array(z)){return De(x,e,t,s,i,n),ve(n,o,a)}function be(x,e,t,s,i,n){const o=i+2;for(let a=-1;a<=i;a++)for(let c=-1;c<=i;c++)for(let l=-1;l<=i;l++){const r=x.getChunk(e*i+l,t*i+c,s*i+a);n?r&&n(r.sdf,l,c,a):Z[l+1+o*(c+1+o*(a+1))]=r}}function Fe(x,e,t,s,i,n=new Uint8Array(T),o=new Uint32Array(z),a=new Uint32Array(z)){const c=1<<i,l=c-1,r=16/c;return n.fill(Math.round(127/c)),be(x,e,t,s,c,(u,p,f,d)=>{const h=p*r,m=f*r,y=d*r,g=Math.max(h,-2),b=Math.min(h+r,18);for(let v=Math.max(y,-2);v<Math.min(y+r,18);v++)for(let B=Math.max(m,-2);B<Math.min(m+r,18);B++){const C=(v+2)*400+(B+2)*20+2;let w=H((g-h)*c,(B-m)*c,(v-y)*c);const M=l*16,S=l*256;for(let A=g;A<b;A++,w+=c){const P=u[w]+u[w+l]+u[w+M]+u[w+M+l]+u[w+S]+u[w+S+l]+u[w+S+M]+u[w+S+M+l],E=Math.round(P/(8*c));n[C+A]=P<0?Math.min(-1,E):E}}}),ve(n,o,a)}function Ve(x,e,t,s,i,n,o,a,c){const l=1<<i;be(x,e,t,s,l);const r=ge(n,o,a,c,l);return Z.length=0,r}function We(x,e,t,s,i,n){const o=s+2,a=Z[Math.floor(x/16)+1+o*(Math.floor(e/16)+1+o*(Math.floor(t/16)+1))];let c=0,l=0,r=0,u=0,p=0,f=0,d=0,h=0;if(a){const{sdf:m,rgb:y,mat:g,flat:b}=a,v=H(x&15,e&15,t&15),B=s-1;for(let C=0;C<8;C++){const w=v+B*((C&1)+((C&2)<<3)+((C&4)<<6));if(m[w]>=0)continue;c++,l+=y[w*3],r+=y[w*3+1],u+=y[w*3+2],p+=g[w*2],f+=g[w*2+1];const M=b?.[w]??0;d+=+(M===1),h+=+(M>=2)}}i[n]=c?J|Math.round(l/c)|Math.round(r/c)<<8|Math.round(u/c)<<16:0,i[n+1]=c?Math.round(p/c)|Math.round(f/c)<<8|ke(d,h,c)<<16:0}function ve(x,e,t){e.fill(0);const s=new Uint32Array(x.buffer,x.byteOffset,T/4);let i=0,n=131071;for(let c=0;c<17;c++)for(let l=0;l<17;l++){const r=(c+2)*100+(l+2)*5,u=(G(s[r])>>>2|G(s[r+1])<<2|G(s[r+2])<<6|G(s[r+3])<<10|G(s[r+4])<<14)&131071;t[c*17+l]=u,i|=u,n&=u}if(!i||n===131071)return{vertexCount:0,edgeCount:0};let o=0;for(let c=0;c<16;c++)for(let l=0;l<16;l++){const r=c*17+l,u=t[r],p=(u^u>>>1)&65535,f=(u^t[r+1])&65535,d=(u^t[r+17])&65535;o+=q(p)+q(f)+q(d);const h=p<<1,m=f|f<<1,y=d|d<<1;e[r]|=h,e[r+1]|=h|m,e[r+17]|=h|y,e[r+18]|=h|m|y}let a=0;for(const c of e)a+=q(c);return{vertexCount:a,edgeCount:o}}class F{static async create(e,t={}){const s=t.materials===!0;return new F(e,await this.compile(e,s),s,t)}static async compile(e,t){const s=e.createShaderModule({code:Te}),i=(await s.getCompilationInfo()).messages.filter(f=>f.type==="error");if(i.length)throw new Error(i.map(({lineNum:f,message:d})=>[f,d].join(" ")).join(`
`));const n=e.createBindGroupLayout({entries:Array.from({length:t?7:5},(f,d)=>({binding:d,visibility:GPUShaderStage.COMPUTE,buffer:{type:d===0||d===5?"read-only-storage":"storage"}}))}),o=e.createPipelineLayout({bindGroupLayouts:[n]}),a=e.createBindGroupLayout({entries:[3,7,8].map(f=>({binding:f,visibility:GPUShaderStage.COMPUTE,buffer:{type:f===7?"read-only-storage":"storage"}}))}),c=e.createPipelineLayout({bindGroupLayouts:[a]}),l=(f,d)=>e.createComputePipelineAsync({layout:d,compute:{module:s,entryPoint:f}}),[r,u,p]=await Promise.all([l(t?"materialCells":"cells",o),l("edges",o),l("compactIndices",c)]);return{layout:n,cells:r,edges:u,compactLayout:a,compactIndices:p}}constructor(e,t,s,i={}){this.device=e,Object.assign(this,t),this.colors=s,this.compact=i.compact===!0;const n=re.get(e),o=i.budgetBytes??n?.limit??Re;if(!Number.isSafeInteger(o)||o<0||n?.bytes>0&&n.limit!==o)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=n??{bytes:0,limit:o},this.budget.limit=o,re.set(e,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||i.lodEnabled===!0,this.proxyLevels=Array.from({length:X+1},()=>({dirty:new Map,blocked:new Map,meshes:0})),this.proxyBudget=1/0,this.adaptive=!1,this.tiers=ye.map(a=>({...a,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[a.maxVertices*D,a.maxIndices*2,k,...s?[a.maxVertices*le]:[]]})),this.scan=Array.from({length:U+1},()=>({field:new Uint8Array(T),cellRows:new Uint32Array(z)})),this.signRows=new Uint32Array(z),this.jobUpload=new ArrayBuffer(U*_),this.materialUpload=s?new ArrayBuffer(U*I):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}planGrowth(e,t){const s=[];let i=this.scratch?0:Y(this.colors);const{maxBufferSize:n,maxStorageBufferBindingSize:o}=this.device.limits,a=Math.min(n,o);for(const[c,l]of this.tiers.entries()){if(!e[c])continue;const r=Math.max(l.capacity,2**Math.ceil(Math.log2(e[c]))),u=r>l.capacity?l.slotSizes.map(m=>m*r):[],p=u.reduce((m,y)=>m+y,0),f=this.compact&&t[c]*4>(l.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(t[c])):0,d=this.compact&&r>l.capacity?r*ze:0,h=this.compact&&!l.mergedDraw?k:0;if(!(!p&&!f)){if(f>a||d>a||u.some(m=>m>a))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");s.push({tier:l,capacity:r,sizes:u,bytes:p,indexBytes:f,jobBytes:d,drawBytes:h}),i+=p+f+d+h}}if(this.budget.bytes+i>this.budget.limit)throw new RangeError("GPU Clay mesh byte budget exceeded");return s}createScratch(){const e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,t=i=>this.device.createBuffer({size:i,usage:e});this.scratch={jobs:t(U*_),lookup:t(pe+me),materials:this.colors?t(U*I):null};const s=Y(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(e,{tier:t,capacity:s,sizes:i,bytes:n}){const o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,a=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],c=i.map((g,b)=>this.device.createBuffer({size:g,usage:o|a[b]})),[l,r,u,p]=c,{jobs:f,lookup:d,materials:h}=this.scratch,m=[f,d,l,r,u,...this.colors?[h,p]:[]],y=this.device.createBindGroup({layout:this.layout,entries:m.map((g,b)=>({binding:b,resource:{buffer:g}}))});if(t.buffers){for(const[g,b]of t.buffers.entries())e.copyBufferToBuffer(b,0,c[g],0,b.size);this.retired.push({buffers:t.buffers,bytes:t.bytes})}this.allocatedBytes+=n-(t.bytes??0),this.budget.bytes+=n,Object.assign(t,{capacity:s,buffers:c,binding:y,bytes:n})}growCompaction({tier:e,indexBytes:t,jobBytes:s,drawBytes:i}){const n=(o,a,c)=>{if(!a)return;const l=e[o];e[o]=this.device.createBuffer({label:`Clay ${e.name} ${o}`,size:a,usage:c}),this.allocatedBytes+=a-(l?.size??0),this.budget.bytes+=a,l&&this.retired.push({buffers:[l],bytes:l.size})};n("mergedIndices",t,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC),n("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),n("mergedDraw",i,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(e.visibleUpload=new Uint32Array(s/4)),e.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,e.buffers[1]],[7,e.visibleJobs],[8,e.mergedIndices]].map(([o,a])=>({binding:o,resource:{buffer:a}}))})}rebuild(e,t,s){const i=this.tiers.map(f=>f.live.size),n=this.tiers.map(f=>f.indexCount),o=e.dirtyColorChunks.size?new Set([...e.dirtyChunks,...e.dirtyColorChunks]):e.dirtyChunks,a=[];this.trackProxies&&this.invalidateProxies(e,o,a);for(const{tierIndex:f,indexCount:d}of a)i[f]--,n[f]-=d;const c=[],l=this.tiers.map(()=>[]);let r=0;for(const f of o){const[d,h,m,y=0]=ne(f),g=this.slots.get(f),b=this.scan[Math.min(r,U)];let v=0,B=0;if(Ge(e,d,h,m,y)){if(c.push(f),!this.colors&&!e.dirtyChunks.has(f))continue;(e.chunks.has(f)||(y===0?e.canMeshUniformAirChunk(d,h,m):e.getChunk(d+1,h,m,y)||e.getChunk(d,h+1,m,y)||e.getChunk(d,h,m+1,y)))&&({vertexCount:v,edgeCount:B}=ae(e,d,h,m,y,b.field,b.cellRows,this.signRows))}else e.isLeaf(d,h,m,y)||c.push(f);const C=B*6,w=B?oe(v,C):-1,M=this.tiers[w];g&&g.tier!==M&&(a.push(g),i[g.tierIndex]--,n[g.tierIndex]-=g.indexCount),M&&(g?.tier!==M&&i[w]++,n[w]+=C-(g?.tier===M?g.indexCount:0),l[w].push({record:{key:f,coords:[d,h,m],level:y,tier:M,tierIndex:w,vertexCount:v,indexCount:C},cache:r<U?b:null}),r++)}let u;if(r)try{u=this.planGrowth(i,n)}catch(f){if(!(f instanceof RangeError)||!this.proxySlots.size)throw f;const d=new Set(a);for(const h of this.proxySlots.values())d.has(h)||(a.push(h),i[h.tierIndex]--,n[h.tierIndex]-=h.indexCount,this.proxyLevels[h.coarse].dirty.set(h.key,h.coords));u=this.planGrowth(i,n)}const p=this.commitJobs(e,t,l,a,n,u,s);for(const f of c)e.dirtyChunks.delete(f),e.clearDirtyColor(f);return{updates:r,...p,bytes:r*_+p.materialBytesUploaded,gpuKeys:c}}invalidateProxies(e,t,s){if(e.maxChunkLevel){for(const n of this.proxyLevels)n.dirty.clear(),n.blocked.clear();for(const n of this.proxySlots.values())s.push(n);this.adaptive=!0;return}if(this.adaptive)for(const{coords:n}of this.slots.values())this.dirtyProxyNeighbors(n);this.adaptive=!1,this.retryBlockedProxies();const i=this.proxySlots.size?new Set:null;for(const n of t)this.dirtyProxyNeighbors(ne(n),i);if(i)for(const n of i)s.push(this.proxySlots.get(n))}dirtyProxyNeighbors([e,t,s,i=0],n){const o=1<<i,a=Math.floor(e/o),c=Math.floor(t/o),l=Math.floor(s/o);for(let r=1;r<=X;r++){const u=1<<r,p=2*u/16,f=this.proxyLevels[r].dirty,d=Math.floor((a-p)/u),h=Math.floor((a+1+p)/u),m=Math.floor((c-p)/u),y=Math.floor((c+1+p)/u),g=Math.floor((l-p)/u),b=Math.floor((l+1+p)/u);for(let v=g;v<=b;v++)for(let B=m;B<=y;B++)for(let C=d;C<=h;C++){const w=je(C,B,v,r);f.has(w)||f.set(w,[C,B,v]),n&&this.proxySlots.has(w)&&n.add(w)}}}retryBlockedProxies(){for(const{dirty:e,blocked:t}of this.proxyLevels){for(const[s,i]of t)e.set(s,i);t.clear()}}hasProxyWork(e){return e.strokeActive||e.maxChunkLevel||e.dirtyChunks.size||e.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:t,blocked:s})=>t.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(e){const{dirty:t,blocked:s,meshes:i}=this.proxyLevels[e];return i>0&&!t.size&&!s.size}updateProxies(e,t,s=4,i=1/0){if(!this.trackProxies||!this.hasProxyWork(e))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const n=this.tiers.map(u=>u.live.size),o=this.tiers.map(u=>u.indexCount),a=this.tiers.map(()=>[]);let c,l=0,r=0;for(let u=1;u<=X;u++){const{dirty:p,blocked:f}=this.proxyLevels[u];for(const[d,h]of p){if(l>=Math.min(s,U)||l&&performance.now()>=i)break;l++,p.delete(d);const m=this.scan[r],{vertexCount:y,edgeCount:g}=Fe(e,...h,u,m.field,m.cellRows,this.signRows);if(!g)continue;const b=g*6,v=oe(y,b);n[v]++,o[v]+=b;try{c=this.planGrowth(n,o)}catch(B){if(!(B instanceof RangeError))throw B;n[v]--,o[v]-=b,f.set(d,h);continue}a[v].push({record:{key:d,coords:h,level:0,coarse:u,tier:this.tiers[v],tierIndex:v,vertexCount:y,indexCount:b},cache:m}),r++}}return r&&this.commitJobs(e,t,a,[],o,c),this.proxyBudget=this.budget.bytes,r}commitJobs(e,t,s,i,n,o,a){if(o?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const r of o)r.bytes&&this.growTier(t,r),this.compact&&this.growCompaction(r)}finally{this.device.popErrorScope().then(r=>{r&&(this.failure=r)},r=>{this.failure=r})}}for(const r of i){const{key:u,tier:p,slot:f,indexCount:d,coarse:h}=r;h?(this.proxySlots.delete(u),this.proxyLevels[h].meshes--):(this.slots.delete(u),this.triangles-=d/3),p.live.delete(f),p.free.push(f),p.revision++,t.clearBuffer(p.buffers[2],f*k,k)}const c=s.reduce((r,u)=>r+Math.ceil(u.length/U),0);let l=0;for(const[r,u]of s.entries()){const p=this.tiers[r];p.indexCount=n[r],u.length&&p.revision++;for(const{record:f}of u){const{coarse:d,key:h}=f,m=d?this.proxySlots:this.slots,y=m.get(h),g=y?.slot??p.free.pop()??p.nextSlot++;f.slot=g,m.set(h,f),p.live.set(g,f),d?this.proxyLevels[d].meshes++:this.triangles+=(f.indexCount-(y?.indexCount??0))/3}for(let f=0;f<u.length;f+=U)l+=this.dispatch(e,t,p,u,f,c>1,a)}return{batches:c,materialBytesUploaded:l}}compactVisible(e,t){const{visibleUpload:s,maxIndices:i,maxVertices:n,live:o,mergedDraw:a}=e;let c=0,l=0,r=0;for(const{slot:d}of t){const{indexCount:h}=o.get(d);s[r++]=d*(i/2),s[r++]=c,s[r++]=h,s[r++]=d*n,c+=h,l=Math.max(l,h)}const{queue:u}=this.device;if(this.mergedCommand[0]=c,u.writeBuffer(a,0,this.mergedCommand),!c)return!1;u.writeBuffer(e.visibleJobs,0,s,0,r);const p=this.device.createCommandEncoder(),f=p.beginComputePass({label:"Clay compact indices"});return f.setPipeline(this.compactIndices),f.setBindGroup(0,e.compactionBinding),f.dispatchWorkgroups(Math.ceil(l/128),t.length),f.end(),u.submit([p.finish()]),!0}dispatch(e,t,s,i,n,o,a){const c=Math.min(U,i.length-n),l=c*_,r=this.jobUpload,u=this.materialUpload;let p=0;for(let m=0;m<c;m++){const{record:{coords:y,level:g,coarse:b,slot:v},cache:B}=i[n+m],C=m*_,w=new Uint8Array(r,C,T),M=new Uint32Array(r,C+ue,z);B?(w.set(B.field),M.set(B.cellRows)):ae(e,...y,g,w,M,this.signRows);const S=b?1<<b:1,A=(S-1)/(2*S);if(new Float32Array(r,C+T,4).set([y[0]*16+A,y[1]*16+A,y[2]*16+A,e.levelVoxelSize(g)*S]),new Uint32Array(r,C+T+16,4).set([v*s.maxVertices,v*s.maxIndices,v,s.maxVertices]),this.colors){const P=new Uint32Array(r,C+fe,4),E=new Uint32Array(r,C+de,he),O=new Uint32Array(u,p*I,I/4);P[2]=p,(b?Ve:qe)(e,...y,b||g,M,O,P,E)||p++}}const f=p*I,d=this.scratch;if(o){const m=this.device.createBuffer({size:l+f,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});this.retired.push({buffers:[m],bytes:0});const y=new Uint8Array(m.getMappedRange());y.set(new Uint8Array(r,0,l)),f&&y.set(new Uint8Array(u,0,f),l),m.unmap(),t.copyBufferToBuffer(m,0,d.jobs,0,l),f&&t.copyBufferToBuffer(m,l,d.materials,0,f)}else this.device.queue.writeBuffer(d.jobs,0,r,0,l),f&&this.device.queue.writeBuffer(d.materials,0,u,0,f);t.clearBuffer(d.lookup,0,c*4);const h=t.beginComputePass({timestampWrites:a?.pair("compute")});return h.setBindGroup(0,s.binding),h.setPipeline(this.cells),h.dispatchWorkgroups(Math.ceil(K/64),c),h.setPipeline(this.edges),h.dispatchWorkgroups(16**3/64,c),h.end(),f}drawAll(e){for(const t of this.tiers){if(!t.live.size)continue;const[s,i,n]=t.buffers;e.setVertexBuffer(0,s),e.setIndexBuffer(i,"uint16");for(const[o,a]of t.live)a.coarse||e.drawIndexedIndirect(n,o*k)}}async read(e){const t=this.slots.get(e)??this.proxySlots.get(e);if(!t)return null;const{tier:s,slot:i,vertexCount:n,indexCount:o}=t,{device:a}=this,[c,l,r]=s.buffers,u=n*D,p=o*2,f=u+p,d=a.createBuffer({size:f+k,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const h=a.createCommandEncoder();h.copyBufferToBuffer(c,i*s.slotSizes[0],d,0,u),h.copyBufferToBuffer(l,i*s.slotSizes[1],d,u,p),h.copyBufferToBuffer(r,i*k,d,f,k),a.queue.submit([h.finish()]),await d.mapAsync(GPUMapMode.READ);const m=d.getMappedRange().slice(0),y=new Uint32Array(m,f,1)[0];return{vertices:new Float32Array(m,0,u/4),vertexStride:D/4,indices:new Uint16Array(m,u,y)}}finally{d.destroy()}}async countTriangles(){const e=this.tiers.filter(n=>n.live.size).map(n=>({commands:n.buffers[2],slots:[...n.live.values()].filter(o=>!o.coarse).map(o=>o.slot)}));if(!e.length)return 0;const t=this.device,s=e.reduce((n,{commands:o})=>n+o.size,0),i=t.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const n=t.createCommandEncoder();let o=0;for(const{commands:l}of e)n.copyBufferToBuffer(l,0,i,o,l.size),o+=l.size;t.queue.submit([n.finish()]),await i.mapAsync(GPUMapMode.READ);const a=new Uint32Array(i.getMappedRange());let c=0;o=0;for(const{commands:l,slots:r}of e){for(const u of r)c+=a[(o+u*k)/4]/3;o+=l.size}return c}finally{i.destroy()}}afterSubmit(){if(!this.retired.length)return;const e=this.retired.splice(0),t=()=>this.release(e);this.device.queue.onSubmittedWorkDone().then(t,t)}release(e){for(const{buffers:t,bytes:s}of e){for(const i of t)i.destroy();this.budget.bytes-=s}}dispose(){const e=this.retired.splice(0);for(const t of this.tiers){t.buffers&&e.push({buffers:t.buffers,bytes:t.bytes});const s=[t.mergedIndices,t.mergedDraw,t.visibleJobs].filter(Boolean);s.length&&e.push({buffers:s,bytes:s.reduce((i,n)=>i+n.size,0)}),t.buffers=null,t.binding=null,t.mergedIndices=t.mergedDraw=t.visibleJobs=t.compactionBinding=t.visibleUpload=null,t.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:t,blocked:s}of this.proxyLevels)t.clear(),s.clear();this.triangles=0,this.scratch&&e.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:Y(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(e)}}const ce=new WeakMap,Ne="Clay WebGPU surface",Ye={destroy(){}};function Xe(x,{buffers:[e,,,t],mergedIndices:s,mergedDraw:i}){const n=D/4,o=le/4,a=new se(new Float32Array(n*3),n),c=new se(new Float32Array(o*3),o),l=new Me(new Uint32Array(3),1),r=new Se(new Uint32Array(5),1),u=[[a,e],[c,t],[l,s],[r,i]];for(const[f,d]of u)x.get(f).buffer=d;const p=new Ue;return p.setAttribute("position",new j(a,3,0)),p.setAttribute("normal",new j(a,3,3)),p.setAttribute("color",new j(c,3,0)),p.setAttribute("aRoughMetal",new j(c,2,3)),p.setAttribute("aFlatness",new j(c,2,5)),p.setIndex(l),p.setIndirect(r,0),p.boundingSphere=new Ae,{geometry:p,bindings:u}}class we{static async create(e,t,s){const{device:i}=e;let n=ce.get(i);n||(n=F.compile(i,!0),ce.set(i,n));const o=new F(i,await n,!0,{...s,compact:!0});return new we(e,t,o,s)}constructor(e,t,s,{lodEnabled:i=!0,lodPixelThreshold:n=2.6}={}){this.backend=e,this.device=e.device,this.material=t,this.surface=s,this.renderTiers=s.tiers.map(o=>({tier:o,slotBounds:new Map,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=i,this.lodPixelThreshold=n,this.lodLevel=0,this.requestedLod=0,this.compactionRuns=0,this.clipMatrix=new ee,this.inverseWorld=new ee,this.fineBounds=new V,this.bufferSize=new Ce,this.cameraPosition=new te,this.eyeTemp=new te,this.eyeFrusta=[new W,new W]}get mesh(){return this.renderTiers.find(e=>e.mesh?.visible)?.mesh}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((e,t)=>e+t.renderedTriangles,0)}get failure(){return this.surface.failure}*raycastChunks(e){for(const{tier:t,slotBounds:s}of this.renderTiers)for(const[i,{box:n,coarse:o}]of s)!o&&e.intersectsBox(n)&&(yield t.live.get(i))}update(e,t){if(this.volume=e,this.group=t,!e.dirtyChunks.size&&!e.dirtyColorChunks.size)return[];const{device:s}=this,i=s.createCommandEncoder(),{gpuKeys:n}=this.surface.rebuild(e,i);return s.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers(),n}hasLodWork(e){return this.lodEnabled&&this.surface.hasProxyWork(e)}updateProxies(e,t=4,s=1/0){if(e!==this.volume||!this.hasLodWork(e))return 0;const i=this.device.createCommandEncoder(),n=this.surface.updateProxies(e,i,t,performance.now()+s);return n&&(this.device.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers()),n}flushLodProxies(e){if(e!==this.volume)return 0;let t=0;for(;this.hasLodWork(e);)t+=this.updateProxies(e,U);return t}syncTiers(){this.fineBounds.makeEmpty();for(const e of this.renderTiers){const{tier:t}=e;t.buffers&&((e.buffers!==t.buffers||e.mergedIndices!==t.mergedIndices)&&this.registerTier(e,this.group),e.mesh.visible=t.live.size>0,this.updateBounds(e,this.volume),e.mesh.visible||(e.renderedTriangles=0,this.compact(e,[])))}}registerTier(e,t){const{tier:s,registration:i}=e;e.mesh?.removeFromParent(),e.buffers=s.buffers,e.mergedIndices=s.mergedIndices,e.registration=Xe(this.backend,s);const n=e.mesh=new Be(e.registration.geometry,this.material);n.name=Ne,n.userData.clayTier=s.name,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld=t.matrixWorld,n.raycast=()=>{},n.onBeforeRender=(o,a,c)=>this.cull(e,c,o),t.add(n),i&&this.retireRegistration(i)}updateBounds({tier:e,registration:t,slotBounds:s},i){const{geometry:n}=t,o=(n.boundingBox??=new V).makeEmpty();for(const a of s.keys())e.live.has(a)||s.delete(a);for(const[a,{key:c,coords:[l,r,u],level:p,coarse:f=0}]of e.live){const d=i.levelVoxelSize(p)*(1<<f);let h=s.get(a);if(h?.key!==c||h.size!==d){const m=h?.box??new V,y=f?(1-1/(1<<f))*.5:0;m.min.set(l*R+y-1,r*R+y-1,u*R+y-1).multiplyScalar(d),m.max.set((l+1)*R+y,(r+1)*R+y,(u+1)*R+y).multiplyScalar(d);const g=(m.min.x+m.max.x)*.5,b=(m.min.y+m.max.y)*.5,v=(m.min.z+m.max.z)*.5;s.set(a,h={key:c,size:d,coarse:f,box:m,cx:g,cy:b,cz:v,distSq:0})}o.union(h.box),f||this.fineBounds.union(h.box)}o.getBoundingSphere(n.boundingSphere)}selectLod(e,t,s){const{volume:i}=this;if(!this.lodEnabled||i.maxChunkLevel||this.fineBounds.isEmpty())return this.requestedLod=0,0;if(i.dirtyChunks.size||i.dirtyColorChunks.size)return 0;const n=this.surface.proxyReady(1),o=this.surface.proxyReady(2);if(!n&&!o)return 0;const a=t.elements,c=Math.hypot(a[0],a[1],a[2]),l=Math.hypot(a[4],a[5],a[6]),r=Math.hypot(a[8],a[9],a[10]),u=Math.max(c,l,r);if(!u)return 0;const p=Math.min(c,l,r),f=s?.getRenderTarget()?.viewport?.w??s?.getDrawingBufferSize(this.bufferSize).y;this.inverseWorld.copy(t).invert();let d=0;for(const b of e){this.eyeTemp.setFromMatrixPosition(b.matrixWorld).applyMatrix4(this.inverseWorld);const v=Math.max(.05,this.fineBounds.distanceToPoint(this.eyeTemp)*p),C=.5*((b.viewport?.w??f)||2145)*Math.abs(b.projectionMatrix.elements[5]),w=i.voxelSize*u*C;d=Math.max(d,b.isOrthographicCamera?w:w/v)}const h=this.lodPixelThreshold,m=h+.8,y=this.requestedLod,g=(b,v)=>y>=v?b<=m:b<h;return this.requestedLod=g(2*d,2)?2:g(d,1)?1:0,this.requestedLod===2&&o?2:this.requestedLod>=1&&n?1:0}cull(e,t,s){const{mesh:i,slotBounds:n,visibleEntries:o}=e,a=t.isArrayCamera?t.cameras:[t];this.lodLevel=this.selectLod(a,i.matrixWorld,s),o.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<a.length;l++){const r=a[l];this.clipMatrix.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(i.matrixWorld),(this.eyeFrusta[l]??=new W).setFromProjectionMatrix(this.clipMatrix,r.coordinateSystem,r.reversedDepth),this.eyeTemp.setFromMatrixPosition(r.matrixWorld),this.cameraPosition.add(this.eyeTemp)}a.length>1&&this.cameraPosition.multiplyScalar(1/a.length);let c=0;for(const[l,r]of n)r.coarse===this.lodLevel&&a.some((u,p)=>this.eyeFrusta[p].intersectsBox(r.box))&&(this.eyeTemp.set(r.cx,r.cy,r.cz).applyMatrix4(i.matrixWorld),r.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),r.slot=l,o.push(r),c+=e.tier.live.get(l).indexCount);e.renderedTriangles=c/3,o.length>1&&o.sort((l,r)=>l.distSq-r.distSq||l.slot-r.slot),this.compact(e,o)}compact(e,t){const{tier:s,compactedSlots:i,compactedRevision:n}=e;if(!(n===s.revision&&i.length===t.length&&t.every(({slot:o},a)=>o===i[a]))){this.surface.compactVisible(s,t)&&this.compactionRuns++,i.length=t.length;for(let o=0;o<t.length;o++)i[o]=t[o].slot;e.compactedRevision=s.revision}}retireRegistration(e){const t=()=>{for(const[s]of e.bindings)this.backend.get(s).buffer=Ye;e.geometry.dispose();for(const[s]of e.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(t,t)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration);const e=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>e.dispose(),()=>e.dispose())}}export{we as GpuClayMesh};
