import{e as We,g as ve,s as xt,V as Ye,ej as Te,d as Je,a3 as Ke,a as yt,e3 as bt,B as vt,a4 as pe,a1 as wt}from"./OrbitControls-BDtjVTS8.js";import{V as Ct,t as Z,ac as kt,x as ue,r as Ce,bV as Mt,bW as At,bX as St,bY as Bt,bZ as zt,b_ as it,D as Ee,o as Xe,aj as Ut,C as me}from"./mr-tracking-Bcw7POtL.js";import"./i18n-tpaz98V8.js";const Rt=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
  // Packed uniform pair, mixed-material slot, exact-edge flag and preview faces.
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
  skirt: u32,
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

// A mixed face gets a short overlapping strip from its boundary dual
// edges. Keep this in the existing vertex and index arenas.
fn skirtReach(flags: u32, axis: u32, positive: bool) -> f32 {
  let face = axis * 2u + u32(positive);
  let code = (flags >> (1u + 4u * face)) & 15u;
  return select(0.0, exp2(f32(code) - 1.0), code != 0u);
}

fn skirtOffset(job: u32, p: vec3i, normal: vec3f) -> vec3f {
  let flags = jobs[job].uniformMaterial.w;
  var offset = vec3f(0);
  if (flags <= 1u) { return offset; }
  for (var axis = 0u; axis < 3u; axis++) {
    if (p[axis] == -1) { offset[axis] = -skirtReach(flags, axis, false); }
    if (p[axis] == 15) { offset[axis] = skirtReach(flags, axis, true); }
  }
  let reach = max(max(abs(offset.x), abs(offset.y)), abs(offset.z));
  if (reach == 0.0) { return offset; }
  // Extend across the cut and tuck the strip inside the surface. Both
  // sides cover the cut even when their contour vertices are offset.
  return offset - 0.5 * reach * normal;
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
    return CellResult(0u, 0xffffffffu, vec3f(-1));
  }
  let local = atomicAdd(&scratch.vertexCounts[job], 1u);
  let dst = jobs[job].destination;
  if (local >= dst.w) {
    scratch.cellToLocal[job * V + cell] = 0xffffffffu;
    return CellResult(0u, 0xffffffffu, vec3f(-1));
  }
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
  var skirt = 0xffffu;
  let offset = skirtOffset(job, p, normal);
  if (any(offset != vec3f(0))) {
    skirt = atomicAdd(&scratch.vertexCounts[job], 1u);
    if (skirt < dst.w) {
      let displaced = position + offset * origin.w;
      vertices[dst.x + skirt] = Vertex(array<f32, 3>(displaced.x, displaced.y, displaced.z),
        array<f32, 3>(normal.x, normal.y, normal.z));
    } else { skirt = 0xffffu; }
  }
  scratch.cellToLocal[job * V + cell] = local | (skirt << 16u);
  return CellResult(index, select(0xffffffffu, dst.x + skirt, skirt != 0xffffu), q);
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
  if (result.q.x >= 0.0) {
    surfaceColors(id.y, p, result.index, result.q);
    if (result.skirt != 0xffffffffu) { surfaceColors(id.y, p, result.skirt, result.q); }
  }
}

fn position(index: u32) -> vec3f {
  let p = vertices[index].position;
  return vec3f(p[0], p[1], p[2]);
}

fn indexPair(first: u32, second: u32) -> u32 {
  return first | (second << 16u);
}

fn emitQuad(dst: vec4u, a: u32, b: u32, c: u32, d: u32) {
  let ac = position(dst.x + a) - position(dst.x + c);
  let bd = position(dst.x + b) - position(dst.x + d);
  let at = (dst.y + atomicAdd(&draws[dst.z].indexCount, 6u)) / 2u;
  indices[at] = indexPair(a, b);
  if (dot(ac, ac) <= dot(bd, bd)) {
    indices[at + 1u] = indexPair(c, a);
  } else {
    indices[at + 1u] = indexPair(d, b);
  }
  indices[at + 2u] = indexPair(c, d);
}

fn emitSkirt(dst: vec4u, a: u32, b: u32, inside: bool) {
  let first = select(a, b, inside);
  let second = select(b, a, inside);
  let skirtA = first >> 16u;
  let skirtB = second >> 16u;
  if (max(skirtA, skirtB) >= dst.w) { return; }
  emitQuad(dst, first & 0xffffu, second & 0xffffu, skirtB, skirtA);
}

