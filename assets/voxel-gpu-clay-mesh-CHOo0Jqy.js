import{e as ne,g as V,s as Te,V as ie,ei as J,d as re,a3 as oe,a as ze,e2 as Ee,B as Re,a4 as _,a1 as Le}from"./OrbitControls-Od6AkatG.js";import{w as ae,q as _e,r as X,bu as Ie,D as H,n as ce,aa as Ge,C as I}from"./GLTFLoader-C2SH1Q78.js";import"./i18n-CnMFuwT8.js";const je=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
    if (GLASS) { translucency += w * f32(pair.y >> 24u); }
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
    appearance[base + 7u] = translucency / (max(weight, 1e-8) * MAX_TRANSLUCENCY);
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
`,P=64,N=24,me=28,ye=32,T=20,Fe=16,z=20**3,j=18**3*8,E=17**2,ee=17**3,ge=z+32,xe=ge+16,be=xe+E*4,ve=Math.ceil(18**3/32),F=Math.ceil((be+ve*4)/16)*16,Q=1<<24,Oe=1<<25,we=P*4,Ce=P*ee*4,$=g=>P*(F+(g?j:0))+we+Ce,qe=160*1024**2,le=new WeakMap,De=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],Ve=H[0]|H[1]<<8|H[2]<<16,We=ce[0]|ce[1]<<8,D=new Array(27),G=new Uint32Array(324),Z=2,te=[],Ne=(g,e,t,s)=>`lod${s}:${_e(g,e,t)}`,L=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:ee,maxIndices:16**3*3*6})]);function fe(g,e){return L.findIndex(t=>g<=t.maxVertices&&e<=t.maxIndices)}function Ye(g,e,t,s,i=0){if(!g.maxChunkLevel)return i===0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++)if(!g.isLeaf(e+c,t+r,s+n,i))return!1;return!0}function Be(g,e,t,s,i){let n=0;for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++)for(let a=-1;a<=1;a++)D[n++]=g.getChunk(e+a,t+c,s+r,i)}function Se(g){G.fill(0);for(let e=0;e<17;e++)for(let t=0;t<17;t++){const s=g[e*17+t];if(!s)continue;const i=s|s<<1,n=e*18+t;G[n]|=i,G[n+1]|=i,G[n+18]|=i,G[n+19]|=i}return G}function Xe(g){if(!D.some(t=>t?.glass))return!1;const e=Se(g);for(let t=0;t<18;t++)for(let s=0;s<18;s++){let i=e[t*18+s];const n=(t+15>>4)*9+(s+15>>4)*3,r=X(0,s-1&15,t-1&15);for(;i;){const c=i&-i;i^=c;const a=31-Math.clz32(c);if(D[n+(a+15>>4)]?.glass?.[r+(a-1&15)])return!0}}return!1}function Ke(g,e,t,s,i,n,r,c,a,l){return Be(g,e,t,s,i),Me(n,r,c,a,l)}function Me(g,e,t,s,i,n=0){const r=Se(g);let c=!0,a=!1,l=0,o=0,f=-1;const p=i?.tier?.glass;s.fill(0);for(let m=0;m<18;m++){const u=m+15>>4;for(let d=0;d<18;d++){const h=m*18+d;let y=r[h];if(!y)continue;const v=u*9+(d+15>>4)*3,x=(m-1&15)<<8|(d-1&15)<<4,w=h*18;let B=0;for(;y;){const C=y&-y,b=31-Math.clz32(C);y^=C;let M=0,S=0;const A=(w+b)*2;if(n)Ze((b-1)*n,(d-1)*n,(m-1)*n,n,e,A),M=e[A],S=e[A+1];else{const k=D[v+(b+15>>4)];if(k){const R=x|b-1&15,O=R*3,K=R*2,se=k.rgb[O]|k.rgb[O+1]<<8|k.rgb[O+2]<<16;S=k.mat[K]|k.mat[K+1]<<8|(k.flat?.[R]??0)<<16,p&&k.glass&&(S|=k.glass[R]<<24);const Ue=k.sdf[R]<0||se!==Ve||S!==We;M=se|(Ue?Q:0)}e[A]=M,e[A+1]=S}const U=S>>>16&255;U>=2&&(a=!0),c&&(f<0?f=U:U!==f&&(c=!1),M&Q&&(l?(M!==l||S!==o)&&(c=!1):(l=M,o=S),B|=C))}if(c&&B){const C=w>>>5,b=w&31;s[C]|=B<<b,b>14&&(s[C+1]|=B>>>32-b)}}}return t[0]=c?l|Oe:0,t[1]=c?o|Math.max(0,f)<<16:0,i&&(i.hasFacetedVertices=a),c}function Je(g,e,t,s,i,n){Be(g,e,t,s,i),n.fill(127);for(let r=-2;r<18;r++)for(let c=-2;c<18;c++){const a=(r+2)*400+(c+2)*20,l=((r>>4)+1)*9+((c>>4)+1)*3;for(const[o,f,p,m]of De){const u=D[l+o]?.sdf;if(!u)continue;const d=X(f,c&15,r&15);n.set(u.subarray(d,d+p),a+m)}}}function q(g){return Math.imul(g>>>7&16843009,16909320)>>>24}function W(g){return g-=g>>>1&1431655765,g=(g&858993459)+(g>>>2&858993459),Math.imul(g+(g>>>4)&252645135,16843009)>>>24}function ue(g,e,t,s,i=0,n=new Uint8Array(z),r=new Uint32Array(E),c=new Uint32Array(E)){return Je(g,e,t,s,i,n),ke(n,r,c)}function Ae(g,e,t,s,i,n){const r=i+2;for(let c=-1;c<=i;c++)for(let a=-1;a<=i;a++)for(let l=-1;l<=i;l++){const o=g.getChunk(e*i+l,t*i+a,s*i+c);n?o&&n(o.sdf,l,a,c):te[l+1+r*(a+1+r*(c+1))]=o}}function He(g,e,t,s,i,n=new Uint8Array(z),r=new Uint32Array(E),c=new Uint32Array(E)){const a=1<<i,l=a-1,o=16/a;return n.fill(Math.round(127/a)),Ae(g,e,t,s,a,(f,p,m,u)=>{const d=p*o,h=m*o,y=u*o,v=Math.max(d,-2),x=Math.min(d+o,18);for(let w=Math.max(y,-2);w<Math.min(y+o,18);w++)for(let B=Math.max(h,-2);B<Math.min(h+o,18);B++){const C=(w+2)*400+(B+2)*20+2;let b=X((v-d)*a,(B-h)*a,(w-y)*a);const M=l*16,S=l*256;for(let A=v;A<x;A++,b+=a){const U=f[b]+f[b+l]+f[b+M]+f[b+M+l]+f[b+S]+f[b+S+l]+f[b+S+M]+f[b+S+M+l],k=Math.round(U/(8*a));n[C+A]=U<0?Math.min(-1,k):k}}}),ke(n,r,c)}function $e(g,e,t,s,i,n,r,c,a,l){const o=1<<i;Ae(g,e,t,s,o);const f=Me(n,r,c,a,l,o);return te.length=0,f}function Ze(g,e,t,s,i,n){const r=s+2,c=te[Math.floor(g/16)+1+r*(Math.floor(e/16)+1+r*(Math.floor(t/16)+1))];let a=0,l=0,o=0,f=0,p=0,m=0,u=0,d=0;if(c){const{sdf:h,rgb:y,mat:v,flat:x}=c,w=X(g&15,e&15,t&15),B=s-1;for(let C=0;C<8;C++){const b=w+B*((C&1)+((C&2)<<3)+((C&4)<<6));if(h[b]>=0)continue;a++,l+=y[b*3],o+=y[b*3+1],f+=y[b*3+2],p+=v[b*2],m+=v[b*2+1];const M=x?.[b]??0;u+=+(M===1),d+=+(M>=2)}}i[n]=a?Q|Math.round(l/a)|Math.round(o/a)<<8|Math.round(f/a)<<16:0,i[n+1]=a?Math.round(p/a)|Math.round(m/a)<<8|Ie(u,d,a)<<16:0}function ke(g,e,t){e.fill(0);const s=new Uint32Array(g.buffer,g.byteOffset,z/4);let i=0,n=131071;for(let a=0;a<17;a++)for(let l=0;l<17;l++){const o=(a+2)*100+(l+2)*5,f=(q(s[o])>>>2|q(s[o+1])<<2|q(s[o+2])<<6|q(s[o+3])<<10|q(s[o+4])<<14)&131071;t[a*17+l]=f,i|=f,n&=f}if(!i||n===131071)return{vertexCount:0,edgeCount:0};let r=0;for(let a=0;a<16;a++)for(let l=0;l<16;l++){const o=a*17+l,f=t[o],p=(f^f>>>1)&65535,m=(f^t[o+1])&65535,u=(f^t[o+17])&65535;r+=W(p)+W(m)+W(u);const d=p<<1,h=m|m<<1,y=u|u<<1;e[o]|=d,e[o+1]|=d|h,e[o+17]|=d|y,e[o+18]|=d|h|y}let c=0;for(const a of e)c+=W(a);return{vertexCount:c,edgeCount:r}}class Y{static async create(e,t={}){const s=t.materials===!0;return new Y(e,await this.compile(e,s),s,t)}static async compile(e,t){const s=e.createShaderModule({code:je}),i=(await s.getCompilationInfo()).messages.filter(u=>u.type==="error");if(i.length)throw new Error(i.map(({lineNum:u,message:d})=>[u,d].join(" ")).join(`
`));const n=e.createBindGroupLayout({entries:Array.from({length:t?7:5},(u,d)=>({binding:d,visibility:GPUShaderStage.COMPUTE,buffer:{type:d===0||d===5?"read-only-storage":"storage"}}))}),r=e.createPipelineLayout({bindGroupLayouts:[n]}),c=e.createBindGroupLayout({entries:[3,7,8].map(u=>({binding:u,visibility:GPUShaderStage.COMPUTE,buffer:{type:u===7?"read-only-storage":"storage"}}))}),a=e.createPipelineLayout({bindGroupLayouts:[c]}),l=(u,d)=>e.createComputePipelineAsync({layout:d,compute:{module:s,entryPoint:u}}),[o,f,p]=await Promise.all([l(t?"materialCells":"cells",r),l("edges",r),l("compactIndices",a)]);return{layout:n,cells:o,edges:f,compactLayout:c,compactIndices:p,compileGlassCells:()=>e.createComputePipeline({layout:r,compute:{module:s,entryPoint:"materialCells",constants:{GLASS:1}}})}}constructor(e,t,s,i={}){this.device=e,Object.assign(this,t),this.colors=s,this.compact=i.compact===!0;const n=le.get(e),r=i.budgetBytes??n?.limit??qe;if(!Number.isSafeInteger(r)||r<0||n?.bytes>0&&n.limit!==r)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=n??{bytes:0,limit:r},this.budget.limit=r,le.set(e,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||i.lodEnabled===!0,this.proxyLevels=Array.from({length:Z+1},()=>({dirty:new Map,blocked:new Map,meshes:0})),this.proxyBudget=1/0,this.adaptive=!1,this.tiers=(s&&this.compact?[...L,...L]:L).map((c,a)=>({...c,glass:a>=L.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[c.maxVertices*N,c.maxIndices*2,T,...s?[c.maxVertices*(a>=L.length?ye:me)]:[]]})),this.scan=Array.from({length:P+1},()=>({field:new Uint8Array(z),cellRows:new Uint32Array(E)})),this.signRows=new Uint32Array(E),this.jobUpload=new ArrayBuffer(P*F),this.materialUpload=s?new ArrayBuffer(P*j):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}planGrowth(e,t){const s=[];let i=this.scratch?0:$(this.colors);const{maxBufferSize:n,maxStorageBufferBindingSize:r}=this.device.limits,c=Math.min(n,r);for(const[a,l]of this.tiers.entries()){if(!e[a])continue;const o=Math.max(l.capacity,2**Math.ceil(Math.log2(e[a]))),f=o>l.capacity?l.slotSizes.map(y=>y*o):[],p=f.reduce((y,v)=>y+v,0),m=this.compact&&!l.glass,u=m&&t[a]*4>(l.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(t[a])):0,d=m&&o>l.capacity?o*Fe:0,h=m&&!l.mergedDraw?T:0;if(!(!p&&!u)){if(u>c||d>c||f.some(y=>y>c))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");s.push({tier:l,capacity:o,sizes:f,bytes:p,indexBytes:u,jobBytes:d,drawBytes:h}),i+=p+u+d+h}}if(this.budget.bytes+i>this.budget.limit)throw new RangeError("GPU Clay mesh byte budget exceeded");return s}createScratch(){const e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,t=i=>this.device.createBuffer({size:i,usage:e});this.scratch={jobs:t(P*F),lookup:t(we+Ce),materials:this.colors?t(P*j):null};const s=$(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(e,{tier:t,capacity:s,sizes:i,bytes:n}){const r=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,c=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],a=i.map((v,x)=>this.device.createBuffer({size:v,usage:r|c[x]})),[l,o,f,p]=a,{jobs:m,lookup:u,materials:d}=this.scratch,h=[m,u,l,o,f,...this.colors?[d,p]:[]],y=this.device.createBindGroup({layout:this.layout,entries:h.map((v,x)=>({binding:x,resource:{buffer:v}}))});if(t.buffers){for(const[v,x]of t.buffers.entries())e.copyBufferToBuffer(x,0,a[v],0,x.size);this.retired.push({buffers:t.buffers,bytes:t.bytes})}this.allocatedBytes+=n-(t.bytes??0),this.budget.bytes+=n,Object.assign(t,{capacity:s,buffers:a,binding:y,bytes:n})}growCompaction({tier:e,indexBytes:t,jobBytes:s,drawBytes:i}){const n=(r,c,a)=>{if(!c)return;const l=e[r];e[r]=this.device.createBuffer({label:`Clay ${e.name} ${r}`,size:c,usage:a}),this.allocatedBytes+=c-(l?.size??0),this.budget.bytes+=c,l&&this.retired.push({buffers:[l],bytes:l.size})};n("mergedIndices",t,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC),n("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),n("mergedDraw",i,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(e.visibleUpload=new Uint32Array(s/4)),e.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,e.buffers[1]],[7,e.visibleJobs],[8,e.mergedIndices]].map(([r,c])=>({binding:r,resource:{buffer:c}}))})}rebuild(e,t,s){const i=this.tiers.map(u=>u.live.size),n=this.tiers.map(u=>u.indexCount),r=e.dirtyColorChunks.size?new Set([...e.dirtyChunks,...e.dirtyColorChunks]):e.dirtyChunks,c=[];this.trackProxies&&this.invalidateProxies(e,r,c);for(const{tierIndex:u,indexCount:d}of c)i[u]--,n[u]-=d;const a=[];let l=!1;if(this.colors&&this.compact){for(const u of e.chunks.values())if(u.glass){l=!0;break}}const o=this.tiers.map(()=>[]);let f=0;for(const u of r){const[d,h,y,v=0]=ae(u),x=this.slots.get(u),w=this.scan[Math.min(f,P)];let B=0,C=0;if(Ye(e,d,h,y,v)){if(a.push(u),!this.colors&&!e.dirtyChunks.has(u))continue;(e.chunks.has(u)||(v===0?e.canMeshUniformAirChunk(d,h,y):e.getChunk(d+1,h,y,v)||e.getChunk(d,h+1,y,v)||e.getChunk(d,h,y+1,v)))&&({vertexCount:B,edgeCount:C}=ue(e,d,h,y,v,w.field,w.cellRows,this.signRows))}else e.isLeaf(d,h,y,v)||a.push(u);const b=C*6,M=C&&l&&Xe(w.cellRows),S=C?fe(B,b)+(M?L.length:0):-1,A=this.tiers[S];x&&x.tier!==A&&(c.push(x),i[x.tierIndex]--,n[x.tierIndex]-=x.indexCount),A&&(x?.tier!==A&&i[S]++,n[S]+=b-(x?.tier===A?x.indexCount:0),o[S].push({record:{key:u,coords:[d,h,y],level:v,tier:A,tierIndex:S,vertexCount:B,indexCount:b},cache:f<P?w:null}),f++)}let p;if(f)try{p=this.planGrowth(i,n)}catch(u){if(!(u instanceof RangeError)||!this.proxySlots.size)throw u;const d=new Set(c);for(const h of this.proxySlots.values())d.has(h)||(c.push(h),i[h.tierIndex]--,n[h.tierIndex]-=h.indexCount,this.proxyLevels[h.coarse].dirty.set(h.key,h.coords));p=this.planGrowth(i,n)}const m=this.commitJobs(e,t,o,c,n,p,s);for(const u of a)e.dirtyChunks.delete(u),e.clearDirtyColor(u);return{updates:f,...m,bytes:f*F+m.materialBytesUploaded,gpuKeys:a}}invalidateProxies(e,t,s){if(e.maxChunkLevel){for(const n of this.proxyLevels)n.dirty.clear(),n.blocked.clear();for(const n of this.proxySlots.values())s.push(n);this.adaptive=!0;return}if(this.adaptive)for(const{coords:n}of this.slots.values())this.dirtyProxyNeighbors(n);this.adaptive=!1,this.retryBlockedProxies();const i=this.proxySlots.size?new Set:null;for(const n of t)this.dirtyProxyNeighbors(ae(n),i);if(i)for(const n of i)s.push(this.proxySlots.get(n))}dirtyProxyNeighbors([e,t,s,i=0],n){const r=1<<i,c=Math.floor(e/r),a=Math.floor(t/r),l=Math.floor(s/r);for(let o=1;o<=Z;o++){const f=1<<o,p=2*f/16,m=this.proxyLevels[o].dirty,u=Math.floor((c-p)/f),d=Math.floor((c+1+p)/f),h=Math.floor((a-p)/f),y=Math.floor((a+1+p)/f),v=Math.floor((l-p)/f),x=Math.floor((l+1+p)/f);for(let w=v;w<=x;w++)for(let B=h;B<=y;B++)for(let C=u;C<=d;C++){const b=Ne(C,B,w,o);m.has(b)||m.set(b,[C,B,w]),n&&this.proxySlots.has(b)&&n.add(b)}}}retryBlockedProxies(){for(const{dirty:e,blocked:t}of this.proxyLevels){for(const[s,i]of t)e.set(s,i);t.clear()}}hasProxyWork(e){return e.strokeActive||e.maxChunkLevel||e.dirtyChunks.size||e.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:t,blocked:s})=>t.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(e){const{dirty:t,blocked:s,meshes:i}=this.proxyLevels[e];return i>0&&!t.size&&!s.size}updateProxies(e,t,s=4,i=1/0){if(!this.trackProxies||!this.hasProxyWork(e))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const n=this.tiers.map(f=>f.live.size),r=this.tiers.map(f=>f.indexCount),c=this.tiers.map(()=>[]);let a,l=0,o=0;for(let f=1;f<=Z;f++){const{dirty:p,blocked:m}=this.proxyLevels[f];for(const[u,d]of p){if(l>=Math.min(s,P)||l&&performance.now()>=i)break;l++,p.delete(u);const h=this.scan[o],{vertexCount:y,edgeCount:v}=He(e,...d,f,h.field,h.cellRows,this.signRows);if(!v)continue;const x=v*6,w=fe(y,x);n[w]++,r[w]+=x;try{a=this.planGrowth(n,r)}catch(B){if(!(B instanceof RangeError))throw B;n[w]--,r[w]-=x,m.set(u,d);continue}c[w].push({record:{key:u,coords:d,level:0,coarse:f,tier:this.tiers[w],tierIndex:w,vertexCount:y,indexCount:x},cache:h}),o++}}return o&&this.commitJobs(e,t,c,[],r,a),this.proxyBudget=this.budget.bytes,o}commitJobs(e,t,s,i,n,r,c){if(r?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const o of r)o.bytes&&this.growTier(t,o),this.compact&&!o.tier.glass&&this.growCompaction(o)}finally{this.device.popErrorScope().then(o=>{o&&(this.failure=o)},o=>{this.failure=o})}}for(const o of i){const{key:f,tier:p,slot:m,indexCount:u,coarse:d}=o;d?(this.proxySlots.delete(f),this.proxyLevels[d].meshes--):(this.slots.delete(f),this.triangles-=u/3),p.live.delete(m),p.free.push(m),p.revision++,t.clearBuffer(p.buffers[2],m*T,T)}const a=s.reduce((o,f)=>o+Math.ceil(f.length/P),0);let l=0;for(const[o,f]of s.entries()){const p=this.tiers[o];p.indexCount=n[o],f.length&&p.revision++;for(const{record:m}of f){const{coarse:u,key:d}=m,h=u?this.proxySlots:this.slots,y=h.get(d),v=y?.slot??p.free.pop()??p.nextSlot++;m.slot=v,h.set(d,m),p.live.set(v,m),u?this.proxyLevels[u].meshes++:this.triangles+=(m.indexCount-(y?.indexCount??0))/3}for(let m=0;m<f.length;m+=P)l+=this.dispatch(e,t,p,f,m,a>1,c)}return{batches:a,materialBytesUploaded:l}}compactVisible(e,t){const{visibleUpload:s,maxIndices:i,maxVertices:n,live:r,mergedDraw:c}=e;let a=0,l=0,o=0;for(const{slot:u}of t){const{indexCount:d}=r.get(u);s[o++]=u*(i/2),s[o++]=a,s[o++]=d,s[o++]=u*n,a+=d,l=Math.max(l,d)}const{queue:f}=this.device;if(this.mergedCommand[0]=a,f.writeBuffer(c,0,this.mergedCommand),!a)return!1;f.writeBuffer(e.visibleJobs,0,s,0,o);const p=this.device.createCommandEncoder(),m=p.beginComputePass({label:"Clay compact indices"});return m.setPipeline(this.compactIndices),m.setBindGroup(0,e.compactionBinding),m.dispatchWorkgroups(Math.ceil(l/128),t.length),m.end(),f.submit([p.finish()]),!0}dispatch(e,t,s,i,n,r,c){const a=Math.min(P,i.length-n),l=a*F,o=this.jobUpload,f=this.materialUpload;let p=0;for(let h=0;h<a;h++){const{record:y,cache:v}=i[n+h],{coords:x,level:w,coarse:B,slot:C}=y,b=h*F,M=new Uint8Array(o,b,z),S=new Uint32Array(o,b+xe,E);v?(M.set(v.field),S.set(v.cellRows)):ue(e,...x,w,M,S,this.signRows);const A=B?1<<B:1,U=(A-1)/(2*A);if(new Float32Array(o,b+z,4).set([x[0]*16+U,x[1]*16+U,x[2]*16+U,e.levelVoxelSize(w)*A]),new Uint32Array(o,b+z+16,4).set([C*s.maxVertices,C*s.maxIndices,C,s.maxVertices]),this.colors){const k=new Uint32Array(o,b+ge,4),R=new Uint32Array(o,b+be,ve),O=new Uint32Array(f,p*j,j/4);k[2]=p,(B?$e:Ke)(e,...x,B||w,S,O,k,R,y)||p++}}const m=p*j,u=this.scratch;if(r){const h=this.device.createBuffer({size:l+m,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});this.retired.push({buffers:[h],bytes:0});const y=new Uint8Array(h.getMappedRange());y.set(new Uint8Array(o,0,l)),m&&y.set(new Uint8Array(f,0,m),l),h.unmap(),t.copyBufferToBuffer(h,0,u.jobs,0,l),m&&t.copyBufferToBuffer(h,l,u.materials,0,m)}else this.device.queue.writeBuffer(u.jobs,0,o,0,l),m&&this.device.queue.writeBuffer(u.materials,0,f,0,m);t.clearBuffer(u.lookup,0,a*4);const d=t.beginComputePass({timestampWrites:c?.pair("compute")});return d.setBindGroup(0,s.binding),d.setPipeline(s.glass?this.glassCells??=this.compileGlassCells():this.cells),d.dispatchWorkgroups(Math.ceil(ee/64),a),d.setPipeline(this.edges),d.dispatchWorkgroups(16**3/64,a),d.end(),m}drawAll(e){for(const t of this.tiers){if(!t.live.size)continue;const[s,i,n]=t.buffers;e.setVertexBuffer(0,s),e.setIndexBuffer(i,"uint16");for(const[r,c]of t.live)c.coarse||e.drawIndexedIndirect(n,r*T)}}async read(e){const t=this.slots.get(e)??this.proxySlots.get(e);if(!t)return null;const{tier:s,slot:i,vertexCount:n,indexCount:r}=t,{device:c}=this,[a,l,o]=s.buffers,f=n*N,p=r*2,m=f+p,u=c.createBuffer({size:m+T,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const d=c.createCommandEncoder();d.copyBufferToBuffer(a,i*s.slotSizes[0],u,0,f),d.copyBufferToBuffer(l,i*s.slotSizes[1],u,f,p),d.copyBufferToBuffer(o,i*T,u,m,T),c.queue.submit([d.finish()]),await u.mapAsync(GPUMapMode.READ);const h=u.getMappedRange().slice(0),y=new Uint32Array(h,m,1)[0];return{vertices:new Float32Array(h,0,f/4),vertexStride:N/4,indices:new Uint16Array(h,f,y)}}finally{u.destroy()}}async countTriangles(){const e=this.tiers.filter(n=>n.live.size).map(n=>({commands:n.buffers[2],slots:[...n.live.values()].filter(r=>!r.coarse).map(r=>r.slot)}));if(!e.length)return 0;const t=this.device,s=e.reduce((n,{commands:r})=>n+r.size,0),i=t.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const n=t.createCommandEncoder();let r=0;for(const{commands:l}of e)n.copyBufferToBuffer(l,0,i,r,l.size),r+=l.size;t.queue.submit([n.finish()]),await i.mapAsync(GPUMapMode.READ);const c=new Uint32Array(i.getMappedRange());let a=0;r=0;for(const{commands:l,slots:o}of e){for(const f of o)a+=c[(r+f*T)/4]/3;r+=l.size}return a}finally{i.destroy()}}afterSubmit(){if(!this.retired.length)return;const e=this.retired.splice(0),t=()=>this.release(e);this.device.queue.onSubmittedWorkDone().then(t,t)}release(e){for(const{buffers:t,bytes:s}of e){for(const i of t)i.destroy();this.budget.bytes-=s}}dispose(){const e=this.retired.splice(0);for(const t of this.tiers){t.buffers&&e.push({buffers:t.buffers,bytes:t.bytes});const s=[t.mergedIndices,t.mergedDraw,t.visibleJobs].filter(Boolean);s.length&&e.push({buffers:s,bytes:s.reduce((i,n)=>i+n.size,0)}),t.buffers=null,t.binding=null,t.mergedIndices=t.mergedDraw=t.visibleJobs=t.compactionBinding=t.visibleUpload=null,t.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:t,blocked:s}of this.proxyLevels)t.clear(),s.clear();this.triangles=0,this.scratch&&e.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:$(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(e)}}const de=new WeakMap,Qe="Clay WebGPU surface",et={destroy(){}};function he(g,[e,t,s],i,n=0){const r=n?(1-1/(1<<n))*.5:0;return g.min.set(e*I+r-1,t*I+r-1,s*I+r-1).multiplyScalar(i),g.max.set((e+1)*I+r,(t+1)*I+r,(s+1)*I+r).multiplyScalar(i),g}function pe(g,{buffers:[e,t,s,i],mergedIndices:n,mergedDraw:r},c){const a=c!==void 0,l=N/4,o=(a?ye:me)/4,f=new oe(new Float32Array(l*3),l),p=new oe(new Float32Array(o*3),o),m=new ze(a?new Uint16Array(3):new Uint32Array(3),1),u=new Ee(new Uint32Array(5),1),d=[[f,e],[p,i],[m,a?t:n],[u,a?s:r]];for(const[y,v]of d)g.get(y).buffer=v;const h=new Re;return h.setAttribute("position",new _(f,3,0)),h.setAttribute("normal",new _(f,3,3)),h.setAttribute("color",new _(p,3,0)),h.setAttribute("aRoughMetal",new _(p,2,3)),h.setAttribute("aFlatness",new _(p,2,5)),a&&h.setAttribute("aTranslucency",new _(p,1,7)),h.setIndex(m),h.setIndirect(u,a?c*T:0),h.boundingSphere=new Le,{geometry:h,bindings:d}}class Pe{static async create(e,t,s){const{device:i}=e;let n=de.get(i);n||(n=Y.compile(i,!0),de.set(i,n));const r=new Y(i,await n,!0,{...s,compact:!0});return new Pe(e,t,r,s)}constructor(e,t,s,{lodEnabled:i=!0,lodPixelThreshold:n=2.6}={}){this.backend=e,this.device=e.device,this.material=t,this.surface=s,this.renderTiers=s.tiers.map(r=>({tier:r,slotBounds:new Map,glassMeshes:r.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=i,this.lodPixelThreshold=n,this.lodLevel=0,this.requestedLod=0,this.compactionRuns=0,this.clipMatrix=new ne,this.inverseWorld=new ne,this.fineBounds=new V,this.bufferSize=new Te,this.cameraPosition=new ie,this.eyeTemp=new ie,this.eyeFrusta=[new J,new J]}get mesh(){return this.renderTiers.find(e=>e.mesh?.visible)?.mesh??this.renderTiers.find(e=>e.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(e){this._previewKeys=e;for(const{glassMeshes:t}of this.renderTiers)if(t)for(const{key:s,mesh:i}of t.values())i.visible=!e?.has(s)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((e,t)=>e+t.renderedTriangles,0)}get failure(){return this.surface.failure}*fineChunksInRegion(e){for(const{tier:t,slotBounds:s}of this.renderTiers)for(const[i,{box:n,coarse:r}]of s)!r&&e(n)&&(yield t.live.get(i))}*raycastChunks(e){for(const t of this.fineChunksInRegion(s=>e.intersectsBox(s)))this.previewKeys?.has(t.key)||(yield t)}update(e,t){if(this.volume=e,this.group=t,!e.dirtyChunks.size&&!e.dirtyColorChunks.size)return[];const{device:s}=this,i=s.createCommandEncoder(),{gpuKeys:n}=this.surface.rebuild(e,i);return s.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers(),n}hasLodWork(e){return this.lodEnabled&&!this.hasGlass&&this.surface.hasProxyWork(e)}updateProxies(e,t=4,s=1/0){if(e!==this.volume||!this.hasLodWork(e))return 0;const i=this.device.createCommandEncoder(),n=this.surface.updateProxies(e,i,t,performance.now()+s);return n&&(this.device.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers()),n}flushLodProxies(e){if(e!==this.volume)return 0;let t=0;for(;this.hasLodWork(e);)t+=this.updateProxies(e,P);return t}syncTiers(){this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const e of this.renderTiers){const{tier:t}=e;if(t.buffers){if(t.glass){this.hasGlass||=t.live.size>0,this.syncGlassTier(e);continue}(e.buffers!==t.buffers||e.mergedIndices!==t.mergedIndices)&&this.registerTier(e,this.group),e.mesh.visible=t.live.size>0,this.updateBounds(e,this.volume),e.mesh.visible||(e.renderedTriangles=0,this.compact(e,[]))}}}syncGlassTier({tier:e,glassMeshes:t,slotBounds:s}){for(const[i,n]of t)(n.buffers!==e.buffers||e.live.get(i)?.key!==n.key)&&(n.mesh.removeFromParent(),this.retireRegistration(n.registration),t.delete(i),s.delete(i));for(const[i,n]of e.live){let r=t.get(i);if(!r){const o=pe(this.backend,e,i),f=new re(o.geometry,this.material.getGlassVariant());f.name="Clay WebGPU glass",f.matrixAutoUpdate=!1,f.matrixWorldAutoUpdate=!1,f.matrixWorld=this.group.matrixWorld,f.raycast=()=>{},Ge(f),r={key:n.key,mesh:f,registration:o,buffers:e.buffers},t.set(i,r),this.group.add(f)}const{mesh:c}=r,{geometry:a}=c,l=he(a.boundingBox??=new V,n.coords,this.volume.levelVoxelSize(n.level));l.getBoundingSphere(a.boundingSphere),a.userData.hasFacetedVertices=n.hasFacetedVertices,c.visible=!this.previewKeys?.has(n.key),s.set(i,{box:l,coarse:0})}}registerTier(e,t){const{tier:s,registration:i}=e;e.mesh?.removeFromParent(),e.buffers=s.buffers,e.mergedIndices=s.mergedIndices,e.registration=pe(this.backend,s);const n=e.mesh=new re(e.registration.geometry,this.material);n.name=Qe,n.userData.clayTier=s.name,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld=t.matrixWorld,n.raycast=()=>{},n.onBeforeRender=(r,c,a)=>this.cull(e,a,r),t.add(n),i&&this.retireRegistration(i)}updateBounds({tier:e,registration:t,slotBounds:s},i){const{geometry:n}=t,r=(n.boundingBox??=new V).makeEmpty();let c=!1;for(const a of s.keys())e.live.has(a)||s.delete(a);for(const[a,{key:l,coords:o,level:f,coarse:p=0,hasFacetedVertices:m}]of e.live){c||=m===!0;const u=i.levelVoxelSize(f)*(1<<p);let d=s.get(a);if(d?.key!==l||d.size!==u){const h=he(d?.box??new V,o,u,p),y=(h.min.x+h.max.x)*.5,v=(h.min.y+h.max.y)*.5,x=(h.min.z+h.max.z)*.5;s.set(a,d={key:l,size:u,coarse:p,box:h,cx:y,cy:v,cz:x,distSq:0})}r.union(d.box),p||this.fineBounds.union(d.box)}r.getBoundingSphere(n.boundingSphere),n.userData.hasFacetedVertices=c}selectLod(e,t,s){const{volume:i}=this;if(!this.lodEnabled||this.hasGlass||i.maxChunkLevel||this.fineBounds.isEmpty())return this.requestedLod=0,0;if(i.dirtyChunks.size||i.dirtyColorChunks.size)return 0;const n=this.surface.proxyReady(1),r=this.surface.proxyReady(2);if(!n&&!r)return 0;const c=t.elements,a=Math.hypot(c[0],c[1],c[2]),l=Math.hypot(c[4],c[5],c[6]),o=Math.hypot(c[8],c[9],c[10]),f=Math.max(a,l,o);if(!f)return 0;const p=Math.min(a,l,o),m=s?.getRenderTarget()?.viewport?.w??s?.getDrawingBufferSize(this.bufferSize).y;this.inverseWorld.copy(t).invert();let u=0;for(const x of e){this.eyeTemp.setFromMatrixPosition(x.matrixWorld).applyMatrix4(this.inverseWorld);const w=Math.max(.05,this.fineBounds.distanceToPoint(this.eyeTemp)*p),C=.5*((x.viewport?.w??m)||2145)*Math.abs(x.projectionMatrix.elements[5]),b=i.voxelSize*f*C;u=Math.max(u,x.isOrthographicCamera?b:b/w)}const d=this.lodPixelThreshold,h=d+.8,y=this.requestedLod,v=(x,w)=>y>=w?x<=h:x<d;return this.requestedLod=v(2*u,2)?2:v(u,1)?1:0,this.requestedLod===2&&r?2:this.requestedLod>=1&&n?1:0}cull(e,t,s){const{mesh:i,slotBounds:n,visibleEntries:r}=e,c=t.isArrayCamera?t.cameras:[t];this.lodLevel=this.previewKeys?0:this.selectLod(c,i.matrixWorld,s),r.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<c.length;l++){const o=c[l];this.clipMatrix.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(i.matrixWorld),(this.eyeFrusta[l]??=new J).setFromProjectionMatrix(this.clipMatrix,o.coordinateSystem,o.reversedDepth),this.eyeTemp.setFromMatrixPosition(o.matrixWorld),this.cameraPosition.add(this.eyeTemp)}c.length>1&&this.cameraPosition.multiplyScalar(1/c.length);let a=0;for(const[l,o]of n)o.coarse===this.lodLevel&&!this.previewKeys?.has(o.key)&&c.some((f,p)=>this.eyeFrusta[p].intersectsBox(o.box))&&(this.eyeTemp.set(o.cx,o.cy,o.cz).applyMatrix4(i.matrixWorld),o.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),o.slot=l,r.push(o),a+=e.tier.live.get(l).indexCount);e.renderedTriangles=a/3,r.length>1&&r.sort((l,o)=>l.distSq-o.distSq||l.slot-o.slot),this.compact(e,r)}compact(e,t){const{tier:s,compactedSlots:i,compactedRevision:n}=e;if(!(n===s.revision&&i.length===t.length&&t.every(({slot:r},c)=>r===i[c]))){this.surface.compactVisible(s,t)&&this.compactionRuns++,i.length=t.length;for(let r=0;r<t.length;r++)i[r]=t[r].slot;e.compactedRevision=s.revision}}retireRegistration(e){const t=()=>{for(const[s]of e.bindings)this.backend.get(s).buffer=et;e.geometry.dispose();for(const[s]of e.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(t,t)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)if(s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration),s.glassMeshes)for(const{mesh:i,registration:n}of s.glassMeshes.values())i.removeFromParent(),this.retireRegistration(n);const e=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>e.dispose(),()=>e.dispose())}}export{Pe as GpuClayMesh};
