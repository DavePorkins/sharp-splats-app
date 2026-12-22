import{e as st,g as Ae,s as Lt,V as nt,dt as Ge,d as it,a3 as rt,a as _t,e4 as Gt,B as jt,a4 as be,a1 as Ft}from"./OrbitControls-D6f_Si5i.js";import{V as Ot,C as P,t as ee,ae as Vt,x as ie,bW as ot,r as Be,bX as Dt,w as at,bY as Nt,bZ as we,bN as Ce,b_ as Ue,b$ as qt,c0 as Wt,c1 as xt,D as je,o as ct,c2 as Ke,ak as Jt}from"./mr-tracking-CIjpuImJ.js";import"./i18n-DXb-L94P.js";const Yt=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
// the chunk of its lower endpoint. Negative-halo cells provide the same dual
// vertices to both owners without sharing mutable vertex slots.
const C: u32 = 8u;
const V: u32 = 729u;
const MAX_BATCH: u32 = 64u;
const UNIFORM_MATERIAL_FLAG: u32 = 1u << 25u;
override GLASS: bool = false;
const MAX_TRANSLUCENCY: f32 = 63.0;
struct Job {
  field: array<u32, 432>,
  origin: vec4f,
  // Vertex base, index base in uint16 elements, draw slot, vertex capacity.
  destination: vec4u,
  // Packed uniform pair, mixed-material slot, exact-edge flag and preview faces.
  uniformMaterial: vec4u,
  cellRows: array<u32, 81>,
  materialPresence: array<u32, 32>,
  edgeMasks: array<u32, 48>,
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
  let n = q.x + 12u * q.y + 144u * q.z;
  return f32(extractBits(bitcast<i32>(jobs[job].field[n / 4u]), (n % 4u) * 8u, 8u));
}

fn linear(p: vec3i) -> u32 {
  let q = vec3u(p + vec3i(1));
  return q.x + 9u * q.y + 81u * q.z;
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
    let voxel = s.x + 10u * s.y + 100u * s.z;
    var pair: vec2u;
    if (isUniform) {
      // Reconstruct the corner contribution so weighted f32 sums and the
      // small-weight fallback match the mixed-material path exactly.
      let present = (jobs[job].materialPresence[voxel / 32u] >> (voxel % 32u)) & 1u;
      pair = vec2u((uniformMat.x & 0xffffffu) | (present << 24u), uniformMat.y);
    } else {
      pair = materials[uniformMat.z * 1000u + voxel];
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
    if (p[axis] == 7) { offset[axis] = skirtReach(flags, axis, true); }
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
  return (jobs[job].cellRows[cell / 9u] & (1u << (cell % 9u))) != 0u;
}

@compute @workgroup_size(64)
fn cells(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= V || !prepareCell(id.y, id.x)) { return; }
  buildCell(id.y, id.x, xyz(id.x, 9u) - vec3i(1));
}

