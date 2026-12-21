import{e as Ye,g as Ce,s as wt,V as Xe,dt as Ee,d as Ke,a3 as He,a as Ct,e4 as kt,B as Mt,a4 as ge,a1 as At}from"./OrbitControls-B3DnL_jJ.js";import{V as St,t as ee,ac as Bt,x as oe,r as Me,bX as zt,w as Ze,bY as Ut,bZ as Rt,b_ as Pt,b$ as Et,c0 as ot,D as Te,o as $e,aj as Tt,C as xe}from"./mr-tracking-C9EpyS3q.js";import"./i18n-tpaz98V8.js";const Lt=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
  // Keep the extension in the tangent plane, then tuck it half a cell
  // inward. Clamp the combined reach so corners obey the same bound.
  let tangent = offset - dot(offset, normal) * normal;
  return tangent / max(1.0, length(tangent) / 1.125) - 0.5 * normal;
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
  // Keep the overlap front-facing when viewed from above the cut surface.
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
`,G=64,Be=24,De=28,qe=32,V=20,Qe=16,H=20**3,O=18**3*8,Z=17**2,pe=17**3,je=H+32,at=je+16,ct=at+Z*4,ft=Math.ceil(18**3/32),lt=ct+ft*4,N=lt+384*4,ze=v=>v+3&-4,Ae=1<<24,It=1<<25,Fe=G*4,ut=G*pe*4,Le=v=>G*(N+(v?O:0))+Fe+ut,Gt=160*1024**2,et=new WeakMap,tt=Te[0]|Te[1]<<8|Te[2]<<16,st=$e[0]|$e[1]<<8,ae=new Array(27),ye=new Uint32Array(324),Ie=2,Ne=[],_t=(v,t,e,n)=>`lod${n}:${Me(v,t,e)}`,K=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:pe,maxIndices:16**3*3*6})]);function Se(v,t){return K.findIndex(e=>v<=e.maxVertices&&t<=e.maxIndices)}function Ve(v,t,e,n,i=0){return v.hasUniformMeshNeighborhood(t,e,n,i)}function dt(v,t,e,n,i){let s=0;for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++)for(let o=-1;o<=1;o++)ae[s++]=v.getChunk(t+o,e+c,n+r,i)}function ht(v){ye.fill(0);for(let t=0;t<17;t++)for(let e=0;e<17;e++){const n=v[t*17+e];if(!n)continue;const i=n|n<<1,s=t*18+e;ye[s]|=i,ye[s+1]|=i,ye[s+18]|=i,ye[s+19]|=i}return ye}function jt(v){if(!ae.some(e=>e?.glass))return!1;const t=ht(v);for(let e=0;e<18;e++)for(let n=0;n<18;n++){let i=t[e*18+n];const s=(e+15>>4)*9+(n+15>>4)*3,r=ee(0,n-1&15,e-1&15);for(;i;){const c=i&-i;i^=c;const o=31-Math.clz32(c);if(ae[s+(o+15>>4)]?.glass?.[r+(o-1&15)])return!0}}return!1}function Oe(v,t,e,n,i,s=0,r,c=!1){const o=ht(v);let f=!0,l=!1,a=0,d=0,m=-1;const u=i?.tier?.glass;n.fill(0);for(let g=0;g<18;g++){const p=g+15>>4;for(let h=0;h<18;h++){const x=g*18+h;let y=o[x];if(!y)continue;const b=p*9+(h+15>>4)*3,C=(g-1&15)<<8|(h-1&15)<<4,A=x*18;let M=0;for(;y;){const k=y&-y,w=31-Math.clz32(k);y^=k;let S=0,B=0;const P=(A+w)*2;if(s)Nt((w-1)*s,(h-1)*s,(g-1)*s,s,t,P),S=t[P],B=t[P+1];else{const z=b+(w+15>>4);let R=ae[z],U=C|w-1&15;if(!R&&r&&r.fineBlocks&1<<z){const T=r.fineSource[(g+1)*400+(h+1)*20+w+1];R=r.fineDonors[T>>>12],U=T&4095}if(R){const T=U*3,I=U*2,_=R.rgb[T]|R.rgb[T+1]<<8|R.rgb[T+2]<<16;B=R.mat[I]|R.mat[I+1]<<8|(R.flat?.[U]??0)<<16,(u||r)&&R.glass&&(B|=R.glass[U]<<24);const j=R.sdf[U]<0||_!==tt||B!==st;S=_|(j?Ae:0)}else if(r&&r.coarse[z]){const{sampler:T,origin:I,step:_,sample:j,coarse:F}=r,W=I[0]+(w-1)*_,ie=I[1]+(h-1)*_,L=I[2]+(g-1)*_,J=F[z],Y=J.ratio/_,$=W*Y,D=ie*Y,ce=L*Y,be=Math.floor($),fe=Math.floor(D),le=Math.floor(ce),te=be&15,Ue=fe&15,ue=le&15,ve=$-be,de=D-fe,he=ce-le,re=!(ve||de||he),we=te<15&&Ue<15&&ue<15;if((we||re)&&J.defaultAppearance)J.chunk&&Vt(J.chunk.sdf,ee(te,Ue,ue),ve,de,he)&&(S=tt|Ae,B=st);else if(T.sampleGridSurfaceColorMat(W,ie,L,j,we?J.chunk:void 0),j.airWeight<1-1e-8){const{rgb:X,mat:Q,smoothLock:se,facetedLock:ne}=j;S=Ae|Math.round(X[0])|Math.round(X[1])<<8|Math.round(X[2])<<16,B=Math.round(Q[0])|Math.round(Q[1])<<8|ot(se,ne,1)<<16|Math.round(j.glass)<<24}}c||(t[P]=S,t[P+1]=B)}const E=B>>>16&255;if(r&&B>>>24&&(r.hasGlass=!0),E>=2&&(l=!0),!!f&&(m<0?m=E:E!==m&&(f=!1),S&Ae&&(a?(S!==a||B!==d)&&(f=!1):(a=S,d=B),M|=k),c&&!f))return!1}if(f&&M){const k=A>>>5,w=A&31;n[k]|=M<<w,w>14&&(n[k+1]|=M>>>32-w)}}}return e[0]=f?a|It:0,e[1]=f?d|Math.max(0,m)<<16:0,i&&(i.hasFacetedVertices=l),f}function Re(v,t,e,n,i,s){dt(v,t,e,n,i);const r=new Uint16Array(s.buffer,s.byteOffset,H/2);r.fill(32639);for(let c=-2;c<18;c++)for(let o=-2;o<18;o++){const f=(c+2)*200+(o+2)*10,l=((c>>4)+1)*9+((o>>4)+1)*3,a=ee(0,o&15,c&15),d=ae[l]?.sdf;d&&(r[f]=d[a+14]&255|(d[a+15]&255)<<8);const m=ae[l+1]?.sdf;m&&s.set(m.subarray(a,a+16),f*2+2);const u=ae[l+2]?.sdf;u&&(r[f+9]=u[a]&255|(u[a+1]&255)<<8)}}function ke(v){return Math.imul(v>>>7&16843009,16909320)>>>24}function q(v){return v-=v>>>1&1431655765,v=(v&858993459)+(v>>>2&858993459),Math.imul(v+(v>>>4)&252645135,16843009)>>>24}function Ge(v,t,e,n,i=0,s=new Uint8Array(H),r=new Uint32Array(Z),c=new Uint32Array(Z)){return Re(v,t,e,n,i,s),We(s,r,c)}function Ft(v,t,e,n,i,s,r){const c=1<<i,o=t*16,f=e*16,l=n*16,a=new Array(i);for(let d=-1;d<=1;d++)for(let m=-1;m<=1;m++)for(let u=-1;u<=1;u++){const g=(d+1)*9+(m+1)*3+u+1;if(g===13||ae[g])continue;const p=t+u,h=e+m,x=n+d,y=1/c,b=v.leafLevelAtGrid(p*16*y,h*16*y,x*16*y);if(b===i)continue;const C=1+Math.min(7,Math.max(0,i-b)),A=[u,m,d];for(let L=0;L<3;L++){const J=A[L];if(!J)continue;const Y=L*2+ +(J>0),$=1+Y*4,D=r.seams>>>$&15;r.faces|=1<<Y,C>D&&(r.seams+=C-D<<$)}const M=i-b,k=M>0?1/(1<<M):0,w=k?v.getChunk(Math.floor(p*k),Math.floor(h*k),Math.floor(x*k),b):void 0;if(k){let L=!w;w&&(L=r.appearance.get(w),L===void 0&&(L=Pt(w),r.appearance.set(w,L))),r.coarse[g]={chunk:w,ratio:k,defaultAppearance:L}}const S=u<0?-2:u*16,B=u>0?18:(u+1)*16,P=m<0?-2:m*16,E=m>0?18:(m+1)*16,z=d<0?-2:d*16,R=d>0?18:(d+1)*16;if(!k){r.fineBlocks|=1<<g,pt(v,s,r,i,o,f,l,p*16-o,h*16-f,x*16-l,16,S,P,z,B,E,R);continue}const U=o*k,T=f*k,I=l*k,_=Math.floor(U)-2,j=Math.floor(T)-2,F=Math.floor(I)-2,W=a[b]??=new Map,ie=1<<b;for(let L=z;L<R;L++){const J=I+L*k,Y=Math.floor(J),$=Y&15,D=J-Y;for(let ce=P;ce<E;ce++){const be=T+ce*k,fe=Math.floor(be),le=fe&15,te=be-fe,Ue=(L+2)*400+(ce+2)*20+2;for(let ue=S;ue<B;ue++){const ve=U+ue*k,de=Math.floor(ve),he=de&15,re=ve-de,we=ee(he,le,$);let X;if(!(re||te||D))X=(w?.sdf[we]??127)/k;else if((he<15||!re)&&(le<15||!te)&&($<15||!D))X=w?Ot(w.sdf,we,re,te,D)/k:127;else{X=0;for(let Q=0;Q<=+(D>0);Q++)for(let se=0;se<=+(te>0);se++)for(let ne=0;ne<=+(re>0);ne++){const vt=ee(he+ne,le+se,$+Q);let me;if((he+ne|le+se|$+Q)<16)me=w?.sdf[vt]??127;else{const Je=de+ne-_+(fe+se-j)*20+(Y+Q-F)*400;me=W.get(Je),me===void 0&&(me=v.gridCornerSdf(de+ne,fe+se,Y+Q,b)*ie,W.set(Je,me))}X+=me*((ne?re:1-re)*(se?te:1-te)*(Q?D:1-D))}X/=k}s[Ue+ue]=Math.max(-127,Math.min(X<0?-1:127,Math.round(X)))}}}}}function pt(v,t,e,n,i,s,r,c,o,f,l,a,d,m,u,g,p){const h=Math.max(c,a),x=Math.max(o,d),y=Math.max(f,m),b=Math.min(c+l,u),C=Math.min(o+l,g),A=Math.min(f+l,p);if(h>=b||x>=C||y>=A)return;const M=e.step;if(l>1&&v.isBranch((i+c)/l,(s+o)/l,(r+f)/l,n)){const P=l/2;for(let E=0;E<8;E++)pt(v,t,e,n+1,i,s,r,c+(E&1)*P,o+(E>>1&1)*P,f+(E>>2)*P,P,h,x,y,b,C,A);return}const k=l>1?n:v.leafLevelAtGrid((i+c)*M,(s+o)*M,(r+f)*M),w=(1<<k)*M,S=v.getChunk(Math.floor((i+c)*w/16),Math.floor((s+o)*w/16),Math.floor((r+f)*w/16),k),B=S?e.fineDonors.push(S)-1:0;for(let P=y;P<A;P++)for(let E=x;E<C;E++){let z=(P+2)*400+(E+2)*20+h+2;const R=ee(0,(s+E)*w&15,(r+P)*w&15);for(let U=h;U<b;U++,z++){const T=R|(i+U)*w&15,I=(S?.sdf[T]??127)/w;t[z]=I<0?Math.min(-1,Math.round(I)):Math.round(I),e.fineSource[z]=B<<12|T}}}function Vt(v,t,e,n,i){let s=0;for(let r=0;r<=+(i>0);r++)for(let c=0;c<=+(n>0);c++){const o=(c?n:1-n)*(r?i:1-i),f=t+c*16+r*256;v[f]<0&&(s+=o*(1-e)),e&&v[f+1]<0&&(s+=o*e)}return s>1e-8}function Ot(v,t,e,n,i){let s=0;for(let r=0;r<=+(i>0);r++)for(let c=0;c<=+(n>0);c++){const o=(c?n:1-n)*(r?i:1-i),f=t+c*16+r*256;s+=v[f]*((1-e)*o),e&&(s+=v[f+1]*(e*o))}return s}function mt(v,t,e,n,i,s){const r=i+2;for(let c=-1;c<=i;c++)for(let o=-1;o<=i;o++)for(let f=-1;f<=i;f++){const l=v.getChunk(t*i+f,e*i+o,n*i+c);s?l&&s(l.sdf,f,o,c):Ne[f+1+r*(o+1+r*(c+1))]=l}}function Dt(v,t,e,n,i,s=new Uint8Array(H),r=new Uint32Array(Z),c=new Uint32Array(Z)){const o=1<<i,f=o-1,l=16/o;return s.fill(Math.round(127/o)),mt(v,t,e,n,o,(a,d,m,u)=>{const g=d*l,p=m*l,h=u*l,x=Math.max(g,-2),y=Math.min(g+l,18);for(let b=Math.max(h,-2);b<Math.min(h+l,18);b++)for(let C=Math.max(p,-2);C<Math.min(p+l,18);C++){const A=(b+2)*400+(C+2)*20+2;let M=ee((x-g)*o,(C-p)*o,(b-h)*o);const k=f*16,w=f*256;for(let S=x;S<y;S++,M+=o){const B=a[M]+a[M+f]+a[M+k]+a[M+k+f]+a[M+w]+a[M+w+f]+a[M+w+k]+a[M+w+k+f],P=Math.round(B/(8*o));s[A+S]=B<0?Math.min(-1,P):P}}}),We(s,r,c)}function qt(v,t,e,n,i,s,r,c,o,f){const l=1<<i;mt(v,t,e,n,l);const a=Oe(s,r,c,o,f,l);return Ne.length=0,a}function Nt(v,t,e,n,i,s){const r=n+2,c=Ne[Math.floor(v/16)+1+r*(Math.floor(t/16)+1+r*(Math.floor(e/16)+1))];let o=0,f=0,l=0,a=0,d=0,m=0,u=0,g=0;if(c){const{sdf:p,rgb:h,mat:x,flat:y}=c,b=ee(v&15,t&15,e&15),C=n-1;for(let A=0;A<8;A++){const M=b+C*((A&1)+((A&2)<<3)+((A&4)<<6));if(p[M]>=0)continue;o++,f+=h[M*3],l+=h[M*3+1],a+=h[M*3+2],d+=x[M*2],m+=x[M*2+1];const k=y?.[M]??0;u+=+(k===1),g+=+(k>=2)}}i[s]=o?Ae|Math.round(f/o)|Math.round(l/o)<<8|Math.round(a/o)<<16:0,i[s+1]=o?Math.round(d/o)|Math.round(m/o)<<8|ot(u,g,o)<<16:0}function gt({field:v,cellRows:t}){for(let e=0;e<t.length;e++){let n=t[e];for(;n;){const i=n&-n;n^=i;const s=(1+Math.floor(e/17))*400+(1+e%17)*20+1+(31-Math.clz32(i));let r=0;for(let c=0;c<8;c++)v[s+(c&1)+(c&2)*10+(c&4)*100]&128&&(r|=1<<c);if(Et[r])return!0}}return!1}function We(v,t,e,n){t.fill(0);const i=new Uint32Array(v.buffer,v.byteOffset,H/4);let s=0,r=131071;for(let u=0;u<17;u++)for(let g=0;g<17;g++){const p=(u+2)*100+(g+2)*5,h=(ke(i[p])>>>2|ke(i[p+1])<<2|ke(i[p+2])<<6|ke(i[p+3])<<10|ke(i[p+4])<<14)&131071;e[u*17+g]=h,s|=h,r&=h}if(!s||r===131071)return{vertexCount:0,edgeCount:0};const c=n?.faces??0,o=c&1|(c&2)<<14;let f=0,l=0;for(let u=0;u<16;u++)for(let g=0;g<16;g++){const p=u*17+g,h=e[p],x=(h^h>>>1)&65535,y=(h^e[p+1])&65535,b=(h^e[p+17])&65535;f+=q(x)+q(y)+q(b),c&&(l+=q(y&o)+q(b&o),(g===0&&c&4||g===15&&c&8)&&(l+=q(x)+q(b)),(u===0&&c&16||u===15&&c&32)&&(l+=q(x)+q(y)));const C=x<<1,A=y|y<<1,M=b|b<<1;t[p]|=C,t[p+1]|=C|A,t[p+17]|=C|M,t[p+18]|=C|A|M}let a=0,d=0;const m=o&1|(o&32768)<<1;for(let u=0;u<Z;u++){const g=t[u];if(a+=q(g),!l||!g)continue;const p=u%17,h=u/17|0,x=p===0&&c&4||p===16&&c&8||h===0&&c&16||h===16&&c&32;d+=q(x?g:g&m)}return n&&Object.assign(n,{skirtVertices:d,skirtEdges:l}),{vertexCount:a,edgeCount:f}}function Wt(v,t,e,n){if(!e?.indexCount||Se(e.vertexCount,e.indexCount)<0||e.strip.length%3||e.strip.some(o=>o>=e.prefixCount)||e.indexCount!==e.regularEdges*6+e.strip.length||e.vertexCount!==e.prefixCount+e.activeCells||e.vertices.length!==e.prefixCount*6||e.appearance.length!==e.prefixCount*8||e.masks.length!==384||e.cellRows.length!==Z||e.seeds.length%2)return!1;Re(v,t[0],t[1],t[2],t[3]??0,n.field);const{field:i,cellRows:s}=n;s.fill(0);let r=0,c=0;for(let o=0;o<e.masks.length;o++){const f=o>>7,l=f===0?1:f===1?20:400,a=f===0?17:f===1?289:1,d=f===0?289:f===1?1:17;let m=e.masks[o];for(;m;){const u=(o&127)*32+31-Math.clz32(m&-m);m&=m-1;const g=u&15,p=u>>4&15,h=u>>8,x=g+20*p+400*h+842;if(!((i[x]^i[x+l])&128))return!1;const y=g+17*p+289*h+307;for(let b=0;b<4;b++){const C=y-(b&1?a:0)-(b&2?d:0);s[Math.floor(C/17)]|=1<<C%17}r++}}for(let o=0;o<e.seeds.length;o+=2){const f=e.seeds[o],l=Math.floor(f/17),a=1<<f%17;if(!(s[l]&a)||e.seeds[o+1]>=e.prefixCount)return!1;s[l]&=~a}for(let o=0;o<Z;o++){if(s[o]!==e.cellRows[o])return!1;c+=q(s[o])}return r!==e.regularEdges||c!==e.activeCells?!1:!t[3]||!gt(n)}function xt(v,t,e){return v?4+(v.seeds.length?pe*4:0)+v.vertices.byteLength+(e?v.prefixCount*t.slotSizes[3]/t.maxVertices:0)+(v.strip.length?ze(v.strip.byteLength)+4:0):0}function yt(v,t,e){return v.vertexCount*(Be+(e?t.glass?qe:De:0))+ze(v.indices.byteLength)+V}function _e({exact:v,plan:t,record:e,packed:n},i,s){return v?yt(v,e.tier,s):xt(t,e.tier,s)+(i?N+(n?n.material?.byteLength??0:s?O:0):0)}function Jt(v,t,e,n,i){const s=Math.floor(t),r=Math.floor(e),c=Math.floor(n);t-=s,e-=r,n-=c;const o=s+r*20+c*400+842;let f=0,l=0,a=0,d=0;for(let u=0;u<8;u++){const g=v[o+(u&1)+(u&2)*10+(u&4)*100],p=u&1?t:1-t,h=u&2?e:1-e,x=u&4?n:1-n;f+=g*p*h*x,l+=g*(u&1?1:-1)*h*x,a+=g*p*(u&2?1:-1)*x,d+=g*p*h*(u&4?1:-1)}const m=Math.sqrt(l*l+a*a+d*d);return m?i*Math.abs(f)/m:1/0}class Pe{static async create(t,e={}){const n=e.materials===!0;return new Pe(t,await this.compile(t,n),n,e)}static async compile(t,e){const n=t.createShaderModule({code:Lt}),i=(await n.getCompilationInfo()).messages.filter(x=>x.type==="error");if(i.length)throw new Error(i.map(({lineNum:x,message:y})=>[x,y].join(" ")).join(`
`));const s=t.createBindGroupLayout({entries:Array.from({length:e?7:5},(x,y)=>({binding:y,visibility:GPUShaderStage.COMPUTE,buffer:{type:y===0||y===5?"read-only-storage":"storage"}}))}),r=t.createPipelineLayout({bindGroupLayouts:[s]}),c=t.createBindGroupLayout({entries:[3,7,8].map(x=>({binding:x,visibility:GPUShaderStage.COMPUTE,buffer:{type:x===7?"read-only-storage":"storage"}}))}),o=t.createPipelineLayout({bindGroupLayouts:[c]}),f=(x,y)=>t.createComputePipelineAsync({layout:y,compute:{module:n,entryPoint:x}}),[l,a,d]=await Promise.all([f(e?"materialCells":"cells",r),f("edges",r),f("compactIndices",o)]),m={layout:r,compute:{module:n,entryPoint:"materialCells",constants:{GLASS:1}}};let u,g;return{layout:s,cells:l,edges:a,compactLayout:c,compactIndices:d,compileGlassCells:()=>u??=t.createComputePipeline(m),prewarmGlassCells:()=>u??(g??=t.createComputePipelineAsync(m).then(x=>u??=x).finally(()=>{g=null}))}}constructor(t,e,n,i={}){this.device=t,Object.assign(this,e),this.colors=n,this.compact=i.compact===!0;const s=et.get(t),r=i.budgetBytes??s?.limit??Gt;if(!Number.isSafeInteger(r)||r<0||s?.bytes>0&&s.limit!==r)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=s??{bytes:0,limit:r},this.budget.limit=r,et.set(t,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||i.lodEnabled===!0,this.proxyLevels=Array.from({length:Ie+1},()=>({dirty:new Map,blocked:new Map,excluded:new Set,meshes:0})),this.proxyBudget=1/0,this.spillToCpu=i.spillToCpu===!0,this.cpuKeys=new Set,this.regionRevision=0,this.tiers=(n&&this.compact?[...K,...K]:K).map((c,o)=>({...c,glass:o>=K.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[c.maxVertices*Be,c.maxIndices*2,V,...n?[c.maxVertices*(o>=K.length?qe:De)]:[]]})),this.scan=Array.from({length:G+1},()=>({field:new Uint8Array(H),cellRows:new Uint32Array(Z)})),this.signRows=new Uint32Array(Z),this.fineSource=new Uint32Array(H),this.defaultAppearance=new Map,this.jobUpload=new ArrayBuffer(G*N),this.materialUpload=n?new ArrayBuffer(G*O):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}get additiveCapacityReached(){if(this.cpuKeys.size)return!0;const t=this.tiers.map(n=>0),e=t.slice();for(const[n,i]of this.tiers.entries()){if(!i.live.size)continue;const s=Math.min(8,Math.max(1,Math.ceil(i.live.size/16)));t[n]=i.live.size+s,e[n]=i.indexCount+Math.ceil(i.indexCount/i.live.size)*s}try{return this.planGrowth(t,e,this.budget.limit*.8),!1}catch(n){if(!(n instanceof RangeError))throw n;return!0}}planGrowth(t,e,n=this.budget.limit){const i=[];let s=this.scratch?0:Le(this.colors);const{maxBufferSize:r,maxStorageBufferBindingSize:c}=this.device.limits,o=Math.min(r,c);for(const[f,l]of this.tiers.entries()){if(!t[f])continue;const a=Math.max(l.capacity,2**Math.ceil(Math.log2(t[f]))),d=a>l.capacity?l.slotSizes.map(x=>x*a):[],m=d.reduce((x,y)=>x+y,0),u=this.compact&&!l.glass,g=u&&e[f]*4>(l.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(e[f])):0,p=u&&a>l.capacity?a*Qe:0,h=u&&!l.mergedDraw?V:0;if(!(!m&&!g)){if(g>o||p>o||d.some(x=>x>o))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");i.push({tier:l,capacity:a,sizes:d,bytes:m,indexBytes:g,jobBytes:p,drawBytes:h}),s+=m+g+p+h}}if(this.budget.bytes+s>n)throw new RangeError("GPU Clay mesh byte budget exceeded");return i}createScratch(){const t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,e=i=>this.device.createBuffer({size:i,usage:t});this.scratch={jobs:e(G*N),lookup:e(Fe+ut),materials:this.colors?e(G*O):null};const n=Le(this.colors);this.allocatedBytes+=n,this.budget.bytes+=n}growTier(t,{tier:e,capacity:n,sizes:i,bytes:s}){const r=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,c=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],o=i.map((x,y)=>this.device.createBuffer({size:x,usage:r|c[y]})),[f,l,a,d]=o,{jobs:m,lookup:u,materials:g}=this.scratch,p=[m,u,f,l,a,...this.colors?[g,d]:[]],h=this.device.createBindGroup({layout:this.layout,entries:p.map((x,y)=>({binding:y,resource:{buffer:x}}))});if(e.buffers){for(const[x,y]of e.buffers.entries())t.copyBufferToBuffer(y,0,o[x],0,y.size);this.retired.push({buffers:e.buffers,bytes:e.bytes})}this.allocatedBytes+=s-(e.bytes??0),this.budget.bytes+=s,Object.assign(e,{capacity:n,buffers:o,binding:h,bytes:s})}growCompaction({tier:t,indexBytes:e,jobBytes:n,drawBytes:i}){const s=(r,c,o)=>{if(!c)return;const f=t[r];t[r]=this.device.createBuffer({label:`Clay ${t.name} ${r}`,size:c,usage:o}),this.allocatedBytes+=c-(f?.size??0),this.budget.bytes+=c,f&&this.retired.push({buffers:[f],bytes:f.size})};s("mergedIndices",e,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s("visibleJobs",n,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),s("mergedDraw",i,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),n&&(t.visibleUpload=new Uint32Array(n/4)),t.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,t.buffers[1]],[7,t.visibleJobs],[8,t.mergedIndices]].map(([r,c])=>({binding:r,resource:{buffer:c}}))})}idleTrimDue(t=performance.now()){return t>=this.trimAfter&&this.tiers.some(e=>e.capacity>=4*Math.max(1,e.live.size))}trimIdleTiers(t=performance.now()){if(!this.idleTrimDue(t))return 0;this.trimAfter=t+2e3;const{device:e}=this;for(const n of this.tiers){if(n.capacity<4*Math.max(1,n.live.size))continue;const i=2**Math.ceil(Math.log2(Math.max(1,n.live.size))),s=n.slotSizes.map(u=>u*i),r=s.reduce((u,g)=>u+g,0),c=this.compact&&!n.glass,o=c?4*2**Math.ceil(Math.log2(Math.max(1,n.indexCount))):0,f=c?i*Qe:0;if(this.budget.bytes+r+o+f>this.budget.limit)continue;const l=e.createCommandEncoder(),a=n.buffers,d={...n,buffers:null,bytes:0};this.growTier(l,{tier:d,capacity:i,sizes:s,bytes:r}),c&&this.growCompaction({tier:d,indexBytes:o,jobBytes:f});const m=new Map;for(const[u,g]of n.live){const p=m.size;for(const[h,x]of n.slotSizes.entries())h!==2&&l.copyBufferToBuffer(a[h],u*x,d.buffers[h],p*x,x);e.queue.writeBuffer(d.buffers[2],p*V,new Uint32Array([g.indexCount,1,p*n.maxIndices,p*n.maxVertices,0])),m.set(p,g)}e.queue.submit([l.finish()]),this.retired.push({buffers:a,bytes:n.bytes}),this.allocatedBytes-=n.bytes;for(const[u,g]of m)g.slot=u;return Object.assign(n,d,{live:m,nextSlot:m.size,free:[],revision:n.revision+1}),this.afterSubmit(),1}return 0}async prewarm(){if(this.scratch)return;const{device:t,tiers:e}=this,n=K.length,i=!!e[n];i&&(this.glassCells=await this.prewarmGlassCells());const s=[8,2,0],r=e.map((x,y)=>s[y%K.length]),c=e.map((x,y)=>x.maxIndices*r[y]),o=this.planGrowth(r,c,this.budget.limit-(i?2*(N+O):0)),f=new St,l=f.ensureChunk(0,0,0);for(let x=2;x<14;x++)for(let y=2;y<14;y++)for(let b=2;b<14;b++)l.sdf[ee(b,y,x)]=Math.round((Math.hypot(b-8,y-8,x-8)-4.5)*16);const{vertexCount:a,edgeCount:d}=Ge(f,0,0,0),m={key:l.key,coords:[0,0,0],level:0,tier:e[0],tierIndex:0,vertexCount:a,indexCount:d*6},u=e.map(()=>[]);u[0].push({record:m});const g=[m];if(i){const x=f.ensureChunk(2,0,0);x.sdf.set(l.sdf),x.setGlass(ee(8,4,8),Bt);const y={...m,key:x.key,coords:[2,0,0],tier:e[n],tierIndex:n};u[n].push({record:y}),g.push(y)}const p=t.createCommandEncoder();this.commitJobs(f,p,u,[],u.map(x=>x[0]?.record.indexCount??0),o),t.queue.submit([p.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(m.tier,[m]);for(const x of u)x.length=0;const h=t.createCommandEncoder();this.commitJobs(f,h,u,g,e.map(()=>0)),t.queue.submit([h.finish()]),this.compact&&this.compactVisible(m.tier,[])}rebaseSlots(t,e){const n=[...this.slots.values()];this.slots.clear(),this.cpuKeys=new Set([...this.cpuKeys].flatMap(i=>{const[s,r,c,o=0]=oe(i);return o+t<0?[]:[Me(s,r,c,o+t)]}));for(const i of n){const s=i.level+t;if(s<0){e.push(i);continue}i.level=s,i.key=Me(...i.coords,s),this.slots.set(i.key,i)}for(const i of this.proxySlots.values())e.push(i);for(const{dirty:i,blocked:s,excluded:r}of this.proxyLevels)i.clear(),s.clear(),r.clear()}scanJob(t,e,n,i,s){const[r,c,o,f=0]=oe(e),l=s?.get(e)==="preview";let a,d=0,m=0,u,g=!1;if(s&&!s.get(e)||!t.isLeaf(r,c,o,f))g=!0;else if((!i||i.has(e))&&(s||Ve(t,r,c,o,f))){if(g=!0,!this.colors&&!t.dirtyChunks.has(e))return{accepted:g,skip:!0};if(l||t.chunks.has(e)||(f===0?t.canMeshUniformAirChunk(r,c,o):t.getChunk(r+1,c,o,f)||t.getChunk(r,c+1,o,f)||t.getChunk(r,c,o+1,f))){if(l){const C=new zt(t,r,c,o,f,!1);Re(t,r,c,o,f,n.field);const A=1/(1<<f);a={sampler:C,step:A,origin:[r*16*A,c*16*A,o*16*A],sample:{rgb:[0,0,0],mat:[0,0]},coarse:new Array(27),faces:0,seams:0,fineBlocks:0,fineDonors:[null],fineSource:this.fineSource,appearance:this.defaultAppearance},Ft(C,r,c,o,f,n.field,a),{vertexCount:d,edgeCount:m}=We(n.field,n.cellRows,this.signRows,a)}else({vertexCount:d,edgeCount:m}=Ge(t,r,c,o,f,n.field,n.cellRows,this.signRows));if(!l&&f&&m&&gt(n)){if(this.compact&&!s&&!i)return this.prepareExactJob(e,Ze(t,r,c,o,f));if(g=!1,s)return{accepted:g,skip:!0};t.dirtyChunks.add(e),m=0}else!l&&m&&(u=Ut(t,r,c,o,f,n.cellRows))}}else if(!i||i.has(e)){const b=[r,c,o,f],C=i?i.get(e):Rt(t,...b);if(Wt(t,b,C,n))u=C,d=u.vertexCount,m=u.regularEdges,g=!0,t.recordMeshReads(e,u.reads,!1);else{if(this.compact&&!i)return this.prepareExactJob(e,Ze(t,...b));this.slots.has(e)&&t.dirtyChunks.add(e)}}let p=m*6+(u?.strip.length??0),h=0;a?.skirtEdges&&Se(d+a.skirtVertices,p+a.skirtEdges*6)>=0&&(d+=a.skirtVertices,p+=a.skirtEdges*6,h=a.seams);const x=!l&&p&&this.colors&&this.compact&&(u?.glass||jt(n.cellRows)),y=p?Se(d,p)+(x?K.length:0):-1;return{accepted:g,plan:u,record:{key:e,coords:[r,c,o],level:f,tier:this.tiers[y],tierIndex:y,vertexCount:d,indexCount:p,regularEdges:m,prefixCount:u?.prefixCount??0,mixed:!!u?.masks,lastIndex:u?.strip.at(-1),seams:h,skirtReach:h?1.25:0},previewMaterial:a}}prepareExactJob(t,e){const[n,i,s,r=0]=oe(t),c=e?.vertexCount??0,o=e?.indices.length??0,f=o?Se(c,o):-1,l=f<0?-1:f+(this.colors&&this.compact&&e.translucency?K.length:0);return{accepted:!e||f>=0,exact:e,record:{key:t,coords:[n,i,s],level:r,tier:this.tiers[l],tierIndex:l,vertexCount:c,indexCount:o,regularEdges:0,prefixCount:0,lastIndex:e?.indices.at(-1),mixed:!0,exact:!0,hasFacetedVertices:e?.flatness.some((a,d)=>d&1&&a>0)}}}prepareJob(t,e,{plan:n,liveKeys:i,transientIndex:s}={}){const r=this.scan[0];s||this.defaultAppearance.clear();const{previewMaterial:c,...o}=this.scanJob(t,e,r,i?void 0:new Map([[e,n]]),i);if(!o.record?.tier)return o;let f;s!==void 0&&(this.livePackets??=[],f=this.livePackets[s]??={field:new ArrayBuffer(N),material:this.colors?new ArrayBuffer(O):null},new Uint8Array(f.field).fill(0));const l=f?.field??new ArrayBuffer(N),a=f?.material??this.materialUpload,d=this.packJob(t,o.record,r,o.plan,l,a,0,0,c);return c?.hasGlass&&this.compact&&(o.record.tierIndex+=K.length,o.record.tier=this.tiers[o.record.tierIndex]),o.packed={field:l,material:d?f?a:a.slice(0,O):null},o}canPublishPrepared(t,e,n){if(!e.size)return!0;const i=this.tiers.map(l=>l.live.size),s=this.tiers.map(l=>l.indexCount);for(const l of t){let a=l;if(n){const[m,u,g,p=0]=oe(l);if(p<n)continue;a=Me(m,u,g,p-n)}const d=this.slots.get(a);d&&(i[d.tierIndex]--,s[d.tierIndex]-=d.indexCount)}const r=new Set;let c=0;for(const{record:l,exact:a}of e.values())l.tier&&(a||(r.add(l.tierIndex),c++),i[l.tierIndex]++,s[l.tierIndex]+=l.indexCount);const o=c>G||r.size>1;let f=0;for(const l of e.values())l.record.tier&&(f+=_e(l,o,this.colors));if(!c&&!f)return!0;try{return this.planGrowth(i,s,this.budget.limit-f),!0}catch(l){if(!(l instanceof RangeError))throw l;return!1}}rebuild(t,e,n,i,s=0,r,c){const o=this.tiers.map(k=>k.live.size),f=this.tiers.map(k=>k.indexCount),l=r??(t.dirtyColorChunks.size?new Set([...t.dirtyChunks,...t.dirtyColorChunks]):t.dirtyChunks),a=[];s&&this.rebaseSlots(s,a),this.trackProxies&&this.invalidateProxies(t,l,a,!!s);for(const{tierIndex:k,indexCount:w}of a)o[k]--,f[k]-=w;const d=new Set,m=this.tiers.map(()=>[]);let u=0,g=0;const p=new Set;for(const k of r?r.keys():l){const w=this.slots.get(k),S=this.scan[Math.min(u,G)],B=c?.get(k)??(r?.get(k)==="preview"?this.prepareJob(t,k,{liveKeys:r}):this.scanJob(t,k,S,i,r));if(B.accepted&&d.add(k),B.skip)continue;const{record:P}=B,{tier:E,tierIndex:z,indexCount:R}=P;w&&w.tier!==E&&(a.push(w),o[w.tierIndex]--,f[w.tierIndex]-=w.indexCount),E&&(w?.tier!==E&&o[z]++,f[z]+=R-(w?.tier===E?w.indexCount:0),B.exact||(g++,p.add(z)),m[z].push({...B,cache:u<G?S:null}),u++)}const h=g>G||p.size>1,x=m.reduce((k,w)=>w.reduce((S,B)=>S+_e(B,h,this.colors),k),0),y=k=>this.planGrowth(o,f,this.budget.limit-k);let b,C=!1;if(u)try{b=y(x)}catch(k){if(!(k instanceof RangeError)||!this.proxySlots.size&&!this.spillToCpu&&!r)throw k;const w=new Set(a);for(const S of this.proxySlots.values()){if(w.has(S))continue;a.push(S),o[S.tierIndex]--,f[S.tierIndex]-=S.indexCount;const{dirty:B,blocked:P}=this.proxyLevels[S.coarse];B.delete(S.key),P.set(S.key,S.coords),C=!0}try{b=y(x)}catch(S){if(!(S instanceof RangeError)||!this.spillToCpu&&!r)throw S;const B=new Set;if(r){for(const z of m)for(const{record:R}of z){const U=this.slots.get(R.key);U&&U.tier!==R.tier&&B.add(U)}for(let z=a.length-1;z>=0;z--)B.has(a[z])&&a.splice(z,1)}for(const[z,R]of this.tiers.entries())o[z]=R.live.size,f[z]=R.indexCount;for(const{tierIndex:z,indexCount:R}of a)o[z]--,f[z]-=R;let P=0,E=0;for(const[z,R]of m.entries()){const U=this.tiers[z];let T=0;for(const I of R){const{key:_,indexCount:j}=I.record,F=this.slots.get(_),W=F?.tier===U,ie=B.has(F);ie&&(o[F.tierIndex]--,f[F.tierIndex]-=F.indexCount),o[z]+=+!W,f[z]+=j-(W?F.indexCount:0);try{const L=_e(I,h,this.colors);y(E+L),E+=L,P++,R[T++]=I,ie&&a.push(F)}catch(L){if(!(L instanceof RangeError))throw L;r?(o[z]-=+!W,f[z]-=j-(W?F.indexCount:0),ie&&(o[F.tierIndex]++,f[F.tierIndex]+=F.indexCount)):(o[z]--,f[z]-=j,W&&a.push(F)),d.delete(_),this.cpuKeys.add(_),t.dirtyChunks.add(_)}}R.length=T}b=P?y(E):void 0}}const A=this.commitJobs(t,e,m,a,f,b,n);C&&(this.proxyBudget=this.budget.bytes);for(const k of d)this.cpuKeys.delete(k),t.dirtyChunks.delete(k),t.clearDirtyColor(k);const M=m.reduce((k,w)=>k+w.length,0);return{updates:M,changed:M>0||a.length>0,...A,bytes:M*N+A.materialBytesUploaded,gpuKeys:[...d]}}invalidateProxies(t,e,n,i){this.regionRevision++;const s=!i&&this.proxySlots.size?new Set:null;for(const r of e.keys())this.visitRenderAncestors(oe(r),(c,o,f)=>{const{dirty:l,blocked:a,excluded:d}=this.proxyLevels[f];a.delete(c),d.delete(c),l.set(c,o),s&&this.proxySlots.has(c)&&s.add(c)});if(s)for(const r of s)n.push(this.proxySlots.get(r))}visitRenderAncestors([t,e,n,i=0],s){const r=1<<i,c=Math.floor(t/r),o=Math.floor(e/r),f=Math.floor(n/r);for(let l=1;l<=Ie;l++){const a=1<<l,d=2*a/16,m=Math.floor((c-d)/a),u=Math.floor((c+1+d)/a),g=Math.floor((o-d)/a),p=Math.floor((o+1+d)/a),h=Math.floor((f-d)/a),x=Math.floor((f+1+d)/a);for(let y=h;y<=x;y++)for(let b=g;b<=p;b++)for(let C=m;C<=u;C++){const A=_t(C,b,y,l);s(A,[C,b,y],l)}}}retryBlockedProxies(){for(const{dirty:t,blocked:e}of this.proxyLevels){for(const[n,i]of e)t.set(n,i);e.clear()}}hasProxyWork(t){return t.strokeActive||t.dirtyChunks.size||t.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:e,blocked:n})=>e.size||n.size&&this.budget.bytes<this.proxyBudget)}proxyReady(t,e,n=0){const{dirty:i,blocked:s,excluded:r,meshes:c}=this.proxyLevels[t];if(!e)return c>0&&!i.size&&!s.size&&!r.size;let o=!1;for(const f of e){if(i.has(f)||s.has(f)||r.has(f))return!1;const l=this.proxySlots.get(f);if(l&&n*l.error>.5)return!1;o||=!!l}return o}packRenderNode(t,e,n,i){const s=1<<n,[r,c,o]=e.map(p=>p*s);for(let p=-1;p<=s;p++)for(let h=-1;h<=s;h++)for(let x=-1;x<=s;x++){if(!t.isLeaf(r+x,c+h,o+p,0))return null;const y=Me(r+x,c+h,o+p);if(this.cpuKeys.has(y)||this.slots.get(y)?.tier.glass)return null}const f=Dt(t,...e,n,i.field,i.cellRows,this.signRows),l=(s-1)/2,a=Array.from({length:16*s},(p,h)=>2+Math.floor((h-l)/s)),d=new Int8Array(i.field.buffer,i.field.byteOffset,H);let m=0,u,g;for(let p=0;p<s;p++)for(let h=0;h<s;h++)for(let x=0;x<s;x++){const y=t.getChunk(r+x,c+h,o+p);if(!y)continue;const{sdf:b,rgb:C,mat:A,flat:M}=y,k=[t.getChunk(r+x+1,c+h,o+p)?.sdf,t.getChunk(r+x,c+h+1,o+p)?.sdf,t.getChunk(r+x,c+h,o+p+1)?.sdf];for(let w=0;w<b.length;w++){const S=b[w]<0;if(S){const U=C[w*3]|C[w*3+1]<<8|C[w*3+2]<<16,T=A[w*2]|A[w*2+1]<<8|(M?.[w]??0)<<16;if(u??=U,g??=T,U!==u||T!==g)return null}const B=a[16*x+(w&15)]+20*a[16*h+(w>>4&15)]+400*a[16*p+(w>>8)];let P=!1;for(let U=0;U<8;U++){const T=(U&1)+(U&2)*10+(U&4)*100;if(!!(i.field[B+T]&128)===S){P=!0;break}}if(!P)return null;const E=w&15,z=w>>4&15,R=w>>8;for(let U=0;U<3;U++){const T=U===0?E:U===1?z:R,I=1<<4*U,_=T<15?b[w+I]:k[U]?.[w-15*I]??127;if(_<0===S)continue;const j=b[w]/(b[w]-_);m=Math.max(m,Jt(d,(16*x+E-l+(U===0?j:0))/s,(16*h+z-l+(U===1?j:0))/s,(16*p+R-l+(U===2?j:0))/s,s))}}}return{...f,error:m}}updateProxies(t,e,n=4,i=1/0){if(!this.trackProxies||!this.hasProxyWork(t))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const s=this.tiers.map(a=>a.live.size),r=this.tiers.map(a=>a.indexCount),c=this.tiers.map(()=>[]);let o,f=0,l=0;for(let a=1;a<=Ie;a++){const{dirty:d,blocked:m}=this.proxyLevels[a];for(const[u,g]of d){if(f>=Math.min(n,4)||performance.now()>=i)break;f++,d.delete(u);const p=this.scan[l],h=this.packRenderNode(t,g,a,p);if(!h){this.proxyLevels[a].excluded.add(u);continue}const{vertexCount:x,edgeCount:y}=h;if(!y)continue;const b=y*6,C=Se(x,b);s[C]++,r[C]+=b;try{o=this.planGrowth(s,r,this.budget.limit-(l?(l+1)*(N+(this.colors?O:0)):0))}catch(A){if(!(A instanceof RangeError))throw A;s[C]--,r[C]-=b,m.set(u,g);continue}c[C].push({record:{key:u,coords:g,level:0,coarse:a,error:h.error,tier:this.tiers[C],tierIndex:C,vertexCount:x,indexCount:b},cache:p}),l++}}return l&&this.commitJobs(t,e,c,[],r,o),this.proxyBudget=this.budget.bytes,l}commitJobs(t,e,n,i,s,r,c){if(this.trimAfter=performance.now()+2e3,r?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const a of r)a.bytes&&this.growTier(e,a),this.compact&&!a.tier.glass&&this.growCompaction(a)}finally{this.device.popErrorScope().then(a=>{a&&(this.failure=a)},a=>{this.failure=a})}}for(const a of i){const{key:d,tier:m,slot:u,indexCount:g,coarse:p}=a;p?(this.proxySlots.delete(d),this.proxyLevels[p].meshes--):(this.slots.get(d)===a&&this.slots.delete(d),this.triangles-=g/3),m.live.delete(u),m.free.push(u),m.revision++,e.clearBuffer(m.buffers[2],u*V,V)}const o=n.map(a=>a.filter(d=>!d.exact)),f=o.reduce((a,d)=>a+Math.ceil(d.length/G),0);let l=0;for(const[a,d]of n.entries()){const m=this.tiers[a];m.indexCount=s[a],d.length&&m.revision++;for(const{record:p}of d){const{coarse:h,key:x}=p,y=h?this.proxySlots:this.slots,b=y.get(x),C=b?.slot??m.free.pop()??m.nextSlot++;p.slot=C,y.set(x,p),m.live.set(C,p),h?this.proxyLevels[h].meshes++:this.triangles+=(p.indexCount-(b?.indexCount??0))/3}const u=o[a];for(let p=0;p<u.length;p+=G)l+=this.dispatch(t,e,m,u,p,f>1,c,!r?.some(h=>h.tier===m&&h.bytes));const g=d.filter(p=>p.exact);for(let p=0;p<g.length;p+=G)this.uploadExactMeshes(e,m,g.slice(p,p+G))}return{batches:f,materialBytesUploaded:l}}compactVisible(t,e){const{visibleUpload:n,maxIndices:i,maxVertices:s,live:r,mergedDraw:c}=t;let o=0,f=0,l=0;for(const{slot:u}of e){const{indexCount:g,lastIndex:p}=r.get(u);n[l++]=u*(i/2),n[l++]=o,n[l++]=g&-2,g&1&&this.device.queue.writeBuffer(t.mergedIndices,(o+g-1)*4,new Uint32Array([u*s+p])),n[l++]=u*s,o+=g,f=Math.max(f,g)}const{queue:a}=this.device;if(this.mergedCommand[0]=o,a.writeBuffer(c,0,this.mergedCommand),!o)return!1;a.writeBuffer(t.visibleJobs,0,n,0,l);const d=this.device.createCommandEncoder(),m=d.beginComputePass({label:"Clay compact indices"});return m.setPipeline(this.compactIndices),m.setBindGroup(0,t.compactionBinding),m.dispatchWorkgroups(Math.ceil(f/128),e.length),m.end(),a.submit([d.finish()]),!0}stage(t){if(this.budget.bytes+t>this.budget.limit)throw new RangeError("GPU Clay staging budget exceeded");const e=this.device.createBuffer({size:t,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});return this.retired.push({buffers:[e],bytes:t}),this.budget.bytes+=t,e}uploadExactMeshes(t,e,n){const i=this.stage(n.reduce((f,{exact:l})=>f+yt(l,e,this.colors),0)),s=i.getMappedRange(),r=[];let c=0;function o(f,l,a){r.push([i,c,e.buffers[f],l*e.slotSizes[f],a]),c+=a}for(const{exact:f,record:{slot:l,vertexCount:a,indexCount:d}}of n){const{positions:m,normals:u,colors:g,roughMetal:p,flatness:h,translucency:x,indices:y}=f,b=new Float32Array(s,c,a*6);for(let C=0;C<a;C++)b.set(m.subarray(C*3,C*3+3),C*6),b.set(u.subarray(C*3,C*3+3),C*6+3);if(o(0,l,b.byteLength),new Uint16Array(s,c,d).set(y),o(1,l,ze(y.byteLength)),new Uint32Array(s,c,5).set([d,1,l*e.maxIndices,l*e.maxVertices,0]),o(2,l,V),this.colors){const C=e.glass?8:7,A=new Float32Array(s,c,a*C);for(let M=0;M<a;M++)A.set(g.subarray(M*3,M*3+3),M*C),A.set(p.subarray(M*2,M*2+2),M*C+3),A.set(h.subarray(M*2,M*2+2),M*C+5),e.glass&&(A[M*C+7]=x[M]);o(3,l,A.byteLength)}}i.unmap();for(const f of r)t.copyBufferToBuffer(...f)}stagePrefixes(t,e,n,i,s,r){let c=0;for(let u=i;u<i+s;u++)c+=xt(n[u].plan,e,this.colors);if((!c||!r)&&t.clearBuffer(this.scratch.lookup,0,s*4),!c)return[];const o=r?null:this.stage(c),f=r?new ArrayBuffer(c):o.getMappedRange(),l=[],a=[];let d=0;const m=(u,g,p,h)=>{h&&u.push([o,d,g,p,h]),d+=h};for(let u=0;u<s;u++){const{plan:g,record:p}=n[i+u];if(!g)continue;const{slot:h,indexCount:x,regularEdges:y}=p,{vertices:b,appearance:C,seeds:A,prefixCount:M,strip:k}=g;if(new Uint32Array(f,d,1)[0]=M,m(l,this.scratch.lookup,u*4,4),A.length){const w=new Uint32Array(f,d,pe);for(let S=0;S<A.length;S+=2)w[A[S]]=A[S+1];m(l,this.scratch.lookup,Fe+u*pe*4,pe*4)}if(new Float32Array(f,d,b.length).set(b),m(l,e.buffers[0],h*e.slotSizes[0],b.byteLength),this.colors){const w=e.glass?8:7,S=new Float32Array(f,d,M*w);for(let B=0;B<M;B++)S.set(C.subarray(B*8,B*8+w),B*w);m(l,e.buffers[3],h*e.slotSizes[3],S.byteLength)}k.length&&(new Uint16Array(f,d,k.length).set(k),m(a,e.buffers[1],h*e.slotSizes[1]+y*12,ze(k.byteLength)),new Uint32Array(f,d,1)[0]=x,m(a,e.buffers[2],h*V,4))}if(r){this.device.queue.writeBuffer(this.scratch.lookup,0,new Uint32Array(s));for(const[,u,g,p,h]of l)this.device.queue.writeBuffer(g,p,f,u,h)}else{o.unmap();for(const u of l)t.copyBufferToBuffer(...u)}return a}packJob(t,e,n,i,s,r,c,o,f){const{coords:l,level:a,coarse:d}=e,m=new Uint8Array(s,c,H),u=new Uint32Array(s,c+at,Z);n?(m.set(n.field),u.set(n.cellRows)):i?.masks?(Re(t,...l,a,m),u.set(i.cellRows)):Ge(t,...l,a,m,u,this.signRows);const g=new Uint32Array(s,c+je,4);if(g[3]=+!!i?.masks|(e.seams??0),i?.masks)new Uint32Array(s,c+lt,384).set(i.masks);else if(i)for(let x=0;x<i.seeds.length;x+=2){const y=i.seeds[x];u[Math.floor(y/17)]&=~(1<<y%17)}const p=d?1<<d:1,h=(p-1)/(2*p);if(new Float32Array(s,c+H,4).set([l[0]*16+h,l[1]*16+h,l[2]*16+h,t.levelVoxelSize(a)*p]),this.colors){const x=new Uint32Array(s,c+ct,ft),y=new Uint32Array(r,o*O,O/4);g[2]=o;let b;return d?b=qt(t,...l,d,u,y,g,x,e):(f||dt(t,...l,a),b=Oe(u,y,g,x,e,0,f,!0)||Oe(u,y,g,x,e,0,f)),e.hasFacetedVertices||=!!i?.faceted,!b}return!1}dispatch(t,e,n,i,s,r,c,o){const f=Math.min(G,i.length-s),l=f*N,a=this.jobUpload,d=this.materialUpload;let m=0;for(let y=0;y<f;y++){const{record:b,cache:C,plan:A,packed:M}=i[s+y],k=y*N;M?(new Uint8Array(a,k,N).set(new Uint8Array(M.field)),new Uint32Array(a,k+je,4)[2]=m,M.material&&new Uint8Array(d,m++*O,O).set(new Uint8Array(M.material))):this.packJob(t,b,C,A,a,d,k,m)&&m++;const{slot:w}=b;new Uint32Array(a,k+H+16,4).set([w*n.maxVertices,w*n.maxIndices,w,n.maxVertices])}const u=m*O,g=this.scratch;if(r){const y=this.stage(l+u),b=new Uint8Array(y.getMappedRange());b.set(new Uint8Array(a,0,l)),u&&b.set(new Uint8Array(d,0,u),l),y.unmap(),e.copyBufferToBuffer(y,0,g.jobs,0,l),u&&e.copyBufferToBuffer(y,l,g.materials,0,u)}else this.device.queue.writeBuffer(g.jobs,0,a,0,l),u&&this.device.queue.writeBuffer(g.materials,0,d,0,u);const p=o&&!r&&!i.some(y=>y.plan?.strip.length),h=this.stagePrefixes(e,n,i,s,f,p),x=e.beginComputePass({timestampWrites:c?.pair("compute")});x.setBindGroup(0,n.binding),x.setPipeline(n.glass?this.glassCells??=this.compileGlassCells():this.cells),x.dispatchWorkgroups(Math.ceil(pe/64),f),x.setPipeline(this.edges),x.dispatchWorkgroups(16**3/64,f),x.end();for(const y of h)e.copyBufferToBuffer(...y);return u}drawAll(t){for(const e of this.tiers){if(!e.live.size)continue;const[n,i,s]=e.buffers;t.setVertexBuffer(0,n),t.setIndexBuffer(i,"uint16");for(const[r,c]of e.live)c.coarse||t.drawIndexedIndirect(s,r*V)}}async read(t){const e=this.slots.get(t)??this.proxySlots.get(t);if(!e)return null;const{tier:n,slot:i,vertexCount:s,indexCount:r}=e,{device:c}=this,[o,f,l]=n.buffers,a=s*Be,d=ze(r*2),m=a+d,u=c.createBuffer({size:m+V,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const g=c.createCommandEncoder();g.copyBufferToBuffer(o,i*n.slotSizes[0],u,0,a),g.copyBufferToBuffer(f,i*n.slotSizes[1],u,a,d),g.copyBufferToBuffer(l,i*V,u,m,V),c.queue.submit([g.finish()]),await u.mapAsync(GPUMapMode.READ);const p=u.getMappedRange().slice(0),h=new Uint32Array(p,m,1)[0];return{vertices:new Float32Array(p,0,a/4),vertexStride:Be/4,indices:new Uint16Array(p,a,h)}}finally{u.destroy()}}async countTriangles(){const t=this.tiers.filter(s=>s.live.size).map(s=>({commands:s.buffers[2],slots:[...s.live.values()].filter(r=>!r.coarse).map(r=>r.slot)}));if(!t.length)return 0;const e=this.device,n=t.reduce((s,{commands:r})=>s+r.size,0),i=e.createBuffer({size:n,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const s=e.createCommandEncoder();let r=0;for(const{commands:f}of t)s.copyBufferToBuffer(f,0,i,r,f.size),r+=f.size;e.queue.submit([s.finish()]),await i.mapAsync(GPUMapMode.READ);const c=new Uint32Array(i.getMappedRange());let o=0;r=0;for(const{commands:f,slots:l}of t){for(const a of l)o+=c[(r+a*V)/4]/3;r+=f.size}return o}finally{i.destroy()}}afterSubmit(){if(!this.retired.length)return;const t=this.retired.splice(0),e=()=>this.release(t);this.device.queue.onSubmittedWorkDone().then(e,e)}release(t){for(const{buffers:e,bytes:n}of t){for(const i of e)i.destroy();this.budget.bytes-=n}}dispose(){const t=this.retired.splice(0);for(const e of this.tiers){e.buffers&&t.push({buffers:e.buffers,bytes:e.bytes});const n=[e.mergedIndices,e.mergedDraw,e.visibleJobs].filter(Boolean);n.length&&t.push({buffers:n,bytes:n.reduce((i,s)=>i+s.size,0)}),e.buffers=null,e.binding=null,e.mergedIndices=e.mergedDraw=e.visibleJobs=e.compactionBinding=e.visibleUpload=null,e.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:e,blocked:n,excluded:i}of this.proxyLevels)i.clear(),e.clear(),n.clear();this.triangles=0,this.scratch&&t.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:Le(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(t)}}const nt=new WeakMap,Yt="Clay WebGPU surface",Xt={destroy(){}};function it(v,[t,e,n],i,s=0){const r=s?(1-1/(1<<s))*.5:0;return v.min.set(t*xe+r-1,e*xe+r-1,n*xe+r-1).multiplyScalar(i),v.max.set((t+1)*xe+r,(e+1)*xe+r,(n+1)*xe+r).multiplyScalar(i),v}function rt(v,{buffers:[t,e,n,i],mergedIndices:s,mergedDraw:r},c){const o=c!==void 0,f=Be/4,l=(o?qe:De)/4,a=new He(new Float32Array(f*3),f),d=new He(new Float32Array(l*3),l),m=new Ct(o?new Uint16Array(3):new Uint32Array(3),1),u=new kt(new Uint32Array(5),1),g=[[a,t],[d,i],[m,o?e:s],[u,o?n:r]];for(const[h,x]of g)v.get(h).buffer=x;const p=new Mt;return p.setAttribute("position",new ge(a,3,0)),p.setAttribute("normal",new ge(a,3,3)),p.setAttribute("color",new ge(d,3,0)),p.setAttribute("aRoughMetal",new ge(d,2,3)),p.setAttribute("aFlatness",new ge(d,2,5)),o&&p.setAttribute("aTranslucency",new ge(d,1,7)),p.setIndex(m),p.setIndirect(u,o?c*V:0),p.boundingSphere=new At,{geometry:p,bindings:g}}class bt{static async create(t,e,n){const{device:i}=t;let s=nt.get(i);s||(s=Pe.compile(i,!0),nt.set(i,s));const r=new Pe(i,await s,!0,{...n,compact:!0});return new bt(t,e,r,n)}constructor(t,e,n,{lodEnabled:i=!0,lodPixelThreshold:s=2.6}={}){this.backend=t,this.device=t.device,this.material=e,this.surface=n,this.renderTiers=n.tiers.map(r=>({tier:r,slotBounds:new Map,glassMeshes:r.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=i,this.lodPixelThreshold=s,this.lodLevel=0,this.regions=[],this.cut=new Set,this.cutRevision=0,this.compactionRuns=0,this.clipMatrix=new Ye,this.inverseWorld=new Ye,this.fineBounds=new Ce,this.bufferSize=new wt,this.cameraPosition=new Xe,this.eyeTemp=new Xe,this.eyeFrusta=[new Ee,new Ee]}get mesh(){return this.renderTiers.find(t=>t.mesh?.visible)?.mesh??this.renderTiers.find(t=>t.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(t){this._previewKeys=t,this.cutFrame=void 0;for(const{glassMeshes:e}of this.renderTiers)if(e)for(const{key:n,mesh:i}of e.values())i.visible=!t?.has(n)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((t,e)=>t+e.renderedTriangles,0)}get hasCpuOverflow(){return this.surface.cpuKeys.size>0}setCpuChunk(t,e){e?this.surface.cpuKeys.add(t):this.surface.cpuKeys.delete(t)}get additiveCapacityReached(){return this.surface.additiveCapacityReached}get failure(){return this.surface.failure}async prewarm(t,e){await this.surface.prewarm(),this.volume=t,this.group=e,this.syncTiers()}*fineChunksInRegion(t){for(const{tier:e,slotBounds:n}of this.renderTiers)for(const[i,{box:s,coarse:r}]of n)!r&&t(s)&&(yield e.live.get(i))}*raycastChunks(t){for(const e of this.fineChunksInRegion(n=>t.intersectsBox(n)))this.previewKeys?.has(e.key)||(yield e)}needsPartition(t,e){return!Ve(t,...oe(e))}canDispatch(t,e){return Ve(t,...oe(e))}prepareJob(t,e,n){return this.surface.prepareJob(t,e,n)}prepareExactJob(t,e){return this.surface.prepareExactJob(t,e)}canPublishPrepared(t,e,n){const i=this.rootLift===void 0?0:t.rootLift-this.rootLift;return this.surface.canPublishPrepared(e,n,i)}update(t,e,{live:n=t,gpuCandidates:i,liveKeys:s,prepared:r}={}){const c=n.rootLift,o=this.rootLift===void 0?0:c-this.rootLift;if(this.volume=n,this.group=e,!o&&!t.dirtyChunks.size&&!t.dirtyColorChunks.size)return[];const{device:f}=this,l=f.createCommandEncoder(),{gpuKeys:a,changed:d}=this.surface.rebuild(t,l,void 0,i,o,s,r);return this.rootLift=c,d&&(f.queue.submit([l.finish()]),this.surface.afterSubmit()),(d||o)&&this.syncTiers(),a}hasLodWork(t){return this.lodEnabled&&this.surface.hasProxyWork(t)}updateProxies(t,e=4,n=1/0){if(t!==this.volume||!this.hasLodWork(t))return 0;const i=this.device.createCommandEncoder(),s=this.surface.updateProxies(t,i,e,performance.now()+n);return s&&(this.device.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers()),s}flushLodProxies(t){if(t!==this.volume)return 0;let e=0;for(;this.hasLodWork(t);)e+=this.updateProxies(t,G);return e}syncTiers(){this.cutFrame=void 0,this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const t of this.renderTiers){const{tier:e}=t;if(e.buffers){if(e.glass){this.hasGlass||=e.live.size>0,this.syncGlassTier(t);continue}(t.buffers!==e.buffers||t.mergedIndices!==e.mergedIndices)&&this.registerTier(t,this.group),t.mesh.visible=e.live.size>0,this.updateBounds(t,this.volume),t.mesh.visible||(t.renderedTriangles=0,this.compact(t,[]))}}}syncGlassTier({tier:t,glassMeshes:e,slotBounds:n}){for(const[i,s]of e){const r=t.live.get(i);(s.buffers!==t.buffers||!r||r.key!==s.key&&r!==s.record)&&(s.mesh.removeFromParent(),this.retireRegistration(s.registration),e.delete(i),n.delete(i))}for(const[i,s]of t.live){let r=e.get(i);if(!r){const l=rt(this.backend,t,i),a=new Ke(l.geometry,this.material.getGlassVariant());a.name="Clay WebGPU glass",a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.matrixWorldAutoUpdate=!1,a.matrixWorld=this.group.matrixWorld,a.raycast=()=>{},Tt(a),r={key:s.key,mesh:a,registration:l,buffers:t.buffers},e.set(i,r),this.group.add(a)}r.key=s.key,r.record=s;const{mesh:c}=r,{geometry:o}=c,f=it(o.boundingBox??=new Ce,s.coords,this.volume.levelVoxelSize(s.level));s.mixed&&f.expandByScalar(this.volume.voxelSize),s.skirtReach&&f.expandByScalar(s.skirtReach*this.volume.levelVoxelSize(s.level)),f.getBoundingSphere(o.boundingSphere),o.userData.hasFacetedVertices=s.hasFacetedVertices,c.visible=!this.previewKeys?.has(s.key),n.set(i,{box:f,coarse:0})}}registerTier(t,e){const{tier:n,registration:i}=t;t.mesh?.removeFromParent(),t.buffers=n.buffers,t.mergedIndices=n.mergedIndices,t.registration=rt(this.backend,n);const s=t.mesh=new Ke(t.registration.geometry,this.material);s.name=Yt,s.userData.clayTier=n.name,s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.matrixWorldAutoUpdate=!1,s.matrixWorld=e.matrixWorld,s.raycast=()=>{},s.onBeforeRender=(r,c,o)=>this.cull(t,o,r),e.add(s),i&&this.retireRegistration(i)}updateBounds({tier:t,registration:e,slotBounds:n},i){const{geometry:s}=e,r=(s.boundingBox??=new Ce).makeEmpty();let c=!1;for(const o of n.keys())t.live.has(o)||n.delete(o);for(const[o,{key:f,coords:l,level:a,coarse:d=0,mixed:m,skirtReach:u=0,hasFacetedVertices:g}]of t.live){c||=g===!0;const p=i.levelVoxelSize(a)*(1<<d);let h=n.get(o);if(h?.key!==f||h.size!==p||h.mixed!==m||h.skirtReach!==u){const x=it(h?.box??new Ce,l,p,d);m&&x.expandByScalar(i.voxelSize),u&&x.expandByScalar(u*p);const y=(x.min.x+x.max.x)*.5,b=(x.min.y+x.max.y)*.5,C=(x.min.z+x.max.z)*.5;n.set(o,h={key:f,size:p,coarse:d,mixed:m,skirtReach:u,box:x,cx:y,cy:b,cz:C,distSq:0})}r.union(h.box),d||this.fineBounds.union(h.box)}r.getBoundingSphere(s.boundingSphere),s.userData.hasFacetedVertices=c}buildRegions(){const{surface:t}=this,e=new Map,n=this.regionByKey,i=c=>{for(;c.parent;)c.parent=c.parent.parent??c.parent,c=c.parent;return c},s=[];for(const c of t.slots.values()){const o={record:c,keys:[[],[],[]]};s.push(o),t.visitRenderAncestors([...c.coords,c.level],(f,l,a)=>{o.keys[a].push(f);const d=e.get(f);if(!d)e.set(f,o);else{const m=i(d),u=i(o);m!==u&&(u.parent=m)}})}const r=new Map;this.regionByKey=new Map,this.regionByProxy=new Map;for(const c of s){const o=i(c),{record:f,keys:l}=c;let a=r.get(o);a||(a={keys:[new Set,new Set,new Set],bounds:new Ce,pinned:!1,level:n?.get(f.key)?.level??0},r.set(o,a)),this.regionByKey.set(f.key,a),a.keys[0].add(f.key),a.bounds.union(this.renderTiers[f.tierIndex].slotBounds.get(f.slot).box),a.pinned||=!!(f.level||f.mixed||f.tier.glass);for(let d=1;d<=2;d++)for(const m of l[d])a.keys[d].add(m),this.regionByProxy.set(m,a)}this.regions=[...r.values()],this.regionRevision=t.regionRevision}selectStereoCut(t,e,n){const{volume:i,surface:s}=this;this.regionRevision!==s.regionRevision&&this.buildRegions();const r=new Set,c=h=>s.visitRenderAncestors(oe(h),x=>r.add(this.regionByProxy.get(x)));for(const h of i.dirtyChunks)c(h);for(const h of i.dirtyColorChunks)c(h);for(const h of s.cpuKeys)c(h);if(this.previewKeys)for(const h of this.previewKeys)c(h);const o=e.elements,f=Math.hypot(o[0],o[1],o[2]),l=Math.hypot(o[4],o[5],o[6]),a=Math.hypot(o[8],o[9],o[10]),d=Math.max(f,l,a),m=Math.min(f,l,a),u=n?.getRenderTarget?.()?.viewport?.w??n?.getDrawingBufferSize?.(this.bufferSize).y;this.inverseWorld.copy(e).invert();const g=this.spareCut??new Set;g.clear(),this.lodLevel=0;for(const h of this.regions){const x=h.level;if(h.level=0,this.lodEnabled&&d&&!h.pinned&&!r.has(h)){let y=0;for(const b of t){this.eyeTemp.setFromMatrixPosition(b.matrixWorld).applyMatrix4(this.inverseWorld);const C=Math.max(.05,h.bounds.distanceToPoint(this.eyeTemp)*m),A=(b.viewport?.w??u)||2145,M=i.voxelSize*d*.5*A*Math.abs(b.projectionMatrix.elements[5]);y=Math.max(y,b.isOrthographicCamera?M:M/C)}for(let b=1;b<=2;b++){const C=y*(1<<b-1),A=this.lodPixelThreshold;if((x>=b?C>A+.8:C>=A)||!s.proxyReady(b,h.keys[b],y))break;h.level=b}}this.lodLevel=Math.max(this.lodLevel,h.level);for(const y of h.keys[h.level])(!h.level||s.proxySlots.has(y))&&g.add(y)}let p=g.size!==this.cut.size;if(!p){for(const h of g)if(!this.cut.has(h)){p=!0;break}}return p&&this.cutRevision++,this.spareCut=this.cut,this.cut=g,g}cull(t,e,n){const{mesh:i,slotBounds:s,visibleEntries:r}=t,c=e.isArrayCamera?e.cameras:[e],o=n?.info?.frame;(o==null||this.cutFrame!==o||this.cutCamera!==e||this.regionRevision!==this.surface.regionRevision)&&(this.selectStereoCut(c,i.matrixWorld,n),this.cutFrame=o,this.cutCamera=e),r.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<c.length;l++){const a=c[l];this.clipMatrix.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(i.matrixWorld),(this.eyeFrusta[l]??=new Ee).setFromProjectionMatrix(this.clipMatrix,a.coordinateSystem,a.reversedDepth),this.eyeTemp.setFromMatrixPosition(a.matrixWorld),this.cameraPosition.add(this.eyeTemp)}c.length>1&&this.cameraPosition.multiplyScalar(1/c.length);let f=0;for(const[l,a]of s)this.cut.has(a.key)&&!this.previewKeys?.has(a.key)&&c.some((d,m)=>this.eyeFrusta[m].intersectsBox(a.box))&&(this.eyeTemp.set(a.cx,a.cy,a.cz).applyMatrix4(i.matrixWorld),a.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),a.slot=l,r.push(a),f+=t.tier.live.get(l).indexCount);t.renderedTriangles=f/3,r.length>1&&r.sort((l,a)=>l.distSq-a.distSq||l.slot-a.slot),this.compact(t,r)}compact(t,e){const{tier:n,compactedSlots:i,compactedRevision:s}=t;if(!(t.cutRevision===this.cutRevision&&s===n.revision&&i.length===e.length&&e.every(({slot:r},c)=>r===i[c]))){this.surface.compactVisible(n,e)&&this.compactionRuns++,i.length=e.length;for(let r=0;r<e.length;r++)i[r]=e[r].slot;t.compactedRevision=n.revision,t.cutRevision=this.cutRevision}}retireRegistration(t){const e=()=>{for(const[n]of t.bindings)this.backend.get(n).buffer=Xt;t.geometry.dispose();for(const[n]of t.bindings)this.backend.delete(n)};this.device.queue.onSubmittedWorkDone().then(e,e)}dispose(){if(!this.surface)return;for(const n of this.renderTiers)if(n.mesh?.removeFromParent(),n.registration&&this.retireRegistration(n.registration),n.glassMeshes)for(const{mesh:i,registration:s}of n.glassMeshes.values())i.removeFromParent(),this.retireRegistration(s);const t=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>t.dispose(),()=>t.dispose())}}export{bt as GpuClayMesh};
