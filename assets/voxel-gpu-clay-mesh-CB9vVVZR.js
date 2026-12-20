import{e as ve,g as Z,s as Ne,V as we,ej as ae,d as Ce,a3 as ke,a as We,e3 as Ye,B as Ke,a4 as Y,a1 as Je}from"./OrbitControls-Bjh4Rlf_.js";import{V as Xe,t as X,ac as He,x as q,r as ee,bS as $e,bT as Ze,bU as Qe,bV as et,D as ce,o as Be,aj as tt,C as K}from"./mr-tracking-CatySkJM.js";import"./i18n-tpaz98V8.js";const st=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
`,I=64,ne=24,Te=28,ze=32,j=20,Me=16,V=20**3,L=18**3*8,F=17**2,N=17**3,de=V+32,Re=de+16,Ee=Re+F*4,Ie=Math.ceil(18**3/32),Le=Ee+Ie*4,_=Le+384*4,he=v=>v+3&-4,pe=1<<24,it=1<<25,me=I*4,_e=I*N*4,le=v=>I*(_+(v?L:0))+me+_e,nt=160*1024**2,Se=new WeakMap,rt=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],ot=ce[0]|ce[1]<<8|ce[2]<<16,at=Be[0]|Be[1]<<8,se=new Array(27),J=new Uint32Array(324),fe=2,xe=[],ct=(v,t,e,s)=>`lod${s}:${ee(v,t,e)}`,O=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:N,maxIndices:16**3*3*6})]);function ge(v,t){return O.findIndex(e=>v<=e.maxVertices&&t<=e.maxIndices)}function ye(v,t,e,s,n=0){return v.hasUniformMeshNeighborhood(t,e,s,n)}function Ge(v,t,e,s,n){let i=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)for(let r=-1;r<=1;r++)se[i++]=v.getChunk(t+r,e+c,s+a,n)}function je(v){J.fill(0);for(let t=0;t<17;t++)for(let e=0;e<17;e++){const s=v[t*17+e];if(!s)continue;const n=s|s<<1,i=t*18+e;J[i]|=n,J[i+1]|=n,J[i+18]|=n,J[i+19]|=n}return J}function lt(v){if(!se.some(e=>e?.glass))return!1;const t=je(v);for(let e=0;e<18;e++)for(let s=0;s<18;s++){let n=t[e*18+s];const i=(e+15>>4)*9+(s+15>>4)*3,a=X(0,s-1&15,e-1&15);for(;n;){const c=n&-n;n^=c;const r=31-Math.clz32(c);if(se[i+(r+15>>4)]?.glass?.[a+(r-1&15)])return!0}}return!1}function ft(v,t,e,s,n,i,a,c,r,l){return Ge(v,t,e,s,n),Fe(i,a,c,r,l)}function Fe(v,t,e,s,n,i=0){const a=je(v);let c=!0,r=!1,l=0,f=0,o=-1;const h=n?.tier?.glass;s.fill(0);for(let d=0;d<18;d++){const u=d+15>>4;for(let m=0;m<18;m++){const y=d*18+m;let p=a[y];if(!p)continue;const g=u*9+(m+15>>4)*3,x=(d-1&15)<<8|(m-1&15)<<4,b=y*18;let B=0;for(;p;){const M=p&-p,w=31-Math.clz32(M);p^=M;let k=0,C=0;const S=(b+w)*2;if(i)ht((w-1)*i,(m-1)*i,(d-1)*i,i,t,S),k=t[S],C=t[S+1];else{const z=se[g+(w+15>>4)];if(z){const A=x|w-1&15,T=A*3,R=A*2,U=z.rgb[T]|z.rgb[T+1]<<8|z.rgb[T+2]<<16;C=z.mat[R]|z.mat[R+1]<<8|(z.flat?.[A]??0)<<16,h&&z.glass&&(C|=z.glass[A]<<24);const G=z.sdf[A]<0||U!==ot||C!==at;k=U|(G?pe:0)}t[S]=k,t[S+1]=C}const P=C>>>16&255;P>=2&&(r=!0),c&&(o<0?o=P:P!==o&&(c=!1),k&pe&&(l?(k!==l||C!==f)&&(c=!1):(l=k,f=C),B|=M))}if(c&&B){const M=b>>>5,w=b&31;s[M]|=B<<w,w>14&&(s[M+1]|=B>>>32-w)}}}return e[0]=c?l|it:0,e[1]=c?f|Math.max(0,o)<<16:0,n&&(n.hasFacetedVertices=r),c}function be(v,t,e,s,n,i){Ge(v,t,e,s,n),i.fill(127);for(let a=-2;a<18;a++)for(let c=-2;c<18;c++){const r=(a+2)*400+(c+2)*20,l=((a>>4)+1)*9+((c>>4)+1)*3;for(const[f,o,h,d]of rt){const u=se[l+f]?.sdf;if(!u)continue;const m=X(o,c&15,a&15);i.set(u.subarray(m,m+h),r+d)}}}function Q(v){return Math.imul(v>>>7&16843009,16909320)>>>24}function te(v){return v-=v>>>1&1431655765,v=(v&858993459)+(v>>>2&858993459),Math.imul(v+(v>>>4)&252645135,16843009)>>>24}function ue(v,t,e,s,n=0,i=new Uint8Array(V),a=new Uint32Array(F),c=new Uint32Array(F)){return be(v,t,e,s,n,i),De(i,a,c)}function Oe(v,t,e,s,n,i){const a=n+2;for(let c=-1;c<=n;c++)for(let r=-1;r<=n;r++)for(let l=-1;l<=n;l++){const f=v.getChunk(t*n+l,e*n+r,s*n+c);i?f&&i(f.sdf,l,r,c):xe[l+1+a*(r+1+a*(c+1))]=f}}function ut(v,t,e,s,n,i=new Uint8Array(V),a=new Uint32Array(F),c=new Uint32Array(F)){const r=1<<n,l=r-1,f=16/r;return i.fill(Math.round(127/r)),Oe(v,t,e,s,r,(o,h,d,u)=>{const m=h*f,y=d*f,p=u*f,g=Math.max(m,-2),x=Math.min(m+f,18);for(let b=Math.max(p,-2);b<Math.min(p+f,18);b++)for(let B=Math.max(y,-2);B<Math.min(y+f,18);B++){const M=(b+2)*400+(B+2)*20+2;let w=X((g-m)*r,(B-y)*r,(b-p)*r);const k=l*16,C=l*256;for(let S=g;S<x;S++,w+=r){const P=o[w]+o[w+l]+o[w+k]+o[w+k+l]+o[w+C]+o[w+C+l]+o[w+C+k]+o[w+C+k+l],z=Math.round(P/(8*r));i[M+S]=P<0?Math.min(-1,z):z}}}),De(i,a,c)}function dt(v,t,e,s,n,i,a,c,r,l){const f=1<<n;Oe(v,t,e,s,f);const o=Fe(i,a,c,r,l,f);return xe.length=0,o}function ht(v,t,e,s,n,i){const a=s+2,c=xe[Math.floor(v/16)+1+a*(Math.floor(t/16)+1+a*(Math.floor(e/16)+1))];let r=0,l=0,f=0,o=0,h=0,d=0,u=0,m=0;if(c){const{sdf:y,rgb:p,mat:g,flat:x}=c,b=X(v&15,t&15,e&15),B=s-1;for(let M=0;M<8;M++){const w=b+B*((M&1)+((M&2)<<3)+((M&4)<<6));if(y[w]>=0)continue;r++,l+=p[w*3],f+=p[w*3+1],o+=p[w*3+2],h+=g[w*2],d+=g[w*2+1];const k=x?.[w]??0;u+=+(k===1),m+=+(k>=2)}}n[i]=r?pe|Math.round(l/r)|Math.round(f/r)<<8|Math.round(o/r)<<16:0,n[i+1]=r?Math.round(h/r)|Math.round(d/r)<<8|et(u,m,r)<<16:0}function Ve({field:v,cellRows:t}){for(let e=0;e<t.length;e++){let s=t[e];for(;s;){const n=s&-s;s^=n;const i=(1+Math.floor(e/17))*400+(1+e%17)*20+1+(31-Math.clz32(n));let a=0;for(let c=0;c<8;c++)v[i+(c&1)+(c&2)*10+(c&4)*100]&128&&(a|=1<<c);if(Qe[a])return!0}}return!1}function De(v,t,e){t.fill(0);const s=new Uint32Array(v.buffer,v.byteOffset,V/4);let n=0,i=131071;for(let r=0;r<17;r++)for(let l=0;l<17;l++){const f=(r+2)*100+(l+2)*5,o=(Q(s[f])>>>2|Q(s[f+1])<<2|Q(s[f+2])<<6|Q(s[f+3])<<10|Q(s[f+4])<<14)&131071;e[r*17+l]=o,n|=o,i&=o}if(!n||i===131071)return{vertexCount:0,edgeCount:0};let a=0;for(let r=0;r<16;r++)for(let l=0;l<16;l++){const f=r*17+l,o=e[f],h=(o^o>>>1)&65535,d=(o^e[f+1])&65535,u=(o^e[f+17])&65535;a+=te(h)+te(d)+te(u);const m=h<<1,y=d|d<<1,p=u|u<<1;t[f]|=m,t[f+1]|=m|y,t[f+17]|=m|p,t[f+18]|=m|y|p}let c=0;for(const r of t)c+=te(r);return{vertexCount:c,edgeCount:a}}function pt(v,t,e,s){if(!e?.indexCount||ge(e.vertexCount,e.indexCount)<0||e.strip.length%3||e.strip.some(r=>r>=e.prefixCount)||e.indexCount!==e.regularEdges*6+e.strip.length||e.vertexCount!==e.prefixCount+e.activeCells||e.vertices.length!==e.prefixCount*6||e.appearance.length!==e.prefixCount*8||e.masks.length!==384||e.cellRows.length!==F||e.seeds.length%2)return!1;be(v,t[0],t[1],t[2],t[3]??0,s.field);const{field:n,cellRows:i}=s;i.fill(0);let a=0,c=0;for(let r=0;r<e.masks.length;r++){const l=r>>7,f=l===0?1:l===1?20:400,o=l===0?17:l===1?289:1,h=l===0?289:l===1?1:17;let d=e.masks[r];for(;d;){const u=(r&127)*32+31-Math.clz32(d&-d);d&=d-1;const m=u&15,y=u>>4&15,p=u>>8,g=m+20*y+400*p+842;if(!((n[g]^n[g+f])&128))return!1;const x=m+17*y+289*p+307;for(let b=0;b<4;b++){const B=x-(b&1?o:0)-(b&2?h:0);i[Math.floor(B/17)]|=1<<B%17}a++}}for(let r=0;r<e.seeds.length;r+=2){const l=e.seeds[r],f=Math.floor(l/17),o=1<<l%17;if(!(i[f]&o)||e.seeds[r+1]>=e.prefixCount)return!1;i[f]&=~o}for(let r=0;r<F;r++){if(i[r]!==e.cellRows[r])return!1;c+=te(i[r])}return a!==e.regularEdges||c!==e.activeCells?!1:!t[3]||!Ve(s)}function ie(v,t,e){return v?4+(v.seeds.length?N*4:0)+v.vertices.byteLength+(e?v.prefixCount*t.slotSizes[3]/t.maxVertices:0)+(v.strip.length?he(v.strip.byteLength)+4:0):0}function mt(v,t,e,s,n){const i=Math.floor(t),a=Math.floor(e),c=Math.floor(s);t-=i,e-=a,s-=c;const r=i+a*20+c*400+842;let l=0,f=0,o=0,h=0;for(let u=0;u<8;u++){const m=v[r+(u&1)+(u&2)*10+(u&4)*100],y=u&1?t:1-t,p=u&2?e:1-e,g=u&4?s:1-s;l+=m*y*p*g,f+=m*(u&1?1:-1)*p*g,o+=m*y*(u&2?1:-1)*g,h+=m*y*p*(u&4?1:-1)}const d=Math.sqrt(f*f+o*o+h*h);return d?n*Math.abs(l)/d:1/0}class re{static async create(t,e={}){const s=e.materials===!0;return new re(t,await this.compile(t,s),s,e)}static async compile(t,e){const s=t.createShaderModule({code:st}),n=(await s.getCompilationInfo()).messages.filter(g=>g.type==="error");if(n.length)throw new Error(n.map(({lineNum:g,message:x})=>[g,x].join(" ")).join(`
`));const i=t.createBindGroupLayout({entries:Array.from({length:e?7:5},(g,x)=>({binding:x,visibility:GPUShaderStage.COMPUTE,buffer:{type:x===0||x===5?"read-only-storage":"storage"}}))}),a=t.createPipelineLayout({bindGroupLayouts:[i]}),c=t.createBindGroupLayout({entries:[3,7,8].map(g=>({binding:g,visibility:GPUShaderStage.COMPUTE,buffer:{type:g===7?"read-only-storage":"storage"}}))}),r=t.createPipelineLayout({bindGroupLayouts:[c]}),l=(g,x)=>t.createComputePipelineAsync({layout:x,compute:{module:s,entryPoint:g}}),[f,o,h]=await Promise.all([l(e?"materialCells":"cells",a),l("edges",a),l("compactIndices",r)]),d={layout:a,compute:{module:s,entryPoint:"materialCells",constants:{GLASS:1}}};let u,m;return{layout:i,cells:f,edges:o,compactLayout:c,compactIndices:h,compileGlassCells:()=>u??=t.createComputePipeline(d),prewarmGlassCells:()=>u??(m??=t.createComputePipelineAsync(d).then(g=>u??=g).finally(()=>{m=null}))}}constructor(t,e,s,n={}){this.device=t,Object.assign(this,e),this.colors=s,this.compact=n.compact===!0;const i=Se.get(t),a=n.budgetBytes??i?.limit??nt;if(!Number.isSafeInteger(a)||a<0||i?.bytes>0&&i.limit!==a)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=i??{bytes:0,limit:a},this.budget.limit=a,Se.set(t,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||n.lodEnabled===!0,this.proxyLevels=Array.from({length:fe+1},()=>({dirty:new Map,blocked:new Map,excluded:new Set,meshes:0})),this.proxyBudget=1/0,this.spillToCpu=n.spillToCpu===!0,this.cpuKeys=new Set,this.regionRevision=0,this.tiers=(s&&this.compact?[...O,...O]:O).map((c,r)=>({...c,glass:r>=O.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[c.maxVertices*ne,c.maxIndices*2,j,...s?[c.maxVertices*(r>=O.length?ze:Te)]:[]]})),this.scan=Array.from({length:I+1},()=>({field:new Uint8Array(V),cellRows:new Uint32Array(F)})),this.signRows=new Uint32Array(F),this.jobUpload=new ArrayBuffer(I*_),this.materialUpload=s?new ArrayBuffer(I*L):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}get additiveCapacityReached(){if(this.cpuKeys.size)return!0;const t=this.tiers.map(s=>0),e=t.slice();for(const[s,n]of this.tiers.entries()){if(!n.live.size)continue;const i=Math.min(8,Math.max(1,Math.ceil(n.live.size/16)));t[s]=n.live.size+i,e[s]=n.indexCount+Math.ceil(n.indexCount/n.live.size)*i}try{return this.planGrowth(t,e,this.budget.limit*.8),!1}catch(s){if(!(s instanceof RangeError))throw s;return!0}}planGrowth(t,e,s=this.budget.limit){const n=[];let i=this.scratch?0:le(this.colors);const{maxBufferSize:a,maxStorageBufferBindingSize:c}=this.device.limits,r=Math.min(a,c);for(const[l,f]of this.tiers.entries()){if(!t[l])continue;const o=Math.max(f.capacity,2**Math.ceil(Math.log2(t[l]))),h=o>f.capacity?f.slotSizes.map(g=>g*o):[],d=h.reduce((g,x)=>g+x,0),u=this.compact&&!f.glass,m=u&&e[l]*4>(f.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(e[l])):0,y=u&&o>f.capacity?o*Me:0,p=u&&!f.mergedDraw?j:0;if(!(!d&&!m)){if(m>r||y>r||h.some(g=>g>r))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");n.push({tier:f,capacity:o,sizes:h,bytes:d,indexBytes:m,jobBytes:y,drawBytes:p}),i+=d+m+y+p}}if(this.budget.bytes+i>s)throw new RangeError("GPU Clay mesh byte budget exceeded");return n}createScratch(){const t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,e=n=>this.device.createBuffer({size:n,usage:t});this.scratch={jobs:e(I*_),lookup:e(me+_e),materials:this.colors?e(I*L):null};const s=le(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(t,{tier:e,capacity:s,sizes:n,bytes:i}){const a=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,c=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],r=n.map((g,x)=>this.device.createBuffer({size:g,usage:a|c[x]})),[l,f,o,h]=r,{jobs:d,lookup:u,materials:m}=this.scratch,y=[d,u,l,f,o,...this.colors?[m,h]:[]],p=this.device.createBindGroup({layout:this.layout,entries:y.map((g,x)=>({binding:x,resource:{buffer:g}}))});if(e.buffers){for(const[g,x]of e.buffers.entries())t.copyBufferToBuffer(x,0,r[g],0,x.size);this.retired.push({buffers:e.buffers,bytes:e.bytes})}this.allocatedBytes+=i-(e.bytes??0),this.budget.bytes+=i,Object.assign(e,{capacity:s,buffers:r,binding:p,bytes:i})}growCompaction({tier:t,indexBytes:e,jobBytes:s,drawBytes:n}){const i=(a,c,r)=>{if(!c)return;const l=t[a];t[a]=this.device.createBuffer({label:`Clay ${t.name} ${a}`,size:c,usage:r}),this.allocatedBytes+=c-(l?.size??0),this.budget.bytes+=c,l&&this.retired.push({buffers:[l],bytes:l.size})};i("mergedIndices",e,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),i("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),i("mergedDraw",n,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(t.visibleUpload=new Uint32Array(s/4)),t.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,t.buffers[1]],[7,t.visibleJobs],[8,t.mergedIndices]].map(([a,c])=>({binding:a,resource:{buffer:c}}))})}idleTrimDue(t=performance.now()){return t>=this.trimAfter&&this.tiers.some(e=>e.capacity>=4*Math.max(1,e.live.size))}trimIdleTiers(t=performance.now()){if(!this.idleTrimDue(t))return 0;this.trimAfter=t+2e3;const{device:e}=this;for(const s of this.tiers){if(s.capacity<4*Math.max(1,s.live.size))continue;const n=2**Math.ceil(Math.log2(Math.max(1,s.live.size))),i=s.slotSizes.map(u=>u*n),a=i.reduce((u,m)=>u+m,0),c=this.compact&&!s.glass,r=c?4*2**Math.ceil(Math.log2(Math.max(1,s.indexCount))):0,l=c?n*Me:0;if(this.budget.bytes+a+r+l>this.budget.limit)continue;const f=e.createCommandEncoder(),o=s.buffers,h={...s,buffers:null,bytes:0};this.growTier(f,{tier:h,capacity:n,sizes:i,bytes:a}),c&&this.growCompaction({tier:h,indexBytes:r,jobBytes:l});const d=new Map;for(const[u,m]of s.live){const y=d.size;for(const[p,g]of s.slotSizes.entries())p!==2&&f.copyBufferToBuffer(o[p],u*g,h.buffers[p],y*g,g);e.queue.writeBuffer(h.buffers[2],y*j,new Uint32Array([m.indexCount,1,y*s.maxIndices,y*s.maxVertices,0])),d.set(y,m)}e.queue.submit([f.finish()]),this.retired.push({buffers:o,bytes:s.bytes}),this.allocatedBytes-=s.bytes;for(const[u,m]of d)m.slot=u;return Object.assign(s,h,{live:d,nextSlot:d.size,free:[],revision:s.revision+1}),this.afterSubmit(),1}return 0}async prewarm(){if(this.scratch)return;const{device:t,tiers:e}=this,s=O.length,n=!!e[s];n&&(this.glassCells=await this.prewarmGlassCells());const i=[8,2,0],a=e.map((g,x)=>i[x%O.length]),c=e.map((g,x)=>g.maxIndices*a[x]),r=this.planGrowth(a,c,this.budget.limit-(n?2*(_+L):0)),l=new Xe,f=l.ensureChunk(0,0,0);for(let g=2;g<14;g++)for(let x=2;x<14;x++)for(let b=2;b<14;b++)f.sdf[X(b,x,g)]=Math.round((Math.hypot(b-8,x-8,g-8)-4.5)*16);const{vertexCount:o,edgeCount:h}=ue(l,0,0,0),d={key:f.key,coords:[0,0,0],level:0,tier:e[0],tierIndex:0,vertexCount:o,indexCount:h*6},u=e.map(()=>[]);u[0].push({record:d});const m=[d];if(n){const g=l.ensureChunk(2,0,0);g.sdf.set(f.sdf),g.setGlass(X(8,4,8),He);const x={...d,key:g.key,coords:[2,0,0],tier:e[s],tierIndex:s};u[s].push({record:x}),m.push(x)}const y=t.createCommandEncoder();this.commitJobs(l,y,u,[],u.map(g=>g[0]?.record.indexCount??0),r),t.queue.submit([y.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(d.tier,[d]);for(const g of u)g.length=0;const p=t.createCommandEncoder();this.commitJobs(l,p,u,m,e.map(()=>0)),t.queue.submit([p.finish()]),this.compact&&this.compactVisible(d.tier,[])}rebaseSlots(t,e){const s=[...this.slots.values()];this.slots.clear(),this.cpuKeys=new Set([...this.cpuKeys].flatMap(n=>{const[i,a,c,r=0]=q(n);return r+t<0?[]:[ee(i,a,c,r+t)]}));for(const n of s){const i=n.level+t;if(i<0){e.push(n);continue}n.level=i,n.key=ee(...n.coords,i),this.slots.set(n.key,n)}for(const n of this.proxySlots.values())e.push(n);for(const{dirty:n,blocked:i,excluded:a}of this.proxyLevels)n.clear(),i.clear(),a.clear()}scanJob(t,e,s,n,i){const[a,c,r,l=0]=q(e);let f=0,o=0,h,d=!1;if(i&&!i.get(e)||!t.isLeaf(a,c,r,l))this.cpuKeys.delete(e),d=!0;else if((!n||n.has(e))&&!this.cpuKeys.has(e)&&(i||ye(t,a,c,r,l))){if(d=!0,!this.colors&&!t.dirtyChunks.has(e))return{accepted:d,skip:!0};if(t.chunks.has(e)||(l===0?t.canMeshUniformAirChunk(a,c,r):t.getChunk(a+1,c,r,l)||t.getChunk(a,c+1,r,l)||t.getChunk(a,c,r+1,l)))if({vertexCount:f,edgeCount:o}=ue(t,a,c,r,l,s.field,s.cellRows,this.signRows),l&&o&&Ve(s)){if(d=!1,i)return{accepted:d,skip:!0};t.dirtyChunks.add(e),o=0}else o&&(h=$e(t,a,c,r,l,s.cellRows))}else if((!n||n.has(e))&&!this.cpuKeys.has(e)){const p=[a,c,r,l],g=n?n.get(e):Ze(t,...p);pt(t,p,g,s)?(h=g,f=h.vertexCount,o=h.regularEdges,d=!0,t.recordMeshReads(e,h.reads,!1)):this.slots.has(e)&&t.dirtyChunks.add(e)}const u=o*6+(h?.strip.length??0),m=u&&this.colors&&this.compact&&(h?.glass||lt(s.cellRows)),y=u?ge(f,u)+(m?O.length:0):-1;return{accepted:d,plan:h,record:{key:e,coords:[a,c,r],level:l,tier:this.tiers[y],tierIndex:y,vertexCount:f,indexCount:u,regularEdges:o,prefixCount:h?.prefixCount??0,mixed:!!h?.masks,lastIndex:h?.strip.at(-1)}}}prepareJob(t,e,{plan:s,liveKeys:n,transientIndex:i}={}){const a=this.scan[0],c=this.scanJob(t,e,a,n?void 0:new Map([[e,s]]),n);if(!c.record?.tier)return c;let r;i!==void 0&&(this.livePackets??=[],r=this.livePackets[i]??={field:new ArrayBuffer(_),material:this.colors?new ArrayBuffer(L):null},new Uint8Array(r.field).fill(0));const l=r?.field??new ArrayBuffer(_),f=r?.material??this.materialUpload,o=this.packJob(t,c.record,a,c.plan,l,f,0,0);return c.packed={field:l,material:o?r?f:f.slice(0,L):null},c}canPublishPrepared(t,e,s){if(!e.size)return!0;const n=this.tiers.map(o=>o.live.size),i=this.tiers.map(o=>o.indexCount);for(const o of t){let h=o;if(s){const[u,m,y,p=0]=q(o);if(p<s)continue;h=ee(u,m,y,p-s)}const d=this.slots.get(h);d&&(n[d.tierIndex]--,i[d.tierIndex]-=d.indexCount)}const a=new Set;let c=0,r=0;for(const{record:o,plan:h}of e.values())o.tier&&(a.add(o.tierIndex),n[o.tierIndex]++,i[o.tierIndex]+=o.indexCount,c+=ie(h,o.tier,this.colors),r++);if(!r)return!0;const f=r>I||a.size>1?(_+(this.colors?L:0))*r:0;try{return this.planGrowth(n,i,this.budget.limit-c-f),!0}catch(o){if(!(o instanceof RangeError))throw o;return!1}}rebuild(t,e,s,n,i=0,a,c){const r=this.tiers.map(w=>w.live.size),l=this.tiers.map(w=>w.indexCount),f=a??(t.dirtyColorChunks.size?new Set([...t.dirtyChunks,...t.dirtyColorChunks]):t.dirtyChunks),o=[];i&&this.rebaseSlots(i,o),this.trackProxies&&this.invalidateProxies(t,f,o,!!i);for(const{tierIndex:w,indexCount:k}of o)r[w]--,l[w]-=k;const h=new Set,d=this.tiers.map(()=>[]);let u=0,m=0;for(const w of a?a.keys():f){const k=this.slots.get(w),C=this.scan[Math.min(u,I)],S=c?.get(w)??this.scanJob(t,w,C,n,a);if(S.accepted&&h.add(w),S.skip)continue;const{record:P,plan:z,packed:A}=S,{tier:T,tierIndex:R,indexCount:U}=P;k&&k.tier!==T&&(o.push(k),r[k.tierIndex]--,l[k.tierIndex]-=k.indexCount),T&&(k?.tier!==T&&r[R]++,l[R]+=U-(k?.tier===T?k.indexCount:0),m+=ie(z,T,this.colors),d[R].push({plan:z,record:P,packed:A,cache:u<I?C:null}),u++)}const p=u>I||d.filter(w=>w.length).length>1?_+(this.colors?L:0):0,g=(w,k)=>this.planGrowth(r,l,this.budget.limit-k-p*w);let x,b=!1;if(u)try{x=g(u,m)}catch(w){if(!(w instanceof RangeError)||!this.proxySlots.size&&!this.spillToCpu&&!a)throw w;const k=new Set(o);for(const C of this.proxySlots.values()){if(k.has(C))continue;o.push(C),r[C.tierIndex]--,l[C.tierIndex]-=C.indexCount;const{dirty:S,blocked:P}=this.proxyLevels[C.coarse];S.delete(C.key),P.set(C.key,C.coords),b=!0}try{x=g(u,m)}catch(C){if(!(C instanceof RangeError)||!this.spillToCpu&&!a)throw C;const S=new Set;if(a){for(const A of d)for(const{record:T}of A){const R=this.slots.get(T.key);R&&R.tier!==T.tier&&S.add(R)}for(let A=o.length-1;A>=0;A--)S.has(o[A])&&o.splice(A,1)}for(const[A,T]of this.tiers.entries())r[A]=T.live.size,l[A]=T.indexCount;for(const{tierIndex:A,indexCount:T}of o)r[A]--,l[A]-=T;let P=0,z=0;for(const[A,T]of d.entries()){const R=this.tiers[A];let U=0;for(const G of T){const{key:D,indexCount:W}=G.record,E=this.slots.get(D),H=E?.tier===R,oe=S.has(E);oe&&(r[E.tierIndex]--,l[E.tierIndex]-=E.indexCount),r[A]+=+!H,l[A]+=W-(H?E.indexCount:0);try{const $=ie(G.plan,R,this.colors);g(P+1,z+$),z+=$,P++,T[U++]=G,oe&&o.push(E)}catch($){if(!($ instanceof RangeError))throw $;a?(r[A]-=+!H,l[A]-=W-(H?E.indexCount:0),oe&&(r[E.tierIndex]++,l[E.tierIndex]+=E.indexCount)):(r[A]--,l[A]-=W,H&&o.push(E)),h.delete(D),this.cpuKeys.add(D),t.dirtyChunks.add(D)}}T.length=U}x=P?g(P,z):void 0}}const B=this.commitJobs(t,e,d,o,l,x,s);b&&(this.proxyBudget=this.budget.bytes);for(const w of h)t.dirtyChunks.delete(w),t.clearDirtyColor(w);const M=d.reduce((w,k)=>w+k.length,0);return{updates:M,changed:M>0||o.length>0,...B,bytes:M*_+B.materialBytesUploaded,gpuKeys:[...h]}}invalidateProxies(t,e,s,n){this.regionRevision++;const i=!n&&this.proxySlots.size?new Set:null;for(const a of e.keys())this.visitRenderAncestors(q(a),(c,r,l)=>{const{dirty:f,blocked:o,excluded:h}=this.proxyLevels[l];o.delete(c),h.delete(c),f.set(c,r),i&&this.proxySlots.has(c)&&i.add(c)});if(i)for(const a of i)s.push(this.proxySlots.get(a))}visitRenderAncestors([t,e,s,n=0],i){const a=1<<n,c=Math.floor(t/a),r=Math.floor(e/a),l=Math.floor(s/a);for(let f=1;f<=fe;f++){const o=1<<f,h=2*o/16,d=Math.floor((c-h)/o),u=Math.floor((c+1+h)/o),m=Math.floor((r-h)/o),y=Math.floor((r+1+h)/o),p=Math.floor((l-h)/o),g=Math.floor((l+1+h)/o);for(let x=p;x<=g;x++)for(let b=m;b<=y;b++)for(let B=d;B<=u;B++){const M=ct(B,b,x,f);i(M,[B,b,x],f)}}}retryBlockedProxies(){for(const{dirty:t,blocked:e}of this.proxyLevels){for(const[s,n]of e)t.set(s,n);e.clear()}}hasProxyWork(t){return t.strokeActive||t.dirtyChunks.size||t.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:e,blocked:s})=>e.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(t,e,s=0){const{dirty:n,blocked:i,excluded:a,meshes:c}=this.proxyLevels[t];if(!e)return c>0&&!n.size&&!i.size&&!a.size;let r=!1;for(const l of e){if(n.has(l)||i.has(l)||a.has(l))return!1;const f=this.proxySlots.get(l);if(f&&s*f.error>.5)return!1;r||=!!f}return r}packRenderNode(t,e,s,n){const i=1<<s,[a,c,r]=e.map(y=>y*i);for(let y=-1;y<=i;y++)for(let p=-1;p<=i;p++)for(let g=-1;g<=i;g++){if(!t.isLeaf(a+g,c+p,r+y,0))return null;const x=ee(a+g,c+p,r+y);if(this.cpuKeys.has(x)||this.slots.get(x)?.tier.glass)return null}const l=ut(t,...e,s,n.field,n.cellRows,this.signRows),f=(i-1)/2,o=Array.from({length:16*i},(y,p)=>2+Math.floor((p-f)/i)),h=new Int8Array(n.field.buffer,n.field.byteOffset,V);let d=0,u,m;for(let y=0;y<i;y++)for(let p=0;p<i;p++)for(let g=0;g<i;g++){const x=t.getChunk(a+g,c+p,r+y);if(!x)continue;const{sdf:b,rgb:B,mat:M,flat:w}=x,k=[t.getChunk(a+g+1,c+p,r+y)?.sdf,t.getChunk(a+g,c+p+1,r+y)?.sdf,t.getChunk(a+g,c+p,r+y+1)?.sdf];for(let C=0;C<b.length;C++){const S=b[C]<0;if(S){const U=B[C*3]|B[C*3+1]<<8|B[C*3+2]<<16,G=M[C*2]|M[C*2+1]<<8|(w?.[C]??0)<<16;if(u??=U,m??=G,U!==u||G!==m)return null}const P=o[16*g+(C&15)]+20*o[16*p+(C>>4&15)]+400*o[16*y+(C>>8)];let z=!1;for(let U=0;U<8;U++){const G=(U&1)+(U&2)*10+(U&4)*100;if(!!(n.field[P+G]&128)===S){z=!0;break}}if(!z)return null;const A=C&15,T=C>>4&15,R=C>>8;for(let U=0;U<3;U++){const G=U===0?A:U===1?T:R,D=1<<4*U,W=G<15?b[C+D]:k[U]?.[C-15*D]??127;if(W<0===S)continue;const E=b[C]/(b[C]-W);d=Math.max(d,mt(h,(16*g+A-f+(U===0?E:0))/i,(16*p+T-f+(U===1?E:0))/i,(16*y+R-f+(U===2?E:0))/i,i))}}}return{...l,error:d}}updateProxies(t,e,s=4,n=1/0){if(!this.trackProxies||!this.hasProxyWork(t))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const i=this.tiers.map(o=>o.live.size),a=this.tiers.map(o=>o.indexCount),c=this.tiers.map(()=>[]);let r,l=0,f=0;for(let o=1;o<=fe;o++){const{dirty:h,blocked:d}=this.proxyLevels[o];for(const[u,m]of h){if(l>=Math.min(s,4)||performance.now()>=n)break;l++,h.delete(u);const y=this.scan[f],p=this.packRenderNode(t,m,o,y);if(!p){this.proxyLevels[o].excluded.add(u);continue}const{vertexCount:g,edgeCount:x}=p;if(!x)continue;const b=x*6,B=ge(g,b);i[B]++,a[B]+=b;try{r=this.planGrowth(i,a,this.budget.limit-(f?(f+1)*(_+(this.colors?L:0)):0))}catch(M){if(!(M instanceof RangeError))throw M;i[B]--,a[B]-=b,d.set(u,m);continue}c[B].push({record:{key:u,coords:m,level:0,coarse:o,error:p.error,tier:this.tiers[B],tierIndex:B,vertexCount:g,indexCount:b},cache:y}),f++}}return f&&this.commitJobs(t,e,c,[],a,r),this.proxyBudget=this.budget.bytes,f}commitJobs(t,e,s,n,i,a,c){if(this.trimAfter=performance.now()+2e3,a?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const f of a)f.bytes&&this.growTier(e,f),this.compact&&!f.tier.glass&&this.growCompaction(f)}finally{this.device.popErrorScope().then(f=>{f&&(this.failure=f)},f=>{this.failure=f})}}for(const f of n){const{key:o,tier:h,slot:d,indexCount:u,coarse:m}=f;m?(this.proxySlots.delete(o),this.proxyLevels[m].meshes--):(this.slots.get(o)===f&&this.slots.delete(o),this.triangles-=u/3),h.live.delete(d),h.free.push(d),h.revision++,e.clearBuffer(h.buffers[2],d*j,j)}const r=s.reduce((f,o)=>f+Math.ceil(o.length/I),0);let l=0;for(const[f,o]of s.entries()){const h=this.tiers[f];h.indexCount=i[f],o.length&&h.revision++;for(const{record:d}of o){const{coarse:u,key:m}=d,y=u?this.proxySlots:this.slots,p=y.get(m),g=p?.slot??h.free.pop()??h.nextSlot++;d.slot=g,y.set(m,d),h.live.set(g,d),u?this.proxyLevels[u].meshes++:this.triangles+=(d.indexCount-(p?.indexCount??0))/3}for(let d=0;d<o.length;d+=I)l+=this.dispatch(t,e,h,o,d,r>1,c,!a?.some(u=>u.tier===h&&u.bytes))}return{batches:r,materialBytesUploaded:l}}compactVisible(t,e){const{visibleUpload:s,maxIndices:n,maxVertices:i,live:a,mergedDraw:c}=t;let r=0,l=0,f=0;for(const{slot:u}of e){const{indexCount:m,lastIndex:y}=a.get(u);s[f++]=u*(n/2),s[f++]=r,s[f++]=m&-2,m&1&&this.device.queue.writeBuffer(t.mergedIndices,(r+m-1)*4,new Uint32Array([u*i+y])),s[f++]=u*i,r+=m,l=Math.max(l,m)}const{queue:o}=this.device;if(this.mergedCommand[0]=r,o.writeBuffer(c,0,this.mergedCommand),!r)return!1;o.writeBuffer(t.visibleJobs,0,s,0,f);const h=this.device.createCommandEncoder(),d=h.beginComputePass({label:"Clay compact indices"});return d.setPipeline(this.compactIndices),d.setBindGroup(0,t.compactionBinding),d.dispatchWorkgroups(Math.ceil(l/128),e.length),d.end(),o.submit([h.finish()]),!0}stage(t){if(this.budget.bytes+t>this.budget.limit)throw new RangeError("GPU Clay staging budget exceeded");const e=this.device.createBuffer({size:t,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});return this.retired.push({buffers:[e],bytes:t}),this.budget.bytes+=t,e}stagePrefixes(t,e,s,n,i,a){let c=0;for(let u=n;u<n+i;u++)c+=ie(s[u].plan,e,this.colors);if((!c||!a)&&t.clearBuffer(this.scratch.lookup,0,i*4),!c)return[];const r=a?null:this.stage(c),l=a?new ArrayBuffer(c):r.getMappedRange(),f=[],o=[];let h=0;const d=(u,m,y,p)=>{p&&u.push([r,h,m,y,p]),h+=p};for(let u=0;u<i;u++){const{plan:m,record:y}=s[n+u];if(!m)continue;const{slot:p,indexCount:g,regularEdges:x}=y,{vertices:b,appearance:B,seeds:M,prefixCount:w,strip:k}=m;if(new Uint32Array(l,h,1)[0]=w,d(f,this.scratch.lookup,u*4,4),M.length){const C=new Uint32Array(l,h,N);for(let S=0;S<M.length;S+=2)C[M[S]]=M[S+1];d(f,this.scratch.lookup,me+u*N*4,N*4)}if(new Float32Array(l,h,b.length).set(b),d(f,e.buffers[0],p*e.slotSizes[0],b.byteLength),this.colors){const C=e.glass?8:7,S=new Float32Array(l,h,w*C);for(let P=0;P<w;P++)S.set(B.subarray(P*8,P*8+C),P*C);d(f,e.buffers[3],p*e.slotSizes[3],S.byteLength)}k.length&&(new Uint16Array(l,h,k.length).set(k),d(o,e.buffers[1],p*e.slotSizes[1]+x*12,he(k.byteLength)),new Uint32Array(l,h,1)[0]=g,d(o,e.buffers[2],p*j,4))}if(a){this.device.queue.writeBuffer(this.scratch.lookup,0,new Uint32Array(i));for(const[,u,m,y,p]of f)this.device.queue.writeBuffer(m,y,l,u,p)}else{r.unmap();for(const u of f)t.copyBufferToBuffer(...u)}return o}packJob(t,e,s,n,i,a,c,r){const{coords:l,level:f,coarse:o}=e,h=new Uint8Array(i,c,V),d=new Uint32Array(i,c+Re,F);s?(h.set(s.field),d.set(s.cellRows)):n?.masks?(be(t,...l,f,h),d.set(n.cellRows)):ue(t,...l,f,h,d,this.signRows);const u=new Uint32Array(i,c+de,4);if(u[3]=+!!n?.masks,n?.masks)new Uint32Array(i,c+Le,384).set(n.masks);else if(n)for(let p=0;p<n.seeds.length;p+=2){const g=n.seeds[p];d[Math.floor(g/17)]&=~(1<<g%17)}const m=o?1<<o:1,y=(m-1)/(2*m);if(new Float32Array(i,c+V,4).set([l[0]*16+y,l[1]*16+y,l[2]*16+y,t.levelVoxelSize(f)*m]),this.colors){const p=new Uint32Array(i,c+Ee,Ie),g=new Uint32Array(a,r*L,L/4);u[2]=r;const b=!(o?dt:ft)(t,...l,o||f,d,g,u,p,e);return e.hasFacetedVertices||=!!n?.faceted,b}return!1}dispatch(t,e,s,n,i,a,c,r){const l=Math.min(I,n.length-i),f=l*_,o=this.jobUpload,h=this.materialUpload;let d=0;for(let x=0;x<l;x++){const{record:b,cache:B,plan:M,packed:w}=n[i+x],k=x*_;w?(new Uint8Array(o,k,_).set(new Uint8Array(w.field)),new Uint32Array(o,k+de,4)[2]=d,w.material&&new Uint8Array(h,d++*L,L).set(new Uint8Array(w.material))):this.packJob(t,b,B,M,o,h,k,d)&&d++;const{slot:C}=b;new Uint32Array(o,k+V+16,4).set([C*s.maxVertices,C*s.maxIndices,C,s.maxVertices])}const u=d*L,m=this.scratch;if(a){const x=this.stage(f+u),b=new Uint8Array(x.getMappedRange());b.set(new Uint8Array(o,0,f)),u&&b.set(new Uint8Array(h,0,u),f),x.unmap(),e.copyBufferToBuffer(x,0,m.jobs,0,f),u&&e.copyBufferToBuffer(x,f,m.materials,0,u)}else this.device.queue.writeBuffer(m.jobs,0,o,0,f),u&&this.device.queue.writeBuffer(m.materials,0,h,0,u);const y=r&&!a&&!n.some(x=>x.plan?.strip.length),p=this.stagePrefixes(e,s,n,i,l,y),g=e.beginComputePass({timestampWrites:c?.pair("compute")});g.setBindGroup(0,s.binding),g.setPipeline(s.glass?this.glassCells??=this.compileGlassCells():this.cells),g.dispatchWorkgroups(Math.ceil(N/64),l),g.setPipeline(this.edges),g.dispatchWorkgroups(16**3/64,l),g.end();for(const x of p)e.copyBufferToBuffer(...x);return u}drawAll(t){for(const e of this.tiers){if(!e.live.size)continue;const[s,n,i]=e.buffers;t.setVertexBuffer(0,s),t.setIndexBuffer(n,"uint16");for(const[a,c]of e.live)c.coarse||t.drawIndexedIndirect(i,a*j)}}async read(t){const e=this.slots.get(t)??this.proxySlots.get(t);if(!e)return null;const{tier:s,slot:n,vertexCount:i,indexCount:a}=e,{device:c}=this,[r,l,f]=s.buffers,o=i*ne,h=he(a*2),d=o+h,u=c.createBuffer({size:d+j,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const m=c.createCommandEncoder();m.copyBufferToBuffer(r,n*s.slotSizes[0],u,0,o),m.copyBufferToBuffer(l,n*s.slotSizes[1],u,o,h),m.copyBufferToBuffer(f,n*j,u,d,j),c.queue.submit([m.finish()]),await u.mapAsync(GPUMapMode.READ);const y=u.getMappedRange().slice(0),p=new Uint32Array(y,d,1)[0];return{vertices:new Float32Array(y,0,o/4),vertexStride:ne/4,indices:new Uint16Array(y,o,p)}}finally{u.destroy()}}async countTriangles(){const t=this.tiers.filter(i=>i.live.size).map(i=>({commands:i.buffers[2],slots:[...i.live.values()].filter(a=>!a.coarse).map(a=>a.slot)}));if(!t.length)return 0;const e=this.device,s=t.reduce((i,{commands:a})=>i+a.size,0),n=e.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const i=e.createCommandEncoder();let a=0;for(const{commands:l}of t)i.copyBufferToBuffer(l,0,n,a,l.size),a+=l.size;e.queue.submit([i.finish()]),await n.mapAsync(GPUMapMode.READ);const c=new Uint32Array(n.getMappedRange());let r=0;a=0;for(const{commands:l,slots:f}of t){for(const o of f)r+=c[(a+o*j)/4]/3;a+=l.size}return r}finally{n.destroy()}}afterSubmit(){if(!this.retired.length)return;const t=this.retired.splice(0),e=()=>this.release(t);this.device.queue.onSubmittedWorkDone().then(e,e)}release(t){for(const{buffers:e,bytes:s}of t){for(const n of e)n.destroy();this.budget.bytes-=s}}dispose(){const t=this.retired.splice(0);for(const e of this.tiers){e.buffers&&t.push({buffers:e.buffers,bytes:e.bytes});const s=[e.mergedIndices,e.mergedDraw,e.visibleJobs].filter(Boolean);s.length&&t.push({buffers:s,bytes:s.reduce((n,i)=>n+i.size,0)}),e.buffers=null,e.binding=null,e.mergedIndices=e.mergedDraw=e.visibleJobs=e.compactionBinding=e.visibleUpload=null,e.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:e,blocked:s,excluded:n}of this.proxyLevels)n.clear(),e.clear(),s.clear();this.triangles=0,this.scratch&&t.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:le(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(t)}}const Ae=new WeakMap,gt="Clay WebGPU surface",yt={destroy(){}};function Ue(v,[t,e,s],n,i=0){const a=i?(1-1/(1<<i))*.5:0;return v.min.set(t*K+a-1,e*K+a-1,s*K+a-1).multiplyScalar(n),v.max.set((t+1)*K+a,(e+1)*K+a,(s+1)*K+a).multiplyScalar(n),v}function Pe(v,{buffers:[t,e,s,n],mergedIndices:i,mergedDraw:a},c){const r=c!==void 0,l=ne/4,f=(r?ze:Te)/4,o=new ke(new Float32Array(l*3),l),h=new ke(new Float32Array(f*3),f),d=new We(r?new Uint16Array(3):new Uint32Array(3),1),u=new Ye(new Uint32Array(5),1),m=[[o,t],[h,n],[d,r?e:i],[u,r?s:a]];for(const[p,g]of m)v.get(p).buffer=g;const y=new Ke;return y.setAttribute("position",new Y(o,3,0)),y.setAttribute("normal",new Y(o,3,3)),y.setAttribute("color",new Y(h,3,0)),y.setAttribute("aRoughMetal",new Y(h,2,3)),y.setAttribute("aFlatness",new Y(h,2,5)),r&&y.setAttribute("aTranslucency",new Y(h,1,7)),y.setIndex(d),y.setIndirect(u,r?c*j:0),y.boundingSphere=new Je,{geometry:y,bindings:m}}class qe{static async create(t,e,s){const{device:n}=t;let i=Ae.get(n);i||(i=re.compile(n,!0),Ae.set(n,i));const a=new re(n,await i,!0,{...s,compact:!0});return new qe(t,e,a,s)}constructor(t,e,s,{lodEnabled:n=!0,lodPixelThreshold:i=2.6}={}){this.backend=t,this.device=t.device,this.material=e,this.surface=s,this.renderTiers=s.tiers.map(a=>({tier:a,slotBounds:new Map,glassMeshes:a.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=n,this.lodPixelThreshold=i,this.lodLevel=0,this.regions=[],this.cut=new Set,this.cutRevision=0,this.compactionRuns=0,this.clipMatrix=new ve,this.inverseWorld=new ve,this.fineBounds=new Z,this.bufferSize=new Ne,this.cameraPosition=new we,this.eyeTemp=new we,this.eyeFrusta=[new ae,new ae]}get mesh(){return this.renderTiers.find(t=>t.mesh?.visible)?.mesh??this.renderTiers.find(t=>t.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(t){this._previewKeys=t,this.cutFrame=void 0;for(const{glassMeshes:e}of this.renderTiers)if(e)for(const{key:s,mesh:n}of e.values())n.visible=!t?.has(s)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((t,e)=>t+e.renderedTriangles,0)}get hasCpuOverflow(){return this.surface.cpuKeys.size>0}forgetEmptyCpuChunk(t){this.surface.cpuKeys.delete(t)}get additiveCapacityReached(){return this.surface.additiveCapacityReached}get failure(){return this.surface.failure}async prewarm(t,e){await this.surface.prewarm(),this.volume=t,this.group=e,this.syncTiers()}*fineChunksInRegion(t){for(const{tier:e,slotBounds:s}of this.renderTiers)for(const[n,{box:i,coarse:a}]of s)!a&&t(i)&&(yield e.live.get(n))}*raycastChunks(t){for(const e of this.fineChunksInRegion(s=>t.intersectsBox(s)))this.previewKeys?.has(e.key)||(yield e)}needsPartition(t,e){return!this.surface.cpuKeys.has(e)&&!ye(t,...q(e))}canDispatch(t,e){return!this.surface.cpuKeys.has(e)&&ye(t,...q(e))}prepareJob(t,e,s){return this.surface.prepareJob(t,e,s)}canPublishPrepared(t,e,s){const n=this.rootLift===void 0?0:t.rootLift-this.rootLift;return this.surface.canPublishPrepared(e,s,n)}update(t,e,{live:s=t,gpuCandidates:n,liveKeys:i,prepared:a}={}){const c=s.rootLift,r=this.rootLift===void 0?0:c-this.rootLift;if(this.volume=s,this.group=e,!r&&!t.dirtyChunks.size&&!t.dirtyColorChunks.size)return[];const{device:l}=this,f=l.createCommandEncoder(),{gpuKeys:o,changed:h}=this.surface.rebuild(t,f,void 0,n,r,i,a);if(this.rootLift=c,n&&!t.maxChunkLevel)for(const d of t.dirtyChunks)this.surface.cpuKeys.add(d);return h&&(l.queue.submit([f.finish()]),this.surface.afterSubmit()),(h||r)&&this.syncTiers(),o}hasLodWork(t){return this.lodEnabled&&this.surface.hasProxyWork(t)}updateProxies(t,e=4,s=1/0){if(t!==this.volume||!this.hasLodWork(t))return 0;const n=this.device.createCommandEncoder(),i=this.surface.updateProxies(t,n,e,performance.now()+s);return i&&(this.device.queue.submit([n.finish()]),this.surface.afterSubmit(),this.syncTiers()),i}flushLodProxies(t){if(t!==this.volume)return 0;let e=0;for(;this.hasLodWork(t);)e+=this.updateProxies(t,I);return e}syncTiers(){this.cutFrame=void 0,this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const t of this.renderTiers){const{tier:e}=t;if(e.buffers){if(e.glass){this.hasGlass||=e.live.size>0,this.syncGlassTier(t);continue}(t.buffers!==e.buffers||t.mergedIndices!==e.mergedIndices)&&this.registerTier(t,this.group),t.mesh.visible=e.live.size>0,this.updateBounds(t,this.volume),t.mesh.visible||(t.renderedTriangles=0,this.compact(t,[]))}}}syncGlassTier({tier:t,glassMeshes:e,slotBounds:s}){for(const[n,i]of e){const a=t.live.get(n);(i.buffers!==t.buffers||!a||a.key!==i.key&&a!==i.record)&&(i.mesh.removeFromParent(),this.retireRegistration(i.registration),e.delete(n),s.delete(n))}for(const[n,i]of t.live){let a=e.get(n);if(!a){const f=Pe(this.backend,t,n),o=new Ce(f.geometry,this.material.getGlassVariant());o.name="Clay WebGPU glass",o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,o.matrixWorld=this.group.matrixWorld,o.raycast=()=>{},tt(o),a={key:i.key,mesh:o,registration:f,buffers:t.buffers},e.set(n,a),this.group.add(o)}a.key=i.key,a.record=i;const{mesh:c}=a,{geometry:r}=c,l=Ue(r.boundingBox??=new Z,i.coords,this.volume.levelVoxelSize(i.level));i.mixed&&l.expandByScalar(this.volume.voxelSize),l.getBoundingSphere(r.boundingSphere),r.userData.hasFacetedVertices=i.hasFacetedVertices,c.visible=!this.previewKeys?.has(i.key),s.set(n,{box:l,coarse:0})}}registerTier(t,e){const{tier:s,registration:n}=t;t.mesh?.removeFromParent(),t.buffers=s.buffers,t.mergedIndices=s.mergedIndices,t.registration=Pe(this.backend,s);const i=t.mesh=new Ce(t.registration.geometry,this.material);i.name=gt,i.userData.clayTier=s.name,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.matrixWorld=e.matrixWorld,i.raycast=()=>{},i.onBeforeRender=(a,c,r)=>this.cull(t,r,a),e.add(i),n&&this.retireRegistration(n)}updateBounds({tier:t,registration:e,slotBounds:s},n){const{geometry:i}=e,a=(i.boundingBox??=new Z).makeEmpty();let c=!1;for(const r of s.keys())t.live.has(r)||s.delete(r);for(const[r,{key:l,coords:f,level:o,coarse:h=0,mixed:d,hasFacetedVertices:u}]of t.live){c||=u===!0;const m=n.levelVoxelSize(o)*(1<<h);let y=s.get(r);if(y?.key!==l||y.size!==m||y.mixed!==d){const p=Ue(y?.box??new Z,f,m,h);d&&p.expandByScalar(n.voxelSize);const g=(p.min.x+p.max.x)*.5,x=(p.min.y+p.max.y)*.5,b=(p.min.z+p.max.z)*.5;s.set(r,y={key:l,size:m,coarse:h,mixed:d,box:p,cx:g,cy:x,cz:b,distSq:0})}a.union(y.box),h||this.fineBounds.union(y.box)}a.getBoundingSphere(i.boundingSphere),i.userData.hasFacetedVertices=c}buildRegions(){const{surface:t}=this,e=new Map,s=this.regionByKey,n=c=>{for(;c.parent;)c.parent=c.parent.parent??c.parent,c=c.parent;return c},i=[];for(const c of t.slots.values()){const r={record:c,keys:[[],[],[]]};i.push(r),t.visitRenderAncestors([...c.coords,c.level],(l,f,o)=>{r.keys[o].push(l);const h=e.get(l);if(!h)e.set(l,r);else{const d=n(h),u=n(r);d!==u&&(u.parent=d)}})}const a=new Map;this.regionByKey=new Map,this.regionByProxy=new Map;for(const c of i){const r=n(c),{record:l,keys:f}=c;let o=a.get(r);o||(o={keys:[new Set,new Set,new Set],bounds:new Z,pinned:!1,level:s?.get(l.key)?.level??0},a.set(r,o)),this.regionByKey.set(l.key,o),o.keys[0].add(l.key),o.bounds.union(this.renderTiers[l.tierIndex].slotBounds.get(l.slot).box),o.pinned||=!!(l.level||l.mixed||l.tier.glass);for(let h=1;h<=2;h++)for(const d of f[h])o.keys[h].add(d),this.regionByProxy.set(d,o)}this.regions=[...a.values()],this.regionRevision=t.regionRevision}selectStereoCut(t,e,s){const{volume:n,surface:i}=this;this.regionRevision!==i.regionRevision&&this.buildRegions();const a=new Set,c=p=>i.visitRenderAncestors(q(p),g=>a.add(this.regionByProxy.get(g)));for(const p of n.dirtyChunks)c(p);for(const p of n.dirtyColorChunks)c(p);for(const p of i.cpuKeys)c(p);if(this.previewKeys)for(const p of this.previewKeys)c(p);const r=e.elements,l=Math.hypot(r[0],r[1],r[2]),f=Math.hypot(r[4],r[5],r[6]),o=Math.hypot(r[8],r[9],r[10]),h=Math.max(l,f,o),d=Math.min(l,f,o),u=s?.getRenderTarget?.()?.viewport?.w??s?.getDrawingBufferSize?.(this.bufferSize).y;this.inverseWorld.copy(e).invert();const m=this.spareCut??new Set;m.clear(),this.lodLevel=0;for(const p of this.regions){const g=p.level;if(p.level=0,this.lodEnabled&&h&&!p.pinned&&!a.has(p)){let x=0;for(const b of t){this.eyeTemp.setFromMatrixPosition(b.matrixWorld).applyMatrix4(this.inverseWorld);const B=Math.max(.05,p.bounds.distanceToPoint(this.eyeTemp)*d),M=(b.viewport?.w??u)||2145,w=n.voxelSize*h*.5*M*Math.abs(b.projectionMatrix.elements[5]);x=Math.max(x,b.isOrthographicCamera?w:w/B)}for(let b=1;b<=2;b++){const B=x*(1<<b-1),M=this.lodPixelThreshold;if((g>=b?B>M+.8:B>=M)||!i.proxyReady(b,p.keys[b],x))break;p.level=b}}this.lodLevel=Math.max(this.lodLevel,p.level);for(const x of p.keys[p.level])(!p.level||i.proxySlots.has(x))&&m.add(x)}let y=m.size!==this.cut.size;if(!y){for(const p of m)if(!this.cut.has(p)){y=!0;break}}return y&&this.cutRevision++,this.spareCut=this.cut,this.cut=m,m}cull(t,e,s){const{mesh:n,slotBounds:i,visibleEntries:a}=t,c=e.isArrayCamera?e.cameras:[e],r=s?.info?.frame;(r==null||this.cutFrame!==r||this.cutCamera!==e||this.regionRevision!==this.surface.regionRevision)&&(this.selectStereoCut(c,n.matrixWorld,s),this.cutFrame=r,this.cutCamera=e),a.length=0,this.cameraPosition.set(0,0,0);for(let f=0;f<c.length;f++){const o=c[f];this.clipMatrix.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(n.matrixWorld),(this.eyeFrusta[f]??=new ae).setFromProjectionMatrix(this.clipMatrix,o.coordinateSystem,o.reversedDepth),this.eyeTemp.setFromMatrixPosition(o.matrixWorld),this.cameraPosition.add(this.eyeTemp)}c.length>1&&this.cameraPosition.multiplyScalar(1/c.length);let l=0;for(const[f,o]of i)this.cut.has(o.key)&&!this.previewKeys?.has(o.key)&&c.some((h,d)=>this.eyeFrusta[d].intersectsBox(o.box))&&(this.eyeTemp.set(o.cx,o.cy,o.cz).applyMatrix4(n.matrixWorld),o.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),o.slot=f,a.push(o),l+=t.tier.live.get(f).indexCount);t.renderedTriangles=l/3,a.length>1&&a.sort((f,o)=>f.distSq-o.distSq||f.slot-o.slot),this.compact(t,a)}compact(t,e){const{tier:s,compactedSlots:n,compactedRevision:i}=t;if(!(t.cutRevision===this.cutRevision&&i===s.revision&&n.length===e.length&&e.every(({slot:a},c)=>a===n[c]))){this.surface.compactVisible(s,e)&&this.compactionRuns++,n.length=e.length;for(let a=0;a<e.length;a++)n[a]=e[a].slot;t.compactedRevision=s.revision,t.cutRevision=this.cutRevision}}retireRegistration(t){const e=()=>{for(const[s]of t.bindings)this.backend.get(s).buffer=yt;t.geometry.dispose();for(const[s]of t.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(e,e)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)if(s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration),s.glassMeshes)for(const{mesh:n,registration:i}of s.glassMeshes.values())n.removeFromParent(),this.retireRegistration(i);const t=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>t.dispose(),()=>t.dispose())}}export{qe as GpuClayMesh};