@compute @workgroup_size(64)
fn materialCells(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= V || !prepareCell(id.y, id.x)) { return; }
  let p = xyz(id.x, 9u) - vec3i(1);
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
        (jobs[job].edgeMasks[axis * 16u + id.x / 32u] & (1u << (id.x % 32u))) == 0u) { continue; }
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
    if (p[uAxis] == 7 && skirtReach(flags, uAxis, true) > 0) { emitSkirt(dst, b, c, inside); }
    if (p[vAxis] == 0 && skirtReach(flags, vAxis, false) > 0) { emitSkirt(dst, a, b, inside); }
    if (p[vAxis] == 7 && skirtReach(flags, vAxis, true) > 0) { emitSkirt(dst, c, d, inside); }
  }
}
`,j=64,ze=24,He=28,Ze=32,D=20,ft=16,q=P+4,K=q**2,Q=q**3,yt=2*(1+q+K),bt=P+2,vt=bt**3,Te=P+1,W=vt*8,N=Te**2,xe=Te**3,qe=Q+32,wt=qe+16,Ct=wt+N*4,kt=Math.ceil(vt/32),We=Math.ceil(Ce/32),$e=3*We,Mt=Ct+kt*4,X=Math.ceil((Mt+$e*4)/16)*16,Pe=w=>w+3&-4,Ee=1<<24,Xt=1<<25,Je=j*4,St=j*xe*4,Fe=w=>j*(X+(w?W:0))+Je+St,lt=160*1024**2,ut=new WeakMap,dt=je[0]|je[1]<<8|je[2]<<16,ht=ct[0]|ct[1]<<8,fe=new Array(27),ve=new Uint32Array(bt**2),Oe=2,Qe=[],Kt=(w,t,e,s)=>`lod${s}:${Be(w,t,e)}`,$=Object.freeze([Object.freeze({name:"small",maxVertices:192,maxIndices:1152}),Object.freeze({name:"medium",maxVertices:384,maxIndices:2304}),Object.freeze({name:"large",maxVertices:xe,maxIndices:Ce*3*6})]);function Re(w,t){return $.findIndex(e=>w<=e.maxVertices&&t<=e.maxIndices)}function Ye(w,t,e,s,i=0){return w.hasUniformMeshNeighborhood(t,e,s,i)}function At(w,t,e,s,i){let n=0;for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++)for(let o=-1;o<=1;o++)fe[n++]=w.getChunk(t+o,e+c,s+r,i)}function Bt(w){ve.fill(0);for(let t=0;t<9;t++)for(let e=0;e<9;e++){const s=w[t*9+e];if(!s)continue;const i=s|s<<1,n=t*10+e;ve[n]|=i,ve[n+1]|=i,ve[n+10]|=i,ve[n+11]|=i}return ve}function Ht(w){if(!fe.some(e=>e?.glass))return!1;const t=Bt(w);for(let e=0;e<10;e++)for(let s=0;s<10;s++){let i=t[e*10+s];const n=(e+7>>3)*9+(s+7>>3)*3,r=ee(0,s-1&7,e-1&7);for(;i;){const c=i&-i;i^=c;const o=31-Math.clz32(c);if(fe[n+(o+7>>3)]?.glass?.[r+(o-1&7)])return!0}}return!1}function Xe(w,t,e,s,i,n=0,r,c=!1){const o=Bt(w);let a=!0,l=!1,f=0,d=0,m=-1;const u=i?.tier?.glass;s.fill(0);for(let x=0;x<10;x++){const p=x+7>>3;for(let h=0;h<10;h++){const g=x*10+h;let y=o[g];if(!y)continue;const b=p*9+(h+7>>3)*3,C=(x-1&7)<<6|(h-1&7)<<3,M=g*10;let k=0;for(;y;){const S=y&-y,v=31-Math.clz32(S);y^=S;let A=0,R=0;const U=(M+v)*2;if(n)ss((v-1)*n,(h-1)*n,(x-1)*n,n,t,U),A=t[U],R=t[U+1];else{const I=b+(v+7>>3);let B=fe[I],E=C|v-1&7;if(!B&&r&&r.fineBlocks&1<<I){const T=r.fineSource[(x+1)*K+(h+1)*q+v+1];B=r.fineDonors[Math.floor(T/Ce)],E=T%Ce}if(B){const T=E*3,_=E*2,V=B.rgb[T]|B.rgb[T+1]<<8|B.rgb[T+2]<<16;R=B.mat[_]|B.mat[_+1]<<8|(B.flat?.[E]??0)<<16,(u||r)&&B.glass&&(R|=B.glass[E]<<24);const F=B.sdf[E]<0||V!==dt||R!==ht;A=V|(F?Ee:0)}else if(r&&r.coarse[I]){const{sampler:T,origin:_,step:V,sample:F,coarse:le}=r,G=_[0]+(v-1)*V,te=_[1]+(h-1)*V,L=_[2]+(x-1)*V,O=le[I],H=O.ratio/V,se=G*H,J=te*H,ue=L*H,ke=Math.floor(se),de=Math.floor(J),he=Math.floor(ue),re=ke&7,Ie=de&7,pe=he&7,Me=se-ke,me=J-de,ge=ue-he,ce=!(Me||me||ge),Se=re<7&&Ie<7&&pe<7;if((Se||ce)&&O.defaultAppearance)O.chunk&&$t(O.chunk.sdf,ee(re,Ie,pe),Me,me,ge)&&(A=dt|Ee,R=ht);else if(T.sampleGridSurfaceColorMat(G,te,L,F,Se?O.chunk:void 0),F.airWeight<1-1e-8){const{rgb:Z,mat:ne,smoothLock:oe,facetedLock:ae}=F;A=Ee|Math.round(Z[0])|Math.round(Z[1])<<8|Math.round(Z[2])<<16,R=Math.round(ne[0])|Math.round(ne[1])<<8|xt(oe,ae,1)<<16|Math.round(F.glass)<<24}}c||(t[U]=A,t[U+1]=R)}const z=R>>>16&255;if(r&&R>>>24&&(r.hasGlass=!0),z>=2&&(l=!0),!!a&&(m<0?m=z:z!==m&&(a=!1),A&Ee&&(f?(A!==f||R!==d)&&(a=!1):(f=A,d=R),k|=S),c&&!a))return!1}if(a&&k){const S=M>>>5,v=M&31;s[S]|=k<<v,v>22&&(s[S+1]|=k>>>32-v)}}}return e[0]=a?f|Xt:0,e[1]=a?d|Math.max(0,m)<<16:0,i&&(i.hasFacetedVertices=l),a}function Le(w,t,e,s,i,n){At(w,t,e,s,i);const r=new Uint16Array(n.buffer,n.byteOffset,Q/2);r.fill(32639);for(let c=-2;c<10;c++)for(let o=-2;o<10;o++){const a=(c+2)*72+(o+2)*6,l=((c>>3)+1)*9+((o>>3)+1)*3,f=ee(0,o&7,c&7),d=fe[l]?.sdf;d&&(r[a]=d[f+6]&255|(d[f+7]&255)<<8);const m=fe[l+1]?.sdf;m&&n.set(m.subarray(f,f+8),a*2+2);const u=fe[l+2]?.sdf;u&&(r[a+5]=u[f]&255|(u[f+1]&255)<<8)}}function Ve(w){return Math.imul(w>>>7&16843009,16909320)>>>24}function Y(w){return w-=w>>>1&1431655765,w=(w&858993459)+(w>>>2&858993459),Math.imul(w+(w>>>4)&252645135,16843009)>>>24}function De(w,t,e,s,i=0,n=new Uint8Array(Q),r=new Uint32Array(N),c=new Uint32Array(N)){return Le(w,t,e,s,i,n),et(n,r,c)}function Zt(w,t,e,s,i,n,r){const c=1<<i,o=t*P,a=e*P,l=s*P,f=new Array(i);for(let d=-1;d<=1;d++)for(let m=-1;m<=1;m++)for(let u=-1;u<=1;u++){const x=(d+1)*9+(m+1)*3+u+1;if(x===13||fe[x])continue;const p=t+u,h=e+m,g=s+d,y=1/c,b=w.leafLevelAtGrid(p*8*y,h*8*y,g*8*y);if(b===i)continue;const C=1+Math.min(7,Math.max(0,i-b)),M=[u,m,d];for(let L=0;L<3;L++){const O=M[L];if(!O)continue;const H=L*2+ +(O>0),se=1+H*4,J=r.seams>>>se&15;r.faces|=1<<H,C>J&&(r.seams+=C-J<<se)}const k=i-b,S=k>0?1/(1<<k):0,v=S?w.getChunk(Math.floor(p*S),Math.floor(h*S),Math.floor(g*S),b):void 0;if(S){let L=!v;v&&(L=r.appearance.get(v),L===void 0&&(L=qt(v),r.appearance.set(v,L))),r.coarse[x]={chunk:v,ratio:S,defaultAppearance:L}}const A=u<0?-2:u*8,R=u>0?10:(u+1)*8,U=m<0?-2:m*8,z=m>0?10:(m+1)*8,I=d<0?-2:d*8,B=d>0?10:(d+1)*8;if(!S){r.fineBlocks|=1<<x,Et(w,n,r,i,o,a,l,p*8-o,h*8-a,g*8-l,8,A,U,I,R,z,B);continue}const E=o*S,T=a*S,_=l*S,V=Math.floor(E)-2,F=Math.floor(T)-2,le=Math.floor(_)-2,G=f[b]??=new Map,te=1<<b;for(let L=I;L<B;L++){const O=_+L*S,H=Math.floor(O),se=H&7,J=O-H;for(let ue=U;ue<z;ue++){const ke=T+ue*S,de=Math.floor(ke),he=de&7,re=ke-de,Ie=(L+2)*K+(ue+2)*q+2;for(let pe=A;pe<R;pe++){const Me=E+pe*S,me=Math.floor(Me),ge=me&7,ce=Me-me,Se=ee(ge,he,se);let Z;if(!(ce||re||J))Z=(v?.sdf[Se]??127)/S;else if((ge<7||!ce)&&(he<7||!re)&&(se<7||!J))Z=v?Qt(v.sdf,Se,ce,re,J)/S:127;else{Z=0;for(let ne=0;ne<=+(J>0);ne++)for(let oe=0;oe<=+(re>0);oe++)for(let ae=0;ae<=+(ce>0);ae++){const It=ee(ge+ae,he+oe,se+ne);let ye;if((ge+ae|he+oe|se+ne)<8)ye=v?.sdf[It]??127;else{const tt=me+ae-V+(de+oe-F)*q+(H+ne-le)*K;ye=G.get(tt),ye===void 0&&(ye=w.gridCornerSdf(me+ae,de+oe,H+ne,b)*te,G.set(tt,ye))}Z+=ye*((ae?ce:1-ce)*(oe?re:1-re)*(ne?J:1-J))}Z/=S}n[Ie+pe]=Math.max(-127,Math.min(Z<0?-1:127,Math.round(Z)))}}}}}function Et(w,t,e,s,i,n,r,c,o,a,l,f,d,m,u,x,p){const h=Math.max(c,f),g=Math.max(o,d),y=Math.max(a,m),b=Math.min(c+l,u),C=Math.min(o+l,x),M=Math.min(a+l,p);if(h>=b||g>=C||y>=M)return;const k=e.step;if(l>1&&w.isBranch((i+c)/l,(n+o)/l,(r+a)/l,s)){const U=l/2;for(let z=0;z<8;z++)Et(w,t,e,s+1,i,n,r,c+(z&1)*U,o+(z>>1&1)*U,a+(z>>2)*U,U,h,g,y,b,C,M);return}const S=l>1?s:w.leafLevelAtGrid((i+c)*k,(n+o)*k,(r+a)*k),v=(1<<S)*k,A=w.getChunk(Math.floor((i+c)*v/8),Math.floor((n+o)*v/8),Math.floor((r+a)*v/8),S),R=A?e.fineDonors.push(A)-1:0;for(let U=y;U<M;U++)for(let z=g;z<C;z++){let I=(U+2)*K+(z+2)*q+h+2;const B=ee(0,(n+z)*v&7,(r+U)*v&7);for(let E=h;E<b;E++,I++){const T=B|(i+E)*v&7,_=(A?.sdf[T]??127)/v;t[I]=_<0?Math.min(-1,Math.round(_)):Math.round(_),e.fineSource[I]=R*Ce+T}}}function $t(w,t,e,s,i){let n=0;for(let r=0;r<=+(i>0);r++)for(let c=0;c<=+(s>0);c++){const o=(c?s:1-s)*(r?i:1-i),a=t+c*P+r*Ke;w[a]<0&&(n+=o*(1-e)),e&&w[a+1]<0&&(n+=o*e)}return n>1e-8}function Qt(w,t,e,s,i){let n=0;for(let r=0;r<=+(i>0);r++)for(let c=0;c<=+(s>0);c++){const o=(c?s:1-s)*(r?i:1-i),a=t+c*P+r*Ke;n+=w[a]*((1-e)*o),e&&(n+=w[a+1]*(e*o))}return n}function Rt(w,t,e,s,i,n){const r=i+2;for(let c=-1;c<=i;c++)for(let o=-1;o<=i;o++)for(let a=-1;a<=i;a++){const l=w.getChunk(t*i+a,e*i+o,s*i+c);n?l&&n(l.sdf,a,o,c):Qe[a+1+r*(o+1+r*(c+1))]=l}}function es(w,t,e,s,i,n=new Uint8Array(Q),r=new Uint32Array(N),c=new Uint32Array(N)){const o=1<<i,a=o-1,l=P/o;return n.fill(Math.round(127/o)),Rt(w,t,e,s,o,(f,d,m,u)=>{const x=d*l,p=m*l,h=u*l,g=Math.max(x,-2),y=Math.min(x+l,10);for(let b=Math.max(h,-2);b<Math.min(h+l,10);b++)for(let C=Math.max(p,-2);C<Math.min(p+l,10);C++){const M=(b+2)*K+(C+2)*q+2;let k=ee((g-x)*o,(C-p)*o,(b-h)*o);const S=a*P,v=a*Ke;for(let A=g;A<y;A++,k+=o){const R=f[k]+f[k+a]+f[k+S]+f[k+S+a]+f[k+v]+f[k+v+a]+f[k+v+S]+f[k+v+S+a],U=Math.round(R/(8*o));n[M+A]=R<0?Math.min(-1,U):U}}}),et(n,r,c)}function ts(w,t,e,s,i,n,r,c,o,a){const l=1<<i;Rt(w,t,e,s,l);const f=Xe(n,r,c,o,a,l);return Qe.length=0,f}function ss(w,t,e,s,i,n){const r=s+2,c=Qe[Math.floor(w/8)+1+r*(Math.floor(t/8)+1+r*(Math.floor(e/8)+1))];let o=0,a=0,l=0,f=0,d=0,m=0,u=0,x=0;if(c){const{sdf:p,rgb:h,mat:g,flat:y}=c,b=ee(w&7,t&7,e&7),C=s-1;for(let M=0;M<8;M++){const k=b+C*ee(M&1,M>>1&1,M>>2);if(p[k]>=0)continue;o++,a+=h[k*3],l+=h[k*3+1],f+=h[k*3+2],d+=g[k*2],m+=g[k*2+1];const S=y?.[k]??0;u+=+(S===1),x+=+(S>=2)}}i[n]=o?Ee|Math.round(a/o)|Math.round(l/o)<<8|Math.round(f/o)<<16:0,i[n+1]=o?Math.round(d/o)|Math.round(m/o)<<8|xt(u,x,o)<<16:0}function Ut({field:w,cellRows:t}){for(let e=0;e<t.length;e++){let s=t[e];for(;s;){const i=s&-s;s^=i;const n=(1+Math.floor(e/9))*K+(1+e%9)*q+1+(31-Math.clz32(i));let r=0;for(let c=0;c<8;c++)w[n+(c&1)+(c&2)*6+(c&4)*36]&128&&(r|=1<<c);if(Wt[r])return!0}}return!1}function et(w,t,e,s){t.fill(0);const i=new Uint32Array(w.buffer,w.byteOffset,Q/4);let n=0,r=511;for(let u=0;u<9;u++)for(let x=0;x<9;x++){const p=(u+2)*36+(x+2)*3,h=(Ve(i[p])>>>2|Ve(i[p+1])<<2|Ve(i[p+2])<<6)&511;e[u*9+x]=h,n|=h,r&=h}if(!n||r===511)return{vertexCount:0,edgeCount:0};const c=s?.faces??0,o=c&1|(c&2)<<6;let a=0,l=0;for(let u=0;u<8;u++)for(let x=0;x<8;x++){const p=u*9+x,h=e[p],g=(h^h>>>1)&255,y=(h^e[p+1])&255,b=(h^e[p+9])&255;a+=Y(g)+Y(y)+Y(b),c&&(l+=Y(y&o)+Y(b&o),(x===0&&c&4||x===7&&c&8)&&(l+=Y(g)+Y(b)),(u===0&&c&16||u===7&&c&32)&&(l+=Y(g)+Y(y)));const C=g<<1,M=y|y<<1,k=b|b<<1;t[p]|=C,t[p+1]|=C|M,t[p+9]|=C|k,t[p+10]|=C|M|k}let f=0,d=0;const m=o&1|(o&128)<<1;for(let u=0;u<N;u++){const x=t[u];if(f+=Y(x),!l||!x)continue;const p=u%9,h=u/9|0,g=p===0&&c&4||p===8&&c&8||h===0&&c&16||h===8&&c&32;d+=Y(g?x:x&m)}return s&&Object.assign(s,{skirtVertices:d,skirtEdges:l}),{vertexCount:f,edgeCount:a}}function ns(w,t,e,s){if(!e?.indexCount||Re(e.vertexCount,e.indexCount)<0||e.strip.length%3||e.strip.some(o=>o>=e.prefixCount)||e.indexCount!==e.regularEdges*6+e.strip.length||e.vertexCount!==e.prefixCount+e.activeCells||e.vertices.length!==e.prefixCount*6||e.appearance.length!==e.prefixCount*8||e.masks.length!==$e||e.cellRows.length!==N||e.seeds.length%2)return!1;Le(w,t[0],t[1],t[2],t[3]??0,s.field);const{field:i,cellRows:n}=s;n.fill(0);let r=0,c=0;for(let o=0;o<e.masks.length;o++){const a=Math.floor(o/We),l=a===0?1:a===1?q:K,f=a===0?Te:a===1?N:1,d=a===0?N:a===1?1:Te;let m=e.masks[o];for(;m;){const u=o%We*32+31-Math.clz32(m&-m);m&=m-1;const x=u&we,p=u>>Ue&we,h=u>>2*Ue,g=x+q*p+K*h+yt;if(!((i[g]^i[g+l])&128))return!1;const y=x+Te*(p+1)+N*(h+1)+1;for(let b=0;b<4;b++){const C=y-(b&1?f:0)-(b&2?d:0);n[Math.floor(C/9)]|=1<<C%9}r++}}for(let o=0;o<e.seeds.length;o+=2){const a=e.seeds[o],l=Math.floor(a/9),f=1<<a%9;if(!(n[l]&f)||e.seeds[o+1]>=e.prefixCount)return!1;n[l]&=~f}for(let o=0;o<N;o++){if(n[o]!==e.cellRows[o])return!1;c+=Y(n[o])}return r!==e.regularEdges||c!==e.activeCells?!1:!t[3]||!Ut(s)}function zt(w,t,e){return w?4+(w.seeds.length?xe*4:0)+w.vertices.byteLength+(e?w.prefixCount*t.slotSizes[3]/t.maxVertices:0)+(w.strip.length?Pe(w.strip.byteLength)+4:0):0}function Tt(w,t,e){return w.vertexCount*(ze+(e?t.glass?Ze:He:0))+Pe(w.indices.byteLength)+D}function Ne({exact:w,plan:t,record:e,packed:s},i,n){return w?Tt(w,e.tier,n):zt(t,e.tier,n)+(i?X+(s?s.material?.byteLength??0:n?W:0):0)}function is(w,t,e,s,i){const n=Math.floor(t),r=Math.floor(e),c=Math.floor(s);t-=n,e-=r,s-=c;const o=n+r*q+c*K+yt;let a=0,l=0,f=0,d=0;for(let u=0;u<8;u++){const x=w[o+(u&1)+(u>>1&1)*q+(u>>2)*K],p=u&1?t:1-t,h=u&2?e:1-e,g=u&4?s:1-s;a+=x*p*h*g,l+=x*(u&1?1:-1)*h*g,f+=x*p*(u&2?1:-1)*g,d+=x*p*h*(u&4?1:-1)}const m=Math.sqrt(l*l+f*f+d*d);return m?i*Math.abs(a)/m:1/0}class _e{static async create(t,e={}){const s=e.materials===!0;return new _e(t,await this.compile(t,s),s,e)}static async compile(t,e){const s=t.createShaderModule({code:Yt}),i=(await s.getCompilationInfo()).messages.filter(g=>g.type==="error");if(i.length)throw new Error(i.map(({lineNum:g,message:y})=>[g,y].join(" ")).join(`
`));const n=t.createBindGroupLayout({entries:Array.from({length:e?7:5},(g,y)=>({binding:y,visibility:GPUShaderStage.COMPUTE,buffer:{type:y===0||y===5?"read-only-storage":"storage"}}))}),r=t.createPipelineLayout({bindGroupLayouts:[n]}),c=t.createBindGroupLayout({entries:[3,7,8].map(g=>({binding:g,visibility:GPUShaderStage.COMPUTE,buffer:{type:g===7?"read-only-storage":"storage"}}))}),o=t.createPipelineLayout({bindGroupLayouts:[c]}),a=(g,y)=>t.createComputePipelineAsync({layout:y,compute:{module:s,entryPoint:g}}),[l,f,d]=await Promise.all([a(e?"materialCells":"cells",r),a("edges",r),a("compactIndices",o)]),m={layout:r,compute:{module:s,entryPoint:"materialCells",constants:{GLASS:1}}};let u,x;return{layout:n,cells:l,edges:f,compactLayout:c,compactIndices:d,compileGlassCells:()=>u??=t.createComputePipeline(m),prewarmGlassCells:()=>u??(x??=t.createComputePipelineAsync(m).then(g=>u??=g).finally(()=>{x=null}))}}constructor(t,e,s,i={}){this.device=t,Object.assign(this,e),this.colors=s,this.compact=i.compact===!0;const n=ut.get(t),r=i.budgetBytes??n?.limit??lt;if(!Number.isSafeInteger(r)||r<0||r>lt||n?.bytes>0&&n.limit!==r)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=n??{bytes:0,limit:r},this.budget.limit=r,ut.set(t,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||i.lodEnabled===!0,this.proxyLevels=Array.from({length:Oe+1},()=>({dirty:new Map,blocked:new Map,excluded:new Set,meshes:0})),this.proxyBudget=1/0,this.spillToCpu=i.spillToCpu===!0,this.cpuKeys=new Set,this.regionRevision=0,this.tiers=(s&&this.compact?[...$,...$]:$).map((c,o)=>({...c,glass:o>=$.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[c.maxVertices*ze,c.maxIndices*2,D,...s?[c.maxVertices*(o>=$.length?Ze:He)]:[]]})),this.scan=Array.from({length:j+1},()=>({field:new Uint8Array(Q),cellRows:new Uint32Array(N)})),this.signRows=new Uint32Array(N),this.fineSource=new Uint32Array(Q),this.defaultAppearance=new Map,this.jobUpload=new ArrayBuffer(j*X),this.materialUpload=s?new ArrayBuffer(j*W):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}get additiveCapacityReached(){if(this.cpuKeys.size)return!0;const t=this.tiers.map(s=>0),e=t.slice();for(const[s,i]of this.tiers.entries()){if(!i.live.size)continue;const n=Math.min(8,Math.max(1,Math.ceil(i.live.size/16)));t[s]=i.live.size+n,e[s]=i.indexCount+Math.ceil(i.indexCount/i.live.size)*n}try{return this.planGrowth(t,e,this.budget.limit*.8),!1}catch(s){if(!(s instanceof RangeError))throw s;return!0}}planGrowth(t,e,s=this.budget.limit){const i=[];let n=this.scratch?0:Fe(this.colors);const{maxBufferSize:r,maxStorageBufferBindingSize:c}=this.device.limits,o=Math.min(r,c);for(const[a,l]of this.tiers.entries()){if(!t[a])continue;const f=Math.max(l.capacity,t[a]),d=f>l.capacity?l.slotSizes.map(g=>g*f):[],m=d.reduce((g,y)=>g+y,0),u=this.compact&&!l.glass,x=u&&e[a]*4>(l.mergedIndices?.size??0)?4*e[a]:0,p=u&&f>l.capacity?f*ft:0,h=u&&!l.mergedDraw?D:0;if(!(!m&&!x)){if(x>o||p>o||d.some(g=>g>o))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");i.push({tier:l,capacity:f,sizes:d,bytes:m,indexBytes:x,jobBytes:p,drawBytes:h}),n+=m+x+p+h}}if(this.budget.bytes+n>s)throw new RangeError("GPU Clay mesh byte budget exceeded");return i}createScratch(){const t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,e=i=>this.device.createBuffer({size:i,usage:t});this.scratch={jobs:e(j*X),lookup:e(Je+St),materials:this.colors?e(j*W):null};const s=Fe(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(t,{tier:e,capacity:s,sizes:i,bytes:n}){const r=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,c=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],o=i.map((g,y)=>this.device.createBuffer({size:g,usage:r|c[y]})),[a,l,f,d]=o,{jobs:m,lookup:u,materials:x}=this.scratch,p=[m,u,a,l,f,...this.colors?[x,d]:[]],h=this.device.createBindGroup({layout:this.layout,entries:p.map((g,y)=>({binding:y,resource:{buffer:g}}))});if(e.buffers){for(const[g,y]of e.buffers.entries())t.copyBufferToBuffer(y,0,o[g],0,y.size);this.retired.push({buffers:e.buffers,bytes:e.bytes})}this.allocatedBytes+=n-(e.bytes??0),this.budget.bytes+=n,Object.assign(e,{capacity:s,buffers:o,binding:h,bytes:n})}growCompaction({tier:t,indexBytes:e,jobBytes:s,drawBytes:i}){const n=(r,c,o)=>{if(!c)return;const a=t[r];t[r]=this.device.createBuffer({label:`Clay ${t.name} ${r}`,size:c,usage:o}),this.allocatedBytes+=c-(a?.size??0),this.budget.bytes+=c,a&&this.retired.push({buffers:[a],bytes:a.size})};n("mergedIndices",e,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),n("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),n("mergedDraw",i,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(t.visibleUpload=new Uint32Array(s/4)),t.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,t.buffers[1]],[7,t.visibleJobs],[8,t.mergedIndices]].map(([r,c])=>({binding:r,resource:{buffer:c}}))})}idleTrimDue(t=performance.now()){return t>=this.trimAfter&&this.tiers.some(e=>e.capacity>=4*Math.max(1,e.live.size))}trimIdleTiers(t=performance.now()){if(!this.idleTrimDue(t))return 0;this.trimAfter=t+2e3;const{device:e}=this;for(const s of this.tiers){if(s.capacity<4*Math.max(1,s.live.size))continue;const i=Math.max(1,s.live.size),n=s.slotSizes.map(u=>u*i),r=n.reduce((u,x)=>u+x,0),c=this.compact&&!s.glass,o=c?4*2**Math.ceil(Math.log2(Math.max(1,s.indexCount))):0,a=c?i*ft:0;if(this.budget.bytes+r+o+a>this.budget.limit)continue;const l=e.createCommandEncoder(),f=s.buffers,d={...s,buffers:null,bytes:0};this.growTier(l,{tier:d,capacity:i,sizes:n,bytes:r}),c&&this.growCompaction({tier:d,indexBytes:o,jobBytes:a});const m=new Map;for(const[u,x]of s.live){const p=m.size;for(const[h,g]of s.slotSizes.entries())h!==2&&l.copyBufferToBuffer(f[h],u*g,d.buffers[h],p*g,g);e.queue.writeBuffer(d.buffers[2],p*D,new Uint32Array([x.indexCount,1,p*s.maxIndices,p*s.maxVertices,0])),m.set(p,x)}e.queue.submit([l.finish()]),this.retired.push({buffers:f,bytes:s.bytes}),this.allocatedBytes-=s.bytes;for(const[u,x]of m)x.slot=u;return Object.assign(s,d,{live:m,nextSlot:m.size,free:[],revision:s.revision+1}),this.afterSubmit(),1}return 0}async prewarm(){if(this.scratch)return;const{device:t,tiers:e}=this,s=$.length,i=!!e[s];i&&(this.glassCells=await this.prewarmGlassCells());const n=[8,2,0],r=e.map((g,y)=>n[y%$.length]),c=e.map((g,y)=>g.maxIndices*r[y]),o=this.planGrowth(r,c,this.budget.limit-(i?2*(X+W):0)),a=new Ot,l=a.ensureChunk(0,0,0);for(let g=2;g<P-2;g++)for(let y=2;y<P-2;y++)for(let b=2;b<P-2;b++)l.sdf[ee(b,y,g)]=Math.round((Math.hypot(b-4,y-4,g-4)-2.25)*16);const{vertexCount:f,edgeCount:d}=De(a,0,0,0),m={key:l.key,coords:[0,0,0],level:0,tier:e[0],tierIndex:0,vertexCount:f,indexCount:d*6},u=e.map(()=>[]);u[0].push({record:m});const x=[m];if(i){const g=a.ensureChunk(2,0,0);g.sdf.set(l.sdf),g.setGlass(ee(4,4,4),Vt);const y={...m,key:g.key,coords:[2,0,0],tier:e[s],tierIndex:s};u[s].push({record:y}),x.push(y)}const p=t.createCommandEncoder();this.commitJobs(a,p,u,[],u.map(g=>g[0]?.record.indexCount??0),o),t.queue.submit([p.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(m.tier,[m]);for(const g of u)g.length=0;const h=t.createCommandEncoder();if(this.commitJobs(a,h,u,x,e.map(()=>0)),t.queue.submit([h.finish()]),this.compact&&this.compactVisible(m.tier,[]),this.compact&&a.splitChunk(0,0,0))for(const[g,y]of a.chunks){if(!y.level||!a.canOwnSurface(...ie(g)))continue;const b=ot(a,...ie(g));b&&this.prepareJob(a,g,{plan:b})}}rebaseSlots(t,e){const s=[...this.slots.values()];this.slots.clear(),this.cpuKeys=new Set([...this.cpuKeys].flatMap(i=>{const[n,r,c,o=0]=ie(i);return o+t<0?[]:[Be(n,r,c,o+t)]}));for(const i of s){const n=i.level+t;if(n<0){e.push(i);continue}i.level=n,i.key=Be(...i.coords,n),this.slots.set(i.key,i)}for(const i of this.proxySlots.values())e.push(i);for(const{dirty:i,blocked:n,excluded:r}of this.proxyLevels)i.clear(),n.clear(),r.clear()}scanJob(t,e,s,i,n){const[r,c,o,a=0]=ie(e),l=n?.get(e)==="preview";let f,d=0,m=0,u,x=!1;if(n&&!n.get(e)||!t.isLeaf(r,c,o,a))x=!0;else if((!i||i.has(e))&&(n||Ye(t,r,c,o,a))){if(x=!0,!this.colors&&!t.dirtyChunks.has(e))return{accepted:x,skip:!0};if(l||t.chunks.has(e)||(a===0?t.canMeshUniformAirChunk(r,c,o):t.getChunk(r+1,c,o,a)||t.getChunk(r,c+1,o,a)||t.getChunk(r,c,o+1,a))){if(l){const C=new Dt(t,r,c,o,a,!1);Le(t,r,c,o,a,s.field);const M=1/(1<<a);f={sampler:C,step:M,origin:[r*P*M,c*P*M,o*P*M],sample:{rgb:[0,0,0],mat:[0,0]},coarse:new Array(27),faces:0,seams:0,fineBlocks:0,fineDonors:[null],fineSource:this.fineSource,appearance:this.defaultAppearance},Zt(C,r,c,o,a,s.field,f),{vertexCount:d,edgeCount:m}=et(s.field,s.cellRows,this.signRows,f)}else({vertexCount:d,edgeCount:m}=De(t,r,c,o,a,s.field,s.cellRows,this.signRows));if(!l&&a&&m&&Ut(s)){if(this.compact&&!n&&!i)return this.prepareExactJob(e,at(t,r,c,o,a));if(x=!1,n)return{accepted:x,skip:!0};t.dirtyChunks.add(e),m=0}else!l&&m&&(u=Nt(t,r,c,o,a,s.cellRows))}}else if(!i||i.has(e)){const b=[r,c,o,a],C=i?i.get(e):ot(t,...b);if(ns(t,b,C,s))u=C,d=u.vertexCount,m=u.regularEdges,x=!0,t.recordMeshReads(e,u.reads,!1);else{if(this.compact&&!i)return this.prepareExactJob(e,at(t,...b));this.slots.has(e)&&t.dirtyChunks.add(e)}}let p=m*6+(u?.strip.length??0),h=0;f?.skirtEdges&&Re(d+f.skirtVertices,p+f.skirtEdges*6)>=0&&(d+=f.skirtVertices,p+=f.skirtEdges*6,h=f.seams);const g=!l&&p&&this.colors&&this.compact&&(u?.glass||Ht(s.cellRows)),y=p?Re(d,p)+(g?$.length:0):-1;return{accepted:x,plan:u,record:{key:e,coords:[r,c,o],level:a,tier:this.tiers[y],tierIndex:y,vertexCount:d,indexCount:p,regularEdges:m,prefixCount:u?.prefixCount??0,mixed:!!u?.masks,lastIndex:u?.strip.at(-1),seams:h,skirtReach:h?1.25:0},previewMaterial:f}}prepareExactJob(t,e){const[s,i,n,r=0]=ie(t),c=e?.vertexCount??0,o=e?.indices.length??0,a=o?Re(c,o):-1,l=a<0?-1:a+(this.colors&&this.compact&&e.translucency?$.length:0);return{accepted:!e||a>=0,exact:e,record:{key:t,coords:[s,i,n],level:r,tier:this.tiers[l],tierIndex:l,vertexCount:c,indexCount:o,regularEdges:0,prefixCount:0,lastIndex:e?.indices.at(-1),mixed:!0,exact:!0,hasFacetedVertices:e?.flatness.some((f,d)=>d&1&&f>0)}}}prepareJob(t,e,{plan:s,liveKeys:i,transientIndex:n}={}){const r=this.scan[0];n||this.defaultAppearance.clear();const{previewMaterial:c,...o}=this.scanJob(t,e,r,i?void 0:new Map([[e,s]]),i);if(!o.record?.tier)return o;let a;n!==void 0&&(this.livePackets??=[],a=this.livePackets[n]??={field:new ArrayBuffer(X),material:this.colors?new ArrayBuffer(W):null},new Uint8Array(a.field).fill(0));const l=a?.field??new ArrayBuffer(X),f=a?.material??this.materialUpload,d=this.packJob(t,o.record,r,o.plan,l,f,0,0,c);return c?.hasGlass&&this.compact&&(o.record.tierIndex+=$.length,o.record.tier=this.tiers[o.record.tierIndex]),o.packed={field:l,material:d?a?f:f.slice(0,W):null},o}canPublishPrepared(t,e,s){if(!e.size)return!0;const i=this.tiers.map(l=>l.live.size),n=this.tiers.map(l=>l.indexCount);for(const l of t){let f=l;if(s){const[m,u,x,p=0]=ie(l);if(p<s)continue;f=Be(m,u,x,p-s)}const d=this.slots.get(f);d&&(i[d.tierIndex]--,n[d.tierIndex]-=d.indexCount)}const r=new Set;let c=0;for(const{record:l,exact:f}of e.values())l.tier&&(f||(r.add(l.tierIndex),c++),i[l.tierIndex]++,n[l.tierIndex]+=l.indexCount);const o=c>j||r.size>1;let a=0;for(const l of e.values())l.record.tier&&(a+=Ne(l,o,this.colors));if(!c&&!a)return!0;try{return this.planGrowth(i,n,this.budget.limit-a),!0}catch(l){if(!(l instanceof RangeError))throw l;return!1}}rebuild(t,e,s,i,n=0,r,c,o){const a=this.tiers.map(v=>v.live.size),l=this.tiers.map(v=>v.indexCount),f=r??(t.dirtyColorChunks.size?new Set([...t.dirtyChunks,...t.dirtyColorChunks]):t.dirtyChunks),d=[];if(n&&this.rebaseSlots(n,d),this.trackProxies){const v=o?.size?new Set([...f.keys(),...o]):f.keys();this.invalidateProxies(v,d,!!n)}for(const{tierIndex:v,indexCount:A}of d)a[v]--,l[v]-=A;const m=new Set,u=this.tiers.map(()=>[]);let x=0,p=0;const h=new Set;for(const v of r?r.keys():f){const A=this.slots.get(v),R=this.scan[Math.min(x,j)],U=c?.get(v)??(r?.get(v)==="preview"?this.prepareJob(t,v,{liveKeys:r}):this.scanJob(t,v,R,i,r));if(U.accepted&&m.add(v),U.skip)continue;const{record:z}=U,{tier:I,tierIndex:B,indexCount:E}=z;A&&A.tier!==I&&(d.push(A),a[A.tierIndex]--,l[A.tierIndex]-=A.indexCount),I&&(A?.tier!==I&&a[B]++,l[B]+=E-(A?.tier===I?A.indexCount:0),U.exact||(p++,h.add(B)),u[B].push({...U,cache:x<j?R:null}),x++)}const g=p>j||h.size>1,y=u.reduce((v,A)=>A.reduce((R,U)=>R+Ne(U,g,this.colors),v),0),b=v=>this.planGrowth(a,l,this.budget.limit-v);let C,M=!1;if(x)try{C=b(y)}catch(v){if(!(v instanceof RangeError)||!this.proxySlots.size&&!this.spillToCpu&&!r)throw v;const A=new Set(d);for(const R of this.proxySlots.values()){if(A.has(R))continue;d.push(R),a[R.tierIndex]--,l[R.tierIndex]-=R.indexCount;const{dirty:U,blocked:z}=this.proxyLevels[R.coarse];U.delete(R.key),z.set(R.key,R.coords),M=!0}try{C=b(y)}catch(R){if(!(R instanceof RangeError)||!this.spillToCpu&&!r)throw R;const U=new Set;if(r){for(const B of u)for(const{record:E}of B){const T=this.slots.get(E.key);T&&T.tier!==E.tier&&U.add(T)}for(let B=d.length-1;B>=0;B--)U.has(d[B])&&d.splice(B,1)}for(const[B,E]of this.tiers.entries())a[B]=E.live.size,l[B]=E.indexCount;for(const{tierIndex:B,indexCount:E}of d)a[B]--,l[B]-=E;let z=0,I=0;for(const[B,E]of u.entries()){const T=this.tiers[B];let _=0;for(const V of E){const{key:F,indexCount:le}=V.record,G=this.slots.get(F),te=G?.tier===T,L=U.has(G);L&&(a[G.tierIndex]--,l[G.tierIndex]-=G.indexCount),a[B]+=+!te,l[B]+=le-(te?G.indexCount:0);try{const O=Ne(V,g,this.colors);b(I+O),I+=O,z++,E[_++]=V,L&&d.push(G)}catch(O){if(!(O instanceof RangeError))throw O;r?(a[B]-=+!te,l[B]-=le-(te?G.indexCount:0),L&&(a[G.tierIndex]++,l[G.tierIndex]+=G.indexCount)):(a[B]--,l[B]-=le,te&&d.push(G)),m.delete(F),this.cpuKeys.add(F),t.dirtyChunks.add(F)}}E.length=_}C=z?b(I):void 0}}const k=this.commitJobs(t,e,u,d,l,C,s);M&&(this.proxyBudget=this.budget.bytes);for(const v of m)this.cpuKeys.delete(v),t.dirtyChunks.delete(v),t.clearDirtyColor(v);const S=u.reduce((v,A)=>v+A.length,0);return{updates:S,changed:S>0||d.length>0,...k,bytes:S*X+k.materialBytesUploaded,gpuKeys:[...m]}}invalidateProxies(t,e,s){this.regionRevision++;const i=!s&&this.proxySlots.size?new Set:null;for(const n of t)this.visitRenderAncestors(ie(n),(r,c,o)=>{const{dirty:a,blocked:l,excluded:f}=this.proxyLevels[o];l.delete(r),f.delete(r),a.set(r,c),i&&this.proxySlots.has(r)&&i.add(r)});if(i)for(const n of i)e.push(this.proxySlots.get(n))}visitRenderAncestors([t,e,s,i=0],n){const r=1<<i,c=Math.floor(t/r),o=Math.floor(e/r),a=Math.floor(s/r);for(let l=1;l<=Oe;l++){const f=1<<l,d=2*f/P,m=Math.floor((c-d)/f),u=Math.floor((c+1+d)/f),x=Math.floor((o-d)/f),p=Math.floor((o+1+d)/f),h=Math.floor((a-d)/f),g=Math.floor((a+1+d)/f);for(let y=h;y<=g;y++)for(let b=x;b<=p;b++)for(let C=m;C<=u;C++){const M=Kt(C,b,y,l);n(M,[C,b,y],l)}}}retryBlockedProxies(){for(const{dirty:t,blocked:e}of this.proxyLevels){for(const[s,i]of e)t.set(s,i);e.clear()}}hasProxyWork(t){return t.strokeActive||t.dirtyChunks.size||t.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:e,blocked:s})=>e.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(t,e,s=0){const{dirty:i,blocked:n,excluded:r,meshes:c}=this.proxyLevels[t];if(!e)return c>0&&!i.size&&!n.size&&!r.size;let o=!1;for(const a of e){if(i.has(a)||n.has(a)||r.has(a))return!1;const l=this.proxySlots.get(a);if(l&&s*l.error>.5)return!1;o||=!!l}return o}packRenderNode(t,e,s,i){const n=1<<s,[r,c,o]=e.map(p=>p*n);for(let p=-1;p<=n;p++)for(let h=-1;h<=n;h++)for(let g=-1;g<=n;g++){if(!t.isLeaf(r+g,c+h,o+p,0))return null;const y=Be(r+g,c+h,o+p);if(this.cpuKeys.has(y)||this.slots.get(y)?.tier.glass)return null}const a=es(t,...e,s,i.field,i.cellRows,this.signRows),l=(n-1)/2,f=Array.from({length:P*n},(p,h)=>2+Math.floor((h-l)/n)),d=new Int8Array(i.field.buffer,i.field.byteOffset,Q);let m=0,u,x;for(let p=0;p<n;p++)for(let h=0;h<n;h++)for(let g=0;g<n;g++){const y=t.getChunk(r+g,c+h,o+p);if(!y)continue;const{sdf:b,rgb:C,mat:M,flat:k}=y,S=[t.getChunk(r+g+1,c+h,o+p)?.sdf,t.getChunk(r+g,c+h+1,o+p)?.sdf,t.getChunk(r+g,c+h,o+p+1)?.sdf];for(let v=0;v<b.length;v++){const A=b[v]<0;if(A){const E=C[v*3]|C[v*3+1]<<8|C[v*3+2]<<16,T=M[v*2]|M[v*2+1]<<8|(k?.[v]??0)<<16;if(u??=E,x??=T,E!==u||T!==x)return null}const R=f[8*g+(v&7)]+12*f[8*h+(v>>3&7)]+144*f[8*p+(v>>6)];let U=!1;for(let E=0;E<8;E++){const T=(E&1)+(E>>1&1)*q+(E>>2)*K;if(!!(i.field[R+T]&128)===A){U=!0;break}}if(!U)return null;const z=v&we,I=v>>Ue&we,B=v>>2*Ue;for(let E=0;E<3;E++){const T=E===0?z:E===1?I:B,_=1<<Ue*E,V=T<we?b[v+_]:S[E]?.[v-we*_]??127;if(V<0===A)continue;const F=b[v]/(b[v]-V);m=Math.max(m,is(d,(8*g+z-l+(E===0?F:0))/n,(8*h+I-l+(E===1?F:0))/n,(8*p+B-l+(E===2?F:0))/n,n))}}}return{...a,error:m}}updateProxies(t,e,s=4,i=1/0){if(!this.trackProxies||!this.hasProxyWork(t))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const n=this.tiers.map(f=>f.live.size),r=this.tiers.map(f=>f.indexCount),c=this.tiers.map(()=>[]);let o,a=0,l=0;for(let f=1;f<=Oe;f++){const{dirty:d,blocked:m}=this.proxyLevels[f];for(const[u,x]of d){if(a>=Math.min(s,4)||performance.now()>=i)break;a++,d.delete(u);const p=this.scan[l],h=this.packRenderNode(t,x,f,p);if(!h){this.proxyLevels[f].excluded.add(u);continue}const{vertexCount:g,edgeCount:y}=h;if(!y)continue;const b=y*6,C=Re(g,b);n[C]++,r[C]+=b;try{o=this.planGrowth(n,r,this.budget.limit-(l?(l+1)*(X+(this.colors?W:0)):0))}catch(M){if(!(M instanceof RangeError))throw M;n[C]--,r[C]-=b,m.set(u,x);continue}c[C].push({record:{key:u,coords:x,level:0,coarse:f,error:h.error,tier:this.tiers[C],tierIndex:C,vertexCount:g,indexCount:b},cache:p}),l++}}return l&&this.commitJobs(t,e,c,[],r,o),this.proxyBudget=this.budget.bytes,l}commitJobs(t,e,s,i,n,r,c){if(this.trimAfter=performance.now()+2e3,r?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const f of r)f.bytes&&this.growTier(e,f),this.compact&&!f.tier.glass&&this.growCompaction(f)}finally{this.device.popErrorScope().then(f=>{f&&(this.failure=f)},f=>{this.failure=f})}}for(const f of i){const{key:d,tier:m,slot:u,indexCount:x,coarse:p}=f;p?(this.proxySlots.delete(d),this.proxyLevels[p].meshes--):(this.slots.get(d)===f&&this.slots.delete(d),this.triangles-=x/3),m.live.delete(u),m.free.push(u),m.revision++,e.clearBuffer(m.buffers[2],u*D,D)}const o=s.map(f=>f.filter(d=>!d.exact)),a=o.reduce((f,d)=>f+Math.ceil(d.length/j),0);let l=0;for(const[f,d]of s.entries()){const m=this.tiers[f];m.indexCount=n[f],d.length&&m.revision++;for(const{record:p}of d){const{coarse:h,key:g}=p,y=h?this.proxySlots:this.slots,b=y.get(g),C=b?.slot??m.free.pop()??m.nextSlot++;p.slot=C,y.set(g,p),m.live.set(C,p),h?this.proxyLevels[h].meshes++:this.triangles+=(p.indexCount-(b?.indexCount??0))/3}const u=o[f];for(let p=0;p<u.length;p+=j)l+=this.dispatch(t,e,m,u,p,a>1,c,!r?.some(h=>h.tier===m&&h.bytes));const x=d.filter(p=>p.exact);for(let p=0;p<x.length;p+=j)this.uploadExactMeshes(e,m,x.slice(p,p+j))}return{batches:a,materialBytesUploaded:l}}compactVisible(t,e){const{visibleUpload:s,maxIndices:i,maxVertices:n,live:r,mergedDraw:c}=t;let o=0,a=0,l=0;for(const{slot:u}of e){const{indexCount:x,lastIndex:p}=r.get(u);s[l++]=u*(i/2),s[l++]=o,s[l++]=x&-2,x&1&&this.device.queue.writeBuffer(t.mergedIndices,(o+x-1)*4,new Uint32Array([u*n+p])),s[l++]=u*n,o+=x,a=Math.max(a,x)}const{queue:f}=this.device;if(this.mergedCommand[0]=o,f.writeBuffer(c,0,this.mergedCommand),!o)return!1;f.writeBuffer(t.visibleJobs,0,s,0,l);const d=this.device.createCommandEncoder(),m=d.beginComputePass({label:"Clay compact indices"});return m.setPipeline(this.compactIndices),m.setBindGroup(0,t.compactionBinding),m.dispatchWorkgroups(Math.ceil(a/128),e.length),m.end(),f.submit([d.finish()]),!0}stage(t){if(this.budget.bytes+t>this.budget.limit)throw new RangeError("GPU Clay staging budget exceeded");const e=this.device.createBuffer({size:t,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});return this.retired.push({buffers:[e],bytes:t}),this.budget.bytes+=t,e}uploadExactMeshes(t,e,s){const i=this.stage(s.reduce((a,{exact:l})=>a+Tt(l,e,this.colors),0)),n=i.getMappedRange(),r=[];let c=0;function o(a,l,f){r.push([i,c,e.buffers[a],l*e.slotSizes[a],f]),c+=f}for(const{exact:a,record:{slot:l,vertexCount:f,indexCount:d}}of s){const{positions:m,normals:u,colors:x,roughMetal:p,flatness:h,translucency:g,indices:y}=a,b=new Float32Array(n,c,f*6);for(let C=0;C<f;C++)b.set(m.subarray(C*3,C*3+3),C*6),b.set(u.subarray(C*3,C*3+3),C*6+3);if(o(0,l,b.byteLength),new Uint16Array(n,c,d).set(y),o(1,l,Pe(y.byteLength)),new Uint32Array(n,c,5).set([d,1,l*e.maxIndices,l*e.maxVertices,0]),o(2,l,D),this.colors){const C=e.glass?8:7,M=new Float32Array(n,c,f*C);for(let k=0;k<f;k++)M.set(x.subarray(k*3,k*3+3),k*C),M.set(p.subarray(k*2,k*2+2),k*C+3),M.set(h.subarray(k*2,k*2+2),k*C+5),e.glass&&(M[k*C+7]=g[k]);o(3,l,M.byteLength)}}i.unmap();for(const a of r)t.copyBufferToBuffer(...a)}stagePrefixes(t,e,s,i,n,r){let c=0;for(let u=i;u<i+n;u++)c+=zt(s[u].plan,e,this.colors);if((!c||!r)&&t.clearBuffer(this.scratch.lookup,0,n*4),!c)return[];const o=r?null:this.stage(c),a=r?new ArrayBuffer(c):o.getMappedRange(),l=[],f=[];let d=0;const m=(u,x,p,h)=>{h&&u.push([o,d,x,p,h]),d+=h};for(let u=0;u<n;u++){const{plan:x,record:p}=s[i+u];if(!x)continue;const{slot:h,indexCount:g,regularEdges:y}=p,{vertices:b,appearance:C,seeds:M,prefixCount:k,strip:S}=x;if(new Uint32Array(a,d,1)[0]=k,m(l,this.scratch.lookup,u*4,4),M.length){const v=new Uint32Array(a,d,xe);for(let A=0;A<M.length;A+=2)v[M[A]]=M[A+1];m(l,this.scratch.lookup,Je+u*xe*4,xe*4)}if(new Float32Array(a,d,b.length).set(b),m(l,e.buffers[0],h*e.slotSizes[0],b.byteLength),this.colors){const v=e.glass?8:7,A=new Float32Array(a,d,k*v);for(let R=0;R<k;R++)A.set(C.subarray(R*8,R*8+v),R*v);m(l,e.buffers[3],h*e.slotSizes[3],A.byteLength)}S.length&&(new Uint16Array(a,d,S.length).set(S),m(f,e.buffers[1],h*e.slotSizes[1]+y*6*Uint16Array.BYTES_PER_ELEMENT,Pe(S.byteLength)),new Uint32Array(a,d,1)[0]=g,m(f,e.buffers[2],h*D,4))}if(r){this.device.queue.writeBuffer(this.scratch.lookup,0,new Uint32Array(n));for(const[,u,x,p,h]of l)this.device.queue.writeBuffer(x,p,a,u,h)}else{o.unmap();for(const u of l)t.copyBufferToBuffer(...u)}return f}packJob(t,e,s,i,n,r,c,o,a){const{coords:l,level:f,coarse:d}=e,m=new Uint8Array(n,c,Q),u=new Uint32Array(n,c+wt,N);s?(m.set(s.field),u.set(s.cellRows)):i?.masks?(Le(t,...l,f,m),u.set(i.cellRows)):De(t,...l,f,m,u,this.signRows);const x=new Uint32Array(n,c+qe,4);if(x[3]=+!!i?.masks|(e.seams??0),i?.masks)new Uint32Array(n,c+Mt,$e).set(i.masks);else if(i)for(let g=0;g<i.seeds.length;g+=2){const y=i.seeds[g];u[Math.floor(y/9)]&=~(1<<y%9)}const p=d?1<<d:1,h=(p-1)/(2*p);if(new Float32Array(n,c+Q,4).set([l[0]*P+h,l[1]*P+h,l[2]*P+h,t.levelVoxelSize(f)*p]),this.colors){const g=new Uint32Array(n,c+Ct,kt),y=new Uint32Array(r,o*W,W/4);x[2]=o;let b;return d?b=ts(t,...l,d,u,y,x,g,e):(a||At(t,...l,f),b=Xe(u,y,x,g,e,0,a,!0)||Xe(u,y,x,g,e,0,a)),e.hasFacetedVertices||=!!i?.faceted,!b}return!1}dispatch(t,e,s,i,n,r,c,o){const a=Math.min(j,i.length-n),l=a*X,f=this.jobUpload,d=this.materialUpload;let m=0;for(let y=0;y<a;y++){const{record:b,cache:C,plan:M,packed:k}=i[n+y],S=y*X;k?(new Uint8Array(f,S,X).set(new Uint8Array(k.field)),new Uint32Array(f,S+qe,4)[2]=m,k.material&&new Uint8Array(d,m++*W,W).set(new Uint8Array(k.material))):this.packJob(t,b,C,M,f,d,S,m)&&m++;const{slot:v}=b;new Uint32Array(f,S+Q+16,4).set([v*s.maxVertices,v*s.maxIndices,v,s.maxVertices])}const u=m*W,x=this.scratch;if(r){const y=this.stage(l+u),b=new Uint8Array(y.getMappedRange());b.set(new Uint8Array(f,0,l)),u&&b.set(new Uint8Array(d,0,u),l),y.unmap(),e.copyBufferToBuffer(y,0,x.jobs,0,l),u&&e.copyBufferToBuffer(y,l,x.materials,0,u)}else this.device.queue.writeBuffer(x.jobs,0,f,0,l),u&&this.device.queue.writeBuffer(x.materials,0,d,0,u);const p=o&&!r&&!i.some(y=>y.plan?.strip.length),h=this.stagePrefixes(e,s,i,n,a,p),g=e.beginComputePass({timestampWrites:c?.pair("compute")});g.setBindGroup(0,s.binding),g.setPipeline(s.glass?this.glassCells??=this.compileGlassCells():this.cells),g.dispatchWorkgroups(Math.ceil(xe/64),a),g.setPipeline(this.edges),g.dispatchWorkgroups(Math.ceil(Ce/64),a),g.end();for(const y of h)e.copyBufferToBuffer(...y);return u}drawAll(t){for(const e of this.tiers){if(!e.live.size)continue;const[s,i,n]=e.buffers;t.setVertexBuffer(0,s),t.setIndexBuffer(i,"uint16");for(const[r,c]of e.live)c.coarse||t.drawIndexedIndirect(n,r*D)}}async read(t){const e=this.slots.get(t)??this.proxySlots.get(t);if(!e)return null;const{tier:s,slot:i,vertexCount:n,indexCount:r}=e,{device:c}=this,[o,a,l]=s.buffers,f=n*ze,d=Pe(r*2),m=f+d,u=c.createBuffer({size:m+D,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const x=c.createCommandEncoder();x.copyBufferToBuffer(o,i*s.slotSizes[0],u,0,f),x.copyBufferToBuffer(a,i*s.slotSizes[1],u,f,d),x.copyBufferToBuffer(l,i*D,u,m,D),c.queue.submit([x.finish()]),await u.mapAsync(GPUMapMode.READ);const p=u.getMappedRange().slice(0),h=new Uint32Array(p,m,1)[0];return{vertices:new Float32Array(p,0,f/4),vertexStride:ze/4,indices:new Uint16Array(p,f,h)}}finally{u.destroy()}}async countTriangles(){const t=this.tiers.filter(n=>n.live.size).map(n=>({commands:n.buffers[2],slots:[...n.live.values()].filter(r=>!r.coarse).map(r=>r.slot)}));if(!t.length)return 0;const e=this.device,s=t.reduce((n,{commands:r})=>n+r.size,0),i=e.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const n=e.createCommandEncoder();let r=0;for(const{commands:a}of t)n.copyBufferToBuffer(a,0,i,r,a.size),r+=a.size;e.queue.submit([n.finish()]),await i.mapAsync(GPUMapMode.READ);const c=new Uint32Array(i.getMappedRange());let o=0;r=0;for(const{commands:a,slots:l}of t){for(const f of l)o+=c[(r+f*D)/4]/3;r+=a.size}return o}finally{i.destroy()}}afterSubmit(){if(!this.retired.length)return;const t=this.retired.splice(0),e=()=>this.release(t);this.device.queue.onSubmittedWorkDone().then(e,e)}release(t){for(const{buffers:e,bytes:s}of t){for(const i of e)i.destroy();this.budget.bytes-=s}}dispose(){const t=this.retired.splice(0);for(const e of this.tiers){e.buffers&&t.push({buffers:e.buffers,bytes:e.bytes});const s=[e.mergedIndices,e.mergedDraw,e.visibleJobs].filter(Boolean);s.length&&t.push({buffers:s,bytes:s.reduce((i,n)=>i+n.size,0)}),e.buffers=null,e.binding=null,e.mergedIndices=e.mergedDraw=e.visibleJobs=e.compactionBinding=e.visibleUpload=null,e.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:e,blocked:s,excluded:i}of this.proxyLevels)i.clear(),e.clear(),s.clear();this.triangles=0,this.scratch&&t.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:Fe(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(t)}}const pt=new WeakMap,rs="Clay WebGPU surface",os={destroy(){}};function mt(w,[t,e,s],i,n=0){const r=n?(1-1/(1<<n))*.5:0;return w.min.set(t*P+r-1,e*P+r-1,s*P+r-1).multiplyScalar(i),w.max.set((t+1)*P+r,(e+1)*P+r,(s+1)*P+r).multiplyScalar(i),w}function gt(w,{buffers:[t,e,s,i],mergedIndices:n,mergedDraw:r},c){const o=c!==void 0,a=ze/4,l=(o?Ze:He)/4,f=new rt(new Float32Array(a*3),a),d=new rt(new Float32Array(l*3),l),m=new _t(o?new Uint16Array(3):new Uint32Array(3),1),u=new Gt(new Uint32Array(5),1),x=[[f,t],[d,i],[m,o?e:n],[u,o?s:r]];for(const[h,g]of x)w.get(h).buffer=g;const p=new jt;return p.setAttribute("position",new be(f,3,0)),p.setAttribute("normal",new be(f,3,3)),p.setAttribute("color",new be(d,3,0)),p.setAttribute("aRoughMetal",new be(d,2,3)),p.setAttribute("aFlatness",new be(d,2,5)),o&&p.setAttribute("aTranslucency",new be(d,1,7)),p.setIndex(m),p.setIndirect(u,o?c*D:0),p.boundingSphere=new Ft,{geometry:p,bindings:x}}class Pt{static async create(t,e,s){const{device:i}=t;let n=pt.get(i);n||(n=_e.compile(i,!0),pt.set(i,n));const r=new _e(i,await n,!0,{...s,compact:!0});return new Pt(t,e,r,s)}constructor(t,e,s,{lodEnabled:i=!0,lodPixelThreshold:n=2.6}={}){this.backend=t,this.device=t.device,this.material=e,this.surface=s,this.renderTiers=s.tiers.map(r=>({tier:r,slotBounds:new Map,glassMeshes:r.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=i,this.lodPixelThreshold=n,this.lodLevel=0,this.regions=[],this.cut=new Set,this.cutRevision=0,this.compactionRuns=0,this.clipMatrix=new st,this.inverseWorld=new st,this.fineBounds=new Ae,this.bufferSize=new Lt,this.cameraPosition=new nt,this.eyeTemp=new nt,this.eyeFrusta=[new Ge,new Ge]}get mesh(){return this.renderTiers.find(t=>t.mesh?.visible)?.mesh??this.renderTiers.find(t=>t.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(t){this._previewKeys=t,this.cutFrame=void 0;for(const{glassMeshes:e}of this.renderTiers)if(e)for(const{key:s,mesh:i}of e.values())i.visible=!t?.has(s)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((t,e)=>t+e.renderedTriangles,0)}get hasCpuOverflow(){return this.surface.cpuKeys.size>0}setCpuChunk(t,e){e?this.surface.cpuKeys.add(t):this.surface.cpuKeys.delete(t)}get additiveCapacityReached(){return this.surface.additiveCapacityReached}get failure(){return this.surface.failure}async prewarm(t,e){await this.surface.prewarm(),this.volume=t,this.group=e,this.syncTiers()}*fineChunksInRegion(t){for(const{tier:e,slotBounds:s}of this.renderTiers)for(const[i,{box:n,coarse:r}]of s)!r&&t(n)&&(yield e.live.get(i))}*raycastChunks(t){for(const e of this.fineChunksInRegion(s=>t.intersectsBox(s)))this.previewKeys?.has(e.key)||(yield e)}needsPartition(t,e){return!Ye(t,...ie(e))}canDispatch(t,e){return Ye(t,...ie(e))}prepareJob(t,e,s){return this.surface.prepareJob(t,e,s)}prepareExactJob(t,e){return this.surface.prepareExactJob(t,e)}canPublishPrepared(t,e,s){const i=this.rootLift===void 0?0:t.rootLift-this.rootLift;return this.surface.canPublishPrepared(e,s,i)}update(t,e,{live:s=t,gpuCandidates:i,liveKeys:n,prepared:r}={}){const c=s.rootLift,o=this.rootLift===void 0?0:c-this.rootLift,l=this.volume!==s||this.proxyTopologyRevision!==s.meshTopologyRevision?s.meshTopologyRoots:void 0;if(this.volume=s,this.group=e,!o&&!l?.size&&!t.dirtyChunks.size&&!t.dirtyColorChunks.size)return[];const{device:f}=this,d=f.createCommandEncoder(),{gpuKeys:m,changed:u}=this.surface.rebuild(t,d,void 0,i,o,n,r,l);return this.proxyTopologyRevision=s.meshTopologyRevision,this.rootLift=c,u&&(f.queue.submit([d.finish()]),this.surface.afterSubmit()),(u||o)&&this.syncTiers(),m}hasLodWork(t){return this.lodEnabled&&this.surface.hasProxyWork(t)}updateProxies(t,e=4,s=1/0){if(t!==this.volume||!this.hasLodWork(t))return 0;const i=this.device.createCommandEncoder(),n=this.surface.updateProxies(t,i,e,performance.now()+s);return n&&(this.device.queue.submit([i.finish()]),this.surface.afterSubmit(),this.syncTiers()),n}flushLodProxies(t){if(t!==this.volume)return 0;let e=0;for(;this.hasLodWork(t);)e+=this.updateProxies(t,j);return e}syncTiers(){this.cutFrame=void 0,this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const t of this.renderTiers){const{tier:e}=t;if(e.buffers){if(e.glass){this.hasGlass||=e.live.size>0,this.syncGlassTier(t);continue}(t.buffers!==e.buffers||t.mergedIndices!==e.mergedIndices)&&this.registerTier(t,this.group),t.mesh.visible=e.live.size>0,this.updateBounds(t,this.volume),t.mesh.visible||(t.renderedTriangles=0,this.compact(t,[]))}}}syncGlassTier({tier:t,glassMeshes:e,slotBounds:s}){for(const[i,n]of e){const r=t.live.get(i);(n.buffers!==t.buffers||!r||r.key!==n.key&&r!==n.record)&&(n.mesh.removeFromParent(),this.retireRegistration(n.registration),e.delete(i),s.delete(i))}for(const[i,n]of t.live){let r=e.get(i);if(!r){const l=gt(this.backend,t,i),f=new it(l.geometry,this.material.getGlassVariant());f.name="Clay WebGPU glass",f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.matrixWorldAutoUpdate=!1,f.matrixWorld=this.group.matrixWorld,f.raycast=()=>{},Jt(f),r={key:n.key,mesh:f,registration:l,buffers:t.buffers},e.set(i,r),this.group.add(f)}r.key=n.key,r.record=n;const{mesh:c}=r,{geometry:o}=c,a=mt(o.boundingBox??=new Ae,n.coords,this.volume.levelVoxelSize(n.level));n.mixed&&a.expandByScalar(this.volume.voxelSize),n.skirtReach&&a.expandByScalar(n.skirtReach*this.volume.levelVoxelSize(n.level)),a.getBoundingSphere(o.boundingSphere),o.userData.hasFacetedVertices=n.hasFacetedVertices,c.visible=!this.previewKeys?.has(n.key),s.set(i,{box:a,coarse:0})}}registerTier(t,e){const{tier:s,registration:i}=t;t.mesh?.removeFromParent(),t.buffers=s.buffers,t.mergedIndices=s.mergedIndices,t.registration=gt(this.backend,s);const n=t.mesh=new it(t.registration.geometry,this.material);n.name=rs,n.userData.clayTier=s.name,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld=e.matrixWorld,n.raycast=()=>{},n.onBeforeRender=(r,c,o)=>this.cull(t,o,r),e.add(n),i&&this.retireRegistration(i)}updateBounds({tier:t,registration:e,slotBounds:s},i){const{geometry:n}=e,r=(n.boundingBox??=new Ae).makeEmpty();let c=!1;for(const o of s.keys())t.live.has(o)||s.delete(o);for(const[o,{key:a,coords:l,level:f,coarse:d=0,mixed:m,skirtReach:u=0,hasFacetedVertices:x}]of t.live){c||=x===!0;const p=i.levelVoxelSize(f)*(1<<d);let h=s.get(o);if(h?.key!==a||h.size!==p||h.mixed!==m||h.skirtReach!==u){const g=mt(h?.box??new Ae,l,p,d);m&&g.expandByScalar(i.voxelSize),u&&g.expandByScalar(u*p);const y=(g.min.x+g.max.x)*.5,b=(g.min.y+g.max.y)*.5,C=(g.min.z+g.max.z)*.5;s.set(o,h={key:a,size:p,coarse:d,mixed:m,skirtReach:u,box:g,cx:y,cy:b,cz:C,distSq:0})}r.union(h.box),d||this.fineBounds.union(h.box)}r.getBoundingSphere(n.boundingSphere),n.userData.hasFacetedVertices=c}buildRegions(){const{surface:t}=this,e=new Map,s=this.regionByKey,i=c=>{for(;c.parent;)c.parent=c.parent.parent??c.parent,c=c.parent;return c},n=[];for(const c of t.slots.values()){const o={record:c,keys:[[],[],[]]};n.push(o),t.visitRenderAncestors([...c.coords,c.level],(a,l,f)=>{o.keys[f].push(a);const d=e.get(a);if(!d)e.set(a,o);else{const m=i(d),u=i(o);m!==u&&(u.parent=m)}})}const r=new Map;this.regionByKey=new Map,this.regionByProxy=new Map;for(const c of n){const o=i(c),{record:a,keys:l}=c;let f=r.get(o);f||(f={keys:[new Set,new Set,new Set],bounds:new Ae,pinned:!1,level:s?.get(a.key)?.level??0},r.set(o,f)),this.regionByKey.set(a.key,f),f.keys[0].add(a.key),f.bounds.union(this.renderTiers[a.tierIndex].slotBounds.get(a.slot).box),f.pinned||=!!(a.level||a.mixed||a.tier.glass);for(let d=1;d<=2;d++)for(const m of l[d])f.keys[d].add(m),this.regionByProxy.set(m,f)}this.regions=[...r.values()],this.regionRevision=t.regionRevision}selectStereoCut(t,e,s){const{volume:i,surface:n}=this;this.regionRevision!==n.regionRevision&&this.buildRegions();const r=new Set,c=h=>n.visitRenderAncestors(ie(h),g=>r.add(this.regionByProxy.get(g)));for(const h of i.dirtyChunks)c(h);for(const h of i.dirtyColorChunks)c(h);for(const h of n.cpuKeys)c(h);if(this.previewKeys)for(const h of this.previewKeys)c(h);const o=e.elements,a=Math.hypot(o[0],o[1],o[2]),l=Math.hypot(o[4],o[5],o[6]),f=Math.hypot(o[8],o[9],o[10]),d=Math.max(a,l,f),m=Math.min(a,l,f),u=s?.getRenderTarget?.()?.viewport?.w??s?.getDrawingBufferSize?.(this.bufferSize).y;this.inverseWorld.copy(e).invert();const x=this.spareCut??new Set;x.clear(),this.lodLevel=0;for(const h of this.regions){const g=h.level;if(h.level=0,this.lodEnabled&&d&&!h.pinned&&!r.has(h)){let y=0;for(const b of t){this.eyeTemp.setFromMatrixPosition(b.matrixWorld).applyMatrix4(this.inverseWorld);const C=Math.max(.05,h.bounds.distanceToPoint(this.eyeTemp)*m),M=(b.viewport?.w??u)||2145,k=i.voxelSize*d*.5*M*Math.abs(b.projectionMatrix.elements[5]);y=Math.max(y,b.isOrthographicCamera?k:k/C)}for(let b=1;b<=2;b++){const C=y*(1<<b-1),M=this.lodPixelThreshold;if((g>=b?C>M+.8:C>=M)||!n.proxyReady(b,h.keys[b],y))break;h.level=b}}this.lodLevel=Math.max(this.lodLevel,h.level);for(const y of h.keys[h.level])(!h.level||n.proxySlots.has(y))&&x.add(y)}let p=x.size!==this.cut.size;if(!p){for(const h of x)if(!this.cut.has(h)){p=!0;break}}return p&&this.cutRevision++,this.spareCut=this.cut,this.cut=x,x}cull(t,e,s){const{mesh:i,slotBounds:n,visibleEntries:r}=t,c=e.isArrayCamera?e.cameras:[e],o=s?.info?.frame;(o==null||this.cutFrame!==o||this.cutCamera!==e||this.regionRevision!==this.surface.regionRevision)&&(this.selectStereoCut(c,i.matrixWorld,s),this.cutFrame=o,this.cutCamera=e),r.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<c.length;l++){const f=c[l];this.clipMatrix.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).multiply(i.matrixWorld),(this.eyeFrusta[l]??=new Ge).setFromProjectionMatrix(this.clipMatrix,f.coordinateSystem,f.reversedDepth),this.eyeTemp.setFromMatrixPosition(f.matrixWorld),this.cameraPosition.add(this.eyeTemp)}c.length>1&&this.cameraPosition.multiplyScalar(1/c.length);let a=0;for(const[l,f]of n)this.cut.has(f.key)&&!this.previewKeys?.has(f.key)&&c.some((d,m)=>this.eyeFrusta[m].intersectsBox(f.box))&&(this.eyeTemp.set(f.cx,f.cy,f.cz).applyMatrix4(i.matrixWorld),f.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),f.slot=l,r.push(f),a+=t.tier.live.get(l).indexCount);t.renderedTriangles=a/3,r.length>1&&r.sort((l,f)=>l.distSq-f.distSq||l.slot-f.slot),this.compact(t,r)}compact(t,e){const{tier:s,compactedSlots:i,compactedRevision:n}=t;if(!(t.cutRevision===this.cutRevision&&n===s.revision&&i.length===e.length&&e.every(({slot:r},c)=>r===i[c]))){this.surface.compactVisible(s,e)&&this.compactionRuns++,i.length=e.length;for(let r=0;r<e.length;r++)i[r]=e[r].slot;t.compactedRevision=s.revision,t.cutRevision=this.cutRevision}}retireRegistration(t){const e=()=>{for(const[s]of t.bindings)this.backend.get(s).buffer=os;t.geometry.dispose();for(const[s]of t.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(e,e)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)if(s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration),s.glassMeshes)for(const{mesh:i,registration:n}of s.glassMeshes.values())i.removeFromParent(),this.retireRegistration(n);const t=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>t.dispose(),()=>t.dispose())}}export{Pt as GpuClayMesh};
