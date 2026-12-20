import{e as Ye,g as ve,s as vt,V as Xe,ej as Pe,d as Ke,a3 as He,a as wt,e3 as Ct,B as kt,a4 as ge,a1 as Mt}from"./OrbitControls-BDtjVTS8.js";import{V as At,t as Q,ac as St,x as re,r as Ce,bW as Bt,w as Ze,bX as zt,bY as Ut,bZ as Rt,b_ as Et,b$ as ot,D as Te,o as $e,aj as Pt,C as me}from"./mr-tracking-B72fqsgl.js";import"./i18n-tpaz98V8.js";const Tt=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
`,I=64,Ae=24,De=28,qe=32,V=20,Qe=16,Y=20**3,O=18**3*8,X=17**2,he=17**3,je=Y+32,at=je+16,ct=at+X*4,ft=Math.ceil(18**3/32),lt=ct+ft*4,q=lt+384*4,Se=v=>v+3&-4,ke=1<<24,Lt=1<<25,Fe=I*4,ut=I*he*4,Le=v=>I*(q+(v?O:0))+Fe+ut,It=160*1024**2,et=new WeakMap,Gt=[12,14,10,16,4,22],tt=Te[0]|Te[1]<<8|Te[2]<<16,st=$e[0]|$e[1]<<8,oe=new Array(27),xe=new Uint32Array(324),Ie=2,Ne=[],_t=(v,t,e,n)=>`lod${n}:${Ce(v,t,e)}`,J=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:he,maxIndices:16**3*3*6})]);function Me(v,t){return J.findIndex(e=>v<=e.maxVertices&&t<=e.maxIndices)}function Ve(v,t,e,n,i=0){return v.hasUniformMeshNeighborhood(t,e,n,i)}function dt(v,t,e,n,i){let s=0;for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)oe[s++]=v.getChunk(t+o,e+a,n+r,i)}function ht(v){xe.fill(0);for(let t=0;t<17;t++)for(let e=0;e<17;e++){const n=v[t*17+e];if(!n)continue;const i=n|n<<1,s=t*18+e;xe[s]|=i,xe[s+1]|=i,xe[s+18]|=i,xe[s+19]|=i}return xe}function jt(v){if(!oe.some(e=>e?.glass))return!1;const t=ht(v);for(let e=0;e<18;e++)for(let n=0;n<18;n++){let i=t[e*18+n];const s=(e+15>>4)*9+(n+15>>4)*3,r=Q(0,n-1&15,e-1&15);for(;i;){const a=i&-i;i^=a;const o=31-Math.clz32(a);if(oe[s+(o+15>>4)]?.glass?.[r+(o-1&15)])return!0}}return!1}function Oe(v,t,e,n,i,s=0,r,a=!1){const o=ht(v);let f=!0,l=!1,c=0,d=0,g=-1;const u=i?.tier?.glass;n.fill(0);for(let x=0;x<18;x++){const p=x+15>>4;for(let h=0;h<18;h++){const m=x*18+h;let y=o[m];if(!y)continue;const b=p*9+(h+15>>4)*3,C=(x-1&15)<<8|(h-1&15)<<4,A=m*18;let w=0;for(;y;){const M=y&-y,k=31-Math.clz32(M);y^=M;let S=0,B=0;const E=(A+k)*2;if(s)Nt((k-1)*s,(h-1)*s,(x-1)*s,s,t,E),S=t[E],B=t[E+1];else{const z=b+(k+15>>4);let R=oe[z],U=C|k-1&15;if(!R&&r&&r.fineBlocks&1<<z){const T=r.fineSource[(x+1)*400+(h+1)*20+k+1];R=r.fineDonors[T>>>12],U=T&4095}if(R){const T=U*3,L=U*2,G=R.rgb[T]|R.rgb[T+1]<<8|R.rgb[T+2]<<16;B=R.mat[L]|R.mat[L+1]<<8|(R.flat?.[U]??0)<<16,(u||r)&&R.glass&&(B|=R.glass[U]<<24);const F=R.sdf[U]<0||G!==tt||B!==st;S=G|(F?ke:0)}else if(r&&r.coarse[z]){const{sampler:T,origin:L,step:G,sample:F,coarse:_}=r,K=L[0]+(k-1)*G,j=L[1]+(h-1)*G,N=L[2]+(x-1)*G,H=_[z],ie=H.ratio/G,ee=K*ie,ae=j*ie,ye=N*ie,ce=Math.floor(ee),fe=Math.floor(ae),te=Math.floor(ye),Be=ce&15,le=fe&15,be=te&15,ue=ee-ce,de=ae-fe,se=ye-te,ze=!(ue||de||se),Z=Be<15&&le<15&&be<15;if((Z||ze)&&H.defaultAppearance)H.chunk&&Vt(H.chunk.sdf,Q(Be,le,be),ue,de,se)&&(S=tt|ke,B=st);else if(T.sampleGridSurfaceColorMat(K,j,N,F,Z?H.chunk:void 0),F.airWeight<1-1e-8){const{rgb:W,mat:$,smoothLock:ne,facetedLock:Ee}=F;S=ke|Math.round(W[0])|Math.round(W[1])<<8|Math.round(W[2])<<16,B=Math.round($[0])|Math.round($[1])<<8|ot(ne,Ee,1)<<16|Math.round(F.glass)<<24}}a||(t[E]=S,t[E+1]=B)}const P=B>>>16&255;if(r&&B>>>24&&(r.hasGlass=!0),P>=2&&(l=!0),!!f&&(g<0?g=P:P!==g&&(f=!1),S&ke&&(c?(S!==c||B!==d)&&(f=!1):(c=S,d=B),w|=M),a&&!f))return!1}if(f&&w){const M=A>>>5,k=A&31;n[M]|=w<<k,k>14&&(n[M+1]|=w>>>32-k)}}}return e[0]=f?c|Lt:0,e[1]=f?d|Math.max(0,g)<<16:0,i&&(i.hasFacetedVertices=l),f}function Ue(v,t,e,n,i,s){dt(v,t,e,n,i);const r=new Uint16Array(s.buffer,s.byteOffset,Y/2);r.fill(32639);for(let a=-2;a<18;a++)for(let o=-2;o<18;o++){const f=(a+2)*200+(o+2)*10,l=((a>>4)+1)*9+((o>>4)+1)*3,c=Q(0,o&15,a&15),d=oe[l]?.sdf;d&&(r[f]=d[c+14]&255|(d[c+15]&255)<<8);const g=oe[l+1]?.sdf;g&&s.set(g.subarray(c,c+16),f*2+2);const u=oe[l+2]?.sdf;u&&(r[f+9]=u[c]&255|(u[c+1]&255)<<8)}}function we(v){return Math.imul(v>>>7&16843009,16909320)>>>24}function D(v){return v-=v>>>1&1431655765,v=(v&858993459)+(v>>>2&858993459),Math.imul(v+(v>>>4)&252645135,16843009)>>>24}function Ge(v,t,e,n,i=0,s=new Uint8Array(Y),r=new Uint32Array(X),a=new Uint32Array(X)){return Ue(v,t,e,n,i,s),We(s,r,a)}function Ft(v,t,e,n,i,s,r){const a=1<<i,o=t*16,f=e*16,l=n*16,c=new Array(i);for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++)for(let u=-1;u<=1;u++){const x=(d+1)*9+(g+1)*3+u+1;if(x===13||oe[x])continue;const p=t+u,h=e+g,m=n+d,y=1/a,b=v.leafLevelAtGrid(p*16*y,h*16*y,m*16*y);if(b===i)continue;const C=Gt.indexOf(x);C>=0&&(r.faces|=1<<C,r.seams|=1+Math.min(7,Math.max(0,i-b))<<1+C*4);const A=i-b,w=A>0?1/(1<<A):0,M=w?v.getChunk(Math.floor(p*w),Math.floor(h*w),Math.floor(m*w),b):void 0;if(w){let j=!M;M&&(j=r.appearance.get(M),j===void 0&&(j=Rt(M),r.appearance.set(M,j))),r.coarse[x]={chunk:M,ratio:w,defaultAppearance:j}}const k=u<0?-2:u*16,S=u>0?18:(u+1)*16,B=g<0?-2:g*16,E=g>0?18:(g+1)*16,P=d<0?-2:d*16,z=d>0?18:(d+1)*16;if(!w){r.fineBlocks|=1<<x,pt(v,s,r,i,o,f,l,p*16-o,h*16-f,m*16-l,16,k,B,P,S,E,z);continue}const R=o*w,U=f*w,T=l*w,L=Math.floor(R)-2,G=Math.floor(U)-2,F=Math.floor(T)-2,_=c[b]??=new Map,K=1<<b;for(let j=P;j<z;j++){const N=T+j*w,H=Math.floor(N),ie=H&15,ee=N-H;for(let ae=B;ae<E;ae++){const ye=U+ae*w,ce=Math.floor(ye),fe=ce&15,te=ye-ce,Be=(j+2)*400+(ae+2)*20+2;for(let le=k;le<S;le++){const be=R+le*w,ue=Math.floor(be),de=ue&15,se=be-ue,ze=Q(de,fe,ie);let Z;if(!(se||te||ee))Z=(M?.sdf[ze]??127)/w;else if((de<15||!se)&&(fe<15||!te)&&(ie<15||!ee))Z=M?Ot(M.sdf,ze,se,te,ee)/w:127;else{Z=0;for(let W=0;W<=+(ee>0);W++)for(let $=0;$<=+(te>0);$++)for(let ne=0;ne<=+(se>0);ne++){const Ee=Q(de+ne,fe+$,ie+W);let pe;if((de+ne|fe+$|ie+W)<16)pe=M?.sdf[Ee]??127;else{const Je=ue+ne-L+(ce+$-G)*20+(H+W-F)*400;pe=_.get(Je),pe===void 0&&(pe=v.gridCornerSdf(ue+ne,ce+$,H+W,b)*K,_.set(Je,pe))}Z+=pe*((ne?se:1-se)*($?te:1-te)*(W?ee:1-ee))}Z/=w}s[Be+le]=Math.max(-127,Math.min(Z<0?-1:127,Math.round(Z)))}}}}}function pt(v,t,e,n,i,s,r,a,o,f,l,c,d,g,u,x,p){const h=Math.max(a,c),m=Math.max(o,d),y=Math.max(f,g),b=Math.min(a+l,u),C=Math.min(o+l,x),A=Math.min(f+l,p);if(h>=b||m>=C||y>=A)return;const w=e.step;if(l>1&&v.isBranch((i+a)/l,(s+o)/l,(r+f)/l,n)){const E=l/2;for(let P=0;P<8;P++)pt(v,t,e,n+1,i,s,r,a+(P&1)*E,o+(P>>1&1)*E,f+(P>>2)*E,E,h,m,y,b,C,A);return}const M=l>1?n:v.leafLevelAtGrid((i+a)*w,(s+o)*w,(r+f)*w),k=(1<<M)*w,S=v.getChunk(Math.floor((i+a)*k/16),Math.floor((s+o)*k/16),Math.floor((r+f)*k/16),M),B=S?e.fineDonors.push(S)-1:0;for(let E=y;E<A;E++)for(let P=m;P<C;P++){let z=(E+2)*400+(P+2)*20+h+2;const R=Q(0,(s+P)*k&15,(r+E)*k&15);for(let U=h;U<b;U++,z++){const T=R|(i+U)*k&15,L=(S?.sdf[T]??127)/k;t[z]=L<0?Math.min(-1,Math.round(L)):Math.round(L),e.fineSource[z]=B<<12|T}}}function Vt(v,t,e,n,i){let s=0;for(let r=0;r<=+(i>0);r++)for(let a=0;a<=+(n>0);a++){const o=(a?n:1-n)*(r?i:1-i),f=t+a*16+r*256;v[f]<0&&(s+=o*(1-e)),e&&v[f+1]<0&&(s+=o*e)}return s>1e-8}function Ot(v,t,e,n,i){let s=0;for(let r=0;r<=+(i>0);r++)for(let a=0;a<=+(n>0);a++){const o=(a?n:1-n)*(r?i:1-i),f=t+a*16+r*256;s+=v[f]*((1-e)*o),e&&(s+=v[f+1]*(e*o))}return s}function gt(v,t,e,n,i,s){const r=i+2;for(let a=-1;a<=i;a++)for(let o=-1;o<=i;o++)for(let f=-1;f<=i;f++){const l=v.getChunk(t*i+f,e*i+o,n*i+a);s?l&&s(l.sdf,f,o,a):Ne[f+1+r*(o+1+r*(a+1))]=l}}function Dt(v,t,e,n,i,s=new Uint8Array(Y),r=new Uint32Array(X),a=new Uint32Array(X)){const o=1<<i,f=o-1,l=16/o;return s.fill(Math.round(127/o)),gt(v,t,e,n,o,(c,d,g,u)=>{const x=d*l,p=g*l,h=u*l,m=Math.max(x,-2),y=Math.min(x+l,18);for(let b=Math.max(h,-2);b<Math.min(h+l,18);b++)for(let C=Math.max(p,-2);C<Math.min(p+l,18);C++){const A=(b+2)*400+(C+2)*20+2;let w=Q((m-x)*o,(C-p)*o,(b-h)*o);const M=f*16,k=f*256;for(let S=m;S<y;S++,w+=o){const B=c[w]+c[w+f]+c[w+M]+c[w+M+f]+c[w+k]+c[w+k+f]+c[w+k+M]+c[w+k+M+f],E=Math.round(B/(8*o));s[A+S]=B<0?Math.min(-1,E):E}}}),We(s,r,a)}function qt(v,t,e,n,i,s,r,a,o,f){const l=1<<i;gt(v,t,e,n,l);const c=Oe(s,r,a,o,f,l);return Ne.length=0,c}function Nt(v,t,e,n,i,s){const r=n+2,a=Ne[Math.floor(v/16)+1+r*(Math.floor(t/16)+1+r*(Math.floor(e/16)+1))];let o=0,f=0,l=0,c=0,d=0,g=0,u=0,x=0;if(a){const{sdf:p,rgb:h,mat:m,flat:y}=a,b=Q(v&15,t&15,e&15),C=n-1;for(let A=0;A<8;A++){const w=b+C*((A&1)+((A&2)<<3)+((A&4)<<6));if(p[w]>=0)continue;o++,f+=h[w*3],l+=h[w*3+1],c+=h[w*3+2],d+=m[w*2],g+=m[w*2+1];const M=y?.[w]??0;u+=+(M===1),x+=+(M>=2)}}i[s]=o?ke|Math.round(f/o)|Math.round(l/o)<<8|Math.round(c/o)<<16:0,i[s+1]=o?Math.round(d/o)|Math.round(g/o)<<8|ot(u,x,o)<<16:0}function mt({field:v,cellRows:t}){for(let e=0;e<t.length;e++){let n=t[e];for(;n;){const i=n&-n;n^=i;const s=(1+Math.floor(e/17))*400+(1+e%17)*20+1+(31-Math.clz32(i));let r=0;for(let a=0;a<8;a++)v[s+(a&1)+(a&2)*10+(a&4)*100]&128&&(r|=1<<a);if(Et[r])return!0}}return!1}function We(v,t,e,n){t.fill(0);const i=new Uint32Array(v.buffer,v.byteOffset,Y/4);let s=0,r=131071;for(let u=0;u<17;u++)for(let x=0;x<17;x++){const p=(u+2)*100+(x+2)*5,h=(we(i[p])>>>2|we(i[p+1])<<2|we(i[p+2])<<6|we(i[p+3])<<10|we(i[p+4])<<14)&131071;e[u*17+x]=h,s|=h,r&=h}if(!s||r===131071)return{vertexCount:0,edgeCount:0};const a=n?.faces??0,o=a&1|(a&2)<<14;let f=0,l=0;for(let u=0;u<16;u++)for(let x=0;x<16;x++){const p=u*17+x,h=e[p],m=(h^h>>>1)&65535,y=(h^e[p+1])&65535,b=(h^e[p+17])&65535;f+=D(m)+D(y)+D(b),a&&(l+=D(y&o)+D(b&o),(x===0&&a&4||x===15&&a&8)&&(l+=D(m)+D(b)),(u===0&&a&16||u===15&&a&32)&&(l+=D(m)+D(y)));const C=m<<1,A=y|y<<1,w=b|b<<1;t[p]|=C,t[p+1]|=C|A,t[p+17]|=C|w,t[p+18]|=C|A|w}let c=0,d=0;const g=o&1|(o&32768)<<1;for(let u=0;u<X;u++){const x=t[u];if(c+=D(x),!l||!x)continue;const p=u%17,h=u/17|0,m=p===0&&a&4||p===16&&a&8||h===0&&a&16||h===16&&a&32;d+=D(m?x:x&g)}return n&&Object.assign(n,{skirtVertices:d,skirtEdges:l}),{vertexCount:c,edgeCount:f}}function Wt(v,t,e,n){if(!e?.indexCount||Me(e.vertexCount,e.indexCount)<0||e.strip.length%3||e.strip.some(o=>o>=e.prefixCount)||e.indexCount!==e.regularEdges*6+e.strip.length||e.vertexCount!==e.prefixCount+e.activeCells||e.vertices.length!==e.prefixCount*6||e.appearance.length!==e.prefixCount*8||e.masks.length!==384||e.cellRows.length!==X||e.seeds.length%2)return!1;Ue(v,t[0],t[1],t[2],t[3]??0,n.field);const{field:i,cellRows:s}=n;s.fill(0);let r=0,a=0;for(let o=0;o<e.masks.length;o++){const f=o>>7,l=f===0?1:f===1?20:400,c=f===0?17:f===1?289:1,d=f===0?289:f===1?1:17;let g=e.masks[o];for(;g;){const u=(o&127)*32+31-Math.clz32(g&-g);g&=g-1;const x=u&15,p=u>>4&15,h=u>>8,m=x+20*p+400*h+842;if(!((i[m]^i[m+l])&128))return!1;const y=x+17*p+289*h+307;for(let b=0;b<4;b++){const C=y-(b&1?c:0)-(b&2?d:0);s[Math.floor(C/17)]|=1<<C%17}r++}}for(let o=0;o<e.seeds.length;o+=2){const f=e.seeds[o],l=Math.floor(f/17),c=1<<f%17;if(!(s[l]&c)||e.seeds[o+1]>=e.prefixCount)return!1;s[l]&=~c}for(let o=0;o<X;o++){if(s[o]!==e.cellRows[o])return!1;a+=D(s[o])}return r!==e.regularEdges||a!==e.activeCells?!1:!t[3]||!mt(n)}function xt(v,t,e){return v?4+(v.seeds.length?he*4:0)+v.vertices.byteLength+(e?v.prefixCount*t.slotSizes[3]/t.maxVertices:0)+(v.strip.length?Se(v.strip.byteLength)+4:0):0}function yt(v,t,e){return v.vertexCount*(Ae+(e?t.glass?qe:De:0))+Se(v.indices.byteLength)+V}function _e({exact:v,plan:t,record:e,packed:n},i,s){return v?yt(v,e.tier,s):xt(t,e.tier,s)+(i?q+(n?n.material?.byteLength??0:s?O:0):0)}function Jt(v,t,e,n,i){const s=Math.floor(t),r=Math.floor(e),a=Math.floor(n);t-=s,e-=r,n-=a;const o=s+r*20+a*400+842;let f=0,l=0,c=0,d=0;for(let u=0;u<8;u++){const x=v[o+(u&1)+(u&2)*10+(u&4)*100],p=u&1?t:1-t,h=u&2?e:1-e,m=u&4?n:1-n;f+=x*p*h*m,l+=x*(u&1?1:-1)*h*m,c+=x*p*(u&2?1:-1)*m,d+=x*p*h*(u&4?1:-1)}const g=Math.sqrt(l*l+c*c+d*d);return g?i*Math.abs(f)/g:1/0}class Re{static async create(t,e={}){const n=e.materials===!0;return new Re(t,await this.compile(t,n),n,e)}static async compile(t,e){const n=t.createShaderModule({code:Tt}),i=(await n.getCompilationInfo()).messages.filter(m=>m.type==="error");if(i.length)throw new Error(i.map(({lineNum:m,message:y})=>[m,y].join(" ")).join(`
`));const s=t.createBindGroupLayout({entries:Array.from({length:e?7:5},(m,y)=>({binding:y,visibility:GPUShaderStage.COMPUTE,buffer:{type:y===0||y===5?"read-only-storage":"storage"}}))}),r=t.createPipelineLayout({bindGroupLayouts:[s]}),a=t.createBindGroupLayout({entries:[3,7,8].map(m=>({binding:m,visibility:GPUShaderStage.COMPUTE,buffer:{type:m===7?"read-only-storage":"storage"}}))}),o=t.createPipelineLayout({bindGroupLayouts:[a]}),f=(m,y)=>t.createComputePipelineAsync({layout:y,compute:{module:n,entryPoint:m}}),[l,c,d]=await Promise.all([f(e?"materialCells":"cells",r),f("edges",r),f("compactIndices",o)]),g={layout:r,compute:{module:n,entryPoint:"materialCells",constants:{GLASS:1}}};let u,x;return{layout:s,cells:l,edges:c,compactLayout:a,compactIndices:d,compileGlassCells:()=>u??=t.createComputePipeline(g),prewarmGlassCells:()=>u??(x??=t.createComputePipelineAsync(g).then(m=>u??=m).finally(()=>{x=null}))}}constructor(t,e,n,i={}){this.device=t,Object.assign(this,e),this.colors=n,this.compact=i.compact===!0;const s=et.get(t),r=i.budgetBytes??s?.limit??It;if(!Number.isSafeInteger(r)||r<0||s?.bytes>0&&s.limit!==r)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=s??{bytes:0,limit:r},this.budget.limit=r,et.set(t,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||i.lodEnabled===!0,this.proxyLevels=Array.from({length:Ie+1},()=>({dirty:new Map,blocked:new Map,excluded:new Set,meshes:0})),this.proxyBudget=1/0,this.spillToCpu=i.spillToCpu===!0,this.cpuKeys=new Set,this.regionRevision=0,this.tiers=(n&&this.compact?[...J,...J]:J).map((a,o)=>({...a,glass:o>=J.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[a.maxVertices*Ae,a.maxIndices*2,V,...n?[a.maxVertices*(o>=J.length?qe:De)]:[]]})),this.scan=Array.from({length:I+1},()=>({field:new Uint8Array(Y),cellRows:new Uint32Array(X)})),this.signRows=new Uint32Array(X),this.fineSource=new Uint32Array(Y),this.defaultAppearance=new Map,this.jobUpload=new ArrayBuffer(I*q),this.materialUpload=n?new ArrayBuffer(I*O):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}get additiveCapacityReached(){if(this.cpuKeys.size)return!0;const t=this.tiers.map(n=>0),e=t.slice();for(const[n,i]of this.tiers.entries()){if(!i.live.size)continue;const s=Math.min(8,Math.max(1,Math.ceil(i.live.size/16)));t[n]=i.live.size+s,e[n]=i.indexCount+Math.ceil(i.indexCount/i.live.size)*s}try{return this.planGrowth(t,e,this.budget.limit*.8),!1}catch(n){if(!(n instanceof RangeError))throw n;return!0}}planGrowth(t,e,n=this.budget.limit){const i=[];let s=this.scratch?0:Le(this.colors);const{maxBufferSize:r,maxStorageBufferBindingSize:a}=this.device.limits,o=Math.min(r,a);for(const[f,l]of this.tiers.entries()){if(!t[f])continue;const c=Math.max(l.capacity,2**Math.ceil(Math.log2(t[f]))),d=c>l.capacity?l.slotSizes.map(m=>m*c):[],g=d.reduce((m,y)=>m+y,0),u=this.compact&&!l.glass,x=u&&e[f]*4>(l.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(e[f])):0,p=u&&c>l.capacity?c*Qe:0,h=u&&!l.mergedDraw?V:0;if(!(!g&&!x)){if(x>o||p>o||d.some(m=>m>o))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");i.push({tier:l,capacity:c,sizes:d,bytes:g,indexBytes:x,jobBytes:p,drawBytes:h}),s+=g+x+p+h}}if(this.budget.bytes+s>n)throw new RangeError("GPU Clay mesh byte budget exceeded");return i}createScratch(){const t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,e=i=>this.device.createBuffer({size:i,usage:t});this.scratch={jobs:e(I*q),lookup:e(Fe+ut),materials:this.colors?e(I*O):null};const n=Le(this.colors);this.allocatedBytes+=n,this.budget.bytes+=n}growTier(t,{tier:e,capacity:n,sizes:i,bytes:s}){const r=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,a=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],o=i.map((m,y)=>this.device.createBuffer({size:m,usage:r|a[y]})),[f,l,c,d]=o,{jobs:g,lookup:u,materials:x}=this.scratch,p=[g,u,f,l,c,...this.colors?[x,d]:[]],h=this.device.createBindGroup({layout:this.layout,entries:p.map((m,y)=>({binding:y,resource:{buffer:m}}))});if(e.buffers){for(const[m,y]of e.buffers.entries())t.copyBufferToBuffer(y,0,o[m],0,y.size);this.retired.push({buffers:e.buffers,bytes:e.bytes})}this.allocatedBytes+=s-(e.bytes??0),this.budget.bytes+=s,Object.assign(e,{capacity:n,buffers:o,binding:h,bytes:s})}growCompaction({tier:t,indexBytes:e,jobBytes:n,drawBytes:i}){const s=(r,a,o)=>{if(!a)return;const f=t[r];t[r]=this.device.createBuffer({label:`Clay ${t.name} ${r}`,size:a,usage:o}),this.allocatedBytes+=a-(f?.size??0),this.budget.bytes+=a,f&&this.retired.push({buffers:[f],bytes:f.size})};s("mergedIndices",e,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s("visibleJobs",n,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),s("mergedDraw",i,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),n&&(t.visibleUpload=new Uint32Array(n/4)),t.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,t.buffers[1]],[7,t.visibleJobs],[8,t.mergedIndices]].map(([r,a])=>({binding:r,resource:{buffer:a}}))})}idleTrimDue(t=performance.now()){return t>=this.trimAfter&&this.tiers.some(e=>e.capacity>=4*Math.max(1,e.live.size))}trimIdleTiers(t=performance.now()){if(!this.idleTrimDue(t))return 0;this.trimAfter=t+2e3;const{device:e}=this;for(const n of this.tiers){if(n.capacity<4*Math.max(1,n.live.size))continue;const i=2**Math.ceil(Math.log2(Math.max(1,n.live.size))),s=n.slotSizes.map(u=>u*i),r=s.reduce((u,x)=>u+x,0),a=this.compact&&!n.glass,o=a?4*2**Math.ceil(Math.log2(Math.max(1,n.indexCount))):0,f=a?i*Qe:0;if(this.budget.bytes+r+o+f>this.budget.limit)continue;const l=e.createCommandEncoder(),c=n.buffers,d={...n,buffers:null,bytes:0};this.growTier(l,{tier:d,capacity:i,sizes:s,bytes:r}),a&&this.growCompaction({tier:d,indexBytes:o,jobBytes:f});const g=new Map;for(const[u,x]of n.live){const p=g.size;for(const[h,m]of n.slotSizes.entries())h!==2&&l.copyBufferToBuffer(c[h],u*m,d.buffers[h],p*m,m);e.queue.writeBuffer(d.buffers[2],p*V,new Uint32Array([x.indexCount,1,p*n.maxIndices,p*n.maxVertices,0])),g.set(p,x)}e.queue.submit([l.finish()]),this.retired.push({buffers:c,bytes:n.bytes}),this.allocatedBytes-=n.bytes;for(const[u,x]of g)x.slot=u;return Object.assign(n,d,{live:g,nextSlot:g.size,free:[],revision:n.revision+1}),this.afterSubmit(),1}return 0}async prewarm(){if(this.scratch)return;const{device:t,tiers:e}=this,n=J.length,i=!!e[n];i&&(this.glassCells=await this.prewarmGlassCells());const s=[8,2,0],r=e.map((m,y)=>s[y%J.length]),a=e.map((m,y)=>m.maxIndices*r[y]),o=this.planGrowth(r,a,this.budget.limit-(i?2*(q+O):0)),f=new At,l=f.ensureChunk(0,0,0);for(let m=2;m<14;m++)for(let y=2;y<14;y++)for(let b=2;b<14;b++)l.sdf[Q(b,y,m)]=Math.round((Math.hypot(b-8,y-8,m-8)-4.5)*16);const{vertexCount:c,edgeCount:d}=Ge(f,0,0,0),g={key:l.key,coords:[0,0,0],level:0,tier:e[0],tierIndex:0,vertexCount:c,indexCount:d*6},u=e.map(()=>[]);u[0].push({record:g});const x=[g];if(i){const m=f.ensureChunk(2,0,0);m.sdf.set(l.sdf),m.setGlass(Q(8,4,8),St);const y={...g,key:m.key,coords:[2,0,0],tier:e[n],tierIndex:n};u[n].push({record:y}),x.push(y)}const p=t.createCommandEncoder();this.commitJobs(f,p,u,[],u.map(m=>m[0]?.record.indexCount??0),o),t.queue.submit([p.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(g.tier,[g]);for(const m of u)m.length=0;const h=t.createCommandEncoder();this.commitJobs(f,h,u,x,e.map(()=>0)),t.queue.submit([h.finish()]),this.compact&&this.compactVisible(g.tier,[])}rebaseSlots(t,e){const n=[...this.slots.values()];this.slots.clear(),this.cpuKeys=new Set([...this.cpuKeys].flatMap(i=>{const[s,r,a,o=0]=re(i);return o+t<0?[]:[Ce(s,r,a,o+t)]}));for(const i of n){const s=i.level+t;if(s<0){e.push(i);continue}i.level=s,i.key=Ce(...i.coords,s),this.slots.set(i.key,i)}for(const i of this.proxySlots.values())e.push(i);for(const{dirty:i,blocked:s,excluded:r}of this.proxyLevels)i.clear(),s.clear(),r.clear()}scanJob(t,e,n,i,s){const[r,a,o,f=0]=re(e),l=s?.get(e)==="preview";let c,d=0,g=0,u,x=!1;if(s&&!s.get(e)||!t.isLeaf(r,a,o,f))x=!0;else if((!i||i.has(e))&&(s||Ve(t,r,a,o,f))){if(x=!0,!this.colors&&!t.dirtyChunks.has(e))return{accepted:x,skip:!0};if(l||t.chunks.has(e)||(f===0?t.canMeshUniformAirChunk(r,a,o):t.getChunk(r+1,a,o,f)||t.getChunk(r,a+1,o,f)||t.getChunk(r,a,o+1,f))){if(l){const A=new Bt(t,r,a,o,f,!1);Ue(t,r,a,o,f,n.field);const w=1/(1<<f);c={sampler:A,step:w,origin:[r*16*w,a*16*w,o*16*w],sample:{rgb:[0,0,0],mat:[0,0]},coarse:new Array(27),faces:0,seams:0,fineBlocks:0,fineDonors:[null],fineSource:this.fineSource,appearance:this.defaultAppearance},Ft(A,r,a,o,f,n.field,c),{vertexCount:d,edgeCount:g}=We(n.field,n.cellRows,this.signRows,c)}else({vertexCount:d,edgeCount:g}=Ge(t,r,a,o,f,n.field,n.cellRows,this.signRows));if(!l&&f&&g&&mt(n)){if(this.compact&&!s&&!i)return this.prepareExactJob(e,Ze(t,r,a,o,f));if(x=!1,s)return{accepted:x,skip:!0};t.dirtyChunks.add(e),g=0}else!l&&g&&(u=zt(t,r,a,o,f,n.cellRows))}}else if(!i||i.has(e)){const C=[r,a,o,f],A=i?i.get(e):Ut(t,...C);if(Wt(t,C,A,n))u=A,d=u.vertexCount,g=u.regularEdges,x=!0,t.recordMeshReads(e,u.reads,!1);else{if(this.compact&&!i)return this.prepareExactJob(e,Ze(t,...C));this.slots.has(e)&&t.dirtyChunks.add(e)}}let p=g*6+(u?.strip.length??0),h=0,m=0;if(c?.skirtEdges&&Me(d+c.skirtVertices,p+c.skirtEdges*6)>=0){d+=c.skirtVertices,p+=c.skirtEdges*6,h=c.seams;for(let C=0;C<6;C++){const A=h>>>1+C*4&15;A&&(m=Math.max(m,1<<A-1))}}const y=!l&&p&&this.colors&&this.compact&&(u?.glass||jt(n.cellRows)),b=p?Me(d,p)+(y?J.length:0):-1;return{accepted:x,plan:u,record:{key:e,coords:[r,a,o],level:f,tier:this.tiers[b],tierIndex:b,vertexCount:d,indexCount:p,regularEdges:g,prefixCount:u?.prefixCount??0,mixed:!!u?.masks,lastIndex:u?.strip.at(-1),seams:h,skirtReach:m},previewMaterial:c}}prepareExactJob(t,e){const[n,i,s,r=0]=re(t),a=e?.vertexCount??0,o=e?.indices.length??0,f=o?Me(a,o):-1,l=f<0?-1:f+(this.colors&&this.compact&&e.translucency?J.length:0);return{accepted:!e||f>=0,exact:e,record:{key:t,coords:[n,i,s],level:r,tier:this.tiers[l],tierIndex:l,vertexCount:a,indexCount:o,regularEdges:0,prefixCount:0,lastIndex:e?.indices.at(-1),mixed:!0,exact:!0,hasFacetedVertices:e?.flatness.some((c,d)=>d&1&&c>0)}}}prepareJob(t,e,{plan:n,liveKeys:i,transientIndex:s}={}){const r=this.scan[0];s||this.defaultAppearance.clear();const{previewMaterial:a,...o}=this.scanJob(t,e,r,i?void 0:new Map([[e,n]]),i);if(!o.record?.tier)return o;let f;s!==void 0&&(this.livePackets??=[],f=this.livePackets[s]??={field:new ArrayBuffer(q),material:this.colors?new ArrayBuffer(O):null},new Uint8Array(f.field).fill(0));const l=f?.field??new ArrayBuffer(q),c=f?.material??this.materialUpload,d=this.packJob(t,o.record,r,o.plan,l,c,0,0,a);return a?.hasGlass&&this.compact&&(o.record.tierIndex+=J.length,o.record.tier=this.tiers[o.record.tierIndex]),o.packed={field:l,material:d?f?c:c.slice(0,O):null},o}canPublishPrepared(t,e,n){if(!e.size)return!0;const i=this.tiers.map(l=>l.live.size),s=this.tiers.map(l=>l.indexCount);for(const l of t){let c=l;if(n){const[g,u,x,p=0]=re(l);if(p<n)continue;c=Ce(g,u,x,p-n)}const d=this.slots.get(c);d&&(i[d.tierIndex]--,s[d.tierIndex]-=d.indexCount)}const r=new Set;let a=0;for(const{record:l,exact:c}of e.values())l.tier&&(c||(r.add(l.tierIndex),a++),i[l.tierIndex]++,s[l.tierIndex]+=l.indexCount);const o=a>I||r.size>1;let f=0;for(const l of e.values())l.record.tier&&(f+=_e(l,o,this.colors));if(!a&&!f)return!0;try{return this.planGrowth(i,s,this.budget.limit-f),!0}catch(l){if(!(l instanceof RangeError))throw l;return!1}}rebuild(t,e,n,i,s=0,r,a){const o=this.tiers.map(M=>M.live.size),f=this.tiers.map(M=>M.indexCount),l=r??(t.dirtyColorChunks.size?new Set([...t.dirtyChunks,...t.dirtyColorChunks]):t.dirtyChunks),c=[];s&&this.rebaseSlots(s,c),this.trackProxies&&this.invalidateProxies(t,l,c,!!s);for(const{tierIndex:M,indexCount:k}of c)o[M]--,f[M]-=k;const d=new Set,g=this.tiers.map(()=>[]);let u=0,x=0;const p=new Set;for(const M of r?r.keys():l){const k=this.slots.get(M),S=this.scan[Math.min(u,I)],B=a?.get(M)??(r?.get(M)==="preview"?this.prepareJob(t,M,{liveKeys:r}):this.scanJob(t,M,S,i,r));if(B.accepted&&d.add(M),B.skip)continue;const{record:E}=B,{tier:P,tierIndex:z,indexCount:R}=E;k&&k.tier!==P&&(c.push(k),o[k.tierIndex]--,f[k.tierIndex]-=k.indexCount),P&&(k?.tier!==P&&o[z]++,f[z]+=R-(k?.tier===P?k.indexCount:0),B.exact||(x++,p.add(z)),g[z].push({...B,cache:u<I?S:null}),u++)}const h=x>I||p.size>1,m=g.reduce((M,k)=>k.reduce((S,B)=>S+_e(B,h,this.colors),M),0),y=M=>this.planGrowth(o,f,this.budget.limit-M);let b,C=!1;if(u)try{b=y(m)}catch(M){if(!(M instanceof RangeError)||!this.proxySlots.size&&!this.spillToCpu&&!r)throw M;const k=new Set(c);for(const S of this.proxySlots.values()){if(k.has(S))continue;c.push(S),o[S.tierIndex]--,f[S.tierIndex]-=S.indexCount;const{dirty:B,blocked:E}=this.proxyLevels[S.coarse];B.delete(S.key),E.set(S.key,S.coords),C=!0}try{b=y(m)}catch(S){if(!(S instanceof RangeError)||!this.spillToCpu&&!r)throw S;const B=new Set;if(r){for(const z of g)for(const{record:R}of z){const U=this.slots.get(R.key);U&&U.tier!==R.tier&&B.add(U)}for(let z=c.length-1;z>=0;z--)B.has(c[z])&&c.splice(z,1)}for(const[z,R]of this.tiers.entries())o[z]=R.live.size,f[z]=R.indexCount;for(const{tierIndex:z,indexCount:R}of c)o[z]--,f[z]-=R;let E=0,P=0;for(const[z,R]of g.entries()){const U=this.tiers[z];let T=0;for(const L of R){const{key:G,indexCount:F}=L.record,_=this.slots.get(G),K=_?.tier===U,j=B.has(_);j&&(o[_.tierIndex]--,f[_.tierIndex]-=_.indexCount),o[z]+=+!K,f[z]+=F-(K?_.indexCount:0);try{const N=_e(L,h,this.colors);y(P+N),P+=N,E++,R[T++]=L,j&&c.push(_)}catch(N){if(!(N instanceof RangeError))throw N;r?(o[z]-=+!K,f[z]-=F-(K?_.indexCount:0),j&&(o[_.tierIndex]++,f[_.tierIndex]+=_.indexCount)):(o[z]--,f[z]-=F,K&&c.push(_)),d.delete(G),this.cpuKeys.add(G),t.dirtyChunks.add(G)}}R.length=T}b=E?y(P):void 0}}const A=this.commitJobs(t,e,g,c,f,b,n);C&&(this.proxyBudget=this.budget.bytes);for(const M of d)this.cpuKeys.delete(M),t.dirtyChunks.delete(M),t.clearDirtyColor(M);const w=g.reduce((M,k)=>M+k.length,0);return{updates:w,changed:w>0||c.length>0,...A,bytes:w*q+A.materialBytesUploaded,gpuKeys:[...d]}}invalidateProxies(t,e,n,i){this.regionRevision++;const s=!i&&this.proxySlots.size?new Set:null;for(const r of e.keys())this.visitRenderAncestors(re(r),(a,o,f)=>{const{dirty:l,blocked:c,excluded:d}=this.proxyLevels[f];c.delete(a),d.delete(a),l.set(a,o),s&&this.proxySlots.has(a)&&s.add(a)});if(s)for(const r of s)n.push(this.proxySlots.get(r))}visitRenderAncestors([t,e,n,i=0],s){const r=1<<i,a=Math.floor(t/r),o=Math.floor(e/r),f=Math.floor(n/r);for(let l=1;l<=Ie;l++){const c=1<<l,d=2*c/16,g=Math.floor((a-d)/c),u=Math.floor((a+1+d)/c),x=Math.floor((o-d)/c),p=Math.floor((o+1+d)/c),h=Math.floor((f-d)/c),m=Math.floor((f+1+d)/c);for(let y=h;y<=m;y++)for(let b=x;b<=p;b++)for(let C=g;C<=u;C++){const A=_t(C,b,y,l);s(A,[C,b,y],l)}}}retryBlockedProxies(){for(const{dirty:t,blocked:e}of this.proxyLevels){for(const[n,i]of e)t.set(n,i);e.clear()}}hasProxyWork(t){return t.strokeActive||t.dirtyChunks.size||t.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:e,blocked:n})=>e.size||n.size&&this.budget.bytes<this.proxyBudget)}proxyReady(t,e,n=0){const{dirty:i,blocked:s,excluded:r,meshes:a}=this.proxyLevels[t];if(!e)return a>0&&!i.size&&!s.size&&!r.size;let o=!1;for(const f of e){if(i.has(f)||s.has(f)||r.has(f))return!1;const l=this.proxySlots.get(f);if(l&&n*l.error>.5)return!1;o||=!!l}return o}packRenderNode(t,e,n,i){const s=1<<n,[r,a,o]=e.map(p=>p*s);for(let p=-1;p<=s;p++)for(let h=-1;h<=s;h++)for(let m=-1;m<=s;m++){if(!t.isLeaf(r+m,a+h,o+p,0))return null;const y=Ce(r+m,a+h,o+p);if(this.cpuKeys.has(y)||this.slots.get(y)?.tier.glass)return null}const f=Dt(t,...e,n,i.field,i.cellRows,this.signRows),l=(s-1)/2,c=Array.from({length:16*s},(p,h)=>2+Math.floor((h-l)/s)),d=new Int8Array(i.field.buffer,i.field.byteOffset,Y);let g=0,u,x;for(let p=0;p<s;p++)for(let h=0;h<s;h++)for(let m=0;m<s;m++){const y=t.getChunk(r+m,a+h,o+p);if(!y)continue;const{sdf:b,rgb:C,mat:A,flat:w}=y,M=[t.getChunk(r+m+1,a+h,o+p)?.sdf,t.getChunk(r+m,a+h+1,o+p)?.sdf,t.getChunk(r+m,a+h,o+p+1)?.sdf];for(let k=0;k<b.length;k++){const S=b[k]<0;if(S){const U=C[k*3]|C[k*3+1]<<8|C[k*3+2]<<16,T=A[k*2]|A[k*2+1]<<8|(w?.[k]??0)<<16;if(u??=U,x??=T,U!==u||T!==x)return null}const B=c[16*m+(k&15)]+20*c[16*h+(k>>4&15)]+400*c[16*p+(k>>8)];let E=!1;for(let U=0;U<8;U++){const T=(U&1)+(U&2)*10+(U&4)*100;if(!!(i.field[B+T]&128)===S){E=!0;break}}if(!E)return null;const P=k&15,z=k>>4&15,R=k>>8;for(let U=0;U<3;U++){const T=U===0?P:U===1?z:R,L=1<<4*U,G=T<15?b[k+L]:M[U]?.[k-15*L]??127;if(G<0===S)continue;const F=b[k]/(b[k]-G);g=Math.max(g,Jt(d,(16*m+P-l+(U===0?F:0))/s,(16*h+z-l+(U===1?F:0))/s,(16*p+R-l+(U===2?F:0))/s,s))}}}return{...f,error:g}}updateProxies(t,e,n=4,i=1/0){if(!this.trackProxies||!this.hasProxyWork(t))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const s=this.tiers.map(c=>c.live.size),r=this.tiers.map(c=>c.indexCount),a=this.tiers.map(()=>[]);let o,f=0,l=0;for(let c=1;c<=Ie;c++){const{dirty:d,blocked:g}=this.proxyLevels[c];for(const[u,x]of d){if(f>=Math.min(n,4)||performance.now()>=i)break;f++,d.delete(u);const p=this.scan[l],h=this.packRenderNode(t,x,c,p);if(!h){this.proxyLevels[c].excluded.add(u);continue}const{vertexCount:m,edgeCount:y}=h;if(!y)continue;const b=y*6,C=Me(m,b);s[C]++,r[C]+=b;try{o=this.planGrowth(s,r,this.budget.limit-(l?(l+1)*(q+(this.colors?O:0)):0))}catch(A){if(!(A instanceof RangeError))throw A;s[C]--,r[C]-=b,g.set(u,x);continue}a[C].push({record:{key:u,coords:x,level:0,coarse:c,error:h.error,tier:this.tiers[C],tierIndex:C,vertexCount:m,indexCount:b},cache:p}),l++}}return l&&this.commitJobs(t,e,a,[],r,o),this.proxyBudget=this.budget.bytes,l}commitJobs(t,e,n,i,s,r,a){if(this.trimAfter=performance.now()+2e3,r?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const c of r)c.bytes&&this.growTier(e,c),this.compact&&!c.tier.glass&&this.growCompaction(c)}finally{this.device.popErrorScope().then(c=>{c&&(this.failure=c)},c=>{this.failure=c})}}for(const c of i){const{key:d,tier:g,slot:u,indexCount:x,coarse:p}=c;p?(this.proxySlots.delete(d),this.proxyLevels[p].meshes--):(this.slots.get(d)===c&&this.slots.delete(d),this.triangles-=x/3),g.live.delete(u),g.free.push(u),g.revision++,e.clearBuffer(g.buffers[2],u*V,V)}const o=n.map(c=>c.filter(d=>!d.exact)),f=o.reduce((c,d)=>c+Math.ceil(d.length/I),0);let l=0;for(const[c,d]of n.entries()){const g=this.tiers[c];g.indexCount=s[c],d.length&&g.revision++;for(const{record:p}of d){const{coarse:h,key:m}=p,y=h?this.proxySlots:this.slots,b=y.get(m),C=b?.slot??g.free.pop()??g.nextSlot++;p.slot=C,y.set(m,p),g.live.set(C,p),h?this.proxyLevels[h].meshes++:this.triangles+=(p.indexCount-(b?.indexCount??0))/3}const u=o[c];for(let p=0;p<u.length;p+=I)l+=this.dispatch(t,e,g,u,p,f>1,a,!r?.some(h=>h.tier===g&&h.bytes));const x=d.filter(p=>p.exact);for(let p=0;p<x.length;p+=I)this.uploadExactMeshes(e,g,x.slice(p,p+I))}return{batches:f,materialBytesUploaded:l}}compactVisible(t,e){const{visibleUpload:n,maxIndices:i,maxVertices:s,live:r,mergedDraw:a}=t;let o=0,f=0,l=0;for(const{slot:u}of e){const{indexCount:x,lastIndex:p}=r.get(u);n[l++]=u*(i/2),n[l++]=o,n[l++]=x&-2,x&1&&this.device.queue.writeBuffer(t.mergedIndices,(o+x-1)*4,new Uint32Array([u*s+p])),n[l++]=u*s,o+=x,f=Math.max(f,x)}const{queue:c}=this.device;if(this.mergedCommand[0]=o,c.writeBuffer(a,0,this.mergedCommand),!o)return!1;c.writeBuffer(t.visibleJobs,0,n,0,l);const d=this.device.createCommandEncoder(),g=d.beginComputePass({label:"Clay compact indices"});return g.setPipeline(this.compactIndices),g.setBindGroup(0,t.compactionBinding),g.dispatchWorkgroups(Math.ceil(f/128),e.length),g.end(),c.submit([d.finish()]),!0}stage(t){if(this.budget.bytes+t>this.budget.limit)throw new RangeError("GPU Clay staging budget exceeded");const e=this.device.createBuffer({size:t,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});return this.retired.push({buffers:[e],bytes:t}),this.budget.bytes+=t,e}uploadExactMeshes(t,e,n){const i=this.stage(n.reduce((f,{exact:l})=>f+yt(l,e,this.colors),0)),s=i.getMappedRange(),r=[];let a=0;function o(f,l,c){r.push([i,a,e.buffers[f],l*e.slotSizes[f],c]),a+=c}for(const{exact:f,record:{slot:l,vertexCount:c,indexCount:d}}of n){const{positions:g,normals:u,colors:x,roughMetal:p,flatness:h,translucency:m,indices:y}=f,b=new Float32Array(s,a,c*6);for(let C=0;C<c;C++)b.set(g.subarray(C*3,C*3+3),C*6),b.set(u.subarray(C*3,C*3+3),C*6+3);if(o(0,l,b.byteLength),new Uint16Array(s,a,d).set(y),o(1,l,Se(y.byteLength)),new Uint32Array(s,a,5).set([d,1,l*e.maxIndices,l*e.maxVertices,0]),o(2,l,V),this.colors){const C=e.glass?8:7,A=new Float32Array(s,a,c*C);for(let w=0;w<c;w++)A.set(x.subarray(w*3,w*3+3),w*C),A.set(p.subarray(w*2,w*2+2),w*C+3),A.set(h.subarray(w*2,w*2+2),w*C+5),e.glass&&(A[w*C+7]=m[w]);o(3,l,A.byteLength)}}i.unmap();for(const f of r)t.copyBufferToBuffer(...f)}stagePrefixes(t,e,n,i,s,r){let a=0;for(let u=i;u<i+s;u++)a+=xt(n[u].plan,e,this.colors);if((!a||!r)&&t.clearBuffer(this.scratch.lookup,0,s*4),!a)return[];const o=r?null:this.stage(a),f=r?new ArrayBuffer(a):o.getMappedRange(),l=[],c=[];let d=0;const g=(u,x,p,h)=>{h&&u.push([o,d,x,p,h]),d+=h};for(let u=0;u<s;u++){const{plan:x,record:p}=n[i+u];if(!x)continue;const{slot:h,indexCount:m,regularEdges:y}=p,{vertices:b,appearance:C,seeds:A,prefixCount:w,strip:M}=x;if(new Uint32Array(f,d,1)[0]=w,g(l,this.scratch.lookup,u*4,4),A.length){const k=new Uint32Array(f,d,he);for(let S=0;S<A.length;S+=2)k[A[S]]=A[S+1];g(l,this.scratch.lookup,Fe+u*he*4,he*4)}if(new Float32Array(f,d,b.length).set(b),g(l,e.buffers[0],h*e.slotSizes[0],b.byteLength),this.colors){const k=e.glass?8:7,S=new Float32Array(f,d,w*k);for(let B=0;B<w;B++)S.set(C.subarray(B*8,B*8+k),B*k);g(l,e.buffers[3],h*e.slotSizes[3],S.byteLength)}M.length&&(new Uint16Array(f,d,M.length).set(M),g(c,e.buffers[1],h*e.slotSizes[1]+y*12,Se(M.byteLength)),new Uint32Array(f,d,1)[0]=m,g(c,e.buffers[2],h*V,4))}if(r){this.device.queue.writeBuffer(this.scratch.lookup,0,new Uint32Array(s));for(const[,u,x,p,h]of l)this.device.queue.writeBuffer(x,p,f,u,h)}else{o.unmap();for(const u of l)t.copyBufferToBuffer(...u)}return c}packJob(t,e,n,i,s,r,a,o,f){const{coords:l,level:c,coarse:d}=e,g=new Uint8Array(s,a,Y),u=new Uint32Array(s,a+at,X);n?(g.set(n.field),u.set(n.cellRows)):i?.masks?(Ue(t,...l,c,g),u.set(i.cellRows)):Ge(t,...l,c,g,u,this.signRows);const x=new Uint32Array(s,a+je,4);if(x[3]=+!!i?.masks|(e.seams??0),i?.masks)new Uint32Array(s,a+lt,384).set(i.masks);else if(i)for(let m=0;m<i.seeds.length;m+=2){const y=i.seeds[m];u[Math.floor(y/17)]&=~(1<<y%17)}const p=d?1<<d:1,h=(p-1)/(2*p);if(new Float32Array(s,a+Y,4).set([l[0]*16+h,l[1]*16+h,l[2]*16+h,t.levelVoxelSize(c)*p]),this.colors){const m=new Uint32Array(s,a+ct,ft),y=new Uint32Array(r,o*O,O/4);x[2]=o;let b;return d?b=qt(t,...l,d,u,y,x,m,e):(f||dt(t,...l,c),b=Oe(u,y,x,m,e,0,f,!0)||Oe(u,y,x,m,e,0,f)),e.hasFacetedVertices||=!!i?.faceted,!b}return!1}dispatch(t,e,n,i,s,r,a,o){const f=Math.min(I,i.length-s),l=f*q,c=this.jobUpload,d=this.materialUpload;let g=0;for(let y=0;y<f;y++){const{record:b,cache:C,plan:A,packed:w}=i[s+y],M=y*q;w?(new Uint8Array(c,M,q).set(new Uint8Array(w.field)),new Uint32Array(c,M+je,4)[2]=g,w.material&&new Uint8Array(d,g++*O,O).set(new Uint8Array(w.material))):this.packJob(t,b,C,A,c,d,M,g)&&g++;const{slot:k}=b;new Uint32Array(c,M+Y+16,4).set([k*n.maxVertices,k*n.maxIndices,k,n.maxVertices])}const u=g*O,x=this.scratch;if(r){const y=this.stage(l+u),b=new Uint8Array(y.getMappedRange());b.set(new Uint8Array(c,0,l)),u&&b.set(new Uint8Array(d,0,u),l),y.unmap(),e.copyBufferToBuffer(y,0,x.jobs,0,l),u&&e.copyBufferToBuffer(y,l,x.materials,0,u)}else this.device.queue.writeBuffer(x.jobs,0,c,0,l),u&&this.device.queue.writeBuffer(x.materials,0,d,0,u);const p=o&&!r&&!i.some(y=>y.plan?.strip.length),h=this.stagePrefixes(e,n,i,s,f,p),m=e.beginComputePass({timestampWrites:a?.pair("compute")});m.setBindGroup(0,n.binding),m.setPipeline(n.glass?this.glassCells??=this.compileGlassCells():this.cells),m.dispatchWorkgroups(Math.ceil(he/64),f),m.setPipeline(this.edges),m.dispatchWorkgroups(16**3/64,f),m.end();for(const y of h)e.copyBufferToBuffer(...y);return u}drawAll(t){for(const e of this.tiers){if(!e.live.size)continue;const[n,i,s]=e.buffers;t.setVertexBuffer(0,n),t.setIndexBuffer(i,"uint16");for(const[r,a]of e.live)a.coarse||t.drawIndexedIndirect(s,r*V)}}async read(t){const e=this.slots.get(t)??this.proxySlots.get(t);if(!e)return null;const{tier:n,slot:i,vertexCount:s,indexCount:r}=e,{device:a}=this,[o,f,l]=n.buffers,c=s*Ae,d=Se(r*2),g=c+d,u=a.createBuffer({size:g+V,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const x=a.createCommandEncoder();x.copyBufferToBuffer(o,i*n.slotSizes[0],u,0,c),x.copyBufferToBuffer(f,i*n.slotSizes[1],u,c,d),x.copyBufferToBuffer(l,i*V,u,g,V),a.queue.submit([x.finish()]),await u.mapAsync(GPUMapMode.READ);const p=u.getMappedRange().slice(0),h=new Uint32Array(p,g,1)[0];return{vertices:new Float32Array(p,0,c/4),vertexStride:Ae/4,indices:new Uint16Array(p,c,h)}}finally{u.destroy()}}async countTriangles(){const t=this.tiers.filter(s=>s.live.size).map(s=>({commands:s.buffers[2],slots:[...s.live.values()].filter(r=>!r.coarse).map(r=>r.slot)}));if(!t.length)return 0;const e=this.device,n=t.reduce((s,{commands:r})=>s+r.size,0),i=e.createBuffer({size:n,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const s=e.createCommandEncoder();let r=0;for(const{commands:f}of t)s.copyBufferToBuffer(f,0,i,r,f.size),r+=f.size;e.queue.submit([s.finish()]),await i.mapAsync(GPUMapMode.READ);const a=new Uint32Array(i.getMappedRange());let o=0;r=0;for(const{commands:f,slots:l}of t){for(const c of l)o+=a[(r+c*V)/4]/3;r+=f.size}return o}finally{i.destroy()}}afterSubmit(){if(!this.retired.length)return;const t=this.retired.splice(0),e=()=>this.release(t);this.device.queue.onSubmittedWorkDone().then(e,e)}release(t){for(const{buffers:e,bytes:n}of t){for(const i of e)i.destroy();this.budget.bytes-=n}}dispose(){const t=this.retired.splice(0);for(const e of this.tiers){e.buffers&&t.push({buffers:e.buffers,bytes:e.bytes});const n=[e.mergedIndices,e.mergedDraw,e.visibleJobs].filter(Boolean);n.length&&t.push({buffers:n,bytes:n.reduce((i,s)=>i+s.size,0)}),e.buffers=null,e.binding=null,e.mergedIndices=e.mergedDraw=e.visibleJobs=e.compactionBinding=e.visibleUpload=null,e.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:e,blocked:n,excluded:i}of this.proxyLevels)i.clear(),e.clear(),n.clear();this.triangles=0,this.scratch&&t.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:Le(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(t)}}const nt=new WeakMap,Yt="Clay WebGPU surface",Xt={destroy(){}};function it(v,[t,e,n],i,s=0){const r=s?(1-1/(1<<s))*.5:0;return v.min.set(t*me+r-1,e*me+r-1,n*me+r-1).multiplyScalar(i),v.max.set((t+1)*me+r,(e+1)*me+r,(n+1)*me+r).multiplyScalar(i),v}function rt(v,{buffers:[t,e,n,i],mergedIndices:s,mergedDraw:r},a){const o=a!==void 0,f=Ae/4,l=(o?qe:De)/4,c=new He(new Float32Array(f*3),f),d=new He(new Float32Array(l*3),l),g=new wt(o?new Uint16Array(3):new Uint32Array(3),1),u=new Ct(new Uint32Array(5),1),x=[[c,t],[d,i],[g,o?e:s],[u,o?n:r]];for(const[h,m]of x)v.get(h).buffer=m;const p=new kt;return p.setAttribute("position",new ge(c,3,0)),p.setAttribute("normal",new ge(c,3,3)),p.setAttribute("color",new ge(d,3,0)),p.setAttribute("aRoughMetal",new ge(d,2,3)),p.setAttribute("aFlatness",new ge(d,2,5)),o&&p.setAttribute("aTranslucency",new ge(d,1,7)),p.setIndex(g),p.setIndirect(u,o?a*V:0),p.boundingSphere=new Mt,{geometry:p,bindings:x}}class bt{static async create(t,e,n){const{device:i}=t;let s=nt.get(i);s||(s=Re.compile(i,!0),nt.set(i,s));const r=new Re(i,await s,!0,{...n,compact:!0});return new bt(t,e,r,n)}constructor(t,e,n,{lodEnabled:i=!0,lodPixelThreshold:s=2.6}={}){this.backend=t,this.device=t.device,this.material=e,this.surface=n,this.renderTiers=n.tiers.map(r=>({tier:r,slotBounds:new Map,glassMeshes:r.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=i,this.lodPixelThreshold=s,this.lodLevel=0,this.regions=[],this.cut=new Set,this.cutRevision=0,this.compactionRuns=0,this.clipMatrix=new Ye,this.inverseWorld=new Ye,this.fineBounds=new ve,this.bufferSize=new vt,this.cameraPosition=new Xe,this.eyeTemp=new Xe,this.eyeFrusta=[new Pe,new Pe]}get mesh(){return this.renderTiers.find(t=>t.mesh?.visible)?.mesh??this.renderTiers.find(t=>t.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(t){this._previewKeys=t,this.cutFrame=void 0;for(const{glassMeshes:e}of this.renderTiers)if(e)for(const{key:n,mesh:i}of e.values())i.visible=!t?.has(n)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((t,e)=>t+e.renderedTriangles,0)}get hasCpuOverflow(){return this.surface.cpuKeys.size>0}setCpuChunk(t,e){e?this.surface.cpuKeys.add(t):this.surface.cpuKeys.delete(t)}get additiveCapacityReached(){return this.surface.additiveCapacityReached}get failure(){return this.surface.failure}async prewarm(t,e){await this.surface.prewarm(),this.volume=t,this.group=e,this.syncTiers()}*fineChunksInRegion(t){for(const{tier:e,slotBounds:n}of this.renderTiers)for(const[i,{box:s,coarse:r}]of n)!r&&t(s)&&(yield e.live.get(i))}*raycastChunks(t){for(const e of this.fineChunksInRegion(n=>t.intersectsBox(n)))this.previewKeys?.has(e.key)||(yield e)}needsPartition(t,e){return!Ve(t,...re(e))}canDispatch(t,e){return Ve(t,...re(e))}prepareJob(t,e,n){return this.surface.prepareJob(t,e,n)}prepareExactJob(t,e){return this.surface.prepareExactJob(t,e)}canPublishPrepared(t,e,n){const i=this.rootLift===void 0?0:t.rootLift-this.rootLift;return this.surface.canPublishPrepared(e,n,i)}update(t,e,{live:n=t,gpuCandidates:i,liveKeys:s,prepared:r}={}){const a=n.rootLift,o=this.rootLift===void 0?0:a-this.rootLift;if(this.volume=n,this.group=e,!o&&!t.dirtyChunks.size&&!t.dirtyColorChunks.size)return[];const{device:f}=this,l=f.createCommandEncoder(),{gpuKeys:c,changed:d}=this.surface.rebuild(t,l,void 0,i,o,s,r);return this.rootLift=a,d&&(f.queue.submit([l.finish()]),this.surface.afterSubmit()),(d||o)&&this.syncTiers(),c}hasLodWork(t){return this.lodEnabled&&this.surface.hasProxyWork(t)}updateProxies(t,e=4,n=1/0){if(t!==this.volume||!this.hasLodWork(t))return 0;const i=this.device.createCommandEncoder(),s=this.surface.updateProxies(t,i,e,performance.now()+n);return s&&(this.device.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers()),s}flushLodProxies(t){if(t!==this.volume)return 0;let e=0;for(;this.hasLodWork(t);)e+=this.updateProxies(t,I);return e}syncTiers(){this.cutFrame=void 0,this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const t of this.renderTiers){const{tier:e}=t;if(e.buffers){if(e.glass){this.hasGlass||=e.live.size>0,this.syncGlassTier(t);continue}(t.buffers!==e.buffers||t.mergedIndices!==e.mergedIndices)&&this.registerTier(t,this.group),t.mesh.visible=e.live.size>0,this.updateBounds(t,this.volume),t.mesh.visible||(t.renderedTriangles=0,this.compact(t,[]))}}}syncGlassTier({tier:t,glassMeshes:e,slotBounds:n}){for(const[i,s]of e){const r=t.live.get(i);(s.buffers!==t.buffers||!r||r.key!==s.key&&r!==s.record)&&(s.mesh.removeFromParent(),this.retireRegistration(s.registration),e.delete(i),n.delete(i))}for(const[i,s]of t.live){let r=e.get(i);if(!r){const l=rt(this.backend,t,i),c=new Ke(l.geometry,this.material.getGlassVariant());c.name="Clay WebGPU glass",c.matrixAutoUpdate=!1,c.matrixWorldAutoUpdate=!1,c.matrixWorld=this.group.matrixWorld,c.raycast=()=>{},Pt(c),r={key:s.key,mesh:c,registration:l,buffers:t.buffers},e.set(i,r),this.group.add(c)}r.key=s.key,r.record=s;const{mesh:a}=r,{geometry:o}=a,f=it(o.boundingBox??=new ve,s.coords,this.volume.levelVoxelSize(s.level));s.mixed&&f.expandByScalar(this.volume.voxelSize),s.skirtReach&&f.expandByScalar(1.5*s.skirtReach*this.volume.levelVoxelSize(s.level)),f.getBoundingSphere(o.boundingSphere),o.userData.hasFacetedVertices=s.hasFacetedVertices,a.visible=!this.previewKeys?.has(s.key),n.set(i,{box:f,coarse:0})}}registerTier(t,e){const{tier:n,registration:i}=t;t.mesh?.removeFromParent(),t.buffers=n.buffers,t.mergedIndices=n.mergedIndices,t.registration=rt(this.backend,n);const s=t.mesh=new Ke(t.registration.geometry,this.material);s.name=Yt,s.userData.clayTier=n.name,s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.matrixWorldAutoUpdate=!1,s.matrixWorld=e.matrixWorld,s.raycast=()=>{},s.onBeforeRender=(r,a,o)=>this.cull(t,o,r),e.add(s),i&&this.retireRegistration(i)}updateBounds({tier:t,registration:e,slotBounds:n},i){const{geometry:s}=e,r=(s.boundingBox??=new ve).makeEmpty();let a=!1;for(const o of n.keys())t.live.has(o)||n.delete(o);for(const[o,{key:f,coords:l,level:c,coarse:d=0,mixed:g,skirtReach:u=0,hasFacetedVertices:x}]of t.live){a||=x===!0;const p=i.levelVoxelSize(c)*(1<<d);let h=n.get(o);if(h?.key!==f||h.size!==p||h.mixed!==g||h.skirtReach!==u){const m=it(h?.box??new ve,l,p,d);g&&m.expandByScalar(i.voxelSize),u&&m.expandByScalar(1.5*u*p);const y=(m.min.x+m.max.x)*.5,b=(m.min.y+m.max.y)*.5,C=(m.min.z+m.max.z)*.5;n.set(o,h={key:f,size:p,coarse:d,mixed:g,skirtReach:u,box:m,cx:y,cy:b,cz:C,distSq:0})}r.union(h.box),d||this.fineBounds.union(h.box)}r.getBoundingSphere(s.boundingSphere),s.userData.hasFacetedVertices=a}buildRegions(){const{surface:t}=this,e=new Map,n=this.regionByKey,i=a=>{for(;a.parent;)a.parent=a.parent.parent??a.parent,a=a.parent;return a},s=[];for(const a of t.slots.values()){const o={record:a,keys:[[],[],[]]};s.push(o),t.visitRenderAncestors([...a.coords,a.level],(f,l,c)=>{o.keys[c].push(f);const d=e.get(f);if(!d)e.set(f,o);else{const g=i(d),u=i(o);g!==u&&(u.parent=g)}})}const r=new Map;this.regionByKey=new Map,this.regionByProxy=new Map;for(const a of s){const o=i(a),{record:f,keys:l}=a;let c=r.get(o);c||(c={keys:[new Set,new Set,new Set],bounds:new ve,pinned:!1,level:n?.get(f.key)?.level??0},r.set(o,c)),this.regionByKey.set(f.key,c),c.keys[0].add(f.key),c.bounds.union(this.renderTiers[f.tierIndex].slotBounds.get(f.slot).box),c.pinned||=!!(f.level||f.mixed||f.tier.glass);for(let d=1;d<=2;d++)for(const g of l[d])c.keys[d].add(g),this.regionByProxy.set(g,c)}this.regions=[...r.values()],this.regionRevision=t.regionRevision}selectStereoCut(t,e,n){const{volume:i,surface:s}=this;this.regionRevision!==s.regionRevision&&this.buildRegions();const r=new Set,a=h=>s.visitRenderAncestors(re(h),m=>r.add(this.regionByProxy.get(m)));for(const h of i.dirtyChunks)a(h);for(const h of i.dirtyColorChunks)a(h);for(const h of s.cpuKeys)a(h);if(this.previewKeys)for(const h of this.previewKeys)a(h);const o=e.elements,f=Math.hypot(o[0],o[1],o[2]),l=Math.hypot(o[4],o[5],o[6]),c=Math.hypot(o[8],o[9],o[10]),d=Math.max(f,l,c),g=Math.min(f,l,c),u=n?.getRenderTarget?.()?.viewport?.w??n?.getDrawingBufferSize?.(this.bufferSize).y;this.inverseWorld.copy(e).invert();const x=this.spareCut??new Set;x.clear(),this.lodLevel=0;for(const h of this.regions){const m=h.level;if(h.level=0,this.lodEnabled&&d&&!h.pinned&&!r.has(h)){let y=0;for(const b of t){this.eyeTemp.setFromMatrixPosition(b.matrixWorld).applyMatrix4(this.inverseWorld);const C=Math.max(.05,h.bounds.distanceToPoint(this.eyeTemp)*g),A=(b.viewport?.w??u)||2145,w=i.voxelSize*d*.5*A*Math.abs(b.projectionMatrix.elements[5]);y=Math.max(y,b.isOrthographicCamera?w:w/C)}for(let b=1;b<=2;b++){const C=y*(1<<b-1),A=this.lodPixelThreshold;if((m>=b?C>A+.8:C>=A)||!s.proxyReady(b,h.keys[b],y))break;h.level=b}}this.lodLevel=Math.max(this.lodLevel,h.level);for(const y of h.keys[h.level])(!h.level||s.proxySlots.has(y))&&x.add(y)}let p=x.size!==this.cut.size;if(!p){for(const h of x)if(!this.cut.has(h)){p=!0;break}}return p&&this.cutRevision++,this.spareCut=this.cut,this.cut=x,x}cull(t,e,n){const{mesh:i,slotBounds:s,visibleEntries:r}=t,a=e.isArrayCamera?e.cameras:[e],o=n?.info?.frame;(o==null||this.cutFrame!==o||this.cutCamera!==e||this.regionRevision!==this.surface.regionRevision)&&(this.selectStereoCut(a,i.matrixWorld,n),this.cutFrame=o,this.cutCamera=e),r.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<a.length;l++){const c=a[l];this.clipMatrix.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(i.matrixWorld),(this.eyeFrusta[l]??=new Pe).setFromProjectionMatrix(this.clipMatrix,c.coordinateSystem,c.reversedDepth),this.eyeTemp.setFromMatrixPosition(c.matrixWorld),this.cameraPosition.add(this.eyeTemp)}a.length>1&&this.cameraPosition.multiplyScalar(1/a.length);let f=0;for(const[l,c]of s)this.cut.has(c.key)&&!this.previewKeys?.has(c.key)&&a.some((d,g)=>this.eyeFrusta[g].intersectsBox(c.box))&&(this.eyeTemp.set(c.cx,c.cy,c.cz).applyMatrix4(i.matrixWorld),c.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),c.slot=l,r.push(c),f+=t.tier.live.get(l).indexCount);t.renderedTriangles=f/3,r.length>1&&r.sort((l,c)=>l.distSq-c.distSq||l.slot-c.slot),this.compact(t,r)}compact(t,e){const{tier:n,compactedSlots:i,compactedRevision:s}=t;if(!(t.cutRevision===this.cutRevision&&s===n.revision&&i.length===e.length&&e.every(({slot:r},a)=>r===i[a]))){this.surface.compactVisible(n,e)&&this.compactionRuns++,i.length=e.length;for(let r=0;r<e.length;r++)i[r]=e[r].slot;t.compactedRevision=n.revision,t.cutRevision=this.cutRevision}}retireRegistration(t){const e=()=>{for(const[n]of t.bindings)this.backend.get(n).buffer=Xt;t.geometry.dispose();for(const[n]of t.bindings)this.backend.delete(n)};this.device.queue.onSubmittedWorkDone().then(e,e)}dispose(){if(!this.surface)return;for(const n of this.renderTiers)if(n.mesh?.removeFromParent(),n.registration&&this.retireRegistration(n.registration),n.glassMeshes)for(const{mesh:i,registration:s}of n.glassMeshes.values())i.removeFromParent(),this.retireRegistration(s);const t=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>t.dispose(),()=>t.dispose())}}export{bt as GpuClayMesh};
