import{e as ie,g as W,s as Te,V as re,ej as K,d as oe,a2 as ae,a as Ee,e3 as ze,B as Re,a3 as I,a0 as Le}from"./OrbitControls-CbWUI77J.js";import{V as Ie,t as V,ac as Ge,x as ce,r as _e,bD as je,D as H,o as le,ai as Oe,C as G}from"./GLTFLoader-CYEviTVi.js";import"./i18n-D-N06opl.js";const Ve=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
`,P=64,Y=24,me=28,ye=32,T=20,Fe=16,z=20**3,j=18**3*8,R=17**2,te=17**3,ge=z+32,xe=ge+16,be=xe+R*4,ve=Math.ceil(18**3/32),O=Math.ceil((be+ve*4)/16)*16,ee=1<<24,De=1<<25,we=P*4,Ce=P*te*4,$=b=>P*(O+(b?j:0))+we+Ce,qe=160*1024**2,ue=new WeakMap,We=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],Ne=H[0]|H[1]<<8|H[2]<<16,Ye=le[0]|le[1]<<8,q=new Array(27),_=new Uint32Array(324),Z=2,se=[],Xe=(b,e,t,s)=>`lod${s}:${_e(b,e,t)}`,E=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:te,maxIndices:16**3*3*6})]);function fe(b,e){return E.findIndex(t=>b<=t.maxVertices&&e<=t.maxIndices)}function Je(b,e,t,s,i=0){if(!b.maxChunkLevel)return i===0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++)if(!b.isLeaf(e+c,t+r,s+n,i))return!1;return!0}function Be(b,e,t,s,i){let n=0;for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++)for(let a=-1;a<=1;a++)q[n++]=b.getChunk(e+a,t+c,s+r,i)}function Se(b){_.fill(0);for(let e=0;e<17;e++)for(let t=0;t<17;t++){const s=b[e*17+t];if(!s)continue;const i=s|s<<1,n=e*18+t;_[n]|=i,_[n+1]|=i,_[n+18]|=i,_[n+19]|=i}return _}function Ke(b){if(!q.some(t=>t?.glass))return!1;const e=Se(b);for(let t=0;t<18;t++)for(let s=0;s<18;s++){let i=e[t*18+s];const n=(t+15>>4)*9+(s+15>>4)*3,r=V(0,s-1&15,t-1&15);for(;i;){const c=i&-i;i^=c;const a=31-Math.clz32(c);if(q[n+(a+15>>4)]?.glass?.[r+(a-1&15)])return!0}}return!1}function He(b,e,t,s,i,n,r,c,a,l){return Be(b,e,t,s,i),Me(n,r,c,a,l)}function Me(b,e,t,s,i,n=0){const r=Se(b);let c=!0,a=!1,l=0,o=0,u=-1;const m=i?.tier?.glass;s.fill(0);for(let p=0;p<18;p++){const f=p+15>>4;for(let d=0;d<18;d++){const h=p*18+d;let x=r[h];if(!x)continue;const y=f*9+(d+15>>4)*3,g=(p-1&15)<<8|(d-1&15)<<4,w=h*18;let B=0;for(;x;){const C=x&-x,v=31-Math.clz32(C);x^=C;let M=0,S=0;const A=(w+v)*2;if(n)et((v-1)*n,(d-1)*n,(p-1)*n,n,e,A),M=e[A],S=e[A+1];else{const k=q[y+(v+15>>4)];if(k){const L=g|v-1&15,F=L*3,J=L*2,ne=k.rgb[F]|k.rgb[F+1]<<8|k.rgb[F+2]<<16;S=k.mat[J]|k.mat[J+1]<<8|(k.flat?.[L]??0)<<16,m&&k.glass&&(S|=k.glass[L]<<24);const Ue=k.sdf[L]<0||ne!==Ne||S!==Ye;M=ne|(Ue?ee:0)}e[A]=M,e[A+1]=S}const U=S>>>16&255;U>=2&&(a=!0),c&&(u<0?u=U:U!==u&&(c=!1),M&ee&&(l?(M!==l||S!==o)&&(c=!1):(l=M,o=S),B|=C))}if(c&&B){const C=w>>>5,v=w&31;s[C]|=B<<v,v>14&&(s[C+1]|=B>>>32-v)}}}return t[0]=c?l|De:0,t[1]=c?o|Math.max(0,u)<<16:0,i&&(i.hasFacetedVertices=a),c}function $e(b,e,t,s,i,n){Be(b,e,t,s,i),n.fill(127);for(let r=-2;r<18;r++)for(let c=-2;c<18;c++){const a=(r+2)*400+(c+2)*20,l=((r>>4)+1)*9+((c>>4)+1)*3;for(const[o,u,m,p]of We){const f=q[l+o]?.sdf;if(!f)continue;const d=V(u,c&15,r&15);n.set(f.subarray(d,d+m),a+p)}}}function D(b){return Math.imul(b>>>7&16843009,16909320)>>>24}function N(b){return b-=b>>>1&1431655765,b=(b&858993459)+(b>>>2&858993459),Math.imul(b+(b>>>4)&252645135,16843009)>>>24}function Q(b,e,t,s,i=0,n=new Uint8Array(z),r=new Uint32Array(R),c=new Uint32Array(R)){return $e(b,e,t,s,i,n),ke(n,r,c)}function Ae(b,e,t,s,i,n){const r=i+2;for(let c=-1;c<=i;c++)for(let a=-1;a<=i;a++)for(let l=-1;l<=i;l++){const o=b.getChunk(e*i+l,t*i+a,s*i+c);n?o&&n(o.sdf,l,a,c):se[l+1+r*(a+1+r*(c+1))]=o}}function Ze(b,e,t,s,i,n=new Uint8Array(z),r=new Uint32Array(R),c=new Uint32Array(R)){const a=1<<i,l=a-1,o=16/a;return n.fill(Math.round(127/a)),Ae(b,e,t,s,a,(u,m,p,f)=>{const d=m*o,h=p*o,x=f*o,y=Math.max(d,-2),g=Math.min(d+o,18);for(let w=Math.max(x,-2);w<Math.min(x+o,18);w++)for(let B=Math.max(h,-2);B<Math.min(h+o,18);B++){const C=(w+2)*400+(B+2)*20+2;let v=V((y-d)*a,(B-h)*a,(w-x)*a);const M=l*16,S=l*256;for(let A=y;A<g;A++,v+=a){const U=u[v]+u[v+l]+u[v+M]+u[v+M+l]+u[v+S]+u[v+S+l]+u[v+S+M]+u[v+S+M+l],k=Math.round(U/(8*a));n[C+A]=U<0?Math.min(-1,k):k}}}),ke(n,r,c)}function Qe(b,e,t,s,i,n,r,c,a,l){const o=1<<i;Ae(b,e,t,s,o);const u=Me(n,r,c,a,l,o);return se.length=0,u}function et(b,e,t,s,i,n){const r=s+2,c=se[Math.floor(b/16)+1+r*(Math.floor(e/16)+1+r*(Math.floor(t/16)+1))];let a=0,l=0,o=0,u=0,m=0,p=0,f=0,d=0;if(c){const{sdf:h,rgb:x,mat:y,flat:g}=c,w=V(b&15,e&15,t&15),B=s-1;for(let C=0;C<8;C++){const v=w+B*((C&1)+((C&2)<<3)+((C&4)<<6));if(h[v]>=0)continue;a++,l+=x[v*3],o+=x[v*3+1],u+=x[v*3+2],m+=y[v*2],p+=y[v*2+1];const M=g?.[v]??0;f+=+(M===1),d+=+(M>=2)}}i[n]=a?ee|Math.round(l/a)|Math.round(o/a)<<8|Math.round(u/a)<<16:0,i[n+1]=a?Math.round(m/a)|Math.round(p/a)<<8|je(f,d,a)<<16:0}function ke(b,e,t){e.fill(0);const s=new Uint32Array(b.buffer,b.byteOffset,z/4);let i=0,n=131071;for(let a=0;a<17;a++)for(let l=0;l<17;l++){const o=(a+2)*100+(l+2)*5,u=(D(s[o])>>>2|D(s[o+1])<<2|D(s[o+2])<<6|D(s[o+3])<<10|D(s[o+4])<<14)&131071;t[a*17+l]=u,i|=u,n&=u}if(!i||n===131071)return{vertexCount:0,edgeCount:0};let r=0;for(let a=0;a<16;a++)for(let l=0;l<16;l++){const o=a*17+l,u=t[o],m=(u^u>>>1)&65535,p=(u^t[o+1])&65535,f=(u^t[o+17])&65535;r+=N(m)+N(p)+N(f);const d=m<<1,h=p|p<<1,x=f|f<<1;e[o]|=d,e[o+1]|=d|h,e[o+17]|=d|x,e[o+18]|=d|h|x}let c=0;for(const a of e)c+=N(a);return{vertexCount:c,edgeCount:r}}class X{static async create(e,t={}){const s=t.materials===!0;return new X(e,await this.compile(e,s),s,t)}static async compile(e,t){const s=e.createShaderModule({code:Ve}),i=(await s.getCompilationInfo()).messages.filter(y=>y.type==="error");if(i.length)throw new Error(i.map(({lineNum:y,message:g})=>[y,g].join(" ")).join(`
`));const n=e.createBindGroupLayout({entries:Array.from({length:t?7:5},(y,g)=>({binding:g,visibility:GPUShaderStage.COMPUTE,buffer:{type:g===0||g===5?"read-only-storage":"storage"}}))}),r=e.createPipelineLayout({bindGroupLayouts:[n]}),c=e.createBindGroupLayout({entries:[3,7,8].map(y=>({binding:y,visibility:GPUShaderStage.COMPUTE,buffer:{type:y===7?"read-only-storage":"storage"}}))}),a=e.createPipelineLayout({bindGroupLayouts:[c]}),l=(y,g)=>e.createComputePipelineAsync({layout:g,compute:{module:s,entryPoint:y}}),[o,u,m]=await Promise.all([l(t?"materialCells":"cells",r),l("edges",r),l("compactIndices",a)]),p={layout:r,compute:{module:s,entryPoint:"materialCells",constants:{GLASS:1}}};let f,d;return{layout:n,cells:o,edges:u,compactLayout:c,compactIndices:m,compileGlassCells:()=>f??=e.createComputePipeline(p),prewarmGlassCells:()=>f??(d??=e.createComputePipelineAsync(p).then(y=>f??=y).finally(()=>{d=null}))}}constructor(e,t,s,i={}){this.device=e,Object.assign(this,t),this.colors=s,this.compact=i.compact===!0;const n=ue.get(e),r=i.budgetBytes??n?.limit??qe;if(!Number.isSafeInteger(r)||r<0||n?.bytes>0&&n.limit!==r)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=n??{bytes:0,limit:r},this.budget.limit=r,ue.set(e,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||i.lodEnabled===!0,this.proxyLevels=Array.from({length:Z+1},()=>({dirty:new Map,blocked:new Map,meshes:0})),this.proxyBudget=1/0,this.adaptive=!1,this.tiers=(s&&this.compact?[...E,...E]:E).map((c,a)=>({...c,glass:a>=E.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[c.maxVertices*Y,c.maxIndices*2,T,...s?[c.maxVertices*(a>=E.length?ye:me)]:[]]})),this.scan=Array.from({length:P+1},()=>({field:new Uint8Array(z),cellRows:new Uint32Array(R)})),this.signRows=new Uint32Array(R),this.jobUpload=new ArrayBuffer(P*O),this.materialUpload=s?new ArrayBuffer(P*j):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}planGrowth(e,t){const s=[];let i=this.scratch?0:$(this.colors);const{maxBufferSize:n,maxStorageBufferBindingSize:r}=this.device.limits,c=Math.min(n,r);for(const[a,l]of this.tiers.entries()){if(!e[a])continue;const o=Math.max(l.capacity,2**Math.ceil(Math.log2(e[a]))),u=o>l.capacity?l.slotSizes.map(x=>x*o):[],m=u.reduce((x,y)=>x+y,0),p=this.compact&&!l.glass,f=p&&t[a]*4>(l.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(t[a])):0,d=p&&o>l.capacity?o*Fe:0,h=p&&!l.mergedDraw?T:0;if(!(!m&&!f)){if(f>c||d>c||u.some(x=>x>c))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");s.push({tier:l,capacity:o,sizes:u,bytes:m,indexBytes:f,jobBytes:d,drawBytes:h}),i+=m+f+d+h}}if(this.budget.bytes+i>this.budget.limit)throw new RangeError("GPU Clay mesh byte budget exceeded");return s}createScratch(){const e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,t=i=>this.device.createBuffer({size:i,usage:e});this.scratch={jobs:t(P*O),lookup:t(we+Ce),materials:this.colors?t(P*j):null};const s=$(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(e,{tier:t,capacity:s,sizes:i,bytes:n}){const r=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,c=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],a=i.map((y,g)=>this.device.createBuffer({size:y,usage:r|c[g]})),[l,o,u,m]=a,{jobs:p,lookup:f,materials:d}=this.scratch,h=[p,f,l,o,u,...this.colors?[d,m]:[]],x=this.device.createBindGroup({layout:this.layout,entries:h.map((y,g)=>({binding:g,resource:{buffer:y}}))});if(t.buffers){for(const[y,g]of t.buffers.entries())e.copyBufferToBuffer(g,0,a[y],0,g.size);this.retired.push({buffers:t.buffers,bytes:t.bytes})}this.allocatedBytes+=n-(t.bytes??0),this.budget.bytes+=n,Object.assign(t,{capacity:s,buffers:a,binding:x,bytes:n})}growCompaction({tier:e,indexBytes:t,jobBytes:s,drawBytes:i}){const n=(r,c,a)=>{if(!c)return;const l=e[r];e[r]=this.device.createBuffer({label:`Clay ${e.name} ${r}`,size:c,usage:a}),this.allocatedBytes+=c-(l?.size??0),this.budget.bytes+=c,l&&this.retired.push({buffers:[l],bytes:l.size})};n("mergedIndices",t,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC),n("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),n("mergedDraw",i,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(e.visibleUpload=new Uint32Array(s/4)),e.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,e.buffers[1]],[7,e.visibleJobs],[8,e.mergedIndices]].map(([r,c])=>({binding:r,resource:{buffer:c}}))})}async prewarm(){if(this.scratch)return;const{device:e,tiers:t}=this,s=E.length,i=!!t[s];i&&(this.glassCells=await this.prewarmGlassCells());const n=[8,2,0],r=t.map((y,g)=>n[g%E.length]),c=t.map((y,g)=>y.maxIndices*r[g]),a=this.planGrowth(r,c),l=new Ie,o=l.ensureChunk(0,0,0);for(let y=2;y<14;y++)for(let g=2;g<14;g++)for(let w=2;w<14;w++)o.sdf[V(w,g,y)]=Math.round((Math.hypot(w-8,g-8,y-8)-4.5)*16);const{vertexCount:u,edgeCount:m}=Q(l,0,0,0),p={key:o.key,coords:[0,0,0],level:0,tier:t[0],tierIndex:0,vertexCount:u,indexCount:m*6},f=t.map(()=>[]);f[0].push({record:p});const d=[p];if(i){const y=l.ensureChunk(2,0,0);y.sdf.set(o.sdf),y.setGlass(V(8,4,8),Ge);const g={...p,key:y.key,coords:[2,0,0],tier:t[s],tierIndex:s};f[s].push({record:g}),d.push(g)}const h=e.createCommandEncoder();this.commitJobs(l,h,f,[],f.map(y=>y[0]?.record.indexCount??0),a),e.queue.submit([h.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(p.tier,[p]);for(const y of f)y.length=0;const x=e.createCommandEncoder();this.commitJobs(l,x,f,d,t.map(()=>0)),e.queue.submit([x.finish()]),this.compact&&this.compactVisible(p.tier,[])}rebuild(e,t,s){const i=this.tiers.map(f=>f.live.size),n=this.tiers.map(f=>f.indexCount),r=e.dirtyColorChunks.size?new Set([...e.dirtyChunks,...e.dirtyColorChunks]):e.dirtyChunks,c=[];this.trackProxies&&this.invalidateProxies(e,r,c);for(const{tierIndex:f,indexCount:d}of c)i[f]--,n[f]-=d;const a=[];let l=!1;if(this.colors&&this.compact){for(const f of e.chunks.values())if(f.glass){l=!0;break}}const o=this.tiers.map(()=>[]);let u=0;for(const f of r){const[d,h,x,y=0]=ce(f),g=this.slots.get(f),w=this.scan[Math.min(u,P)];let B=0,C=0;if(Je(e,d,h,x,y)){if(a.push(f),!this.colors&&!e.dirtyChunks.has(f))continue;(e.chunks.has(f)||(y===0?e.canMeshUniformAirChunk(d,h,x):e.getChunk(d+1,h,x,y)||e.getChunk(d,h+1,x,y)||e.getChunk(d,h,x+1,y)))&&({vertexCount:B,edgeCount:C}=Q(e,d,h,x,y,w.field,w.cellRows,this.signRows))}else e.isLeaf(d,h,x,y)||a.push(f);const v=C*6,M=C&&l&&Ke(w.cellRows),S=C?fe(B,v)+(M?E.length:0):-1,A=this.tiers[S];g&&g.tier!==A&&(c.push(g),i[g.tierIndex]--,n[g.tierIndex]-=g.indexCount),A&&(g?.tier!==A&&i[S]++,n[S]+=v-(g?.tier===A?g.indexCount:0),o[S].push({record:{key:f,coords:[d,h,x],level:y,tier:A,tierIndex:S,vertexCount:B,indexCount:v},cache:u<P?w:null}),u++)}let m;if(u)try{m=this.planGrowth(i,n)}catch(f){if(!(f instanceof RangeError)||!this.proxySlots.size)throw f;const d=new Set(c);for(const h of this.proxySlots.values())d.has(h)||(c.push(h),i[h.tierIndex]--,n[h.tierIndex]-=h.indexCount,this.proxyLevels[h.coarse].dirty.set(h.key,h.coords));m=this.planGrowth(i,n)}const p=this.commitJobs(e,t,o,c,n,m,s);for(const f of a)e.dirtyChunks.delete(f),e.clearDirtyColor(f);return{updates:u,...p,bytes:u*O+p.materialBytesUploaded,gpuKeys:a}}invalidateProxies(e,t,s){if(e.maxChunkLevel){for(const n of this.proxyLevels)n.dirty.clear(),n.blocked.clear();for(const n of this.proxySlots.values())s.push(n);this.adaptive=!0;return}if(this.adaptive)for(const{coords:n}of this.slots.values())this.dirtyProxyNeighbors(n);this.adaptive=!1,this.retryBlockedProxies();const i=this.proxySlots.size?new Set:null;for(const n of t)this.dirtyProxyNeighbors(ce(n),i);if(i)for(const n of i)s.push(this.proxySlots.get(n))}dirtyProxyNeighbors([e,t,s,i=0],n){const r=1<<i,c=Math.floor(e/r),a=Math.floor(t/r),l=Math.floor(s/r);for(let o=1;o<=Z;o++){const u=1<<o,m=2*u/16,p=this.proxyLevels[o].dirty,f=Math.floor((c-m)/u),d=Math.floor((c+1+m)/u),h=Math.floor((a-m)/u),x=Math.floor((a+1+m)/u),y=Math.floor((l-m)/u),g=Math.floor((l+1+m)/u);for(let w=y;w<=g;w++)for(let B=h;B<=x;B++)for(let C=f;C<=d;C++){const v=Xe(C,B,w,o);p.has(v)||p.set(v,[C,B,w]),n&&this.proxySlots.has(v)&&n.add(v)}}}retryBlockedProxies(){for(const{dirty:e,blocked:t}of this.proxyLevels){for(const[s,i]of t)e.set(s,i);t.clear()}}hasProxyWork(e){return e.strokeActive||e.maxChunkLevel||e.dirtyChunks.size||e.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:t,blocked:s})=>t.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(e){const{dirty:t,blocked:s,meshes:i}=this.proxyLevels[e];return i>0&&!t.size&&!s.size}updateProxies(e,t,s=4,i=1/0){if(!this.trackProxies||!this.hasProxyWork(e))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const n=this.tiers.map(u=>u.live.size),r=this.tiers.map(u=>u.indexCount),c=this.tiers.map(()=>[]);let a,l=0,o=0;for(let u=1;u<=Z;u++){const{dirty:m,blocked:p}=this.proxyLevels[u];for(const[f,d]of m){if(l>=Math.min(s,P)||l&&performance.now()>=i)break;l++,m.delete(f);const h=this.scan[o],{vertexCount:x,edgeCount:y}=Ze(e,...d,u,h.field,h.cellRows,this.signRows);if(!y)continue;const g=y*6,w=fe(x,g);n[w]++,r[w]+=g;try{a=this.planGrowth(n,r)}catch(B){if(!(B instanceof RangeError))throw B;n[w]--,r[w]-=g,p.set(f,d);continue}c[w].push({record:{key:f,coords:d,level:0,coarse:u,tier:this.tiers[w],tierIndex:w,vertexCount:x,indexCount:g},cache:h}),o++}}return o&&this.commitJobs(e,t,c,[],r,a),this.proxyBudget=this.budget.bytes,o}commitJobs(e,t,s,i,n,r,c){if(r?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const o of r)o.bytes&&this.growTier(t,o),this.compact&&!o.tier.glass&&this.growCompaction(o)}finally{this.device.popErrorScope().then(o=>{o&&(this.failure=o)},o=>{this.failure=o})}}for(const o of i){const{key:u,tier:m,slot:p,indexCount:f,coarse:d}=o;d?(this.proxySlots.delete(u),this.proxyLevels[d].meshes--):(this.slots.delete(u),this.triangles-=f/3),m.live.delete(p),m.free.push(p),m.revision++,t.clearBuffer(m.buffers[2],p*T,T)}const a=s.reduce((o,u)=>o+Math.ceil(u.length/P),0);let l=0;for(const[o,u]of s.entries()){const m=this.tiers[o];m.indexCount=n[o],u.length&&m.revision++;for(const{record:p}of u){const{coarse:f,key:d}=p,h=f?this.proxySlots:this.slots,x=h.get(d),y=x?.slot??m.free.pop()??m.nextSlot++;p.slot=y,h.set(d,p),m.live.set(y,p),f?this.proxyLevels[f].meshes++:this.triangles+=(p.indexCount-(x?.indexCount??0))/3}for(let p=0;p<u.length;p+=P)l+=this.dispatch(e,t,m,u,p,a>1,c)}return{batches:a,materialBytesUploaded:l}}compactVisible(e,t){const{visibleUpload:s,maxIndices:i,maxVertices:n,live:r,mergedDraw:c}=e;let a=0,l=0,o=0;for(const{slot:f}of t){const{indexCount:d}=r.get(f);s[o++]=f*(i/2),s[o++]=a,s[o++]=d,s[o++]=f*n,a+=d,l=Math.max(l,d)}const{queue:u}=this.device;if(this.mergedCommand[0]=a,u.writeBuffer(c,0,this.mergedCommand),!a)return!1;u.writeBuffer(e.visibleJobs,0,s,0,o);const m=this.device.createCommandEncoder(),p=m.beginComputePass({label:"Clay compact indices"});return p.setPipeline(this.compactIndices),p.setBindGroup(0,e.compactionBinding),p.dispatchWorkgroups(Math.ceil(l/128),t.length),p.end(),u.submit([m.finish()]),!0}dispatch(e,t,s,i,n,r,c){const a=Math.min(P,i.length-n),l=a*O,o=this.jobUpload,u=this.materialUpload;let m=0;for(let h=0;h<a;h++){const{record:x,cache:y}=i[n+h],{coords:g,level:w,coarse:B,slot:C}=x,v=h*O,M=new Uint8Array(o,v,z),S=new Uint32Array(o,v+xe,R);y?(M.set(y.field),S.set(y.cellRows)):Q(e,...g,w,M,S,this.signRows);const A=B?1<<B:1,U=(A-1)/(2*A);if(new Float32Array(o,v+z,4).set([g[0]*16+U,g[1]*16+U,g[2]*16+U,e.levelVoxelSize(w)*A]),new Uint32Array(o,v+z+16,4).set([C*s.maxVertices,C*s.maxIndices,C,s.maxVertices]),this.colors){const k=new Uint32Array(o,v+ge,4),L=new Uint32Array(o,v+be,ve),F=new Uint32Array(u,m*j,j/4);k[2]=m,(B?Qe:He)(e,...g,B||w,S,F,k,L,x)||m++}}const p=m*j,f=this.scratch;if(r){const h=this.device.createBuffer({size:l+p,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});this.retired.push({buffers:[h],bytes:0});const x=new Uint8Array(h.getMappedRange());x.set(new Uint8Array(o,0,l)),p&&x.set(new Uint8Array(u,0,p),l),h.unmap(),t.copyBufferToBuffer(h,0,f.jobs,0,l),p&&t.copyBufferToBuffer(h,l,f.materials,0,p)}else this.device.queue.writeBuffer(f.jobs,0,o,0,l),p&&this.device.queue.writeBuffer(f.materials,0,u,0,p);t.clearBuffer(f.lookup,0,a*4);const d=t.beginComputePass({timestampWrites:c?.pair("compute")});return d.setBindGroup(0,s.binding),d.setPipeline(s.glass?this.glassCells??=this.compileGlassCells():this.cells),d.dispatchWorkgroups(Math.ceil(te/64),a),d.setPipeline(this.edges),d.dispatchWorkgroups(16**3/64,a),d.end(),p}drawAll(e){for(const t of this.tiers){if(!t.live.size)continue;const[s,i,n]=t.buffers;e.setVertexBuffer(0,s),e.setIndexBuffer(i,"uint16");for(const[r,c]of t.live)c.coarse||e.drawIndexedIndirect(n,r*T)}}async read(e){const t=this.slots.get(e)??this.proxySlots.get(e);if(!t)return null;const{tier:s,slot:i,vertexCount:n,indexCount:r}=t,{device:c}=this,[a,l,o]=s.buffers,u=n*Y,m=r*2,p=u+m,f=c.createBuffer({size:p+T,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const d=c.createCommandEncoder();d.copyBufferToBuffer(a,i*s.slotSizes[0],f,0,u),d.copyBufferToBuffer(l,i*s.slotSizes[1],f,u,m),d.copyBufferToBuffer(o,i*T,f,p,T),c.queue.submit([d.finish()]),await f.mapAsync(GPUMapMode.READ);const h=f.getMappedRange().slice(0),x=new Uint32Array(h,p,1)[0];return{vertices:new Float32Array(h,0,u/4),vertexStride:Y/4,indices:new Uint16Array(h,u,x)}}finally{f.destroy()}}async countTriangles(){const e=this.tiers.filter(n=>n.live.size).map(n=>({commands:n.buffers[2],slots:[...n.live.values()].filter(r=>!r.coarse).map(r=>r.slot)}));if(!e.length)return 0;const t=this.device,s=e.reduce((n,{commands:r})=>n+r.size,0),i=t.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const n=t.createCommandEncoder();let r=0;for(const{commands:l}of e)n.copyBufferToBuffer(l,0,i,r,l.size),r+=l.size;t.queue.submit([n.finish()]),await i.mapAsync(GPUMapMode.READ);const c=new Uint32Array(i.getMappedRange());let a=0;r=0;for(const{commands:l,slots:o}of e){for(const u of o)a+=c[(r+u*T)/4]/3;r+=l.size}return a}finally{i.destroy()}}afterSubmit(){if(!this.retired.length)return;const e=this.retired.splice(0),t=()=>this.release(e);this.device.queue.onSubmittedWorkDone().then(t,t)}release(e){for(const{buffers:t,bytes:s}of e){for(const i of t)i.destroy();this.budget.bytes-=s}}dispose(){const e=this.retired.splice(0);for(const t of this.tiers){t.buffers&&e.push({buffers:t.buffers,bytes:t.bytes});const s=[t.mergedIndices,t.mergedDraw,t.visibleJobs].filter(Boolean);s.length&&e.push({buffers:s,bytes:s.reduce((i,n)=>i+n.size,0)}),t.buffers=null,t.binding=null,t.mergedIndices=t.mergedDraw=t.visibleJobs=t.compactionBinding=t.visibleUpload=null,t.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:t,blocked:s}of this.proxyLevels)t.clear(),s.clear();this.triangles=0,this.scratch&&e.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:$(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(e)}}const de=new WeakMap,tt="Clay WebGPU surface",st={destroy(){}};function he(b,[e,t,s],i,n=0){const r=n?(1-1/(1<<n))*.5:0;return b.min.set(e*G+r-1,t*G+r-1,s*G+r-1).multiplyScalar(i),b.max.set((e+1)*G+r,(t+1)*G+r,(s+1)*G+r).multiplyScalar(i),b}function pe(b,{buffers:[e,t,s,i],mergedIndices:n,mergedDraw:r},c){const a=c!==void 0,l=Y/4,o=(a?ye:me)/4,u=new ae(new Float32Array(l*3),l),m=new ae(new Float32Array(o*3),o),p=new Ee(a?new Uint16Array(3):new Uint32Array(3),1),f=new ze(new Uint32Array(5),1),d=[[u,e],[m,i],[p,a?t:n],[f,a?s:r]];for(const[x,y]of d)b.get(x).buffer=y;const h=new Re;return h.setAttribute("position",new I(u,3,0)),h.setAttribute("normal",new I(u,3,3)),h.setAttribute("color",new I(m,3,0)),h.setAttribute("aRoughMetal",new I(m,2,3)),h.setAttribute("aFlatness",new I(m,2,5)),a&&h.setAttribute("aTranslucency",new I(m,1,7)),h.setIndex(p),h.setIndirect(f,a?c*T:0),h.boundingSphere=new Le,{geometry:h,bindings:d}}class Pe{static async create(e,t,s){const{device:i}=e;let n=de.get(i);n||(n=X.compile(i,!0),de.set(i,n));const r=new X(i,await n,!0,{...s,compact:!0});return new Pe(e,t,r,s)}constructor(e,t,s,{lodEnabled:i=!0,lodPixelThreshold:n=2.6}={}){this.backend=e,this.device=e.device,this.material=t,this.surface=s,this.renderTiers=s.tiers.map(r=>({tier:r,slotBounds:new Map,glassMeshes:r.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=i,this.lodPixelThreshold=n,this.lodLevel=0,this.requestedLod=0,this.compactionRuns=0,this.clipMatrix=new ie,this.inverseWorld=new ie,this.fineBounds=new W,this.bufferSize=new Te,this.cameraPosition=new re,this.eyeTemp=new re,this.eyeFrusta=[new K,new K]}get mesh(){return this.renderTiers.find(e=>e.mesh?.visible)?.mesh??this.renderTiers.find(e=>e.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(e){this._previewKeys=e;for(const{glassMeshes:t}of this.renderTiers)if(t)for(const{key:s,mesh:i}of t.values())i.visible=!e?.has(s)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((e,t)=>e+t.renderedTriangles,0)}get failure(){return this.surface.failure}async prewarm(e,t){await this.surface.prewarm(),this.volume=e,this.group=t,this.syncTiers()}*fineChunksInRegion(e){for(const{tier:t,slotBounds:s}of this.renderTiers)for(const[i,{box:n,coarse:r}]of s)!r&&e(n)&&(yield t.live.get(i))}*raycastChunks(e){for(const t of this.fineChunksInRegion(s=>e.intersectsBox(s)))this.previewKeys?.has(t.key)||(yield t)}update(e,t){if(this.volume=e,this.group=t,!e.dirtyChunks.size&&!e.dirtyColorChunks.size)return[];const{device:s}=this,i=s.createCommandEncoder(),{gpuKeys:n}=this.surface.rebuild(e,i);return s.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers(),n}hasLodWork(e){return this.lodEnabled&&!this.hasGlass&&this.surface.hasProxyWork(e)}updateProxies(e,t=4,s=1/0){if(e!==this.volume||!this.hasLodWork(e))return 0;const i=this.device.createCommandEncoder(),n=this.surface.updateProxies(e,i,t,performance.now()+s);return n&&(this.device.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers()),n}flushLodProxies(e){if(e!==this.volume)return 0;let t=0;for(;this.hasLodWork(e);)t+=this.updateProxies(e,P);return t}syncTiers(){this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const e of this.renderTiers){const{tier:t}=e;if(t.buffers){if(t.glass){this.hasGlass||=t.live.size>0,this.syncGlassTier(e);continue}(e.buffers!==t.buffers||e.mergedIndices!==t.mergedIndices)&&this.registerTier(e,this.group),e.mesh.visible=t.live.size>0,this.updateBounds(e,this.volume),e.mesh.visible||(e.renderedTriangles=0,this.compact(e,[]))}}}syncGlassTier({tier:e,glassMeshes:t,slotBounds:s}){for(const[i,n]of t)(n.buffers!==e.buffers||e.live.get(i)?.key!==n.key)&&(n.mesh.removeFromParent(),this.retireRegistration(n.registration),t.delete(i),s.delete(i));for(const[i,n]of e.live){let r=t.get(i);if(!r){const o=pe(this.backend,e,i),u=new oe(o.geometry,this.material.getGlassVariant());u.name="Clay WebGPU glass",u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u.matrixWorld=this.group.matrixWorld,u.raycast=()=>{},Oe(u),r={key:n.key,mesh:u,registration:o,buffers:e.buffers},t.set(i,r),this.group.add(u)}const{mesh:c}=r,{geometry:a}=c,l=he(a.boundingBox??=new W,n.coords,this.volume.levelVoxelSize(n.level));l.getBoundingSphere(a.boundingSphere),a.userData.hasFacetedVertices=n.hasFacetedVertices,c.visible=!this.previewKeys?.has(n.key),s.set(i,{box:l,coarse:0})}}registerTier(e,t){const{tier:s,registration:i}=e;e.mesh?.removeFromParent(),e.buffers=s.buffers,e.mergedIndices=s.mergedIndices,e.registration=pe(this.backend,s);const n=e.mesh=new oe(e.registration.geometry,this.material);n.name=tt,n.userData.clayTier=s.name,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld=t.matrixWorld,n.raycast=()=>{},n.onBeforeRender=(r,c,a)=>this.cull(e,a,r),t.add(n),i&&this.retireRegistration(i)}updateBounds({tier:e,registration:t,slotBounds:s},i){const{geometry:n}=t,r=(n.boundingBox??=new W).makeEmpty();let c=!1;for(const a of s.keys())e.live.has(a)||s.delete(a);for(const[a,{key:l,coords:o,level:u,coarse:m=0,hasFacetedVertices:p}]of e.live){c||=p===!0;const f=i.levelVoxelSize(u)*(1<<m);let d=s.get(a);if(d?.key!==l||d.size!==f){const h=he(d?.box??new W,o,f,m),x=(h.min.x+h.max.x)*.5,y=(h.min.y+h.max.y)*.5,g=(h.min.z+h.max.z)*.5;s.set(a,d={key:l,size:f,coarse:m,box:h,cx:x,cy:y,cz:g,distSq:0})}r.union(d.box),m||this.fineBounds.union(d.box)}r.getBoundingSphere(n.boundingSphere),n.userData.hasFacetedVertices=c}selectLod(e,t,s){const{volume:i}=this;if(!this.lodEnabled||this.hasGlass||i.maxChunkLevel||this.fineBounds.isEmpty())return this.requestedLod=0,0;if(i.dirtyChunks.size||i.dirtyColorChunks.size)return 0;const n=this.surface.proxyReady(1),r=this.surface.proxyReady(2);if(!n&&!r)return 0;const c=t.elements,a=Math.hypot(c[0],c[1],c[2]),l=Math.hypot(c[4],c[5],c[6]),o=Math.hypot(c[8],c[9],c[10]),u=Math.max(a,l,o);if(!u)return 0;const m=Math.min(a,l,o),p=s?.getRenderTarget()?.viewport?.w??s?.getDrawingBufferSize(this.bufferSize).y;this.inverseWorld.copy(t).invert();let f=0;for(const g of e){this.eyeTemp.setFromMatrixPosition(g.matrixWorld).applyMatrix4(this.inverseWorld);const w=Math.max(.05,this.fineBounds.distanceToPoint(this.eyeTemp)*m),C=.5*((g.viewport?.w??p)||2145)*Math.abs(g.projectionMatrix.elements[5]),v=i.voxelSize*u*C;f=Math.max(f,g.isOrthographicCamera?v:v/w)}const d=this.lodPixelThreshold,h=d+.8,x=this.requestedLod,y=(g,w)=>x>=w?g<=h:g<d;return this.requestedLod=y(2*f,2)?2:y(f,1)?1:0,this.requestedLod===2&&r?2:this.requestedLod>=1&&n?1:0}cull(e,t,s){const{mesh:i,slotBounds:n,visibleEntries:r}=e,c=t.isArrayCamera?t.cameras:[t];this.lodLevel=this.previewKeys?0:this.selectLod(c,i.matrixWorld,s),r.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<c.length;l++){const o=c[l];this.clipMatrix.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(i.matrixWorld),(this.eyeFrusta[l]??=new K).setFromProjectionMatrix(this.clipMatrix,o.coordinateSystem,o.reversedDepth),this.eyeTemp.setFromMatrixPosition(o.matrixWorld),this.cameraPosition.add(this.eyeTemp)}c.length>1&&this.cameraPosition.multiplyScalar(1/c.length);let a=0;for(const[l,o]of n)o.coarse===this.lodLevel&&!this.previewKeys?.has(o.key)&&c.some((u,m)=>this.eyeFrusta[m].intersectsBox(o.box))&&(this.eyeTemp.set(o.cx,o.cy,o.cz).applyMatrix4(i.matrixWorld),o.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),o.slot=l,r.push(o),a+=e.tier.live.get(l).indexCount);e.renderedTriangles=a/3,r.length>1&&r.sort((l,o)=>l.distSq-o.distSq||l.slot-o.slot),this.compact(e,r)}compact(e,t){const{tier:s,compactedSlots:i,compactedRevision:n}=e;if(!(n===s.revision&&i.length===t.length&&t.every(({slot:r},c)=>r===i[c]))){this.surface.compactVisible(s,t)&&this.compactionRuns++,i.length=t.length;for(let r=0;r<t.length;r++)i[r]=t[r].slot;e.compactedRevision=s.revision}}retireRegistration(e){const t=()=>{for(const[s]of e.bindings)this.backend.get(s).buffer=st;e.geometry.dispose();for(const[s]of e.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(t,t)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)if(s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration),s.glassMeshes)for(const{mesh:i,registration:n}of s.glassMeshes.values())i.removeFromParent(),this.retireRegistration(n);const e=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>e.dispose(),()=>e.dispose())}}export{Pe as GpuClayMesh};