@compute @workgroup_size(64)
fn edges(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= C * C * C) { return; }
  let job = id.y;
  let dst = jobs[job].destination;
  let flags = jobs[job].uniformMaterial.w;
  let p = xyz(id.x, C);
  let inside = sample(job, p) < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    if ((flags & 1u) != 0u &&
        (jobs[job].edgeMasks[axis * 128u + id.x / 32u] & (1u << (id.x % 32u))) == 0u) { continue; }
    var direction = vec3i(0);
    var u = vec3i(0);
    var v = vec3i(0);
    direction[axis] = 1;
    let uAxis = (axis + 1u) % 3u;
    let vAxis = (axis + 2u) % 3u;
    u[uAxis] = 1;
    v[vAxis] = 1;
    if (inside == (sample(job, p + direction) < 0.0)) { continue; }
    let lookup = job * V;
    let a = scratch.cellToLocal[lookup + linear(p - u - v)];
    let b = scratch.cellToLocal[lookup + linear(p - v)];
    let c = scratch.cellToLocal[lookup + linear(p)];
    let d = scratch.cellToLocal[lookup + linear(p - u)];
    if ((max(max(a & 0xffffu, b & 0xffffu), max(c & 0xffffu, d & 0xffffu))) >= dst.w) { continue; }
    emitQuad(dst, a & 0xffffu, select(d, b, inside) & 0xffffu, c & 0xffffu, select(b, d, inside) & 0xffffu);
    if (flags <= 1u) { continue; }
    if (p[uAxis] == 0 && skirtReach(flags, uAxis, false) > 0) { emitSkirt(dst, d, a, inside); }
    if (p[uAxis] == 15 && skirtReach(flags, uAxis, true) > 0) { emitSkirt(dst, b, c, inside); }
    if (p[vAxis] == 0 && skirtReach(flags, vAxis, false) > 0) { emitSkirt(dst, a, b, inside); }
    if (p[vAxis] == 15 && skirtReach(flags, vAxis, true) > 0) { emitSkirt(dst, c, d, inside); }
  }
}
`,j=64,Be=24,nt=28,rt=32,V=20,He=16,N=20**3,F=18**3*8,W=17**2,de=17**3,_e=N+32,ot=_e+16,at=ot+W*4,ct=Math.ceil(18**3/32),ft=at+ct*4,O=ft+384*4,je=w=>w+3&-4,ke=1<<24,Pt=1<<25,Fe=j*4,lt=j*de*4,Le=w=>j*(O+(w?F:0))+Fe+lt,Tt=160*1024**2,Ze=new WeakMap,Et=[12,14,10,16,4,22],$e=Ee[0]|Ee[1]<<8|Ee[2]<<16,Qe=Xe[0]|Xe[1]<<8,ne=new Array(27),ge=new Uint32Array(324),Ie=2,De=[],Lt=(w,t,e,s)=>`lod${s}:${Ce(w,t,e)}`,H=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:de,maxIndices:16**3*3*6})]);function ze(w,t){return H.findIndex(e=>w<=e.maxVertices&&t<=e.maxIndices)}function Oe(w,t,e,s,n=0){return w.hasUniformMeshNeighborhood(t,e,s,n)}function ut(w,t,e,s,n){let i=0;for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++)for(let o=-1;o<=1;o++)ne[i++]=w.getChunk(t+o,e+c,s+r,n)}function dt(w){ge.fill(0);for(let t=0;t<17;t++)for(let e=0;e<17;e++){const s=w[t*17+e];if(!s)continue;const n=s|s<<1,i=t*18+e;ge[i]|=n,ge[i+1]|=n,ge[i+18]|=n,ge[i+19]|=n}return ge}function It(w){if(!ne.some(e=>e?.glass))return!1;const t=dt(w);for(let e=0;e<18;e++)for(let s=0;s<18;s++){let n=t[e*18+s];const i=(e+15>>4)*9+(s+15>>4)*3,r=Z(0,s-1&15,e-1&15);for(;n;){const c=n&-n;n^=c;const o=31-Math.clz32(c);if(ne[i+(o+15>>4)]?.glass?.[r+(o-1&15)])return!0}}return!1}function Ve(w,t,e,s,n,i=0,r,c=!1){const o=dt(w);let f=!0,l=!1,a=0,d=0,p=-1;const u=n?.tier?.glass;s.fill(0);for(let g=0;g<18;g++){const x=g+15>>4;for(let h=0;h<18;h++){const m=g*18+h;let y=o[m];if(!y)continue;const v=x*9+(h+15>>4)*3,k=(g-1&15)<<8|(h-1&15)<<4,A=m*18;let b=0;for(;y;){const M=y&-y,C=31-Math.clz32(M);y^=M;let B=0,z=0;const P=(A+C)*2;if(i)Vt((C-1)*i,(h-1)*i,(g-1)*i,i,t,P),B=t[P],z=t[P+1];else{const R=v+(C+15>>4);let T=ne[R],U=k|C-1&15;if(!T&&r&&r.fineBlocks&1<<R){const E=r.fineSource[(g+1)*400+(h+1)*20+C+1];T=r.fineDonors[E>>>12],U=E&4095}if(T){const E=U*3,I=U*2,_=T.rgb[E]|T.rgb[E+1]<<8|T.rgb[E+2]<<16;z=T.mat[I]|T.mat[I+1]<<8|(T.flat?.[U]??0)<<16,(u||r)&&T.glass&&(z|=T.glass[U]<<24);const L=T.sdf[U]<0||_!==$e||z!==Qe;B=_|(L?ke:0)}else if(r&&r.coarse[R]){const{sampler:E,origin:I,step:_,sample:L,coarse:Y}=r,se=I[0]+(C-1)*_,G=I[1]+(h-1)*_,xe=I[2]+(g-1)*_,J=Y[R],ie=J.ratio/_,$=se*ie,re=G*ie,ye=xe*ie,oe=Math.floor($),ae=Math.floor(re),Q=Math.floor(ye),Me=oe&15,ce=ae&15,be=Q&15,fe=$-oe,le=re-ae,ee=ye-Q,Ae=!(fe||le||ee),K=Me<15&&ce<15&&be<15;if((K||Ae)&&J.defaultAppearance)J.chunk&&_t(J.chunk.sdf,Z(Me,ce,be),fe,le,ee)&&(B=$e|ke,z=Qe);else if(E.sampleGridSurfaceColorMat(se,G,xe,L,K?J.chunk:void 0),L.airWeight<1-1e-8){const{rgb:q,mat:X,smoothLock:te,facetedLock:Pe}=L;B=ke|Math.round(q[0])|Math.round(q[1])<<8|Math.round(q[2])<<16,z=Math.round(X[0])|Math.round(X[1])<<8|it(te,Pe,1)<<16|Math.round(L.glass)<<24}}c||(t[P]=B,t[P+1]=z)}const S=z>>>16&255;if(r&&z>>>24&&(r.hasGlass=!0),S>=2&&(l=!0),!!f&&(p<0?p=S:S!==p&&(f=!1),B&ke&&(a?(B!==a||z!==d)&&(f=!1):(a=B,d=z),b|=M),c&&!f))return!1}if(f&&b){const M=A>>>5,C=A&31;s[M]|=b<<C,C>14&&(s[M+1]|=b>>>32-C)}}}return e[0]=f?a|Pt:0,e[1]=f?d|Math.max(0,p)<<16:0,n&&(n.hasFacetedVertices=l),f}function Ue(w,t,e,s,n,i){ut(w,t,e,s,n);const r=new Uint16Array(i.buffer,i.byteOffset,N/2);r.fill(32639);for(let c=-2;c<18;c++)for(let o=-2;o<18;o++){const f=(c+2)*200+(o+2)*10,l=((c>>4)+1)*9+((o>>4)+1)*3,a=Z(0,o&15,c&15),d=ne[l]?.sdf;d&&(r[f]=d[a+14]&255|(d[a+15]&255)<<8);const p=ne[l+1]?.sdf;p&&i.set(p.subarray(a,a+16),f*2+2);const u=ne[l+2]?.sdf;u&&(r[f+9]=u[a]&255|(u[a+1]&255)<<8)}}function we(w){return Math.imul(w>>>7&16843009,16909320)>>>24}function D(w){return w-=w>>>1&1431655765,w=(w&858993459)+(w>>>2&858993459),Math.imul(w+(w>>>4)&252645135,16843009)>>>24}function Ge(w,t,e,s,n=0,i=new Uint8Array(N),r=new Uint32Array(W),c=new Uint32Array(W)){return Ue(w,t,e,s,n,i),qe(i,r,c)}function Gt(w,t,e,s,n,i,r){const c=1<<n,o=t*16,f=e*16,l=s*16,a=new Array(n);for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++)for(let u=-1;u<=1;u++){const g=(d+1)*9+(p+1)*3+u+1;if(g===13||ne[g])continue;const x=t+u,h=e+p,m=s+d,y=1/c,v=w.leafLevelAtGrid(x*16*y,h*16*y,m*16*y);if(v===n)continue;const k=Et.indexOf(g);k>=0&&(r.faces|=1<<k,r.seams|=1+Math.min(7,Math.max(0,n-v))<<1+k*4);const A=n-v,b=A>0?1/(1<<A):0,M=b?w.getChunk(Math.floor(x*b),Math.floor(h*b),Math.floor(m*b),v):void 0;if(b){let G=!M;M&&(G=r.appearance.get(M),G===void 0&&(G=Bt(M),r.appearance.set(M,G))),r.coarse[g]={chunk:M,ratio:b,defaultAppearance:G}}const C=u<0?-2:u*16,B=u>0?18:(u+1)*16,z=p<0?-2:p*16,P=p>0?18:(p+1)*16,S=d<0?-2:d*16,R=d>0?18:(d+1)*16;if(!b){r.fineBlocks|=1<<g,ht(w,i,r,n,o,f,l,x*16-o,h*16-f,m*16-l,16,C,z,S,B,P,R);continue}const T=o*b,U=f*b,E=l*b,I=Math.floor(T)-2,_=Math.floor(U)-2,L=Math.floor(E)-2,Y=a[v]??=new Map,se=1<<v;for(let G=S;G<R;G++){const xe=E+G*b,J=Math.floor(xe),ie=J&15,$=xe-J;for(let re=z;re<P;re++){const ye=U+re*b,oe=Math.floor(ye),ae=oe&15,Q=ye-oe,Me=(G+2)*400+(re+2)*20+2;for(let ce=C;ce<B;ce++){const be=T+ce*b,fe=Math.floor(be),le=fe&15,ee=be-fe,Ae=Z(le,ae,ie);let K;if(!(ee||Q||$))K=(M?.sdf[Ae]??127)/b;else if((le<15||!ee)&&(ae<15||!Q)&&(ie<15||!$))K=M?jt(M.sdf,Ae,ee,Q,$)/b:127;else{K=0;for(let q=0;q<=+($>0);q++)for(let X=0;X<=+(Q>0);X++)for(let te=0;te<=+(ee>0);te++){const Pe=Z(le+te,ae+X,ie+q);let he;if((le+te|ae+X|ie+q)<16)he=M?.sdf[Pe]??127;else{const Ne=fe+te-I+(oe+X-_)*20+(J+q-L)*400;he=Y.get(Ne),he===void 0&&(he=w.gridCornerSdf(fe+te,oe+X,J+q,v)*se,Y.set(Ne,he))}K+=he*((te?ee:1-ee)*(X?Q:1-Q)*(q?$:1-$))}K/=b}i[Me+ce]=Math.max(-127,Math.min(K<0?-1:127,Math.round(K)))}}}}}function ht(w,t,e,s,n,i,r,c,o,f,l,a,d,p,u,g,x){const h=Math.max(c,a),m=Math.max(o,d),y=Math.max(f,p),v=Math.min(c+l,u),k=Math.min(o+l,g),A=Math.min(f+l,x);if(h>=v||m>=k||y>=A)return;const b=e.step;if(l>1&&w.isBranch((n+c)/l,(i+o)/l,(r+f)/l,s)){const P=l/2;for(let S=0;S<8;S++)ht(w,t,e,s+1,n,i,r,c+(S&1)*P,o+(S>>1&1)*P,f+(S>>2)*P,P,h,m,y,v,k,A);return}const M=l>1?s:w.leafLevelAtGrid((n+c)*b,(i+o)*b,(r+f)*b),C=(1<<M)*b,B=w.getChunk(Math.floor((n+c)*C/16),Math.floor((i+o)*C/16),Math.floor((r+f)*C/16),M),z=B?e.fineDonors.push(B)-1:0;for(let P=y;P<A;P++)for(let S=m;S<k;S++){let R=(P+2)*400+(S+2)*20+h+2;const T=Z(0,(i+S)*C&15,(r+P)*C&15);for(let U=h;U<v;U++,R++){const E=T|(n+U)*C&15,I=(B?.sdf[E]??127)/C;t[R]=I<0?Math.min(-1,Math.round(I)):Math.round(I),e.fineSource[R]=z<<12|E}}}function _t(w,t,e,s,n){let i=0;for(let r=0;r<=+(n>0);r++)for(let c=0;c<=+(s>0);c++){const o=(c?s:1-s)*(r?n:1-n),f=t+c*16+r*256;w[f]<0&&(i+=o*(1-e)),e&&w[f+1]<0&&(i+=o*e)}return i>1e-8}function jt(w,t,e,s,n){let i=0;for(let r=0;r<=+(n>0);r++)for(let c=0;c<=+(s>0);c++){const o=(c?s:1-s)*(r?n:1-n),f=t+c*16+r*256;i+=w[f]*((1-e)*o),e&&(i+=w[f+1]*(e*o))}return i}function pt(w,t,e,s,n,i){const r=n+2;for(let c=-1;c<=n;c++)for(let o=-1;o<=n;o++)for(let f=-1;f<=n;f++){const l=w.getChunk(t*n+f,e*n+o,s*n+c);i?l&&i(l.sdf,f,o,c):De[f+1+r*(o+1+r*(c+1))]=l}}function Ft(w,t,e,s,n,i=new Uint8Array(N),r=new Uint32Array(W),c=new Uint32Array(W)){const o=1<<n,f=o-1,l=16/o;return i.fill(Math.round(127/o)),pt(w,t,e,s,o,(a,d,p,u)=>{const g=d*l,x=p*l,h=u*l,m=Math.max(g,-2),y=Math.min(g+l,18);for(let v=Math.max(h,-2);v<Math.min(h+l,18);v++)for(let k=Math.max(x,-2);k<Math.min(x+l,18);k++){const A=(v+2)*400+(k+2)*20+2;let b=Z((m-g)*o,(k-x)*o,(v-h)*o);const M=f*16,C=f*256;for(let B=m;B<y;B++,b+=o){const z=a[b]+a[b+f]+a[b+M]+a[b+M+f]+a[b+C]+a[b+C+f]+a[b+C+M]+a[b+C+M+f],P=Math.round(z/(8*o));i[A+B]=z<0?Math.min(-1,P):P}}}),qe(i,r,c)}function Ot(w,t,e,s,n,i,r,c,o,f){const l=1<<n;pt(w,t,e,s,l);const a=Ve(i,r,c,o,f,l);return De.length=0,a}function Vt(w,t,e,s,n,i){const r=s+2,c=De[Math.floor(w/16)+1+r*(Math.floor(t/16)+1+r*(Math.floor(e/16)+1))];let o=0,f=0,l=0,a=0,d=0,p=0,u=0,g=0;if(c){const{sdf:x,rgb:h,mat:m,flat:y}=c,v=Z(w&15,t&15,e&15),k=s-1;for(let A=0;A<8;A++){const b=v+k*((A&1)+((A&2)<<3)+((A&4)<<6));if(x[b]>=0)continue;o++,f+=h[b*3],l+=h[b*3+1],a+=h[b*3+2],d+=m[b*2],p+=m[b*2+1];const M=y?.[b]??0;u+=+(M===1),g+=+(M>=2)}}n[i]=o?ke|Math.round(f/o)|Math.round(l/o)<<8|Math.round(a/o)<<16:0,n[i+1]=o?Math.round(d/o)|Math.round(p/o)<<8|it(u,g,o)<<16:0}function mt({field:w,cellRows:t}){for(let e=0;e<t.length;e++){let s=t[e];for(;s;){const n=s&-s;s^=n;const i=(1+Math.floor(e/17))*400+(1+e%17)*20+1+(31-Math.clz32(n));let r=0;for(let c=0;c<8;c++)w[i+(c&1)+(c&2)*10+(c&4)*100]&128&&(r|=1<<c);if(zt[r])return!0}}return!1}function qe(w,t,e,s){t.fill(0);const n=new Uint32Array(w.buffer,w.byteOffset,N/4);let i=0,r=131071;for(let u=0;u<17;u++)for(let g=0;g<17;g++){const x=(u+2)*100+(g+2)*5,h=(we(n[x])>>>2|we(n[x+1])<<2|we(n[x+2])<<6|we(n[x+3])<<10|we(n[x+4])<<14)&131071;e[u*17+g]=h,i|=h,r&=h}if(!i||r===131071)return{vertexCount:0,edgeCount:0};const c=s?.faces??0,o=c&1|(c&2)<<14;let f=0,l=0;for(let u=0;u<16;u++)for(let g=0;g<16;g++){const x=u*17+g,h=e[x],m=(h^h>>>1)&65535,y=(h^e[x+1])&65535,v=(h^e[x+17])&65535;f+=D(m)+D(y)+D(v),c&&(l+=D(y&o)+D(v&o),(g===0&&c&4||g===15&&c&8)&&(l+=D(m)+D(v)),(u===0&&c&16||u===15&&c&32)&&(l+=D(m)+D(y)));const k=m<<1,A=y|y<<1,b=v|v<<1;t[x]|=k,t[x+1]|=k|A,t[x+17]|=k|b,t[x+18]|=k|A|b}let a=0,d=0;const p=o&1|(o&32768)<<1;for(let u=0;u<W;u++){const g=t[u];if(a+=D(g),!l||!g)continue;const x=u%17,h=u/17|0,m=x===0&&c&4||x===16&&c&8||h===0&&c&16||h===16&&c&32;d+=D(m?g:g&p)}return s&&Object.assign(s,{skirtVertices:d,skirtEdges:l}),{vertexCount:a,edgeCount:f}}function Dt(w,t,e,s){if(!e?.indexCount||ze(e.vertexCount,e.indexCount)<0||e.strip.length%3||e.strip.some(o=>o>=e.prefixCount)||e.indexCount!==e.regularEdges*6+e.strip.length||e.vertexCount!==e.prefixCount+e.activeCells||e.vertices.length!==e.prefixCount*6||e.appearance.length!==e.prefixCount*8||e.masks.length!==384||e.cellRows.length!==W||e.seeds.length%2)return!1;Ue(w,t[0],t[1],t[2],t[3]??0,s.field);const{field:n,cellRows:i}=s;i.fill(0);let r=0,c=0;for(let o=0;o<e.masks.length;o++){const f=o>>7,l=f===0?1:f===1?20:400,a=f===0?17:f===1?289:1,d=f===0?289:f===1?1:17;let p=e.masks[o];for(;p;){const u=(o&127)*32+31-Math.clz32(p&-p);p&=p-1;const g=u&15,x=u>>4&15,h=u>>8,m=g+20*x+400*h+842;if(!((n[m]^n[m+l])&128))return!1;const y=g+17*x+289*h+307;for(let v=0;v<4;v++){const k=y-(v&1?a:0)-(v&2?d:0);i[Math.floor(k/17)]|=1<<k%17}r++}}for(let o=0;o<e.seeds.length;o+=2){const f=e.seeds[o],l=Math.floor(f/17),a=1<<f%17;if(!(i[l]&a)||e.seeds[o+1]>=e.prefixCount)return!1;i[l]&=~a}for(let o=0;o<W;o++){if(i[o]!==e.cellRows[o])return!1;c+=D(i[o])}return r!==e.regularEdges||c!==e.activeCells?!1:!t[3]||!mt(s)}function Se(w,t,e){return w?4+(w.seeds.length?de*4:0)+w.vertices.byteLength+(e?w.prefixCount*t.slotSizes[3]/t.maxVertices:0)+(w.strip.length?je(w.strip.byteLength)+4:0):0}function qt(w,t,e,s,n){const i=Math.floor(t),r=Math.floor(e),c=Math.floor(s);t-=i,e-=r,s-=c;const o=i+r*20+c*400+842;let f=0,l=0,a=0,d=0;for(let u=0;u<8;u++){const g=w[o+(u&1)+(u&2)*10+(u&4)*100],x=u&1?t:1-t,h=u&2?e:1-e,m=u&4?s:1-s;f+=g*x*h*m,l+=g*(u&1?1:-1)*h*m,a+=g*x*(u&2?1:-1)*m,d+=g*x*h*(u&4?1:-1)}const p=Math.sqrt(l*l+a*a+d*d);return p?n*Math.abs(f)/p:1/0}class Re{static async create(t,e={}){const s=e.materials===!0;return new Re(t,await this.compile(t,s),s,e)}static async compile(t,e){const s=t.createShaderModule({code:Rt}),n=(await s.getCompilationInfo()).messages.filter(m=>m.type==="error");if(n.length)throw new Error(n.map(({lineNum:m,message:y})=>[m,y].join(" ")).join(`
`));const i=t.createBindGroupLayout({entries:Array.from({length:e?7:5},(m,y)=>({binding:y,visibility:GPUShaderStage.COMPUTE,buffer:{type:y===0||y===5?"read-only-storage":"storage"}}))}),r=t.createPipelineLayout({bindGroupLayouts:[i]}),c=t.createBindGroupLayout({entries:[3,7,8].map(m=>({binding:m,visibility:GPUShaderStage.COMPUTE,buffer:{type:m===7?"read-only-storage":"storage"}}))}),o=t.createPipelineLayout({bindGroupLayouts:[c]}),f=(m,y)=>t.createComputePipelineAsync({layout:y,compute:{module:s,entryPoint:m}}),[l,a,d]=await Promise.all([f(e?"materialCells":"cells",r),f("edges",r),f("compactIndices",o)]),p={layout:r,compute:{module:s,entryPoint:"materialCells",constants:{GLASS:1}}};let u,g;return{layout:i,cells:l,edges:a,compactLayout:c,compactIndices:d,compileGlassCells:()=>u??=t.createComputePipeline(p),prewarmGlassCells:()=>u??(g??=t.createComputePipelineAsync(p).then(m=>u??=m).finally(()=>{g=null}))}}constructor(t,e,s,n={}){this.device=t,Object.assign(this,e),this.colors=s,this.compact=n.compact===!0;const i=Ze.get(t),r=n.budgetBytes??i?.limit??Tt;if(!Number.isSafeInteger(r)||r<0||i?.bytes>0&&i.limit!==r)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=i??{bytes:0,limit:r},this.budget.limit=r,Ze.set(t,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||n.lodEnabled===!0,this.proxyLevels=Array.from({length:Ie+1},()=>({dirty:new Map,blocked:new Map,excluded:new Set,meshes:0})),this.proxyBudget=1/0,this.spillToCpu=n.spillToCpu===!0,this.cpuKeys=new Set,this.regionRevision=0,this.tiers=(s&&this.compact?[...H,...H]:H).map((c,o)=>({...c,glass:o>=H.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[c.maxVertices*Be,c.maxIndices*2,V,...s?[c.maxVertices*(o>=H.length?rt:nt)]:[]]})),this.scan=Array.from({length:j+1},()=>({field:new Uint8Array(N),cellRows:new Uint32Array(W)})),this.signRows=new Uint32Array(W),this.fineSource=new Uint32Array(N),this.defaultAppearance=new Map,this.jobUpload=new ArrayBuffer(j*O),this.materialUpload=s?new ArrayBuffer(j*F):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}get additiveCapacityReached(){if(this.cpuKeys.size)return!0;const t=this.tiers.map(s=>0),e=t.slice();for(const[s,n]of this.tiers.entries()){if(!n.live.size)continue;const i=Math.min(8,Math.max(1,Math.ceil(n.live.size/16)));t[s]=n.live.size+i,e[s]=n.indexCount+Math.ceil(n.indexCount/n.live.size)*i}try{return this.planGrowth(t,e,this.budget.limit*.8),!1}catch(s){if(!(s instanceof RangeError))throw s;return!0}}planGrowth(t,e,s=this.budget.limit){const n=[];let i=this.scratch?0:Le(this.colors);const{maxBufferSize:r,maxStorageBufferBindingSize:c}=this.device.limits,o=Math.min(r,c);for(const[f,l]of this.tiers.entries()){if(!t[f])continue;const a=Math.max(l.capacity,2**Math.ceil(Math.log2(t[f]))),d=a>l.capacity?l.slotSizes.map(m=>m*a):[],p=d.reduce((m,y)=>m+y,0),u=this.compact&&!l.glass,g=u&&e[f]*4>(l.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(e[f])):0,x=u&&a>l.capacity?a*He:0,h=u&&!l.mergedDraw?V:0;if(!(!p&&!g)){if(g>o||x>o||d.some(m=>m>o))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");n.push({tier:l,capacity:a,sizes:d,bytes:p,indexBytes:g,jobBytes:x,drawBytes:h}),i+=p+g+x+h}}if(this.budget.bytes+i>s)throw new RangeError("GPU Clay mesh byte budget exceeded");return n}createScratch(){const t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,e=n=>this.device.createBuffer({size:n,usage:t});this.scratch={jobs:e(j*O),lookup:e(Fe+lt),materials:this.colors?e(j*F):null};const s=Le(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(t,{tier:e,capacity:s,sizes:n,bytes:i}){const r=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,c=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],o=n.map((m,y)=>this.device.createBuffer({size:m,usage:r|c[y]})),[f,l,a,d]=o,{jobs:p,lookup:u,materials:g}=this.scratch,x=[p,u,f,l,a,...this.colors?[g,d]:[]],h=this.device.createBindGroup({layout:this.layout,entries:x.map((m,y)=>({binding:y,resource:{buffer:m}}))});if(e.buffers){for(const[m,y]of e.buffers.entries())t.copyBufferToBuffer(y,0,o[m],0,y.size);this.retired.push({buffers:e.buffers,bytes:e.bytes})}this.allocatedBytes+=i-(e.bytes??0),this.budget.bytes+=i,Object.assign(e,{capacity:s,buffers:o,binding:h,bytes:i})}growCompaction({tier:t,indexBytes:e,jobBytes:s,drawBytes:n}){const i=(r,c,o)=>{if(!c)return;const f=t[r];t[r]=this.device.createBuffer({label:`Clay ${t.name} ${r}`,size:c,usage:o}),this.allocatedBytes+=c-(f?.size??0),this.budget.bytes+=c,f&&this.retired.push({buffers:[f],bytes:f.size})};i("mergedIndices",e,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),i("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),i("mergedDraw",n,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(t.visibleUpload=new Uint32Array(s/4)),t.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,t.buffers[1]],[7,t.visibleJobs],[8,t.mergedIndices]].map(([r,c])=>({binding:r,resource:{buffer:c}}))})}idleTrimDue(t=performance.now()){return t>=this.trimAfter&&this.tiers.some(e=>e.capacity>=4*Math.max(1,e.live.size))}trimIdleTiers(t=performance.now()){if(!this.idleTrimDue(t))return 0;this.trimAfter=t+2e3;const{device:e}=this;for(const s of this.tiers){if(s.capacity<4*Math.max(1,s.live.size))continue;const n=2**Math.ceil(Math.log2(Math.max(1,s.live.size))),i=s.slotSizes.map(u=>u*n),r=i.reduce((u,g)=>u+g,0),c=this.compact&&!s.glass,o=c?4*2**Math.ceil(Math.log2(Math.max(1,s.indexCount))):0,f=c?n*He:0;if(this.budget.bytes+r+o+f>this.budget.limit)continue;const l=e.createCommandEncoder(),a=s.buffers,d={...s,buffers:null,bytes:0};this.growTier(l,{tier:d,capacity:n,sizes:i,bytes:r}),c&&this.growCompaction({tier:d,indexBytes:o,jobBytes:f});const p=new Map;for(const[u,g]of s.live){const x=p.size;for(const[h,m]of s.slotSizes.entries())h!==2&&l.copyBufferToBuffer(a[h],u*m,d.buffers[h],x*m,m);e.queue.writeBuffer(d.buffers[2],x*V,new Uint32Array([g.indexCount,1,x*s.maxIndices,x*s.maxVertices,0])),p.set(x,g)}e.queue.submit([l.finish()]),this.retired.push({buffers:a,bytes:s.bytes}),this.allocatedBytes-=s.bytes;for(const[u,g]of p)g.slot=u;return Object.assign(s,d,{live:p,nextSlot:p.size,free:[],revision:s.revision+1}),this.afterSubmit(),1}return 0}async prewarm(){if(this.scratch)return;const{device:t,tiers:e}=this,s=H.length,n=!!e[s];n&&(this.glassCells=await this.prewarmGlassCells());const i=[8,2,0],r=e.map((m,y)=>i[y%H.length]),c=e.map((m,y)=>m.maxIndices*r[y]),o=this.planGrowth(r,c,this.budget.limit-(n?2*(O+F):0)),f=new Ct,l=f.ensureChunk(0,0,0);for(let m=2;m<14;m++)for(let y=2;y<14;y++)for(let v=2;v<14;v++)l.sdf[Z(v,y,m)]=Math.round((Math.hypot(v-8,y-8,m-8)-4.5)*16);const{vertexCount:a,edgeCount:d}=Ge(f,0,0,0),p={key:l.key,coords:[0,0,0],level:0,tier:e[0],tierIndex:0,vertexCount:a,indexCount:d*6},u=e.map(()=>[]);u[0].push({record:p});const g=[p];if(n){const m=f.ensureChunk(2,0,0);m.sdf.set(l.sdf),m.setGlass(Z(8,4,8),kt);const y={...p,key:m.key,coords:[2,0,0],tier:e[s],tierIndex:s};u[s].push({record:y}),g.push(y)}const x=t.createCommandEncoder();this.commitJobs(f,x,u,[],u.map(m=>m[0]?.record.indexCount??0),o),t.queue.submit([x.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(p.tier,[p]);for(const m of u)m.length=0;const h=t.createCommandEncoder();this.commitJobs(f,h,u,g,e.map(()=>0)),t.queue.submit([h.finish()]),this.compact&&this.compactVisible(p.tier,[])}rebaseSlots(t,e){const s=[...this.slots.values()];this.slots.clear(),this.cpuKeys=new Set([...this.cpuKeys].flatMap(n=>{const[i,r,c,o=0]=ue(n);return o+t<0?[]:[Ce(i,r,c,o+t)]}));for(const n of s){const i=n.level+t;if(i<0){e.push(n);continue}n.level=i,n.key=Ce(...n.coords,i),this.slots.set(n.key,n)}for(const n of this.proxySlots.values())e.push(n);for(const{dirty:n,blocked:i,excluded:r}of this.proxyLevels)n.clear(),i.clear(),r.clear()}scanJob(t,e,s,n,i){const[r,c,o,f=0]=ue(e),l=i?.get(e)==="preview";let a,d=0,p=0,u,g=!1;if(i&&!i.get(e)||!t.isLeaf(r,c,o,f))this.cpuKeys.delete(e),g=!0;else if((!n||n.has(e))&&!this.cpuKeys.has(e)&&(i||Oe(t,r,c,o,f))){if(g=!0,!this.colors&&!t.dirtyChunks.has(e))return{accepted:g,skip:!0};if(l||t.chunks.has(e)||(f===0?t.canMeshUniformAirChunk(r,c,o):t.getChunk(r+1,c,o,f)||t.getChunk(r,c+1,o,f)||t.getChunk(r,c,o+1,f))){if(l){const A=new Mt(t,r,c,o,f,!1);Ue(t,r,c,o,f,s.field);const b=1/(1<<f);a={sampler:A,step:b,origin:[r*16*b,c*16*b,o*16*b],sample:{rgb:[0,0,0],mat:[0,0]},coarse:new Array(27),faces:0,seams:0,fineBlocks:0,fineDonors:[null],fineSource:this.fineSource,appearance:this.defaultAppearance},Gt(A,r,c,o,f,s.field,a),{vertexCount:d,edgeCount:p}=qe(s.field,s.cellRows,this.signRows,a)}else({vertexCount:d,edgeCount:p}=Ge(t,r,c,o,f,s.field,s.cellRows,this.signRows));if(!l&&f&&p&&mt(s)){if(g=!1,i)return{accepted:g,skip:!0};t.dirtyChunks.add(e),p=0}else!l&&p&&(u=At(t,r,c,o,f,s.cellRows))}}else if((!n||n.has(e))&&!this.cpuKeys.has(e)){const k=[r,c,o,f],A=n?n.get(e):St(t,...k);Dt(t,k,A,s)?(u=A,d=u.vertexCount,p=u.regularEdges,g=!0,t.recordMeshReads(e,u.reads,!1)):this.slots.has(e)&&t.dirtyChunks.add(e)}let x=p*6+(u?.strip.length??0),h=0,m=0;if(a?.skirtEdges&&ze(d+a.skirtVertices,x+a.skirtEdges*6)>=0){d+=a.skirtVertices,x+=a.skirtEdges*6,h=a.seams;for(let k=0;k<6;k++){const A=h>>>1+k*4&15;A&&(m=Math.max(m,1<<A-1))}}const y=!l&&x&&this.colors&&this.compact&&(u?.glass||It(s.cellRows)),v=x?ze(d,x)+(y?H.length:0):-1;return{accepted:g,plan:u,record:{key:e,coords:[r,c,o],level:f,tier:this.tiers[v],tierIndex:v,vertexCount:d,indexCount:x,regularEdges:p,prefixCount:u?.prefixCount??0,mixed:!!u?.masks,lastIndex:u?.strip.at(-1),seams:h,skirtReach:m},previewMaterial:a}}prepareJob(t,e,{plan:s,liveKeys:n,transientIndex:i}={}){const r=this.scan[0];i||this.defaultAppearance.clear();const{previewMaterial:c,...o}=this.scanJob(t,e,r,n?void 0:new Map([[e,s]]),n);if(!o.record?.tier)return o;let f;i!==void 0&&(this.livePackets??=[],f=this.livePackets[i]??={field:new ArrayBuffer(O),material:this.colors?new ArrayBuffer(F):null},new Uint8Array(f.field).fill(0));const l=f?.field??new ArrayBuffer(O),a=f?.material??this.materialUpload,d=this.packJob(t,o.record,r,o.plan,l,a,0,0,c);return c?.hasGlass&&this.compact&&(o.record.tierIndex+=H.length,o.record.tier=this.tiers[o.record.tierIndex]),o.packed={field:l,material:d?f?a:a.slice(0,F):null},o}canPublishPrepared(t,e,s){if(!e.size)return!0;const n=this.tiers.map(a=>a.live.size),i=this.tiers.map(a=>a.indexCount);for(const a of t){let d=a;if(s){const[u,g,x,h=0]=ue(a);if(h<s)continue;d=Ce(u,g,x,h-s)}const p=this.slots.get(d);p&&(n[p.tierIndex]--,i[p.tierIndex]-=p.indexCount)}const r=new Set;let c=0,o=0;for(const{record:a,plan:d}of e.values())a.tier&&(r.add(a.tierIndex),n[a.tierIndex]++,i[a.tierIndex]+=a.indexCount,c+=Se(d,a.tier,this.colors),o++);if(!o)return!0;const l=o>j||r.size>1?(O+(this.colors?F:0))*o:0;try{return this.planGrowth(n,i,this.budget.limit-c-l),!0}catch(a){if(!(a instanceof RangeError))throw a;return!1}}rebuild(t,e,s,n,i=0,r,c){const o=this.tiers.map(b=>b.live.size),f=this.tiers.map(b=>b.indexCount),l=r??(t.dirtyColorChunks.size?new Set([...t.dirtyChunks,...t.dirtyColorChunks]):t.dirtyChunks),a=[];i&&this.rebaseSlots(i,a),this.trackProxies&&this.invalidateProxies(t,l,a,!!i);for(const{tierIndex:b,indexCount:M}of a)o[b]--,f[b]-=M;const d=new Set,p=this.tiers.map(()=>[]);let u=0,g=0;for(const b of r?r.keys():l){const M=this.slots.get(b),C=this.scan[Math.min(u,j)],B=c?.get(b)??(r?.get(b)==="preview"?this.prepareJob(t,b,{liveKeys:r}):this.scanJob(t,b,C,n,r));if(B.accepted&&d.add(b),B.skip)continue;const{record:z,plan:P,packed:S}=B,{tier:R,tierIndex:T,indexCount:U}=z;M&&M.tier!==R&&(a.push(M),o[M.tierIndex]--,f[M.tierIndex]-=M.indexCount),R&&(M?.tier!==R&&o[T]++,f[T]+=U-(M?.tier===R?M.indexCount:0),g+=Se(P,R,this.colors),p[T].push({plan:P,record:z,packed:S,cache:u<j?C:null}),u++)}const h=u>j||p.filter(b=>b.length).length>1?O+(this.colors?F:0):0,m=(b,M)=>this.planGrowth(o,f,this.budget.limit-M-h*b);let y,v=!1;if(u)try{y=m(u,g)}catch(b){if(!(b instanceof RangeError)||!this.proxySlots.size&&!this.spillToCpu&&!r)throw b;const M=new Set(a);for(const C of this.proxySlots.values()){if(M.has(C))continue;a.push(C),o[C.tierIndex]--,f[C.tierIndex]-=C.indexCount;const{dirty:B,blocked:z}=this.proxyLevels[C.coarse];B.delete(C.key),z.set(C.key,C.coords),v=!0}try{y=m(u,g)}catch(C){if(!(C instanceof RangeError)||!this.spillToCpu&&!r)throw C;const B=new Set;if(r){for(const S of p)for(const{record:R}of S){const T=this.slots.get(R.key);T&&T.tier!==R.tier&&B.add(T)}for(let S=a.length-1;S>=0;S--)B.has(a[S])&&a.splice(S,1)}for(const[S,R]of this.tiers.entries())o[S]=R.live.size,f[S]=R.indexCount;for(const{tierIndex:S,indexCount:R}of a)o[S]--,f[S]-=R;let z=0,P=0;for(const[S,R]of p.entries()){const T=this.tiers[S];let U=0;for(const E of R){const{key:I,indexCount:_}=E.record,L=this.slots.get(I),Y=L?.tier===T,se=B.has(L);se&&(o[L.tierIndex]--,f[L.tierIndex]-=L.indexCount),o[S]+=+!Y,f[S]+=_-(Y?L.indexCount:0);try{const G=Se(E.plan,T,this.colors);m(z+1,P+G),P+=G,z++,R[U++]=E,se&&a.push(L)}catch(G){if(!(G instanceof RangeError))throw G;r?(o[S]-=+!Y,f[S]-=_-(Y?L.indexCount:0),se&&(o[L.tierIndex]++,f[L.tierIndex]+=L.indexCount)):(o[S]--,f[S]-=_,Y&&a.push(L)),d.delete(I),this.cpuKeys.add(I),t.dirtyChunks.add(I)}}R.length=U}y=z?m(z,P):void 0}}const k=this.commitJobs(t,e,p,a,f,y,s);v&&(this.proxyBudget=this.budget.bytes);for(const b of d)t.dirtyChunks.delete(b),t.clearDirtyColor(b);const A=p.reduce((b,M)=>b+M.length,0);return{updates:A,changed:A>0||a.length>0,...k,bytes:A*O+k.materialBytesUploaded,gpuKeys:[...d]}}invalidateProxies(t,e,s,n){this.regionRevision++;const i=!n&&this.proxySlots.size?new Set:null;for(const r of e.keys())this.visitRenderAncestors(ue(r),(c,o,f)=>{const{dirty:l,blocked:a,excluded:d}=this.proxyLevels[f];a.delete(c),d.delete(c),l.set(c,o),i&&this.proxySlots.has(c)&&i.add(c)});if(i)for(const r of i)s.push(this.proxySlots.get(r))}visitRenderAncestors([t,e,s,n=0],i){const r=1<<n,c=Math.floor(t/r),o=Math.floor(e/r),f=Math.floor(s/r);for(let l=1;l<=Ie;l++){const a=1<<l,d=2*a/16,p=Math.floor((c-d)/a),u=Math.floor((c+1+d)/a),g=Math.floor((o-d)/a),x=Math.floor((o+1+d)/a),h=Math.floor((f-d)/a),m=Math.floor((f+1+d)/a);for(let y=h;y<=m;y++)for(let v=g;v<=x;v++)for(let k=p;k<=u;k++){const A=Lt(k,v,y,l);i(A,[k,v,y],l)}}}retryBlockedProxies(){for(const{dirty:t,blocked:e}of this.proxyLevels){for(const[s,n]of e)t.set(s,n);e.clear()}}hasProxyWork(t){return t.strokeActive||t.dirtyChunks.size||t.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:e,blocked:s})=>e.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(t,e,s=0){const{dirty:n,blocked:i,excluded:r,meshes:c}=this.proxyLevels[t];if(!e)return c>0&&!n.size&&!i.size&&!r.size;let o=!1;for(const f of e){if(n.has(f)||i.has(f)||r.has(f))return!1;const l=this.proxySlots.get(f);if(l&&s*l.error>.5)return!1;o||=!!l}return o}packRenderNode(t,e,s,n){const i=1<<s,[r,c,o]=e.map(x=>x*i);for(let x=-1;x<=i;x++)for(let h=-1;h<=i;h++)for(let m=-1;m<=i;m++){if(!t.isLeaf(r+m,c+h,o+x,0))return null;const y=Ce(r+m,c+h,o+x);if(this.cpuKeys.has(y)||this.slots.get(y)?.tier.glass)return null}const f=Ft(t,...e,s,n.field,n.cellRows,this.signRows),l=(i-1)/2,a=Array.from({length:16*i},(x,h)=>2+Math.floor((h-l)/i)),d=new Int8Array(n.field.buffer,n.field.byteOffset,N);let p=0,u,g;for(let x=0;x<i;x++)for(let h=0;h<i;h++)for(let m=0;m<i;m++){const y=t.getChunk(r+m,c+h,o+x);if(!y)continue;const{sdf:v,rgb:k,mat:A,flat:b}=y,M=[t.getChunk(r+m+1,c+h,o+x)?.sdf,t.getChunk(r+m,c+h+1,o+x)?.sdf,t.getChunk(r+m,c+h,o+x+1)?.sdf];for(let C=0;C<v.length;C++){const B=v[C]<0;if(B){const U=k[C*3]|k[C*3+1]<<8|k[C*3+2]<<16,E=A[C*2]|A[C*2+1]<<8|(b?.[C]??0)<<16;if(u??=U,g??=E,U!==u||E!==g)return null}const z=a[16*m+(C&15)]+20*a[16*h+(C>>4&15)]+400*a[16*x+(C>>8)];let P=!1;for(let U=0;U<8;U++){const E=(U&1)+(U&2)*10+(U&4)*100;if(!!(n.field[z+E]&128)===B){P=!0;break}}if(!P)return null;const S=C&15,R=C>>4&15,T=C>>8;for(let U=0;U<3;U++){const E=U===0?S:U===1?R:T,I=1<<4*U,_=E<15?v[C+I]:M[U]?.[C-15*I]??127;if(_<0===B)continue;const L=v[C]/(v[C]-_);p=Math.max(p,qt(d,(16*m+S-l+(U===0?L:0))/i,(16*h+R-l+(U===1?L:0))/i,(16*x+T-l+(U===2?L:0))/i,i))}}}return{...f,error:p}}updateProxies(t,e,s=4,n=1/0){if(!this.trackProxies||!this.hasProxyWork(t))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const i=this.tiers.map(a=>a.live.size),r=this.tiers.map(a=>a.indexCount),c=this.tiers.map(()=>[]);let o,f=0,l=0;for(let a=1;a<=Ie;a++){const{dirty:d,blocked:p}=this.proxyLevels[a];for(const[u,g]of d){if(f>=Math.min(s,4)||performance.now()>=n)break;f++,d.delete(u);const x=this.scan[l],h=this.packRenderNode(t,g,a,x);if(!h){this.proxyLevels[a].excluded.add(u);continue}const{vertexCount:m,edgeCount:y}=h;if(!y)continue;const v=y*6,k=ze(m,v);i[k]++,r[k]+=v;try{o=this.planGrowth(i,r,this.budget.limit-(l?(l+1)*(O+(this.colors?F:0)):0))}catch(A){if(!(A instanceof RangeError))throw A;i[k]--,r[k]-=v,p.set(u,g);continue}c[k].push({record:{key:u,coords:g,level:0,coarse:a,error:h.error,tier:this.tiers[k],tierIndex:k,vertexCount:m,indexCount:v},cache:x}),l++}}return l&&this.commitJobs(t,e,c,[],r,o),this.proxyBudget=this.budget.bytes,l}commitJobs(t,e,s,n,i,r,c){if(this.trimAfter=performance.now()+2e3,r?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const l of r)l.bytes&&this.growTier(e,l),this.compact&&!l.tier.glass&&this.growCompaction(l)}finally{this.device.popErrorScope().then(l=>{l&&(this.failure=l)},l=>{this.failure=l})}}for(const l of n){const{key:a,tier:d,slot:p,indexCount:u,coarse:g}=l;g?(this.proxySlots.delete(a),this.proxyLevels[g].meshes--):(this.slots.get(a)===l&&this.slots.delete(a),this.triangles-=u/3),d.live.delete(p),d.free.push(p),d.revision++,e.clearBuffer(d.buffers[2],p*V,V)}const o=s.reduce((l,a)=>l+Math.ceil(a.length/j),0);let f=0;for(const[l,a]of s.entries()){const d=this.tiers[l];d.indexCount=i[l],a.length&&d.revision++;for(const{record:p}of a){const{coarse:u,key:g}=p,x=u?this.proxySlots:this.slots,h=x.get(g),m=h?.slot??d.free.pop()??d.nextSlot++;p.slot=m,x.set(g,p),d.live.set(m,p),u?this.proxyLevels[u].meshes++:this.triangles+=(p.indexCount-(h?.indexCount??0))/3}for(let p=0;p<a.length;p+=j)f+=this.dispatch(t,e,d,a,p,o>1,c,!r?.some(u=>u.tier===d&&u.bytes))}return{batches:o,materialBytesUploaded:f}}compactVisible(t,e){const{visibleUpload:s,maxIndices:n,maxVertices:i,live:r,mergedDraw:c}=t;let o=0,f=0,l=0;for(const{slot:u}of e){const{indexCount:g,lastIndex:x}=r.get(u);s[l++]=u*(n/2),s[l++]=o,s[l++]=g&-2,g&1&&this.device.queue.writeBuffer(t.mergedIndices,(o+g-1)*4,new Uint32Array([u*i+x])),s[l++]=u*i,o+=g,f=Math.max(f,g)}const{queue:a}=this.device;if(this.mergedCommand[0]=o,a.writeBuffer(c,0,this.mergedCommand),!o)return!1;a.writeBuffer(t.visibleJobs,0,s,0,l);const d=this.device.createCommandEncoder(),p=d.beginComputePass({label:"Clay compact indices"});return p.setPipeline(this.compactIndices),p.setBindGroup(0,t.compactionBinding),p.dispatchWorkgroups(Math.ceil(f/128),e.length),p.end(),a.submit([d.finish()]),!0}stage(t){if(this.budget.bytes+t>this.budget.limit)throw new RangeError("GPU Clay staging budget exceeded");const e=this.device.createBuffer({size:t,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});return this.retired.push({buffers:[e],bytes:t}),this.budget.bytes+=t,e}stagePrefixes(t,e,s,n,i,r){let c=0;for(let u=n;u<n+i;u++)c+=Se(s[u].plan,e,this.colors);if((!c||!r)&&t.clearBuffer(this.scratch.lookup,0,i*4),!c)return[];const o=r?null:this.stage(c),f=r?new ArrayBuffer(c):o.getMappedRange(),l=[],a=[];let d=0;const p=(u,g,x,h)=>{h&&u.push([o,d,g,x,h]),d+=h};for(let u=0;u<i;u++){const{plan:g,record:x}=s[n+u];if(!g)continue;const{slot:h,indexCount:m,regularEdges:y}=x,{vertices:v,appearance:k,seeds:A,prefixCount:b,strip:M}=g;if(new Uint32Array(f,d,1)[0]=b,p(l,this.scratch.lookup,u*4,4),A.length){const C=new Uint32Array(f,d,de);for(let B=0;B<A.length;B+=2)C[A[B]]=A[B+1];p(l,this.scratch.lookup,Fe+u*de*4,de*4)}if(new Float32Array(f,d,v.length).set(v),p(l,e.buffers[0],h*e.slotSizes[0],v.byteLength),this.colors){const C=e.glass?8:7,B=new Float32Array(f,d,b*C);for(let z=0;z<b;z++)B.set(k.subarray(z*8,z*8+C),z*C);p(l,e.buffers[3],h*e.slotSizes[3],B.byteLength)}M.length&&(new Uint16Array(f,d,M.length).set(M),p(a,e.buffers[1],h*e.slotSizes[1]+y*12,je(M.byteLength)),new Uint32Array(f,d,1)[0]=m,p(a,e.buffers[2],h*V,4))}if(r){this.device.queue.writeBuffer(this.scratch.lookup,0,new Uint32Array(i));for(const[,u,g,x,h]of l)this.device.queue.writeBuffer(g,x,f,u,h)}else{o.unmap();for(const u of l)t.copyBufferToBuffer(...u)}return a}packJob(t,e,s,n,i,r,c,o,f){const{coords:l,level:a,coarse:d}=e,p=new Uint8Array(i,c,N),u=new Uint32Array(i,c+ot,W);s?(p.set(s.field),u.set(s.cellRows)):n?.masks?(Ue(t,...l,a,p),u.set(n.cellRows)):Ge(t,...l,a,p,u,this.signRows);const g=new Uint32Array(i,c+_e,4);if(g[3]=+!!n?.masks|(e.seams??0),n?.masks)new Uint32Array(i,c+ft,384).set(n.masks);else if(n)for(let m=0;m<n.seeds.length;m+=2){const y=n.seeds[m];u[Math.floor(y/17)]&=~(1<<y%17)}const x=d?1<<d:1,h=(x-1)/(2*x);if(new Float32Array(i,c+N,4).set([l[0]*16+h,l[1]*16+h,l[2]*16+h,t.levelVoxelSize(a)*x]),this.colors){const m=new Uint32Array(i,c+at,ct),y=new Uint32Array(r,o*F,F/4);g[2]=o;let v;return d?v=Ot(t,...l,d,u,y,g,m,e):(f||ut(t,...l,a),v=Ve(u,y,g,m,e,0,f,!0)||Ve(u,y,g,m,e,0,f)),e.hasFacetedVertices||=!!n?.faceted,!v}return!1}dispatch(t,e,s,n,i,r,c,o){const f=Math.min(j,n.length-i),l=f*O,a=this.jobUpload,d=this.materialUpload;let p=0;for(let y=0;y<f;y++){const{record:v,cache:k,plan:A,packed:b}=n[i+y],M=y*O;b?(new Uint8Array(a,M,O).set(new Uint8Array(b.field)),new Uint32Array(a,M+_e,4)[2]=p,b.material&&new Uint8Array(d,p++*F,F).set(new Uint8Array(b.material))):this.packJob(t,v,k,A,a,d,M,p)&&p++;const{slot:C}=v;new Uint32Array(a,M+N+16,4).set([C*s.maxVertices,C*s.maxIndices,C,s.maxVertices])}const u=p*F,g=this.scratch;if(r){const y=this.stage(l+u),v=new Uint8Array(y.getMappedRange());v.set(new Uint8Array(a,0,l)),u&&v.set(new Uint8Array(d,0,u),l),y.unmap(),e.copyBufferToBuffer(y,0,g.jobs,0,l),u&&e.copyBufferToBuffer(y,l,g.materials,0,u)}else this.device.queue.writeBuffer(g.jobs,0,a,0,l),u&&this.device.queue.writeBuffer(g.materials,0,d,0,u);const x=o&&!r&&!n.some(y=>y.plan?.strip.length),h=this.stagePrefixes(e,s,n,i,f,x),m=e.beginComputePass({timestampWrites:c?.pair("compute")});m.setBindGroup(0,s.binding),m.setPipeline(s.glass?this.glassCells??=this.compileGlassCells():this.cells),m.dispatchWorkgroups(Math.ceil(de/64),f),m.setPipeline(this.edges),m.dispatchWorkgroups(16**3/64,f),m.end();for(const y of h)e.copyBufferToBuffer(...y);return u}drawAll(t){for(const e of this.tiers){if(!e.live.size)continue;const[s,n,i]=e.buffers;t.setVertexBuffer(0,s),t.setIndexBuffer(n,"uint16");for(const[r,c]of e.live)c.coarse||t.drawIndexedIndirect(i,r*V)}}async read(t){const e=this.slots.get(t)??this.proxySlots.get(t);if(!e)return null;const{tier:s,slot:n,vertexCount:i,indexCount:r}=e,{device:c}=this,[o,f,l]=s.buffers,a=i*Be,d=je(r*2),p=a+d,u=c.createBuffer({size:p+V,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const g=c.createCommandEncoder();g.copyBufferToBuffer(o,n*s.slotSizes[0],u,0,a),g.copyBufferToBuffer(f,n*s.slotSizes[1],u,a,d),g.copyBufferToBuffer(l,n*V,u,p,V),c.queue.submit([g.finish()]),await u.mapAsync(GPUMapMode.READ);const x=u.getMappedRange().slice(0),h=new Uint32Array(x,p,1)[0];return{vertices:new Float32Array(x,0,a/4),vertexStride:Be/4,indices:new Uint16Array(x,a,h)}}finally{u.destroy()}}async countTriangles(){const t=this.tiers.filter(i=>i.live.size).map(i=>({commands:i.buffers[2],slots:[...i.live.values()].filter(r=>!r.coarse).map(r=>r.slot)}));if(!t.length)return 0;const e=this.device,s=t.reduce((i,{commands:r})=>i+r.size,0),n=e.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const i=e.createCommandEncoder();let r=0;for(const{commands:f}of t)i.copyBufferToBuffer(f,0,n,r,f.size),r+=f.size;e.queue.submit([i.finish()]),await n.mapAsync(GPUMapMode.READ);const c=new Uint32Array(n.getMappedRange());let o=0;r=0;for(const{commands:f,slots:l}of t){for(const a of l)o+=c[(r+a*V)/4]/3;r+=f.size}return o}finally{n.destroy()}}afterSubmit(){if(!this.retired.length)return;const t=this.retired.splice(0),e=()=>this.release(t);this.device.queue.onSubmittedWorkDone().then(e,e)}release(t){for(const{buffers:e,bytes:s}of t){for(const n of e)n.destroy();this.budget.bytes-=s}}dispose(){const t=this.retired.splice(0);for(const e of this.tiers){e.buffers&&t.push({buffers:e.buffers,bytes:e.bytes});const s=[e.mergedIndices,e.mergedDraw,e.visibleJobs].filter(Boolean);s.length&&t.push({buffers:s,bytes:s.reduce((n,i)=>n+i.size,0)}),e.buffers=null,e.binding=null,e.mergedIndices=e.mergedDraw=e.visibleJobs=e.compactionBinding=e.visibleUpload=null,e.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:e,blocked:s,excluded:n}of this.proxyLevels)n.clear(),e.clear(),s.clear();this.triangles=0,this.scratch&&t.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:Le(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(t)}}const et=new WeakMap,Nt="Clay WebGPU surface",Wt={destroy(){}};function tt(w,[t,e,s],n,i=0){const r=i?(1-1/(1<<i))*.5:0;return w.min.set(t*me+r-1,e*me+r-1,s*me+r-1).multiplyScalar(n),w.max.set((t+1)*me+r,(e+1)*me+r,(s+1)*me+r).multiplyScalar(n),w}function st(w,{buffers:[t,e,s,n],mergedIndices:i,mergedDraw:r},c){const o=c!==void 0,f=Be/4,l=(o?rt:nt)/4,a=new Ke(new Float32Array(f*3),f),d=new Ke(new Float32Array(l*3),l),p=new yt(o?new Uint16Array(3):new Uint32Array(3),1),u=new bt(new Uint32Array(5),1),g=[[a,t],[d,n],[p,o?e:i],[u,o?s:r]];for(const[h,m]of g)w.get(h).buffer=m;const x=new vt;return x.setAttribute("position",new pe(a,3,0)),x.setAttribute("normal",new pe(a,3,3)),x.setAttribute("color",new pe(d,3,0)),x.setAttribute("aRoughMetal",new pe(d,2,3)),x.setAttribute("aFlatness",new pe(d,2,5)),o&&x.setAttribute("aTranslucency",new pe(d,1,7)),x.setIndex(p),x.setIndirect(u,o?c*V:0),x.boundingSphere=new wt,{geometry:x,bindings:g}}class gt{static async create(t,e,s){const{device:n}=t;let i=et.get(n);i||(i=Re.compile(n,!0),et.set(n,i));const r=new Re(n,await i,!0,{...s,compact:!0});return new gt(t,e,r,s)}constructor(t,e,s,{lodEnabled:n=!0,lodPixelThreshold:i=2.6}={}){this.backend=t,this.device=t.device,this.material=e,this.surface=s,this.renderTiers=s.tiers.map(r=>({tier:r,slotBounds:new Map,glassMeshes:r.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=n,this.lodPixelThreshold=i,this.lodLevel=0,this.regions=[],this.cut=new Set,this.cutRevision=0,this.compactionRuns=0,this.clipMatrix=new We,this.inverseWorld=new We,this.fineBounds=new ve,this.bufferSize=new xt,this.cameraPosition=new Ye,this.eyeTemp=new Ye,this.eyeFrusta=[new Te,new Te]}get mesh(){return this.renderTiers.find(t=>t.mesh?.visible)?.mesh??this.renderTiers.find(t=>t.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(t){this._previewKeys=t,this.cutFrame=void 0;for(const{glassMeshes:e}of this.renderTiers)if(e)for(const{key:s,mesh:n}of e.values())n.visible=!t?.has(s)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((t,e)=>t+e.renderedTriangles,0)}get hasCpuOverflow(){return this.surface.cpuKeys.size>0}forgetEmptyCpuChunk(t){this.surface.cpuKeys.delete(t)}get additiveCapacityReached(){return this.surface.additiveCapacityReached}get failure(){return this.surface.failure}async prewarm(t,e){await this.surface.prewarm(),this.volume=t,this.group=e,this.syncTiers()}*fineChunksInRegion(t){for(const{tier:e,slotBounds:s}of this.renderTiers)for(const[n,{box:i,coarse:r}]of s)!r&&t(i)&&(yield e.live.get(n))}*raycastChunks(t){for(const e of this.fineChunksInRegion(s=>t.intersectsBox(s)))this.previewKeys?.has(e.key)||(yield e)}needsPartition(t,e){return!this.surface.cpuKeys.has(e)&&!Oe(t,...ue(e))}canDispatch(t,e){return!this.surface.cpuKeys.has(e)&&Oe(t,...ue(e))}canPreview(t){return!this.surface.cpuKeys.has(t)}prepareJob(t,e,s){return this.surface.prepareJob(t,e,s)}canPublishPrepared(t,e,s){const n=this.rootLift===void 0?0:t.rootLift-this.rootLift;return this.surface.canPublishPrepared(e,s,n)}update(t,e,{live:s=t,gpuCandidates:n,liveKeys:i,prepared:r}={}){const c=s.rootLift,o=this.rootLift===void 0?0:c-this.rootLift;if(this.volume=s,this.group=e,!o&&!t.dirtyChunks.size&&!t.dirtyColorChunks.size)return[];const{device:f}=this,l=f.createCommandEncoder(),{gpuKeys:a,changed:d}=this.surface.rebuild(t,l,void 0,n,o,i,r);if(this.rootLift=c,n&&!t.maxChunkLevel)for(const p of t.dirtyChunks)this.surface.cpuKeys.add(p);return d&&(f.queue.submit([l.finish()]),this.surface.afterSubmit()),(d||o)&&this.syncTiers(),a}hasLodWork(t){return this.lodEnabled&&this.surface.hasProxyWork(t)}updateProxies(t,e=4,s=1/0){if(t!==this.volume||!this.hasLodWork(t))return 0;const n=this.device.createCommandEncoder(),i=this.surface.updateProxies(t,n,e,performance.now()+s);return i&&(this.device.queue.submit([n.finish()]),this.surface.afterSubmit(),this.syncTiers()),i}flushLodProxies(t){if(t!==this.volume)return 0;let e=0;for(;this.hasLodWork(t);)e+=this.updateProxies(t,j);return e}syncTiers(){this.cutFrame=void 0,this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const t of this.renderTiers){const{tier:e}=t;if(e.buffers){if(e.glass){this.hasGlass||=e.live.size>0,this.syncGlassTier(t);continue}(t.buffers!==e.buffers||t.mergedIndices!==e.mergedIndices)&&this.registerTier(t,this.group),t.mesh.visible=e.live.size>0,this.updateBounds(t,this.volume),t.mesh.visible||(t.renderedTriangles=0,this.compact(t,[]))}}}syncGlassTier({tier:t,glassMeshes:e,slotBounds:s}){for(const[n,i]of e){const r=t.live.get(n);(i.buffers!==t.buffers||!r||r.key!==i.key&&r!==i.record)&&(i.mesh.removeFromParent(),this.retireRegistration(i.registration),e.delete(n),s.delete(n))}for(const[n,i]of t.live){let r=e.get(n);if(!r){const l=st(this.backend,t,n),a=new Je(l.geometry,this.material.getGlassVariant());a.name="Clay WebGPU glass",a.matrixAutoUpdate=!1,a.matrixWorldAutoUpdate=!1,a.matrixWorld=this.group.matrixWorld,a.raycast=()=>{},Ut(a),r={key:i.key,mesh:a,registration:l,buffers:t.buffers},e.set(n,r),this.group.add(a)}r.key=i.key,r.record=i;const{mesh:c}=r,{geometry:o}=c,f=tt(o.boundingBox??=new ve,i.coords,this.volume.levelVoxelSize(i.level));i.mixed&&f.expandByScalar(this.volume.voxelSize),i.skirtReach&&f.expandByScalar(1.5*i.skirtReach*this.volume.levelVoxelSize(i.level)),f.getBoundingSphere(o.boundingSphere),o.userData.hasFacetedVertices=i.hasFacetedVertices,c.visible=!this.previewKeys?.has(i.key),s.set(n,{box:f,coarse:0})}}registerTier(t,e){const{tier:s,registration:n}=t;t.mesh?.removeFromParent(),t.buffers=s.buffers,t.mergedIndices=s.mergedIndices,t.registration=st(this.backend,s);const i=t.mesh=new Je(t.registration.geometry,this.material);i.name=Nt,i.userData.clayTier=s.name,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.matrixWorld=e.matrixWorld,i.raycast=()=>{},i.onBeforeRender=(r,c,o)=>this.cull(t,o,r),e.add(i),n&&this.retireRegistration(n)}updateBounds({tier:t,registration:e,slotBounds:s},n){const{geometry:i}=e,r=(i.boundingBox??=new ve).makeEmpty();let c=!1;for(const o of s.keys())t.live.has(o)||s.delete(o);for(const[o,{key:f,coords:l,level:a,coarse:d=0,mixed:p,skirtReach:u=0,hasFacetedVertices:g}]of t.live){c||=g===!0;const x=n.levelVoxelSize(a)*(1<<d);let h=s.get(o);if(h?.key!==f||h.size!==x||h.mixed!==p||h.skirtReach!==u){const m=tt(h?.box??new ve,l,x,d);p&&m.expandByScalar(n.voxelSize),u&&m.expandByScalar(1.5*u*x);const y=(m.min.x+m.max.x)*.5,v=(m.min.y+m.max.y)*.5,k=(m.min.z+m.max.z)*.5;s.set(o,h={key:f,size:x,coarse:d,mixed:p,skirtReach:u,box:m,cx:y,cy:v,cz:k,distSq:0})}r.union(h.box),d||this.fineBounds.union(h.box)}r.getBoundingSphere(i.boundingSphere),i.userData.hasFacetedVertices=c}buildRegions(){const{surface:t}=this,e=new Map,s=this.regionByKey,n=c=>{for(;c.parent;)c.parent=c.parent.parent??c.parent,c=c.parent;return c},i=[];for(const c of t.slots.values()){const o={record:c,keys:[[],[],[]]};i.push(o),t.visitRenderAncestors([...c.coords,c.level],(f,l,a)=>{o.keys[a].push(f);const d=e.get(f);if(!d)e.set(f,o);else{const p=n(d),u=n(o);p!==u&&(u.parent=p)}})}const r=new Map;this.regionByKey=new Map,this.regionByProxy=new Map;for(const c of i){const o=n(c),{record:f,keys:l}=c;let a=r.get(o);a||(a={keys:[new Set,new Set,new Set],bounds:new ve,pinned:!1,level:s?.get(f.key)?.level??0},r.set(o,a)),this.regionByKey.set(f.key,a),a.keys[0].add(f.key),a.bounds.union(this.renderTiers[f.tierIndex].slotBounds.get(f.slot).box),a.pinned||=!!(f.level||f.mixed||f.tier.glass);for(let d=1;d<=2;d++)for(const p of l[d])a.keys[d].add(p),this.regionByProxy.set(p,a)}this.regions=[...r.values()],this.regionRevision=t.regionRevision}selectStereoCut(t,e,s){const{volume:n,surface:i}=this;this.regionRevision!==i.regionRevision&&this.buildRegions();const r=new Set,c=h=>i.visitRenderAncestors(ue(h),m=>r.add(this.regionByProxy.get(m)));for(const h of n.dirtyChunks)c(h);for(const h of n.dirtyColorChunks)c(h);for(const h of i.cpuKeys)c(h);if(this.previewKeys)for(const h of this.previewKeys)c(h);const o=e.elements,f=Math.hypot(o[0],o[1],o[2]),l=Math.hypot(o[4],o[5],o[6]),a=Math.hypot(o[8],o[9],o[10]),d=Math.max(f,l,a),p=Math.min(f,l,a),u=s?.getRenderTarget?.()?.viewport?.w??s?.getDrawingBufferSize?.(this.bufferSize).y;this.inverseWorld.copy(e).invert();const g=this.spareCut??new Set;g.clear(),this.lodLevel=0;for(const h of this.regions){const m=h.level;if(h.level=0,this.lodEnabled&&d&&!h.pinned&&!r.has(h)){let y=0;for(const v of t){this.eyeTemp.setFromMatrixPosition(v.matrixWorld).applyMatrix4(this.inverseWorld);const k=Math.max(.05,h.bounds.distanceToPoint(this.eyeTemp)*p),A=(v.viewport?.w??u)||2145,b=n.voxelSize*d*.5*A*Math.abs(v.projectionMatrix.elements[5]);y=Math.max(y,v.isOrthographicCamera?b:b/k)}for(let v=1;v<=2;v++){const k=y*(1<<v-1),A=this.lodPixelThreshold;if((m>=v?k>A+.8:k>=A)||!i.proxyReady(v,h.keys[v],y))break;h.level=v}}this.lodLevel=Math.max(this.lodLevel,h.level);for(const y of h.keys[h.level])(!h.level||i.proxySlots.has(y))&&g.add(y)}let x=g.size!==this.cut.size;if(!x){for(const h of g)if(!this.cut.has(h)){x=!0;break}}return x&&this.cutRevision++,this.spareCut=this.cut,this.cut=g,g}cull(t,e,s){const{mesh:n,slotBounds:i,visibleEntries:r}=t,c=e.isArrayCamera?e.cameras:[e],o=s?.info?.frame;(o==null||this.cutFrame!==o||this.cutCamera!==e||this.regionRevision!==this.surface.regionRevision)&&(this.selectStereoCut(c,n.matrixWorld,s),this.cutFrame=o,this.cutCamera=e),r.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<c.length;l++){const a=c[l];this.clipMatrix.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(n.matrixWorld),(this.eyeFrusta[l]??=new Te).setFromProjectionMatrix(this.clipMatrix,a.coordinateSystem,a.reversedDepth),this.eyeTemp.setFromMatrixPosition(a.matrixWorld),this.cameraPosition.add(this.eyeTemp)}c.length>1&&this.cameraPosition.multiplyScalar(1/c.length);let f=0;for(const[l,a]of i)this.cut.has(a.key)&&!this.previewKeys?.has(a.key)&&c.some((d,p)=>this.eyeFrusta[p].intersectsBox(a.box))&&(this.eyeTemp.set(a.cx,a.cy,a.cz).applyMatrix4(n.matrixWorld),a.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),a.slot=l,r.push(a),f+=t.tier.live.get(l).indexCount);t.renderedTriangles=f/3,r.length>1&&r.sort((l,a)=>l.distSq-a.distSq||l.slot-a.slot),this.compact(t,r)}compact(t,e){const{tier:s,compactedSlots:n,compactedRevision:i}=t;if(!(t.cutRevision===this.cutRevision&&i===s.revision&&n.length===e.length&&e.every(({slot:r},c)=>r===n[c]))){this.surface.compactVisible(s,e)&&this.compactionRuns++,n.length=e.length;for(let r=0;r<e.length;r++)n[r]=e[r].slot;t.compactedRevision=s.revision,t.cutRevision=this.cutRevision}}retireRegistration(t){const e=()=>{for(const[s]of t.bindings)this.backend.get(s).buffer=Wt;t.geometry.dispose();for(const[s]of t.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(e,e)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)if(s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration),s.glassMeshes)for(const{mesh:n,registration:i}of s.glassMeshes.values())n.removeFromParent(),this.retireRegistration(i);const t=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>t.dispose(),()=>t.dispose())}}export{gt as GpuClayMesh};
