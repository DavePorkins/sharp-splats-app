import{e as ge,g as J,s as Ve,V as me,ej as se,d as ye,a3 as xe,a as De,e3 as qe,B as We,a4 as N,a0 as Ne}from"./OrbitControls-HEcIVwgH.js";import{V as Ke,t as X,ac as Ye,x as Z,bS as Xe,bT as Je,r as Be,bU as He,bV as $e,D as ie,o as be,aj as Ze,C as K}from"./mr-tracking-DqRMuTuX.js";import"./i18n-tpaz98V8.js";const Qe=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
  edgeMasks: array<u32, 384>,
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
    if (jobs[job].uniformMaterial.w != 0u &&
        (jobs[job].edgeMasks[axis * 128u + id.x / 32u] & (1u << (id.x % 32u))) == 0u) { continue; }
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
`,L=64,ee=24,Se=28,Ae=32,G=20,ve=16,D=20**3,F=18**3*8,j=17**2,q=17**3,Ue=D+32,Te=Ue+16,ze=Te+j*4,Pe=Math.ceil(18**3/32),Re=ze+Pe*4,O=Re+384*4,ce=C=>C+3&-4,le=1<<24,et=1<<25,fe=L*4,Ee=L*q*4,ne=C=>L*(O+(C?F:0))+fe+Ee,tt=160*1024**2,we=new WeakMap,st=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],it=ie[0]|ie[1]<<8|ie[2]<<16,nt=be[0]|be[1]<<8,Q=new Array(27),Y=new Uint32Array(324),re=2,he=[],rt=(C,e,t,s)=>`lod${s}:${Be(C,e,t)}`,V=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:q,maxIndices:16**3*3*6})]);function ue(C,e){return V.findIndex(t=>C<=t.maxVertices&&e<=t.maxIndices)}function de(C,e,t,s,n=0){if(!C.maxChunkLevel)return n===0;for(let i=-1;i<=1;i++)for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++)if(!C.isLeaf(e+c,t+o,s+i,n))return!1;return!0}function Ie(C,e,t,s,n){let i=0;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++)for(let r=-1;r<=1;r++)Q[i++]=C.getChunk(e+r,t+c,s+o,n)}function Le(C){Y.fill(0);for(let e=0;e<17;e++)for(let t=0;t<17;t++){const s=C[e*17+t];if(!s)continue;const n=s|s<<1,i=e*18+t;Y[i]|=n,Y[i+1]|=n,Y[i+18]|=n,Y[i+19]|=n}return Y}function ot(C){if(!Q.some(t=>t?.glass))return!1;const e=Le(C);for(let t=0;t<18;t++)for(let s=0;s<18;s++){let n=e[t*18+s];const i=(t+15>>4)*9+(s+15>>4)*3,o=X(0,s-1&15,t-1&15);for(;n;){const c=n&-n;n^=c;const r=31-Math.clz32(c);if(Q[i+(r+15>>4)]?.glass?.[o+(r-1&15)])return!0}}return!1}function at(C,e,t,s,n,i,o,c,r,f){return Ie(C,e,t,s,n),_e(i,o,c,r,f)}function _e(C,e,t,s,n,i=0){const o=Le(C);let c=!0,r=!1,f=0,l=0,a=-1;const p=n?.tier?.glass;s.fill(0);for(let h=0;h<18;h++){const u=h+15>>4;for(let g=0;g<18;g++){const m=h*18+g;let d=o[m];if(!d)continue;const y=u*9+(g+15>>4)*3,b=(h-1&15)<<8|(g-1&15)<<4,v=m*18;let x=0;for(;d;){const M=d&-d,w=31-Math.clz32(M);d^=M;let S=0,k=0;const B=(v+w)*2;if(i)ft((w-1)*i,(g-1)*i,(h-1)*i,i,e,B),S=e[B],k=e[B+1];else{const T=Q[y+(w+15>>4)];if(T){const z=b|w-1&15,P=z*3,E=z*2,U=T.rgb[P]|T.rgb[P+1]<<8|T.rgb[P+2]<<16;k=T.mat[E]|T.mat[E+1]<<8|(T.flat?.[z]??0)<<16,p&&T.glass&&(k|=T.glass[z]<<24);const R=T.sdf[z]<0||U!==it||k!==nt;S=U|(R?le:0)}e[B]=S,e[B+1]=k}const A=k>>>16&255;A>=2&&(r=!0),c&&(a<0?a=A:A!==a&&(c=!1),S&le&&(f?(S!==f||k!==l)&&(c=!1):(f=S,l=k),x|=M))}if(c&&x){const M=v>>>5,w=v&31;s[M]|=x<<w,w>14&&(s[M+1]|=x>>>32-w)}}}return t[0]=c?f|et:0,t[1]=c?l|Math.max(0,a)<<16:0,n&&(n.hasFacetedVertices=r),c}function pe(C,e,t,s,n,i){Ie(C,e,t,s,n),i.fill(127);for(let o=-2;o<18;o++)for(let c=-2;c<18;c++){const r=(o+2)*400+(c+2)*20,f=((o>>4)+1)*9+((c>>4)+1)*3;for(const[l,a,p,h]of st){const u=Q[f+l]?.sdf;if(!u)continue;const g=X(a,c&15,o&15);i.set(u.subarray(g,g+p),r+h)}}}function H(C){return Math.imul(C>>>7&16843009,16909320)>>>24}function $(C){return C-=C>>>1&1431655765,C=(C&858993459)+(C>>>2&858993459),Math.imul(C+(C>>>4)&252645135,16843009)>>>24}function oe(C,e,t,s,n=0,i=new Uint8Array(D),o=new Uint32Array(j),c=new Uint32Array(j)){return pe(C,e,t,s,n,i),Fe(i,o,c)}function Ge(C,e,t,s,n,i){const o=n+2;for(let c=-1;c<=n;c++)for(let r=-1;r<=n;r++)for(let f=-1;f<=n;f++){const l=C.getChunk(e*n+f,t*n+r,s*n+c);i?l&&i(l.sdf,f,r,c):he[f+1+o*(r+1+o*(c+1))]=l}}function ct(C,e,t,s,n,i=new Uint8Array(D),o=new Uint32Array(j),c=new Uint32Array(j)){const r=1<<n,f=r-1,l=16/r;return i.fill(Math.round(127/r)),Ge(C,e,t,s,r,(a,p,h,u)=>{const g=p*l,m=h*l,d=u*l,y=Math.max(g,-2),b=Math.min(g+l,18);for(let v=Math.max(d,-2);v<Math.min(d+l,18);v++)for(let x=Math.max(m,-2);x<Math.min(m+l,18);x++){const M=(v+2)*400+(x+2)*20+2;let w=X((y-g)*r,(x-m)*r,(v-d)*r);const S=f*16,k=f*256;for(let B=y;B<b;B++,w+=r){const A=a[w]+a[w+f]+a[w+S]+a[w+S+f]+a[w+k]+a[w+k+f]+a[w+k+S]+a[w+k+S+f],T=Math.round(A/(8*r));i[M+B]=A<0?Math.min(-1,T):T}}}),Fe(i,o,c)}function lt(C,e,t,s,n,i,o,c,r,f){const l=1<<n;Ge(C,e,t,s,l);const a=_e(i,o,c,r,f,l);return he.length=0,a}function ft(C,e,t,s,n,i){const o=s+2,c=he[Math.floor(C/16)+1+o*(Math.floor(e/16)+1+o*(Math.floor(t/16)+1))];let r=0,f=0,l=0,a=0,p=0,h=0,u=0,g=0;if(c){const{sdf:m,rgb:d,mat:y,flat:b}=c,v=X(C&15,e&15,t&15),x=s-1;for(let M=0;M<8;M++){const w=v+x*((M&1)+((M&2)<<3)+((M&4)<<6));if(m[w]>=0)continue;r++,f+=d[w*3],l+=d[w*3+1],a+=d[w*3+2],p+=y[w*2],h+=y[w*2+1];const S=b?.[w]??0;u+=+(S===1),g+=+(S>=2)}}n[i]=r?le|Math.round(f/r)|Math.round(l/r)<<8|Math.round(a/r)<<16:0,n[i+1]=r?Math.round(p/r)|Math.round(h/r)<<8|$e(u,g,r)<<16:0}function je({field:C,cellRows:e}){for(let t=0;t<e.length;t++){let s=e[t];for(;s;){const n=s&-s;s^=n;const i=(1+Math.floor(t/17))*400+(1+t%17)*20+1+(31-Math.clz32(n));let o=0;for(let c=0;c<8;c++)C[i+(c&1)+(c&2)*10+(c&4)*100]&128&&(o|=1<<c);if(He[o])return!0}}return!1}function Fe(C,e,t){e.fill(0);const s=new Uint32Array(C.buffer,C.byteOffset,D/4);let n=0,i=131071;for(let r=0;r<17;r++)for(let f=0;f<17;f++){const l=(r+2)*100+(f+2)*5,a=(H(s[l])>>>2|H(s[l+1])<<2|H(s[l+2])<<6|H(s[l+3])<<10|H(s[l+4])<<14)&131071;t[r*17+f]=a,n|=a,i&=a}if(!n||i===131071)return{vertexCount:0,edgeCount:0};let o=0;for(let r=0;r<16;r++)for(let f=0;f<16;f++){const l=r*17+f,a=t[l],p=(a^a>>>1)&65535,h=(a^t[l+1])&65535,u=(a^t[l+17])&65535;o+=$(p)+$(h)+$(u);const g=p<<1,m=h|h<<1,d=u|u<<1;e[l]|=g,e[l+1]|=g|m,e[l+17]|=g|d,e[l+18]|=g|m|d}let c=0;for(const r of e)c+=$(r);return{vertexCount:c,edgeCount:o}}function ut(C,e,t,s){if(!t?.regularEdges||ue(t.vertexCount,t.indexCount)<0||t.strip.length%3||t.strip.some(r=>r>=t.prefixCount)||t.indexCount!==t.regularEdges*6+t.strip.length||t.vertexCount!==t.prefixCount+t.activeCells||t.vertices.length!==t.prefixCount*6||t.appearance.length!==t.prefixCount*8||t.masks.length!==384||t.cellRows.length!==j||t.seeds.length%2)return!1;pe(C,e[0],e[1],e[2],e[3]??0,s.field);const{field:n,cellRows:i}=s;i.fill(0);let o=0,c=0;for(let r=0;r<t.masks.length;r++){const f=r>>7,l=f===0?1:f===1?20:400,a=f===0?17:f===1?289:1,p=f===0?289:f===1?1:17;let h=t.masks[r];for(;h;){const u=(r&127)*32+31-Math.clz32(h&-h);h&=h-1;const g=u&15,m=u>>4&15,d=u>>8,y=g+20*m+400*d+842;if(!((n[y]^n[y+l])&128))return!1;const b=g+17*m+289*d+307;for(let v=0;v<4;v++){const x=b-(v&1?a:0)-(v&2?p:0);i[Math.floor(x/17)]|=1<<x%17}o++}}for(let r=0;r<t.seeds.length;r+=2){const f=t.seeds[r],l=Math.floor(f/17),a=1<<f%17;if(!(i[l]&a)||t.seeds[r+1]>=t.prefixCount)return!1;i[l]&=~a}for(let r=0;r<j;r++){if(i[r]!==t.cellRows[r])return!1;c+=$(i[r])}return o!==t.regularEdges||c!==t.activeCells?!1:!e[3]||!je(s)}function ae(C,e,t){return C?4+(C.seeds.length?q*4:0)+C.vertices.byteLength+(t?C.prefixCount*e.slotSizes[3]/e.maxVertices:0)+(C.strip.length?ce(C.strip.byteLength)+4:0):0}function dt(C,e,t,s,n){const i=Math.floor(e),o=Math.floor(t),c=Math.floor(s);e-=i,t-=o,s-=c;const r=i+o*20+c*400+842;let f=0,l=0,a=0,p=0;for(let u=0;u<8;u++){const g=C[r+(u&1)+(u&2)*10+(u&4)*100],m=u&1?e:1-e,d=u&2?t:1-t,y=u&4?s:1-s;f+=g*m*d*y,l+=g*(u&1?1:-1)*d*y,a+=g*m*(u&2?1:-1)*y,p+=g*m*d*(u&4?1:-1)}const h=Math.sqrt(l*l+a*a+p*p);return h?n*Math.abs(f)/h:1/0}class te{static async create(e,t={}){const s=t.materials===!0;return new te(e,await this.compile(e,s),s,t)}static async compile(e,t){const s=e.createShaderModule({code:Qe}),n=(await s.getCompilationInfo()).messages.filter(y=>y.type==="error");if(n.length)throw new Error(n.map(({lineNum:y,message:b})=>[y,b].join(" ")).join(`
`));const i=e.createBindGroupLayout({entries:Array.from({length:t?7:5},(y,b)=>({binding:b,visibility:GPUShaderStage.COMPUTE,buffer:{type:b===0||b===5?"read-only-storage":"storage"}}))}),o=e.createPipelineLayout({bindGroupLayouts:[i]}),c=e.createBindGroupLayout({entries:[3,7,8].map(y=>({binding:y,visibility:GPUShaderStage.COMPUTE,buffer:{type:y===7?"read-only-storage":"storage"}}))}),r=e.createPipelineLayout({bindGroupLayouts:[c]}),f=(y,b)=>e.createComputePipelineAsync({layout:b,compute:{module:s,entryPoint:y}}),[l,a,p]=await Promise.all([f(t?"materialCells":"cells",o),f("edges",o),f("compactIndices",r)]),h={layout:o,compute:{module:s,entryPoint:"materialCells",constants:{GLASS:1}}};let u,g;return{layout:i,cells:l,edges:a,compactLayout:c,compactIndices:p,compileGlassCells:()=>u??=e.createComputePipeline(h),prewarmGlassCells:()=>u??(g??=e.createComputePipelineAsync(h).then(y=>u??=y).finally(()=>{g=null}))}}constructor(e,t,s,n={}){this.device=e,Object.assign(this,t),this.colors=s,this.compact=n.compact===!0;const i=we.get(e),o=n.budgetBytes??i?.limit??tt;if(!Number.isSafeInteger(o)||o<0||i?.bytes>0&&i.limit!==o)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=i??{bytes:0,limit:o},this.budget.limit=o,we.set(e,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||n.lodEnabled===!0,this.proxyLevels=Array.from({length:re+1},()=>({dirty:new Map,blocked:new Map,excluded:new Set,meshes:0})),this.proxyBudget=1/0,this.spillToCpu=n.spillToCpu===!0,this.cpuKeys=new Set,this.regionRevision=0,this.tiers=(s&&this.compact?[...V,...V]:V).map((c,r)=>({...c,glass:r>=V.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[c.maxVertices*ee,c.maxIndices*2,G,...s?[c.maxVertices*(r>=V.length?Ae:Se)]:[]]})),this.scan=Array.from({length:L+1},()=>({field:new Uint8Array(D),cellRows:new Uint32Array(j)})),this.signRows=new Uint32Array(j),this.jobUpload=new ArrayBuffer(L*O),this.materialUpload=s?new ArrayBuffer(L*F):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}get additiveCapacityReached(){if(this.cpuKeys.size)return!0;const e=this.tiers.map(s=>0),t=e.slice();for(const[s,n]of this.tiers.entries()){if(!n.live.size)continue;const i=Math.min(8,Math.max(1,Math.ceil(n.live.size/16)));e[s]=n.live.size+i,t[s]=n.indexCount+Math.ceil(n.indexCount/n.live.size)*i}try{return this.planGrowth(e,t,this.budget.limit*.8),!1}catch(s){if(!(s instanceof RangeError))throw s;return!0}}planGrowth(e,t,s=this.budget.limit){const n=[];let i=this.scratch?0:ne(this.colors);const{maxBufferSize:o,maxStorageBufferBindingSize:c}=this.device.limits,r=Math.min(o,c);for(const[f,l]of this.tiers.entries()){if(!e[f])continue;const a=Math.max(l.capacity,2**Math.ceil(Math.log2(e[f]))),p=a>l.capacity?l.slotSizes.map(y=>y*a):[],h=p.reduce((y,b)=>y+b,0),u=this.compact&&!l.glass,g=u&&t[f]*4>(l.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(t[f])):0,m=u&&a>l.capacity?a*ve:0,d=u&&!l.mergedDraw?G:0;if(!(!h&&!g)){if(g>r||m>r||p.some(y=>y>r))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");n.push({tier:l,capacity:a,sizes:p,bytes:h,indexBytes:g,jobBytes:m,drawBytes:d}),i+=h+g+m+d}}if(this.budget.bytes+i>s)throw new RangeError("GPU Clay mesh byte budget exceeded");return n}createScratch(){const e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,t=n=>this.device.createBuffer({size:n,usage:e});this.scratch={jobs:t(L*O),lookup:t(fe+Ee),materials:this.colors?t(L*F):null};const s=ne(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(e,{tier:t,capacity:s,sizes:n,bytes:i}){const o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,c=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],r=n.map((y,b)=>this.device.createBuffer({size:y,usage:o|c[b]})),[f,l,a,p]=r,{jobs:h,lookup:u,materials:g}=this.scratch,m=[h,u,f,l,a,...this.colors?[g,p]:[]],d=this.device.createBindGroup({layout:this.layout,entries:m.map((y,b)=>({binding:b,resource:{buffer:y}}))});if(t.buffers){for(const[y,b]of t.buffers.entries())e.copyBufferToBuffer(b,0,r[y],0,b.size);this.retired.push({buffers:t.buffers,bytes:t.bytes})}this.allocatedBytes+=i-(t.bytes??0),this.budget.bytes+=i,Object.assign(t,{capacity:s,buffers:r,binding:d,bytes:i})}growCompaction({tier:e,indexBytes:t,jobBytes:s,drawBytes:n}){const i=(o,c,r)=>{if(!c)return;const f=e[o];e[o]=this.device.createBuffer({label:`Clay ${e.name} ${o}`,size:c,usage:r}),this.allocatedBytes+=c-(f?.size??0),this.budget.bytes+=c,f&&this.retired.push({buffers:[f],bytes:f.size})};i("mergedIndices",t,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),i("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),i("mergedDraw",n,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(e.visibleUpload=new Uint32Array(s/4)),e.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,e.buffers[1]],[7,e.visibleJobs],[8,e.mergedIndices]].map(([o,c])=>({binding:o,resource:{buffer:c}}))})}idleTrimDue(e=performance.now()){return e>=this.trimAfter&&this.tiers.some(t=>t.capacity>=4*Math.max(1,t.live.size))}trimIdleTiers(e=performance.now()){if(!this.idleTrimDue(e))return 0;this.trimAfter=e+2e3;const{device:t}=this;for(const s of this.tiers){if(s.capacity<4*Math.max(1,s.live.size))continue;const n=2**Math.ceil(Math.log2(Math.max(1,s.live.size))),i=s.slotSizes.map(u=>u*n),o=i.reduce((u,g)=>u+g,0),c=this.compact&&!s.glass,r=c?4*2**Math.ceil(Math.log2(Math.max(1,s.indexCount))):0,f=c?n*ve:0;if(this.budget.bytes+o+r+f>this.budget.limit)continue;const l=t.createCommandEncoder(),a=s.buffers,p={...s,buffers:null,bytes:0};this.growTier(l,{tier:p,capacity:n,sizes:i,bytes:o}),c&&this.growCompaction({tier:p,indexBytes:r,jobBytes:f});const h=new Map;for(const[u,g]of s.live){const m=h.size;for(const[d,y]of s.slotSizes.entries())d!==2&&l.copyBufferToBuffer(a[d],u*y,p.buffers[d],m*y,y);t.queue.writeBuffer(p.buffers[2],m*G,new Uint32Array([g.indexCount,1,m*s.maxIndices,m*s.maxVertices,0])),h.set(m,g)}t.queue.submit([l.finish()]),this.retired.push({buffers:a,bytes:s.bytes}),this.allocatedBytes-=s.bytes;for(const[u,g]of h)g.slot=u;return Object.assign(s,p,{live:h,nextSlot:h.size,free:[],revision:s.revision+1}),this.afterSubmit(),1}return 0}async prewarm(){if(this.scratch)return;const{device:e,tiers:t}=this,s=V.length,n=!!t[s];n&&(this.glassCells=await this.prewarmGlassCells());const i=[8,2,0],o=t.map((y,b)=>i[b%V.length]),c=t.map((y,b)=>y.maxIndices*o[b]),r=this.planGrowth(o,c,this.budget.limit-(n?2*(O+F):0)),f=new Ke,l=f.ensureChunk(0,0,0);for(let y=2;y<14;y++)for(let b=2;b<14;b++)for(let v=2;v<14;v++)l.sdf[X(v,b,y)]=Math.round((Math.hypot(v-8,b-8,y-8)-4.5)*16);const{vertexCount:a,edgeCount:p}=oe(f,0,0,0),h={key:l.key,coords:[0,0,0],level:0,tier:t[0],tierIndex:0,vertexCount:a,indexCount:p*6},u=t.map(()=>[]);u[0].push({record:h});const g=[h];if(n){const y=f.ensureChunk(2,0,0);y.sdf.set(l.sdf),y.setGlass(X(8,4,8),Ye);const b={...h,key:y.key,coords:[2,0,0],tier:t[s],tierIndex:s};u[s].push({record:b}),g.push(b)}const m=e.createCommandEncoder();this.commitJobs(f,m,u,[],u.map(y=>y[0]?.record.indexCount??0),r),e.queue.submit([m.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(h.tier,[h]);for(const y of u)y.length=0;const d=e.createCommandEncoder();this.commitJobs(f,d,u,g,t.map(()=>0)),e.queue.submit([d.finish()]),this.compact&&this.compactVisible(h.tier,[])}rebuild(e,t,s,n){const i=this.tiers.map(x=>x.live.size),o=this.tiers.map(x=>x.indexCount),c=e.dirtyColorChunks.size?new Set([...e.dirtyChunks,...e.dirtyColorChunks]):e.dirtyChunks,r=[];this.trackProxies&&this.invalidateProxies(e,c,r);for(const{tierIndex:x,indexCount:M}of r)i[x]--,o[x]-=M;const f=new Set;let l=!1;if(this.colors&&this.compact){for(const x of e.chunks.values())if(x.glass){l=!0;break}}const a=this.tiers.map(()=>[]);let p=0,h=0;for(const x of c){const[M,w,S,k=0]=Z(x),B=this.slots.get(x),A=this.scan[Math.min(p,L)];let T=0,z=0,P;if(!e.isLeaf(M,w,S,k))this.cpuKeys.delete(x),f.add(x);else if((!n||n.has(x))&&!this.cpuKeys.has(x)&&de(e,M,w,S,k)){if(f.add(x),!this.colors&&!e.dirtyChunks.has(x))continue;(e.chunks.has(x)||(k===0?e.canMeshUniformAirChunk(M,w,S):e.getChunk(M+1,w,S,k)||e.getChunk(M,w+1,S,k)||e.getChunk(M,w,S+1,k)))&&({vertexCount:T,edgeCount:z}=oe(e,M,w,S,k,A.field,A.cellRows,this.signRows),k&&z&&je(A)?(f.delete(x),e.dirtyChunks.add(x),z=0):z&&(P=Xe(e,M,w,S,k,A.cellRows)))}else if((!n||n.has(x))&&!this.cpuKeys.has(x)){const _=[M,w,S,k],W=n?n.get(x):Je(e,..._);ut(e,_,W,A)?(P=W,T=P.vertexCount,z=P.regularEdges,f.add(x),e.recordMeshReads(x,P.reads,!1)):B&&e.dirtyChunks.add(x)}const E=z*6+(P?.strip.length??0),U=z&&l&&(P?.glass||ot(A.cellRows)),R=z?ue(T,E)+(U?V.length:0):-1,I=this.tiers[R];B&&B.tier!==I&&(r.push(B),i[B.tierIndex]--,o[B.tierIndex]-=B.indexCount),I&&(B?.tier!==I&&i[R]++,o[R]+=E-(B?.tier===I?B.indexCount:0),h+=ae(P,I,this.colors),a[R].push({plan:P,record:{key:x,coords:[M,w,S],level:k,tier:I,tierIndex:R,vertexCount:T,indexCount:E,regularEdges:z,prefixCount:P?.prefixCount??0,mixed:!!P?.masks,lastIndex:P?.strip.at(-1)},cache:p<L?A:null}),p++)}const g=p>L||a.filter(x=>x.length).length>1?O+(this.colors?F:0):0,m=(x,M)=>this.planGrowth(i,o,this.budget.limit-M-g*x);let d,y=!1;if(p)try{d=m(p,h)}catch(x){if(!(x instanceof RangeError)||!this.proxySlots.size&&!this.spillToCpu)throw x;const M=new Set(r);for(const w of this.proxySlots.values()){if(M.has(w))continue;r.push(w),i[w.tierIndex]--,o[w.tierIndex]-=w.indexCount;const{dirty:S,blocked:k}=this.proxyLevels[w.coarse];S.delete(w.key),k.set(w.key,w.coords),y=!0}try{d=m(p,h)}catch(w){if(!(w instanceof RangeError)||!this.spillToCpu)throw w;for(const[B,A]of this.tiers.entries())i[B]=A.live.size,o[B]=A.indexCount;for(const{tierIndex:B,indexCount:A}of r)i[B]--,o[B]-=A;let S=0,k=0;for(const[B,A]of a.entries()){const T=this.tiers[B];let z=0;for(const P of A){const{key:E,indexCount:U}=P.record,R=this.slots.get(E),I=R?.tier===T;i[B]+=+!I,o[B]+=U-(I?R.indexCount:0);try{const _=ae(P.plan,T,this.colors);m(S+1,k+_),k+=_,S++,A[z++]=P}catch(_){if(!(_ instanceof RangeError))throw _;i[B]--,o[B]-=U,I&&r.push(R),f.delete(E),this.cpuKeys.add(E),e.dirtyChunks.add(E)}}A.length=z}d=S?m(S,k):void 0}}const b=this.commitJobs(e,t,a,r,o,d,s);y&&(this.proxyBudget=this.budget.bytes);for(const x of f)e.dirtyChunks.delete(x),e.clearDirtyColor(x);const v=a.reduce((x,M)=>x+M.length,0);return{updates:v,changed:v>0||r.length>0,...b,bytes:v*O+b.materialBytesUploaded,gpuKeys:[...f]}}invalidateProxies(e,t,s){this.regionRevision++;const n=this.proxySlots.size?new Set:null;for(const i of t)this.visitRenderAncestors(Z(i),(o,c,r)=>{const{dirty:f,blocked:l,excluded:a}=this.proxyLevels[r];l.delete(o),a.delete(o),f.set(o,c),this.proxySlots.has(o)&&n.add(o)});if(n)for(const i of n)s.push(this.proxySlots.get(i))}visitRenderAncestors([e,t,s,n=0],i){const o=1<<n,c=Math.floor(e/o),r=Math.floor(t/o),f=Math.floor(s/o);for(let l=1;l<=re;l++){const a=1<<l,p=2*a/16,h=Math.floor((c-p)/a),u=Math.floor((c+1+p)/a),g=Math.floor((r-p)/a),m=Math.floor((r+1+p)/a),d=Math.floor((f-p)/a),y=Math.floor((f+1+p)/a);for(let b=d;b<=y;b++)for(let v=g;v<=m;v++)for(let x=h;x<=u;x++){const M=rt(x,v,b,l);i(M,[x,v,b],l)}}}retryBlockedProxies(){for(const{dirty:e,blocked:t}of this.proxyLevels){for(const[s,n]of t)e.set(s,n);t.clear()}}hasProxyWork(e){return e.strokeActive||e.dirtyChunks.size||e.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:t,blocked:s})=>t.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(e,t,s=0){const{dirty:n,blocked:i,excluded:o,meshes:c}=this.proxyLevels[e];if(!t)return c>0&&!n.size&&!i.size&&!o.size;let r=!1;for(const f of t){if(n.has(f)||i.has(f)||o.has(f))return!1;const l=this.proxySlots.get(f);if(l&&s*l.error>.5)return!1;r||=!!l}return r}packRenderNode(e,t,s,n){const i=1<<s,[o,c,r]=t.map(m=>m*i);for(let m=-1;m<=i;m++)for(let d=-1;d<=i;d++)for(let y=-1;y<=i;y++){if(!e.isLeaf(o+y,c+d,r+m,0))return null;const b=Be(o+y,c+d,r+m);if(this.cpuKeys.has(b)||this.slots.get(b)?.tier.glass)return null}const f=ct(e,...t,s,n.field,n.cellRows,this.signRows),l=(i-1)/2,a=Array.from({length:16*i},(m,d)=>2+Math.floor((d-l)/i)),p=new Int8Array(n.field.buffer,n.field.byteOffset,D);let h=0,u,g;for(let m=0;m<i;m++)for(let d=0;d<i;d++)for(let y=0;y<i;y++){const b=e.getChunk(o+y,c+d,r+m);if(!b)continue;const{sdf:v,rgb:x,mat:M,flat:w}=b,S=[e.getChunk(o+y+1,c+d,r+m)?.sdf,e.getChunk(o+y,c+d+1,r+m)?.sdf,e.getChunk(o+y,c+d,r+m+1)?.sdf];for(let k=0;k<v.length;k++){const B=v[k]<0;if(B){const U=x[k*3]|x[k*3+1]<<8|x[k*3+2]<<16,R=M[k*2]|M[k*2+1]<<8|(w?.[k]??0)<<16;if(u??=U,g??=R,U!==u||R!==g)return null}const A=a[16*y+(k&15)]+20*a[16*d+(k>>4&15)]+400*a[16*m+(k>>8)];let T=!1;for(let U=0;U<8;U++){const R=(U&1)+(U&2)*10+(U&4)*100;if(!!(n.field[A+R]&128)===B){T=!0;break}}if(!T)return null;const z=k&15,P=k>>4&15,E=k>>8;for(let U=0;U<3;U++){const R=U===0?z:U===1?P:E,I=1<<4*U,_=R<15?v[k+I]:S[U]?.[k-15*I]??127;if(_<0===B)continue;const W=v[k]/(v[k]-_);h=Math.max(h,dt(p,(16*y+z-l+(U===0?W:0))/i,(16*d+P-l+(U===1?W:0))/i,(16*m+E-l+(U===2?W:0))/i,i))}}}return{...f,error:h}}updateProxies(e,t,s=4,n=1/0){if(!this.trackProxies||!this.hasProxyWork(e))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const i=this.tiers.map(a=>a.live.size),o=this.tiers.map(a=>a.indexCount),c=this.tiers.map(()=>[]);let r,f=0,l=0;for(let a=1;a<=re;a++){const{dirty:p,blocked:h}=this.proxyLevels[a];for(const[u,g]of p){if(f>=Math.min(s,4)||f&&performance.now()>=n)break;f++,p.delete(u);const m=this.scan[l],d=this.packRenderNode(e,g,a,m);if(!d){this.proxyLevels[a].excluded.add(u);continue}const{vertexCount:y,edgeCount:b}=d;if(!b)continue;const v=b*6,x=ue(y,v);i[x]++,o[x]+=v;try{r=this.planGrowth(i,o,this.budget.limit-(l?(l+1)*(O+(this.colors?F:0)):0))}catch(M){if(!(M instanceof RangeError))throw M;i[x]--,o[x]-=v,h.set(u,g);continue}c[x].push({record:{key:u,coords:g,level:0,coarse:a,error:d.error,tier:this.tiers[x],tierIndex:x,vertexCount:y,indexCount:v},cache:m}),l++}}return l&&this.commitJobs(e,t,c,[],o,r),this.proxyBudget=this.budget.bytes,l}commitJobs(e,t,s,n,i,o,c){if(this.trimAfter=performance.now()+2e3,o?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const l of o)l.bytes&&this.growTier(t,l),this.compact&&!l.tier.glass&&this.growCompaction(l)}finally{this.device.popErrorScope().then(l=>{l&&(this.failure=l)},l=>{this.failure=l})}}for(const l of n){const{key:a,tier:p,slot:h,indexCount:u,coarse:g}=l;g?(this.proxySlots.delete(a),this.proxyLevels[g].meshes--):(this.slots.delete(a),this.triangles-=u/3),p.live.delete(h),p.free.push(h),p.revision++,t.clearBuffer(p.buffers[2],h*G,G)}const r=s.reduce((l,a)=>l+Math.ceil(a.length/L),0);let f=0;for(const[l,a]of s.entries()){const p=this.tiers[l];p.indexCount=i[l],a.length&&p.revision++;for(const{record:h}of a){const{coarse:u,key:g}=h,m=u?this.proxySlots:this.slots,d=m.get(g),y=d?.slot??p.free.pop()??p.nextSlot++;h.slot=y,m.set(g,h),p.live.set(y,h),u?this.proxyLevels[u].meshes++:this.triangles+=(h.indexCount-(d?.indexCount??0))/3}for(let h=0;h<a.length;h+=L)f+=this.dispatch(e,t,p,a,h,r>1,c,!o?.some(u=>u.tier===p&&u.bytes))}return{batches:r,materialBytesUploaded:f}}compactVisible(e,t){const{visibleUpload:s,maxIndices:n,maxVertices:i,live:o,mergedDraw:c}=e;let r=0,f=0,l=0;for(const{slot:u}of t){const{indexCount:g,lastIndex:m}=o.get(u);s[l++]=u*(n/2),s[l++]=r,s[l++]=g&-2,g&1&&this.device.queue.writeBuffer(e.mergedIndices,(r+g-1)*4,new Uint32Array([u*i+m])),s[l++]=u*i,r+=g,f=Math.max(f,g)}const{queue:a}=this.device;if(this.mergedCommand[0]=r,a.writeBuffer(c,0,this.mergedCommand),!r)return!1;a.writeBuffer(e.visibleJobs,0,s,0,l);const p=this.device.createCommandEncoder(),h=p.beginComputePass({label:"Clay compact indices"});return h.setPipeline(this.compactIndices),h.setBindGroup(0,e.compactionBinding),h.dispatchWorkgroups(Math.ceil(f/128),t.length),h.end(),a.submit([p.finish()]),!0}stage(e){if(this.budget.bytes+e>this.budget.limit)throw new RangeError("GPU Clay staging budget exceeded");const t=this.device.createBuffer({size:e,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});return this.retired.push({buffers:[t],bytes:e}),this.budget.bytes+=e,t}stagePrefixes(e,t,s,n,i,o){let c=0;for(let u=n;u<n+i;u++)c+=ae(s[u].plan,t,this.colors);if((!c||!o)&&e.clearBuffer(this.scratch.lookup,0,i*4),!c)return[];const r=o?null:this.stage(c),f=o?new ArrayBuffer(c):r.getMappedRange(),l=[],a=[];let p=0;const h=(u,g,m,d)=>{d&&u.push([r,p,g,m,d]),p+=d};for(let u=0;u<i;u++){const{plan:g,record:m}=s[n+u];if(!g)continue;const{slot:d,indexCount:y,regularEdges:b}=m,{vertices:v,appearance:x,seeds:M,prefixCount:w,strip:S}=g;if(new Uint32Array(f,p,1)[0]=w,h(l,this.scratch.lookup,u*4,4),M.length){const k=new Uint32Array(f,p,q);for(let B=0;B<M.length;B+=2)k[M[B]]=M[B+1];h(l,this.scratch.lookup,fe+u*q*4,q*4)}if(new Float32Array(f,p,v.length).set(v),h(l,t.buffers[0],d*t.slotSizes[0],v.byteLength),this.colors){const k=t.glass?8:7,B=new Float32Array(f,p,w*k);for(let A=0;A<w;A++)B.set(x.subarray(A*8,A*8+k),A*k);h(l,t.buffers[3],d*t.slotSizes[3],B.byteLength)}S.length&&(new Uint16Array(f,p,S.length).set(S),h(a,t.buffers[1],d*t.slotSizes[1]+b*12,ce(S.byteLength)),new Uint32Array(f,p,1)[0]=y,h(a,t.buffers[2],d*G,4))}if(o){this.device.queue.writeBuffer(this.scratch.lookup,0,new Uint32Array(i));for(const[,u,g,m,d]of l)this.device.queue.writeBuffer(g,m,f,u,d)}else{r.unmap();for(const u of l)e.copyBufferToBuffer(...u)}return a}dispatch(e,t,s,n,i,o,c,r){const f=Math.min(L,n.length-i),l=f*O,a=this.jobUpload,p=this.materialUpload;let h=0;for(let b=0;b<f;b++){const{record:v,cache:x,plan:M}=n[i+b],{coords:w,level:S,coarse:k,slot:B}=v,A=b*O,T=new Uint8Array(a,A,D),z=new Uint32Array(a,A+Te,j);x?(T.set(x.field),z.set(x.cellRows)):M?.masks?(pe(e,...w,S,T),z.set(M.cellRows)):oe(e,...w,S,T,z,this.signRows);const P=new Uint32Array(a,A+Ue,4);if(P[3]=+!!M?.masks,M?.masks)new Uint32Array(a,A+Re,384).set(M.masks);else if(M)for(let R=0;R<M.seeds.length;R+=2){const I=M.seeds[R];z[Math.floor(I/17)]&=~(1<<I%17)}const E=k?1<<k:1,U=(E-1)/(2*E);if(new Float32Array(a,A+D,4).set([w[0]*16+U,w[1]*16+U,w[2]*16+U,e.levelVoxelSize(S)*E]),new Uint32Array(a,A+D+16,4).set([B*s.maxVertices,B*s.maxIndices,B,s.maxVertices]),this.colors){const R=new Uint32Array(a,A+ze,Pe),I=new Uint32Array(p,h*F,F/4);P[2]=h,(k?lt:at)(e,...w,k||S,z,I,P,R,v)||h++,v.hasFacetedVertices||=!!M?.faceted}}const u=h*F,g=this.scratch;if(o){const b=this.stage(l+u),v=new Uint8Array(b.getMappedRange());v.set(new Uint8Array(a,0,l)),u&&v.set(new Uint8Array(p,0,u),l),b.unmap(),t.copyBufferToBuffer(b,0,g.jobs,0,l),u&&t.copyBufferToBuffer(b,l,g.materials,0,u)}else this.device.queue.writeBuffer(g.jobs,0,a,0,l),u&&this.device.queue.writeBuffer(g.materials,0,p,0,u);const m=r&&!o&&!n.some(b=>b.plan?.strip.length),d=this.stagePrefixes(t,s,n,i,f,m),y=t.beginComputePass({timestampWrites:c?.pair("compute")});y.setBindGroup(0,s.binding),y.setPipeline(s.glass?this.glassCells??=this.compileGlassCells():this.cells),y.dispatchWorkgroups(Math.ceil(q/64),f),y.setPipeline(this.edges),y.dispatchWorkgroups(16**3/64,f),y.end();for(const b of d)t.copyBufferToBuffer(...b);return u}drawAll(e){for(const t of this.tiers){if(!t.live.size)continue;const[s,n,i]=t.buffers;e.setVertexBuffer(0,s),e.setIndexBuffer(n,"uint16");for(const[o,c]of t.live)c.coarse||e.drawIndexedIndirect(i,o*G)}}async read(e){const t=this.slots.get(e)??this.proxySlots.get(e);if(!t)return null;const{tier:s,slot:n,vertexCount:i,indexCount:o}=t,{device:c}=this,[r,f,l]=s.buffers,a=i*ee,p=ce(o*2),h=a+p,u=c.createBuffer({size:h+G,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const g=c.createCommandEncoder();g.copyBufferToBuffer(r,n*s.slotSizes[0],u,0,a),g.copyBufferToBuffer(f,n*s.slotSizes[1],u,a,p),g.copyBufferToBuffer(l,n*G,u,h,G),c.queue.submit([g.finish()]),await u.mapAsync(GPUMapMode.READ);const m=u.getMappedRange().slice(0),d=new Uint32Array(m,h,1)[0];return{vertices:new Float32Array(m,0,a/4),vertexStride:ee/4,indices:new Uint16Array(m,a,d)}}finally{u.destroy()}}async countTriangles(){const e=this.tiers.filter(i=>i.live.size).map(i=>({commands:i.buffers[2],slots:[...i.live.values()].filter(o=>!o.coarse).map(o=>o.slot)}));if(!e.length)return 0;const t=this.device,s=e.reduce((i,{commands:o})=>i+o.size,0),n=t.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const i=t.createCommandEncoder();let o=0;for(const{commands:f}of e)i.copyBufferToBuffer(f,0,n,o,f.size),o+=f.size;t.queue.submit([i.finish()]),await n.mapAsync(GPUMapMode.READ);const c=new Uint32Array(n.getMappedRange());let r=0;o=0;for(const{commands:f,slots:l}of e){for(const a of l)r+=c[(o+a*G)/4]/3;o+=f.size}return r}finally{n.destroy()}}afterSubmit(){if(!this.retired.length)return;const e=this.retired.splice(0),t=()=>this.release(e);this.device.queue.onSubmittedWorkDone().then(t,t)}release(e){for(const{buffers:t,bytes:s}of e){for(const n of t)n.destroy();this.budget.bytes-=s}}dispose(){const e=this.retired.splice(0);for(const t of this.tiers){t.buffers&&e.push({buffers:t.buffers,bytes:t.bytes});const s=[t.mergedIndices,t.mergedDraw,t.visibleJobs].filter(Boolean);s.length&&e.push({buffers:s,bytes:s.reduce((n,i)=>n+i.size,0)}),t.buffers=null,t.binding=null,t.mergedIndices=t.mergedDraw=t.visibleJobs=t.compactionBinding=t.visibleUpload=null,t.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:t,blocked:s,excluded:n}of this.proxyLevels)n.clear(),t.clear(),s.clear();this.triangles=0,this.scratch&&e.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:ne(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(e)}}const Ce=new WeakMap,ht="Clay WebGPU surface",pt={destroy(){}};function ke(C,[e,t,s],n,i=0){const o=i?(1-1/(1<<i))*.5:0;return C.min.set(e*K+o-1,t*K+o-1,s*K+o-1).multiplyScalar(n),C.max.set((e+1)*K+o,(t+1)*K+o,(s+1)*K+o).multiplyScalar(n),C}function Me(C,{buffers:[e,t,s,n],mergedIndices:i,mergedDraw:o},c){const r=c!==void 0,f=ee/4,l=(r?Ae:Se)/4,a=new xe(new Float32Array(f*3),f),p=new xe(new Float32Array(l*3),l),h=new De(r?new Uint16Array(3):new Uint32Array(3),1),u=new qe(new Uint32Array(5),1),g=[[a,e],[p,n],[h,r?t:i],[u,r?s:o]];for(const[d,y]of g)C.get(d).buffer=y;const m=new We;return m.setAttribute("position",new N(a,3,0)),m.setAttribute("normal",new N(a,3,3)),m.setAttribute("color",new N(p,3,0)),m.setAttribute("aRoughMetal",new N(p,2,3)),m.setAttribute("aFlatness",new N(p,2,5)),r&&m.setAttribute("aTranslucency",new N(p,1,7)),m.setIndex(h),m.setIndirect(u,r?c*G:0),m.boundingSphere=new Ne,{geometry:m,bindings:g}}class Oe{static async create(e,t,s){const{device:n}=e;let i=Ce.get(n);i||(i=te.compile(n,!0),Ce.set(n,i));const o=new te(n,await i,!0,{...s,compact:!0});return new Oe(e,t,o,s)}constructor(e,t,s,{lodEnabled:n=!0,lodPixelThreshold:i=2.6}={}){this.backend=e,this.device=e.device,this.material=t,this.surface=s,this.renderTiers=s.tiers.map(o=>({tier:o,slotBounds:new Map,glassMeshes:o.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=n,this.lodPixelThreshold=i,this.lodLevel=0,this.regions=[],this.cut=new Set,this.cutRevision=0,this.compactionRuns=0,this.clipMatrix=new ge,this.inverseWorld=new ge,this.fineBounds=new J,this.bufferSize=new Ve,this.cameraPosition=new me,this.eyeTemp=new me,this.eyeFrusta=[new se,new se]}get mesh(){return this.renderTiers.find(e=>e.mesh?.visible)?.mesh??this.renderTiers.find(e=>e.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(e){this._previewKeys=e,this.cutFrame=void 0;for(const{glassMeshes:t}of this.renderTiers)if(t)for(const{key:s,mesh:n}of t.values())n.visible=!e?.has(s)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((e,t)=>e+t.renderedTriangles,0)}get hasCpuOverflow(){return this.surface.cpuKeys.size>0}forgetEmptyCpuChunk(e){this.surface.cpuKeys.delete(e)}get additiveCapacityReached(){return this.surface.additiveCapacityReached}get failure(){return this.surface.failure}async prewarm(e,t){await this.surface.prewarm(),this.volume=e,this.group=t,this.syncTiers()}*fineChunksInRegion(e){for(const{tier:t,slotBounds:s}of this.renderTiers)for(const[n,{box:i,coarse:o}]of s)!o&&e(i)&&(yield t.live.get(n))}*raycastChunks(e){for(const t of this.fineChunksInRegion(s=>e.intersectsBox(s)))this.previewKeys?.has(t.key)||(yield t)}needsPartition(e,t){return!this.surface.cpuKeys.has(t)&&!de(e,...Z(t))}canDispatch(e,t){return!this.surface.cpuKeys.has(t)&&de(e,...Z(t))}update(e,t,s){if(this.volume=s?.live??e,this.group=t,!e.dirtyChunks.size&&!e.dirtyColorChunks.size)return[];const{device:n}=this,i=n.createCommandEncoder(),{gpuKeys:o,changed:c}=this.surface.rebuild(e,i,void 0,s?.gpuCandidates);if(s&&!e.maxChunkLevel)for(const r of e.dirtyChunks)this.surface.cpuKeys.add(r);return c&&(n.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers()),o}hasLodWork(e){return this.lodEnabled&&this.surface.hasProxyWork(e)}updateProxies(e,t=4,s=1/0){if(e!==this.volume||!this.hasLodWork(e))return 0;const n=this.device.createCommandEncoder(),i=this.surface.updateProxies(e,n,t,performance.now()+s);return i&&(this.device.queue.submit([n.finish()]),this.surface.afterSubmit(),this.syncTiers()),i}flushLodProxies(e){if(e!==this.volume)return 0;let t=0;for(;this.hasLodWork(e);)t+=this.updateProxies(e,L);return t}syncTiers(){this.cutFrame=void 0,this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const e of this.renderTiers){const{tier:t}=e;if(t.buffers){if(t.glass){this.hasGlass||=t.live.size>0,this.syncGlassTier(e);continue}(e.buffers!==t.buffers||e.mergedIndices!==t.mergedIndices)&&this.registerTier(e,this.group),e.mesh.visible=t.live.size>0,this.updateBounds(e,this.volume),e.mesh.visible||(e.renderedTriangles=0,this.compact(e,[]))}}}syncGlassTier({tier:e,glassMeshes:t,slotBounds:s}){for(const[n,i]of t)(i.buffers!==e.buffers||e.live.get(n)?.key!==i.key)&&(i.mesh.removeFromParent(),this.retireRegistration(i.registration),t.delete(n),s.delete(n));for(const[n,i]of e.live){let o=t.get(n);if(!o){const l=Me(this.backend,e,n),a=new ye(l.geometry,this.material.getGlassVariant());a.name="Clay WebGPU glass",a.matrixAutoUpdate=!1,a.matrixWorldAutoUpdate=!1,a.matrixWorld=this.group.matrixWorld,a.raycast=()=>{},Ze(a),o={key:i.key,mesh:a,registration:l,buffers:e.buffers},t.set(n,o),this.group.add(a)}const{mesh:c}=o,{geometry:r}=c,f=ke(r.boundingBox??=new J,i.coords,this.volume.levelVoxelSize(i.level));i.mixed&&f.expandByScalar(this.volume.voxelSize),f.getBoundingSphere(r.boundingSphere),r.userData.hasFacetedVertices=i.hasFacetedVertices,c.visible=!this.previewKeys?.has(i.key),s.set(n,{box:f,coarse:0})}}registerTier(e,t){const{tier:s,registration:n}=e;e.mesh?.removeFromParent(),e.buffers=s.buffers,e.mergedIndices=s.mergedIndices,e.registration=Me(this.backend,s);const i=e.mesh=new ye(e.registration.geometry,this.material);i.name=ht,i.userData.clayTier=s.name,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.matrixWorld=t.matrixWorld,i.raycast=()=>{},i.onBeforeRender=(o,c,r)=>this.cull(e,r,o),t.add(i),n&&this.retireRegistration(n)}updateBounds({tier:e,registration:t,slotBounds:s},n){const{geometry:i}=t,o=(i.boundingBox??=new J).makeEmpty();let c=!1;for(const r of s.keys())e.live.has(r)||s.delete(r);for(const[r,{key:f,coords:l,level:a,coarse:p=0,mixed:h,hasFacetedVertices:u}]of e.live){c||=u===!0;const g=n.levelVoxelSize(a)*(1<<p);let m=s.get(r);if(m?.key!==f||m.size!==g||m.mixed!==h){const d=ke(m?.box??new J,l,g,p);h&&d.expandByScalar(n.voxelSize);const y=(d.min.x+d.max.x)*.5,b=(d.min.y+d.max.y)*.5,v=(d.min.z+d.max.z)*.5;s.set(r,m={key:f,size:g,coarse:p,mixed:h,box:d,cx:y,cy:b,cz:v,distSq:0})}o.union(m.box),p||this.fineBounds.union(m.box)}o.getBoundingSphere(i.boundingSphere),i.userData.hasFacetedVertices=c}buildRegions(){const{surface:e}=this,t=new Map,s=this.regionByKey,n=c=>{for(;c.parent;)c.parent=c.parent.parent??c.parent,c=c.parent;return c},i=[];for(const c of e.slots.values()){const r={record:c,keys:[[],[],[]]};i.push(r),e.visitRenderAncestors([...c.coords,c.level],(f,l,a)=>{r.keys[a].push(f);const p=t.get(f);if(!p)t.set(f,r);else{const h=n(p),u=n(r);h!==u&&(u.parent=h)}})}const o=new Map;this.regionByKey=new Map,this.regionByProxy=new Map;for(const c of i){const r=n(c),{record:f,keys:l}=c;let a=o.get(r);a||(a={keys:[new Set,new Set,new Set],bounds:new J,pinned:!1,level:s?.get(f.key)?.level??0},o.set(r,a)),this.regionByKey.set(f.key,a),a.keys[0].add(f.key),a.bounds.union(this.renderTiers[f.tierIndex].slotBounds.get(f.slot).box),a.pinned||=!!(f.level||f.mixed||f.tier.glass);for(let p=1;p<=2;p++)for(const h of l[p])a.keys[p].add(h),this.regionByProxy.set(h,a)}this.regions=[...o.values()],this.regionRevision=e.regionRevision}selectStereoCut(e,t,s){const{volume:n,surface:i}=this;this.regionRevision!==i.regionRevision&&this.buildRegions();const o=new Set,c=d=>i.visitRenderAncestors(Z(d),y=>o.add(this.regionByProxy.get(y)));for(const d of n.dirtyChunks)c(d);for(const d of n.dirtyColorChunks)c(d);for(const d of i.cpuKeys)c(d);if(this.previewKeys)for(const d of this.previewKeys)c(d);const r=t.elements,f=Math.hypot(r[0],r[1],r[2]),l=Math.hypot(r[4],r[5],r[6]),a=Math.hypot(r[8],r[9],r[10]),p=Math.max(f,l,a),h=Math.min(f,l,a),u=s?.getRenderTarget?.()?.viewport?.w??s?.getDrawingBufferSize?.(this.bufferSize).y;this.inverseWorld.copy(t).invert();const g=this.spareCut??new Set;g.clear(),this.lodLevel=0;for(const d of this.regions){const y=d.level;if(d.level=0,this.lodEnabled&&p&&!d.pinned&&!o.has(d)){let b=0;for(const v of e){this.eyeTemp.setFromMatrixPosition(v.matrixWorld).applyMatrix4(this.inverseWorld);const x=Math.max(.05,d.bounds.distanceToPoint(this.eyeTemp)*h),M=(v.viewport?.w??u)||2145,w=n.voxelSize*p*.5*M*Math.abs(v.projectionMatrix.elements[5]);b=Math.max(b,v.isOrthographicCamera?w:w/x)}for(let v=1;v<=2;v++){const x=b*(1<<v-1),M=this.lodPixelThreshold;if((y>=v?x>M+.8:x>=M)||!i.proxyReady(v,d.keys[v],b))break;d.level=v}}this.lodLevel=Math.max(this.lodLevel,d.level);for(const b of d.keys[d.level])(!d.level||i.proxySlots.has(b))&&g.add(b)}let m=g.size!==this.cut.size;if(!m){for(const d of g)if(!this.cut.has(d)){m=!0;break}}return m&&this.cutRevision++,this.spareCut=this.cut,this.cut=g,g}cull(e,t,s){const{mesh:n,slotBounds:i,visibleEntries:o}=e,c=t.isArrayCamera?t.cameras:[t],r=s?.info?.frame;(r==null||this.cutFrame!==r||this.cutCamera!==t||this.regionRevision!==this.surface.regionRevision)&&(this.selectStereoCut(c,n.matrixWorld,s),this.cutFrame=r,this.cutCamera=t),o.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<c.length;l++){const a=c[l];this.clipMatrix.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(n.matrixWorld),(this.eyeFrusta[l]??=new se).setFromProjectionMatrix(this.clipMatrix,a.coordinateSystem,a.reversedDepth),this.eyeTemp.setFromMatrixPosition(a.matrixWorld),this.cameraPosition.add(this.eyeTemp)}c.length>1&&this.cameraPosition.multiplyScalar(1/c.length);let f=0;for(const[l,a]of i)this.cut.has(a.key)&&!this.previewKeys?.has(a.key)&&c.some((p,h)=>this.eyeFrusta[h].intersectsBox(a.box))&&(this.eyeTemp.set(a.cx,a.cy,a.cz).applyMatrix4(n.matrixWorld),a.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),a.slot=l,o.push(a),f+=e.tier.live.get(l).indexCount);e.renderedTriangles=f/3,o.length>1&&o.sort((l,a)=>l.distSq-a.distSq||l.slot-a.slot),this.compact(e,o)}compact(e,t){const{tier:s,compactedSlots:n,compactedRevision:i}=e;if(!(e.cutRevision===this.cutRevision&&i===s.revision&&n.length===t.length&&t.every(({slot:o},c)=>o===n[c]))){this.surface.compactVisible(s,t)&&this.compactionRuns++,n.length=t.length;for(let o=0;o<t.length;o++)n[o]=t[o].slot;e.compactedRevision=s.revision,e.cutRevision=this.cutRevision}}retireRegistration(e){const t=()=>{for(const[s]of e.bindings)this.backend.get(s).buffer=pt;e.geometry.dispose();for(const[s]of e.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(t,t)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)if(s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration),s.glassMeshes)for(const{mesh:n,registration:i}of s.glassMeshes.values())n.removeFromParent(),this.retireRegistration(i);const e=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>e.dispose(),()=>e.dispose())}}export{Oe as GpuClayMesh};
