import{e as re,g as W,s as Te,V as oe,ej as J,d as ae,a3 as ce,a as ze,e3 as Ee,B as Re,a4 as G,a0 as Le}from"./OrbitControls-CtLrwiZE.js";import{V as Ge,t as V,ac as Ie,x as ee,r as _e,bR as je,D as H,o as le,ai as Oe,C as I}from"./mr-tracking-BdzocW6d.js";import"./i18n-DLDjESga.js";const Ve=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
// the chunk of its lower endpoint. Negative-halo cells provide the same dual
// vertices to both owners without sharing mutable vertex slots.
const C: u32 = 16u;
const V: u32 = 4913u;
const MAX_BATCH: u32 = 64u;
const UNIFORM_MATERIAL_FLAG: u32 = 1u << 25u;
override GLASS: bool = false;
const MAX_TRANSLUCENCY: f32 = 63.0;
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
@group(0) @binding(6) var<storage, read_write> appearance: array<f32>;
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
  var translucency = 0.0;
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
    if (GLASS) {
      let glass = pair.y >> 24u;
      if (glass != 0u) { translucency += w * (1.0 + f32(glass) / MAX_TRANSLUCENCY); }
    }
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
  let base = index * select(7u, 8u, GLASS);
  appearance[base] = color.r;
  appearance[base + 1u] = color.g;
  appearance[base + 2u] = color.b;
  appearance[base + 3u] = material.x / 255.0;
  appearance[base + 4u] = material.y / 255.0;
  appearance[base + 5u] = flatness.x;
  appearance[base + 6u] = flatness.y;
  if (GLASS) {
    appearance[base + 7u] = translucency / max(weight, 1e-8);
  }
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
`,U=64,K=24,me=28,ye=32,T=20,Fe=16,R=20**3,j=18**3*8,L=17**2,se=17**3,ge=R+32,xe=ge+16,be=xe+L*4,ve=Math.ceil(18**3/32),O=Math.ceil((be+ve*4)/16)*16,te=1<<24,qe=1<<25,we=U*4,Ce=U*se*4,$=v=>U*(O+(v?j:0))+we+Ce,De=160*1024**2,ue=new WeakMap,We=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],Ne=H[0]|H[1]<<8|H[2]<<16,Ke=le[0]|le[1]<<8,D=new Array(27),_=new Uint32Array(324),Z=2,ie=[],Ye=(v,e,t,s)=>`lod${s}:${_e(v,e,t)}`,z=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:se,maxIndices:16**3*3*6})]);function fe(v,e){return z.findIndex(t=>v<=t.maxVertices&&e<=t.maxIndices)}function Xe(v,e,t,s,n=0){if(!v.maxChunkLevel)return n===0;for(let i=-1;i<=1;i++)for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)if(!v.isLeaf(e+a,t+o,s+i,n))return!1;return!0}function Se(v,e,t,s,n){let i=0;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)D[i++]=v.getChunk(e+c,t+a,s+o,n)}function ke(v){_.fill(0);for(let e=0;e<17;e++)for(let t=0;t<17;t++){const s=v[e*17+t];if(!s)continue;const n=s|s<<1,i=e*18+t;_[i]|=n,_[i+1]|=n,_[i+18]|=n,_[i+19]|=n}return _}function Je(v){if(!D.some(t=>t?.glass))return!1;const e=ke(v);for(let t=0;t<18;t++)for(let s=0;s<18;s++){let n=e[t*18+s];const i=(t+15>>4)*9+(s+15>>4)*3,o=V(0,s-1&15,t-1&15);for(;n;){const a=n&-n;n^=a;const c=31-Math.clz32(a);if(D[i+(c+15>>4)]?.glass?.[o+(c-1&15)])return!0}}return!1}function He(v,e,t,s,n,i,o,a,c,l){return Se(v,e,t,s,n),Be(i,o,a,c,l)}function Be(v,e,t,s,n,i=0){const o=ke(v);let a=!0,c=!1,l=0,r=0,u=-1;const y=n?.tier?.glass;s.fill(0);for(let p=0;p<18;p++){const g=p+15>>4;for(let m=0;m<18;m++){const f=p*18+m;let x=o[f];if(!x)continue;const d=g*9+(m+15>>4)*3,h=(p-1&15)<<8|(m-1&15)<<4,b=f*18;let C=0;for(;x;){const S=x&-x,w=31-Math.clz32(S);x^=S;let k=0,M=0;const P=(b+w)*2;if(i)et((w-1)*i,(m-1)*i,(p-1)*i,i,e,P),k=e[P],M=e[P+1];else{const B=D[d+(w+15>>4)];if(B){const E=h|w-1&15,F=E*3,X=E*2,ne=B.rgb[F]|B.rgb[F+1]<<8|B.rgb[F+2]<<16;M=B.mat[X]|B.mat[X+1]<<8|(B.flat?.[E]??0)<<16,y&&B.glass&&(M|=B.glass[E]<<24);const Ue=B.sdf[E]<0||ne!==Ne||M!==Ke;k=ne|(Ue?te:0)}e[P]=k,e[P+1]=M}const A=M>>>16&255;A>=2&&(c=!0),a&&(u<0?u=A:A!==u&&(a=!1),k&te&&(l?(k!==l||M!==r)&&(a=!1):(l=k,r=M),C|=S))}if(a&&C){const S=b>>>5,w=b&31;s[S]|=C<<w,w>14&&(s[S+1]|=C>>>32-w)}}}return t[0]=a?l|qe:0,t[1]=a?r|Math.max(0,u)<<16:0,n&&(n.hasFacetedVertices=c),a}function $e(v,e,t,s,n,i){Se(v,e,t,s,n),i.fill(127);for(let o=-2;o<18;o++)for(let a=-2;a<18;a++){const c=(o+2)*400+(a+2)*20,l=((o>>4)+1)*9+((a>>4)+1)*3;for(const[r,u,y,p]of We){const g=D[l+r]?.sdf;if(!g)continue;const m=V(u,a&15,o&15);i.set(g.subarray(m,m+y),c+p)}}}function q(v){return Math.imul(v>>>7&16843009,16909320)>>>24}function N(v){return v-=v>>>1&1431655765,v=(v&858993459)+(v>>>2&858993459),Math.imul(v+(v>>>4)&252645135,16843009)>>>24}function Q(v,e,t,s,n=0,i=new Uint8Array(R),o=new Uint32Array(L),a=new Uint32Array(L)){return $e(v,e,t,s,n,i),Ae(i,o,a)}function Me(v,e,t,s,n,i){const o=n+2;for(let a=-1;a<=n;a++)for(let c=-1;c<=n;c++)for(let l=-1;l<=n;l++){const r=v.getChunk(e*n+l,t*n+c,s*n+a);i?r&&i(r.sdf,l,c,a):ie[l+1+o*(c+1+o*(a+1))]=r}}function Ze(v,e,t,s,n,i=new Uint8Array(R),o=new Uint32Array(L),a=new Uint32Array(L)){const c=1<<n,l=c-1,r=16/c;return i.fill(Math.round(127/c)),Me(v,e,t,s,c,(u,y,p,g)=>{const m=y*r,f=p*r,x=g*r,d=Math.max(m,-2),h=Math.min(m+r,18);for(let b=Math.max(x,-2);b<Math.min(x+r,18);b++)for(let C=Math.max(f,-2);C<Math.min(f+r,18);C++){const S=(b+2)*400+(C+2)*20+2;let w=V((d-m)*c,(C-f)*c,(b-x)*c);const k=l*16,M=l*256;for(let P=d;P<h;P++,w+=c){const A=u[w]+u[w+l]+u[w+k]+u[w+k+l]+u[w+M]+u[w+M+l]+u[w+M+k]+u[w+M+k+l],B=Math.round(A/(8*c));i[S+P]=A<0?Math.min(-1,B):B}}}),Ae(i,o,a)}function Qe(v,e,t,s,n,i,o,a,c,l){const r=1<<n;Me(v,e,t,s,r);const u=Be(i,o,a,c,l,r);return ie.length=0,u}function et(v,e,t,s,n,i){const o=s+2,a=ie[Math.floor(v/16)+1+o*(Math.floor(e/16)+1+o*(Math.floor(t/16)+1))];let c=0,l=0,r=0,u=0,y=0,p=0,g=0,m=0;if(a){const{sdf:f,rgb:x,mat:d,flat:h}=a,b=V(v&15,e&15,t&15),C=s-1;for(let S=0;S<8;S++){const w=b+C*((S&1)+((S&2)<<3)+((S&4)<<6));if(f[w]>=0)continue;c++,l+=x[w*3],r+=x[w*3+1],u+=x[w*3+2],y+=d[w*2],p+=d[w*2+1];const k=h?.[w]??0;g+=+(k===1),m+=+(k>=2)}}n[i]=c?te|Math.round(l/c)|Math.round(r/c)<<8|Math.round(u/c)<<16:0,n[i+1]=c?Math.round(y/c)|Math.round(p/c)<<8|je(g,m,c)<<16:0}function Ae(v,e,t){e.fill(0);const s=new Uint32Array(v.buffer,v.byteOffset,R/4);let n=0,i=131071;for(let c=0;c<17;c++)for(let l=0;l<17;l++){const r=(c+2)*100+(l+2)*5,u=(q(s[r])>>>2|q(s[r+1])<<2|q(s[r+2])<<6|q(s[r+3])<<10|q(s[r+4])<<14)&131071;t[c*17+l]=u,n|=u,i&=u}if(!n||i===131071)return{vertexCount:0,edgeCount:0};let o=0;for(let c=0;c<16;c++)for(let l=0;l<16;l++){const r=c*17+l,u=t[r],y=(u^u>>>1)&65535,p=(u^t[r+1])&65535,g=(u^t[r+17])&65535;o+=N(y)+N(p)+N(g);const m=y<<1,f=p|p<<1,x=g|g<<1;e[r]|=m,e[r+1]|=m|f,e[r+17]|=m|x,e[r+18]|=m|f|x}let a=0;for(const c of e)a+=N(c);return{vertexCount:a,edgeCount:o}}class Y{static async create(e,t={}){const s=t.materials===!0;return new Y(e,await this.compile(e,s),s,t)}static async compile(e,t){const s=e.createShaderModule({code:Ve}),n=(await s.getCompilationInfo()).messages.filter(d=>d.type==="error");if(n.length)throw new Error(n.map(({lineNum:d,message:h})=>[d,h].join(" ")).join(`
`));const i=e.createBindGroupLayout({entries:Array.from({length:t?7:5},(d,h)=>({binding:h,visibility:GPUShaderStage.COMPUTE,buffer:{type:h===0||h===5?"read-only-storage":"storage"}}))}),o=e.createPipelineLayout({bindGroupLayouts:[i]}),a=e.createBindGroupLayout({entries:[3,7,8].map(d=>({binding:d,visibility:GPUShaderStage.COMPUTE,buffer:{type:d===7?"read-only-storage":"storage"}}))}),c=e.createPipelineLayout({bindGroupLayouts:[a]}),l=(d,h)=>e.createComputePipelineAsync({layout:h,compute:{module:s,entryPoint:d}}),[r,u,y]=await Promise.all([l(t?"materialCells":"cells",o),l("edges",o),l("compactIndices",c)]),p={layout:o,compute:{module:s,entryPoint:"materialCells",constants:{GLASS:1}}};let g,m;return{layout:i,cells:r,edges:u,compactLayout:a,compactIndices:y,compileGlassCells:()=>g??=e.createComputePipeline(p),prewarmGlassCells:()=>g??(m??=e.createComputePipelineAsync(p).then(d=>g??=d).finally(()=>{m=null}))}}constructor(e,t,s,n={}){this.device=e,Object.assign(this,t),this.colors=s,this.compact=n.compact===!0;const i=ue.get(e),o=n.budgetBytes??i?.limit??De;if(!Number.isSafeInteger(o)||o<0||i?.bytes>0&&i.limit!==o)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=i??{bytes:0,limit:o},this.budget.limit=o,ue.set(e,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||n.lodEnabled===!0,this.proxyLevels=Array.from({length:Z+1},()=>({dirty:new Map,blocked:new Map,meshes:0})),this.proxyBudget=1/0,this.spillToCpu=n.spillToCpu===!0,this.cpuKeys=new Set,this.adaptive=!1,this.tiers=(s&&this.compact?[...z,...z]:z).map((a,c)=>({...a,glass:c>=z.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[a.maxVertices*K,a.maxIndices*2,T,...s?[a.maxVertices*(c>=z.length?ye:me)]:[]]})),this.scan=Array.from({length:U+1},()=>({field:new Uint8Array(R),cellRows:new Uint32Array(L)})),this.signRows=new Uint32Array(L),this.jobUpload=new ArrayBuffer(U*O),this.materialUpload=s?new ArrayBuffer(U*j):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}get additiveCapacityReached(){if(this.cpuKeys.size)return!0;const e=this.tiers.map(s=>0),t=e.slice();for(const[s,n]of this.tiers.entries()){if(!n.live.size)continue;const i=Math.min(8,Math.max(1,Math.ceil(n.live.size/16)));e[s]=n.live.size+i,t[s]=n.indexCount+Math.ceil(n.indexCount/n.live.size)*i}try{return this.planGrowth(e,t,this.budget.limit*.8),!1}catch(s){if(!(s instanceof RangeError))throw s;return!0}}planGrowth(e,t,s=this.budget.limit){const n=[];let i=this.scratch?0:$(this.colors);const{maxBufferSize:o,maxStorageBufferBindingSize:a}=this.device.limits,c=Math.min(o,a);for(const[l,r]of this.tiers.entries()){if(!e[l])continue;const u=Math.max(r.capacity,2**Math.ceil(Math.log2(e[l]))),y=u>r.capacity?r.slotSizes.map(d=>d*u):[],p=y.reduce((d,h)=>d+h,0),g=this.compact&&!r.glass,m=g&&t[l]*4>(r.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(t[l])):0,f=g&&u>r.capacity?u*Fe:0,x=g&&!r.mergedDraw?T:0;if(!(!p&&!m)){if(m>c||f>c||y.some(d=>d>c))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");n.push({tier:r,capacity:u,sizes:y,bytes:p,indexBytes:m,jobBytes:f,drawBytes:x}),i+=p+m+f+x}}if(i&&this.budget.bytes+i>s)throw new RangeError("GPU Clay mesh byte budget exceeded");return n}createScratch(){const e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,t=n=>this.device.createBuffer({size:n,usage:e});this.scratch={jobs:t(U*O),lookup:t(we+Ce),materials:this.colors?t(U*j):null};const s=$(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(e,{tier:t,capacity:s,sizes:n,bytes:i}){const o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,a=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],c=n.map((d,h)=>this.device.createBuffer({size:d,usage:o|a[h]})),[l,r,u,y]=c,{jobs:p,lookup:g,materials:m}=this.scratch,f=[p,g,l,r,u,...this.colors?[m,y]:[]],x=this.device.createBindGroup({layout:this.layout,entries:f.map((d,h)=>({binding:h,resource:{buffer:d}}))});if(t.buffers){for(const[d,h]of t.buffers.entries())e.copyBufferToBuffer(h,0,c[d],0,h.size);this.retired.push({buffers:t.buffers,bytes:t.bytes})}this.allocatedBytes+=i-(t.bytes??0),this.budget.bytes+=i,Object.assign(t,{capacity:s,buffers:c,binding:x,bytes:i})}growCompaction({tier:e,indexBytes:t,jobBytes:s,drawBytes:n}){const i=(o,a,c)=>{if(!a)return;const l=e[o];e[o]=this.device.createBuffer({label:`Clay ${e.name} ${o}`,size:a,usage:c}),this.allocatedBytes+=a-(l?.size??0),this.budget.bytes+=a,l&&this.retired.push({buffers:[l],bytes:l.size})};i("mergedIndices",t,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC),i("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),i("mergedDraw",n,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(e.visibleUpload=new Uint32Array(s/4)),e.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,e.buffers[1]],[7,e.visibleJobs],[8,e.mergedIndices]].map(([o,a])=>({binding:o,resource:{buffer:a}}))})}async prewarm(){if(this.scratch)return;const{device:e,tiers:t}=this,s=z.length,n=!!t[s];n&&(this.glassCells=await this.prewarmGlassCells());const i=[8,2,0],o=t.map((d,h)=>i[h%z.length]),a=t.map((d,h)=>d.maxIndices*o[h]),c=this.planGrowth(o,a),l=new Ge,r=l.ensureChunk(0,0,0);for(let d=2;d<14;d++)for(let h=2;h<14;h++)for(let b=2;b<14;b++)r.sdf[V(b,h,d)]=Math.round((Math.hypot(b-8,h-8,d-8)-4.5)*16);const{vertexCount:u,edgeCount:y}=Q(l,0,0,0),p={key:r.key,coords:[0,0,0],level:0,tier:t[0],tierIndex:0,vertexCount:u,indexCount:y*6},g=t.map(()=>[]);g[0].push({record:p});const m=[p];if(n){const d=l.ensureChunk(2,0,0);d.sdf.set(r.sdf),d.setGlass(V(8,4,8),Ie);const h={...p,key:d.key,coords:[2,0,0],tier:t[s],tierIndex:s};g[s].push({record:h}),m.push(h)}const f=e.createCommandEncoder();this.commitJobs(l,f,g,[],g.map(d=>d[0]?.record.indexCount??0),c),e.queue.submit([f.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(p.tier,[p]);for(const d of g)d.length=0;const x=e.createCommandEncoder();this.commitJobs(l,x,g,m,t.map(()=>0)),e.queue.submit([x.finish()]),this.compact&&this.compactVisible(p.tier,[])}rebuild(e,t,s){const n=this.tiers.map(f=>f.live.size),i=this.tiers.map(f=>f.indexCount),o=e.dirtyColorChunks.size?new Set([...e.dirtyChunks,...e.dirtyColorChunks]):e.dirtyChunks,a=[];this.trackProxies&&this.invalidateProxies(e,o,a);for(const{tierIndex:f,indexCount:x}of a)n[f]--,i[f]-=x;const c=new Set;let l=!1;if(this.colors&&this.compact){for(const f of e.chunks.values())if(f.glass){l=!0;break}}const r=this.tiers.map(()=>[]);let u=0;for(const f of o){const[x,d,h,b=0]=ee(f),C=this.slots.get(f),S=this.scan[Math.min(u,U)];let w=0,k=0;if(!e.isLeaf(x,d,h,b))this.cpuKeys.delete(f),c.add(f);else if(!this.cpuKeys.has(f)&&Xe(e,x,d,h,b)){if(c.add(f),!this.colors&&!e.dirtyChunks.has(f))continue;(e.chunks.has(f)||(b===0?e.canMeshUniformAirChunk(x,d,h):e.getChunk(x+1,d,h,b)||e.getChunk(x,d+1,h,b)||e.getChunk(x,d,h+1,b)))&&({vertexCount:w,edgeCount:k}=Q(e,x,d,h,b,S.field,S.cellRows,this.signRows))}const M=k*6,P=k&&l&&Je(S.cellRows),A=k?fe(w,M)+(P?z.length:0):-1,B=this.tiers[A];C&&C.tier!==B&&(a.push(C),n[C.tierIndex]--,i[C.tierIndex]-=C.indexCount),B&&(C?.tier!==B&&n[A]++,i[A]+=M-(C?.tier===B?C.indexCount:0),r[A].push({record:{key:f,coords:[x,d,h],level:b,tier:B,tierIndex:A,vertexCount:w,indexCount:M},cache:u<U?S:null}),u++)}let y,p=!1;if(u)try{y=this.planGrowth(n,i)}catch(f){if(!(f instanceof RangeError)||!this.proxySlots.size&&!this.spillToCpu)throw f;const x=new Set(a);for(const d of this.proxySlots.values()){if(x.has(d))continue;a.push(d),n[d.tierIndex]--,i[d.tierIndex]-=d.indexCount;const{dirty:h,blocked:b}=this.proxyLevels[d.coarse];h.delete(d.key),b.set(d.key,d.coords),p=!0}try{y=this.planGrowth(n,i)}catch(d){if(!(d instanceof RangeError)||!this.spillToCpu)throw d;for(const[h,b]of this.tiers.entries())n[h]=b.live.size,i[h]=b.indexCount;for(const{tierIndex:h,indexCount:b}of a)n[h]--,i[h]-=b;for(const[h,b]of r.entries()){const C=this.tiers[h];let S=0;for(const w of b){const{key:k,indexCount:M}=w.record,P=this.slots.get(k),A=P?.tier===C;n[h]+=+!A,i[h]+=M-(A?P.indexCount:0);try{this.planGrowth(n,i),b[S++]=w}catch(B){if(!(B instanceof RangeError))throw B;n[h]--,i[h]-=M,A&&a.push(P),c.delete(k),this.cpuKeys.add(k),e.dirtyChunks.add(k)}}b.length=S}y=r.some(h=>h.length)?this.planGrowth(n,i):void 0}}const g=this.commitJobs(e,t,r,a,i,y,s);p&&(this.proxyBudget=this.budget.bytes);for(const f of c)e.dirtyChunks.delete(f),e.clearDirtyColor(f);const m=r.reduce((f,x)=>f+x.length,0);return{updates:m,changed:m>0||a.length>0,...g,bytes:m*O+g.materialBytesUploaded,gpuKeys:[...c]}}invalidateProxies(e,t,s){if(e.maxChunkLevel){for(const i of this.proxyLevels)i.dirty.clear(),i.blocked.clear();for(const i of this.proxySlots.values())s.push(i);this.adaptive=!0;return}if(this.adaptive)for(const{coords:i}of this.slots.values())this.dirtyProxyNeighbors(i);this.adaptive=!1;const n=this.proxySlots.size?new Set:null;for(const i of t)this.dirtyProxyNeighbors(ee(i),n);if(n)for(const i of n)s.push(this.proxySlots.get(i))}dirtyProxyNeighbors([e,t,s,n=0],i){const o=1<<n,a=Math.floor(e/o),c=Math.floor(t/o),l=Math.floor(s/o);for(let r=1;r<=Z;r++){const u=1<<r,y=2*u/16,p=this.proxyLevels[r].dirty,g=Math.floor((a-y)/u),m=Math.floor((a+1+y)/u),f=Math.floor((c-y)/u),x=Math.floor((c+1+y)/u),d=Math.floor((l-y)/u),h=Math.floor((l+1+y)/u);for(let b=d;b<=h;b++)for(let C=f;C<=x;C++)for(let S=g;S<=m;S++){const w=Ye(S,C,b,r);this.proxyLevels[r].blocked.delete(w),p.has(w)||p.set(w,[S,C,b]),i&&this.proxySlots.has(w)&&i.add(w)}}}retryBlockedProxies(){for(const{dirty:e,blocked:t}of this.proxyLevels){for(const[s,n]of t)e.set(s,n);t.clear()}}hasProxyWork(e){return e.strokeActive||e.maxChunkLevel||e.dirtyChunks.size||e.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:t,blocked:s})=>t.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(e){const{dirty:t,blocked:s,meshes:n}=this.proxyLevels[e];return n>0&&!t.size&&!s.size}updateProxies(e,t,s=4,n=1/0){if(!this.trackProxies||!this.hasProxyWork(e))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const i=this.tiers.map(u=>u.live.size),o=this.tiers.map(u=>u.indexCount),a=this.tiers.map(()=>[]);let c,l=0,r=0;for(let u=1;u<=Z;u++){const{dirty:y,blocked:p}=this.proxyLevels[u];for(const[g,m]of y){if(l>=Math.min(s,U)||l&&performance.now()>=n)break;l++,y.delete(g);const f=this.scan[r],{vertexCount:x,edgeCount:d}=Ze(e,...m,u,f.field,f.cellRows,this.signRows);if(!d)continue;const h=d*6,b=fe(x,h);i[b]++,o[b]+=h;try{c=this.planGrowth(i,o)}catch(C){if(!(C instanceof RangeError))throw C;i[b]--,o[b]-=h,p.set(g,m);continue}a[b].push({record:{key:g,coords:m,level:0,coarse:u,tier:this.tiers[b],tierIndex:b,vertexCount:x,indexCount:h},cache:f}),r++}}return r&&this.commitJobs(e,t,a,[],o,c),this.proxyBudget=this.budget.bytes,r}commitJobs(e,t,s,n,i,o,a){if(o?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const r of o)r.bytes&&this.growTier(t,r),this.compact&&!r.tier.glass&&this.growCompaction(r)}finally{this.device.popErrorScope().then(r=>{r&&(this.failure=r)},r=>{this.failure=r})}}for(const r of n){const{key:u,tier:y,slot:p,indexCount:g,coarse:m}=r;m?(this.proxySlots.delete(u),this.proxyLevels[m].meshes--):(this.slots.delete(u),this.triangles-=g/3),y.live.delete(p),y.free.push(p),y.revision++,t.clearBuffer(y.buffers[2],p*T,T)}const c=s.reduce((r,u)=>r+Math.ceil(u.length/U),0);let l=0;for(const[r,u]of s.entries()){const y=this.tiers[r];y.indexCount=i[r],u.length&&y.revision++;for(const{record:p}of u){const{coarse:g,key:m}=p,f=g?this.proxySlots:this.slots,x=f.get(m),d=x?.slot??y.free.pop()??y.nextSlot++;p.slot=d,f.set(m,p),y.live.set(d,p),g?this.proxyLevels[g].meshes++:this.triangles+=(p.indexCount-(x?.indexCount??0))/3}for(let p=0;p<u.length;p+=U)l+=this.dispatch(e,t,y,u,p,c>1,a)}return{batches:c,materialBytesUploaded:l}}compactVisible(e,t){const{visibleUpload:s,maxIndices:n,maxVertices:i,live:o,mergedDraw:a}=e;let c=0,l=0,r=0;for(const{slot:g}of t){const{indexCount:m}=o.get(g);s[r++]=g*(n/2),s[r++]=c,s[r++]=m,s[r++]=g*i,c+=m,l=Math.max(l,m)}const{queue:u}=this.device;if(this.mergedCommand[0]=c,u.writeBuffer(a,0,this.mergedCommand),!c)return!1;u.writeBuffer(e.visibleJobs,0,s,0,r);const y=this.device.createCommandEncoder(),p=y.beginComputePass({label:"Clay compact indices"});return p.setPipeline(this.compactIndices),p.setBindGroup(0,e.compactionBinding),p.dispatchWorkgroups(Math.ceil(l/128),t.length),p.end(),u.submit([y.finish()]),!0}dispatch(e,t,s,n,i,o,a){const c=Math.min(U,n.length-i),l=c*O,r=this.jobUpload,u=this.materialUpload;let y=0;for(let f=0;f<c;f++){const{record:x,cache:d}=n[i+f],{coords:h,level:b,coarse:C,slot:S}=x,w=f*O,k=new Uint8Array(r,w,R),M=new Uint32Array(r,w+xe,L);d?(k.set(d.field),M.set(d.cellRows)):Q(e,...h,b,k,M,this.signRows);const P=C?1<<C:1,A=(P-1)/(2*P);if(new Float32Array(r,w+R,4).set([h[0]*16+A,h[1]*16+A,h[2]*16+A,e.levelVoxelSize(b)*P]),new Uint32Array(r,w+R+16,4).set([S*s.maxVertices,S*s.maxIndices,S,s.maxVertices]),this.colors){const B=new Uint32Array(r,w+ge,4),E=new Uint32Array(r,w+be,ve),F=new Uint32Array(u,y*j,j/4);B[2]=y,(C?Qe:He)(e,...h,C||b,M,F,B,E,x)||y++}}const p=y*j,g=this.scratch;if(o){const f=this.device.createBuffer({size:l+p,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});this.retired.push({buffers:[f],bytes:0});const x=new Uint8Array(f.getMappedRange());x.set(new Uint8Array(r,0,l)),p&&x.set(new Uint8Array(u,0,p),l),f.unmap(),t.copyBufferToBuffer(f,0,g.jobs,0,l),p&&t.copyBufferToBuffer(f,l,g.materials,0,p)}else this.device.queue.writeBuffer(g.jobs,0,r,0,l),p&&this.device.queue.writeBuffer(g.materials,0,u,0,p);t.clearBuffer(g.lookup,0,c*4);const m=t.beginComputePass({timestampWrites:a?.pair("compute")});return m.setBindGroup(0,s.binding),m.setPipeline(s.glass?this.glassCells??=this.compileGlassCells():this.cells),m.dispatchWorkgroups(Math.ceil(se/64),c),m.setPipeline(this.edges),m.dispatchWorkgroups(16**3/64,c),m.end(),p}drawAll(e){for(const t of this.tiers){if(!t.live.size)continue;const[s,n,i]=t.buffers;e.setVertexBuffer(0,s),e.setIndexBuffer(n,"uint16");for(const[o,a]of t.live)a.coarse||e.drawIndexedIndirect(i,o*T)}}async read(e){const t=this.slots.get(e)??this.proxySlots.get(e);if(!t)return null;const{tier:s,slot:n,vertexCount:i,indexCount:o}=t,{device:a}=this,[c,l,r]=s.buffers,u=i*K,y=o*2,p=u+y,g=a.createBuffer({size:p+T,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const m=a.createCommandEncoder();m.copyBufferToBuffer(c,n*s.slotSizes[0],g,0,u),m.copyBufferToBuffer(l,n*s.slotSizes[1],g,u,y),m.copyBufferToBuffer(r,n*T,g,p,T),a.queue.submit([m.finish()]),await g.mapAsync(GPUMapMode.READ);const f=g.getMappedRange().slice(0),x=new Uint32Array(f,p,1)[0];return{vertices:new Float32Array(f,0,u/4),vertexStride:K/4,indices:new Uint16Array(f,u,x)}}finally{g.destroy()}}async countTriangles(){const e=this.tiers.filter(i=>i.live.size).map(i=>({commands:i.buffers[2],slots:[...i.live.values()].filter(o=>!o.coarse).map(o=>o.slot)}));if(!e.length)return 0;const t=this.device,s=e.reduce((i,{commands:o})=>i+o.size,0),n=t.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const i=t.createCommandEncoder();let o=0;for(const{commands:l}of e)i.copyBufferToBuffer(l,0,n,o,l.size),o+=l.size;t.queue.submit([i.finish()]),await n.mapAsync(GPUMapMode.READ);const a=new Uint32Array(n.getMappedRange());let c=0;o=0;for(const{commands:l,slots:r}of e){for(const u of r)c+=a[(o+u*T)/4]/3;o+=l.size}return c}finally{n.destroy()}}afterSubmit(){if(!this.retired.length)return;const e=this.retired.splice(0),t=()=>this.release(e);this.device.queue.onSubmittedWorkDone().then(t,t)}release(e){for(const{buffers:t,bytes:s}of e){for(const n of t)n.destroy();this.budget.bytes-=s}}dispose(){const e=this.retired.splice(0);for(const t of this.tiers){t.buffers&&e.push({buffers:t.buffers,bytes:t.bytes});const s=[t.mergedIndices,t.mergedDraw,t.visibleJobs].filter(Boolean);s.length&&e.push({buffers:s,bytes:s.reduce((n,i)=>n+i.size,0)}),t.buffers=null,t.binding=null,t.mergedIndices=t.mergedDraw=t.visibleJobs=t.compactionBinding=t.visibleUpload=null,t.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:t,blocked:s}of this.proxyLevels)t.clear(),s.clear();this.triangles=0,this.scratch&&e.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:$(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(e)}}const de=new WeakMap,tt="Clay WebGPU surface",st={destroy(){}};function he(v,[e,t,s],n,i=0){const o=i?(1-1/(1<<i))*.5:0;return v.min.set(e*I+o-1,t*I+o-1,s*I+o-1).multiplyScalar(n),v.max.set((e+1)*I+o,(t+1)*I+o,(s+1)*I+o).multiplyScalar(n),v}function pe(v,{buffers:[e,t,s,n],mergedIndices:i,mergedDraw:o},a){const c=a!==void 0,l=K/4,r=(c?ye:me)/4,u=new ce(new Float32Array(l*3),l),y=new ce(new Float32Array(r*3),r),p=new ze(c?new Uint16Array(3):new Uint32Array(3),1),g=new Ee(new Uint32Array(5),1),m=[[u,e],[y,n],[p,c?t:i],[g,c?s:o]];for(const[x,d]of m)v.get(x).buffer=d;const f=new Re;return f.setAttribute("position",new G(u,3,0)),f.setAttribute("normal",new G(u,3,3)),f.setAttribute("color",new G(y,3,0)),f.setAttribute("aRoughMetal",new G(y,2,3)),f.setAttribute("aFlatness",new G(y,2,5)),c&&f.setAttribute("aTranslucency",new G(y,1,7)),f.setIndex(p),f.setIndirect(g,c?a*T:0),f.boundingSphere=new Le,{geometry:f,bindings:m}}class Pe{static async create(e,t,s){const{device:n}=e;let i=de.get(n);i||(i=Y.compile(n,!0),de.set(n,i));const o=new Y(n,await i,!0,{...s,compact:!0});return new Pe(e,t,o,s)}constructor(e,t,s,{lodEnabled:n=!0,lodPixelThreshold:i=2.6}={}){this.backend=e,this.device=e.device,this.material=t,this.surface=s,this.renderTiers=s.tiers.map(o=>({tier:o,slotBounds:new Map,glassMeshes:o.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=n,this.lodPixelThreshold=i,this.lodLevel=0,this.requestedLod=0,this.compactionRuns=0,this.clipMatrix=new re,this.inverseWorld=new re,this.fineBounds=new W,this.bufferSize=new Te,this.cameraPosition=new oe,this.eyeTemp=new oe,this.eyeFrusta=[new J,new J]}get mesh(){return this.renderTiers.find(e=>e.mesh?.visible)?.mesh??this.renderTiers.find(e=>e.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(e){this._previewKeys=e;for(const{glassMeshes:t}of this.renderTiers)if(t)for(const{key:s,mesh:n}of t.values())n.visible=!e?.has(s)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((e,t)=>e+t.renderedTriangles,0)}get hasCpuOverflow(){return this.surface.cpuKeys.size>0}forgetEmptyCpuChunk(e){this.surface.cpuKeys.delete(e)}get additiveCapacityReached(){return this.surface.additiveCapacityReached}get failure(){return this.surface.failure}async prewarm(e,t){await this.surface.prewarm(),this.volume=e,this.group=t,this.syncTiers()}*fineChunksInRegion(e){for(const{tier:t,slotBounds:s}of this.renderTiers)for(const[n,{box:i,coarse:o}]of s)!o&&e(i)&&(yield t.live.get(n))}*raycastChunks(e){for(const t of this.fineChunksInRegion(s=>e.intersectsBox(s)))this.previewKeys?.has(t.key)||(yield t)}update(e,t){if(this.volume=e,this.group=t,!e.dirtyChunks.size&&!e.dirtyColorChunks.size)return[];if(this.hasCpuOverflow&&e.dirtyChunks.size+e.dirtyColorChunks.size<=this.surface.cpuKeys.size){const a=c=>{for(const l of c)if(!this.surface.cpuKeys.has(l)||!e.isLeaf(...ee(l)))return!1;return!0};if(a(e.dirtyChunks)&&a(e.dirtyColorChunks))return[]}const{device:s}=this,n=s.createCommandEncoder(),{gpuKeys:i,changed:o}=this.surface.rebuild(e,n);return o&&(s.queue.submit([n.finish()]),this.surface.afterSubmit(),this.syncTiers()),i}hasLodWork(e){return this.lodEnabled&&!this.hasGlass&&!this.hasCpuOverflow&&this.surface.hasProxyWork(e)}updateProxies(e,t=4,s=1/0){if(e!==this.volume||!this.hasLodWork(e))return 0;const n=this.device.createCommandEncoder(),i=this.surface.updateProxies(e,n,t,performance.now()+s);return i&&(this.device.queue.submit([n.finish()]),this.surface.afterSubmit(),this.syncTiers()),i}flushLodProxies(e){if(e!==this.volume)return 0;let t=0;for(;this.hasLodWork(e);)t+=this.updateProxies(e,U);return t}syncTiers(){this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const e of this.renderTiers){const{tier:t}=e;if(t.buffers){if(t.glass){this.hasGlass||=t.live.size>0,this.syncGlassTier(e);continue}(e.buffers!==t.buffers||e.mergedIndices!==t.mergedIndices)&&this.registerTier(e,this.group),e.mesh.visible=t.live.size>0,this.updateBounds(e,this.volume),e.mesh.visible||(e.renderedTriangles=0,this.compact(e,[]))}}}syncGlassTier({tier:e,glassMeshes:t,slotBounds:s}){for(const[n,i]of t)(i.buffers!==e.buffers||e.live.get(n)?.key!==i.key)&&(i.mesh.removeFromParent(),this.retireRegistration(i.registration),t.delete(n),s.delete(n));for(const[n,i]of e.live){let o=t.get(n);if(!o){const r=pe(this.backend,e,n),u=new ae(r.geometry,this.material.getGlassVariant());u.name="Clay WebGPU glass",u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u.matrixWorld=this.group.matrixWorld,u.raycast=()=>{},Oe(u),o={key:i.key,mesh:u,registration:r,buffers:e.buffers},t.set(n,o),this.group.add(u)}const{mesh:a}=o,{geometry:c}=a,l=he(c.boundingBox??=new W,i.coords,this.volume.levelVoxelSize(i.level));l.getBoundingSphere(c.boundingSphere),c.userData.hasFacetedVertices=i.hasFacetedVertices,a.visible=!this.previewKeys?.has(i.key),s.set(n,{box:l,coarse:0})}}registerTier(e,t){const{tier:s,registration:n}=e;e.mesh?.removeFromParent(),e.buffers=s.buffers,e.mergedIndices=s.mergedIndices,e.registration=pe(this.backend,s);const i=e.mesh=new ae(e.registration.geometry,this.material);i.name=tt,i.userData.clayTier=s.name,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.matrixWorld=t.matrixWorld,i.raycast=()=>{},i.onBeforeRender=(o,a,c)=>this.cull(e,c,o),t.add(i),n&&this.retireRegistration(n)}updateBounds({tier:e,registration:t,slotBounds:s},n){const{geometry:i}=t,o=(i.boundingBox??=new W).makeEmpty();let a=!1;for(const c of s.keys())e.live.has(c)||s.delete(c);for(const[c,{key:l,coords:r,level:u,coarse:y=0,hasFacetedVertices:p}]of e.live){a||=p===!0;const g=n.levelVoxelSize(u)*(1<<y);let m=s.get(c);if(m?.key!==l||m.size!==g){const f=he(m?.box??new W,r,g,y),x=(f.min.x+f.max.x)*.5,d=(f.min.y+f.max.y)*.5,h=(f.min.z+f.max.z)*.5;s.set(c,m={key:l,size:g,coarse:y,box:f,cx:x,cy:d,cz:h,distSq:0})}o.union(m.box),y||this.fineBounds.union(m.box)}o.getBoundingSphere(i.boundingSphere),i.userData.hasFacetedVertices=a}selectLod(e,t,s){const{volume:n}=this;if(!this.lodEnabled||this.hasGlass||this.hasCpuOverflow||n.maxChunkLevel||this.fineBounds.isEmpty())return this.requestedLod=0,0;if(n.dirtyChunks.size||n.dirtyColorChunks.size)return 0;const i=this.surface.proxyReady(1),o=this.surface.proxyReady(2);if(!i&&!o)return 0;const a=t.elements,c=Math.hypot(a[0],a[1],a[2]),l=Math.hypot(a[4],a[5],a[6]),r=Math.hypot(a[8],a[9],a[10]),u=Math.max(c,l,r);if(!u)return 0;const y=Math.min(c,l,r),p=s?.getRenderTarget()?.viewport?.w??s?.getDrawingBufferSize(this.bufferSize).y;this.inverseWorld.copy(t).invert();let g=0;for(const h of e){this.eyeTemp.setFromMatrixPosition(h.matrixWorld).applyMatrix4(this.inverseWorld);const b=Math.max(.05,this.fineBounds.distanceToPoint(this.eyeTemp)*y),S=.5*((h.viewport?.w??p)||2145)*Math.abs(h.projectionMatrix.elements[5]),w=n.voxelSize*u*S;g=Math.max(g,h.isOrthographicCamera?w:w/b)}const m=this.lodPixelThreshold,f=m+.8,x=this.requestedLod,d=(h,b)=>x>=b?h<=f:h<m;return this.requestedLod=d(2*g,2)?2:d(g,1)?1:0,this.requestedLod===2&&o?2:this.requestedLod>=1&&i?1:0}cull(e,t,s){const{mesh:n,slotBounds:i,visibleEntries:o}=e,a=t.isArrayCamera?t.cameras:[t];this.lodLevel=this.previewKeys?0:this.selectLod(a,n.matrixWorld,s),o.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<a.length;l++){const r=a[l];this.clipMatrix.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(n.matrixWorld),(this.eyeFrusta[l]??=new J).setFromProjectionMatrix(this.clipMatrix,r.coordinateSystem,r.reversedDepth),this.eyeTemp.setFromMatrixPosition(r.matrixWorld),this.cameraPosition.add(this.eyeTemp)}a.length>1&&this.cameraPosition.multiplyScalar(1/a.length);let c=0;for(const[l,r]of i)r.coarse===this.lodLevel&&!this.previewKeys?.has(r.key)&&a.some((u,y)=>this.eyeFrusta[y].intersectsBox(r.box))&&(this.eyeTemp.set(r.cx,r.cy,r.cz).applyMatrix4(n.matrixWorld),r.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),r.slot=l,o.push(r),c+=e.tier.live.get(l).indexCount);e.renderedTriangles=c/3,o.length>1&&o.sort((l,r)=>l.distSq-r.distSq||l.slot-r.slot),this.compact(e,o)}compact(e,t){const{tier:s,compactedSlots:n,compactedRevision:i}=e;if(!(i===s.revision&&n.length===t.length&&t.every(({slot:o},a)=>o===n[a]))){this.surface.compactVisible(s,t)&&this.compactionRuns++,n.length=t.length;for(let o=0;o<t.length;o++)n[o]=t[o].slot;e.compactedRevision=s.revision}}retireRegistration(e){const t=()=>{for(const[s]of e.bindings)this.backend.get(s).buffer=st;e.geometry.dispose();for(const[s]of e.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(t,t)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)if(s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration),s.glassMeshes)for(const{mesh:n,registration:i}of s.glassMeshes.values())n.removeFromParent(),this.retireRegistration(i);const e=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>e.dispose(),()=>e.dispose())}}export{Pe as GpuClayMesh};
