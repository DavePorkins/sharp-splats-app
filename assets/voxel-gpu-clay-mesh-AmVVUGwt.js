import{e as xe,g as Z,s as qe,V as be,ej as re,d as ve,a3 as we,a as Ne,e3 as We,B as Ye,a4 as Y,a1 as Ke}from"./OrbitControls-kbMZxxFS.js";import{V as Xe,t as H,ac as Je,x as J,r as se,bS as He,bT as $e,bU as Ze,bV as Qe,D as oe,o as Ce,aj as et,C as K}from"./mr-tracking-6BTyuSZ9.js";import"./i18n-tpaz98V8.js";const tt=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
`,_=64,ie=24,Ue=28,Te=32,j=20,ke=16,q=20**3,O=18**3*8,F=17**2,N=17**3,ze=q+32,Pe=ze+16,Re=Pe+F*4,Ee=Math.ceil(18**3/32),Ie=Re+Ee*4,V=Ie+384*4,ue=w=>w+3&-4,de=1<<24,st=1<<25,he=_*4,Le=_*N*4,ae=w=>_*(V+(w?O:0))+he+Le,it=160*1024**2,Se=new WeakMap,nt=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],rt=oe[0]|oe[1]<<8|oe[2]<<16,ot=Ce[0]|Ce[1]<<8,te=new Array(27),X=new Uint32Array(324),ce=2,me=[],at=(w,e,t,s)=>`lod${s}:${se(w,e,t)}`,D=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:N,maxIndices:16**3*3*6})]);function pe(w,e){return D.findIndex(t=>w<=t.maxVertices&&e<=t.maxIndices)}function ge(w,e,t,s,n=0){return w.hasUniformMeshNeighborhood(e,t,s,n)}function _e(w,e,t,s,n){let i=0;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let r=-1;r<=1;r++)te[i++]=w.getChunk(e+r,t+a,s+o,n)}function Ge(w){X.fill(0);for(let e=0;e<17;e++)for(let t=0;t<17;t++){const s=w[e*17+t];if(!s)continue;const n=s|s<<1,i=e*18+t;X[i]|=n,X[i+1]|=n,X[i+18]|=n,X[i+19]|=n}return X}function ct(w){if(!te.some(t=>t?.glass))return!1;const e=Ge(w);for(let t=0;t<18;t++)for(let s=0;s<18;s++){let n=e[t*18+s];const i=(t+15>>4)*9+(s+15>>4)*3,o=H(0,s-1&15,t-1&15);for(;n;){const a=n&-n;n^=a;const r=31-Math.clz32(a);if(te[i+(r+15>>4)]?.glass?.[o+(r-1&15)])return!0}}return!1}function lt(w,e,t,s,n,i,o,a,r,f){return _e(w,e,t,s,n),je(i,o,a,r,f)}function je(w,e,t,s,n,i=0){const o=Ge(w);let a=!0,r=!1,f=0,l=0,c=-1;const p=n?.tier?.glass;s.fill(0);for(let d=0;d<18;d++){const u=d+15>>4;for(let g=0;g<18;g++){const y=d*18+g;let h=o[y];if(!h)continue;const m=u*9+(g+15>>4)*3,b=(d-1&15)<<8|(g-1&15)<<4,v=y*18;let B=0;for(;h;){const x=h&-h,C=31-Math.clz32(x);h^=x;let S=0,k=0;const A=(v+C)*2;if(i)dt((C-1)*i,(g-1)*i,(d-1)*i,i,e,A),S=e[A],k=e[A+1];else{const M=te[m+(C+15>>4)];if(M){const z=b|C-1&15,P=z*3,R=z*2,T=M.rgb[P]|M.rgb[P+1]<<8|M.rgb[P+2]<<16;k=M.mat[R]|M.mat[R+1]<<8|(M.flat?.[z]??0)<<16,p&&M.glass&&(k|=M.glass[z]<<24);const I=M.sdf[z]<0||T!==rt||k!==ot;S=T|(I?de:0)}e[A]=S,e[A+1]=k}const U=k>>>16&255;U>=2&&(r=!0),a&&(c<0?c=U:U!==c&&(a=!1),S&de&&(f?(S!==f||k!==l)&&(a=!1):(f=S,l=k),B|=x))}if(a&&B){const x=v>>>5,C=v&31;s[x]|=B<<C,C>14&&(s[x+1]|=B>>>32-C)}}}return t[0]=a?f|st:0,t[1]=a?l|Math.max(0,c)<<16:0,n&&(n.hasFacetedVertices=r),a}function ye(w,e,t,s,n,i){_e(w,e,t,s,n),i.fill(127);for(let o=-2;o<18;o++)for(let a=-2;a<18;a++){const r=(o+2)*400+(a+2)*20,f=((o>>4)+1)*9+((a>>4)+1)*3;for(const[l,c,p,d]of nt){const u=te[f+l]?.sdf;if(!u)continue;const g=H(c,a&15,o&15);i.set(u.subarray(g,g+p),r+d)}}}function Q(w){return Math.imul(w>>>7&16843009,16909320)>>>24}function ee(w){return w-=w>>>1&1431655765,w=(w&858993459)+(w>>>2&858993459),Math.imul(w+(w>>>4)&252645135,16843009)>>>24}function le(w,e,t,s,n=0,i=new Uint8Array(q),o=new Uint32Array(F),a=new Uint32Array(F)){return ye(w,e,t,s,n,i),Ve(i,o,a)}function Fe(w,e,t,s,n,i){const o=n+2;for(let a=-1;a<=n;a++)for(let r=-1;r<=n;r++)for(let f=-1;f<=n;f++){const l=w.getChunk(e*n+f,t*n+r,s*n+a);i?l&&i(l.sdf,f,r,a):me[f+1+o*(r+1+o*(a+1))]=l}}function ft(w,e,t,s,n,i=new Uint8Array(q),o=new Uint32Array(F),a=new Uint32Array(F)){const r=1<<n,f=r-1,l=16/r;return i.fill(Math.round(127/r)),Fe(w,e,t,s,r,(c,p,d,u)=>{const g=p*l,y=d*l,h=u*l,m=Math.max(g,-2),b=Math.min(g+l,18);for(let v=Math.max(h,-2);v<Math.min(h+l,18);v++)for(let B=Math.max(y,-2);B<Math.min(y+l,18);B++){const x=(v+2)*400+(B+2)*20+2;let C=H((m-g)*r,(B-y)*r,(v-h)*r);const S=f*16,k=f*256;for(let A=m;A<b;A++,C+=r){const U=c[C]+c[C+f]+c[C+S]+c[C+S+f]+c[C+k]+c[C+k+f]+c[C+k+S]+c[C+k+S+f],M=Math.round(U/(8*r));i[x+A]=U<0?Math.min(-1,M):M}}}),Ve(i,o,a)}function ut(w,e,t,s,n,i,o,a,r,f){const l=1<<n;Fe(w,e,t,s,l);const c=je(i,o,a,r,f,l);return me.length=0,c}function dt(w,e,t,s,n,i){const o=s+2,a=me[Math.floor(w/16)+1+o*(Math.floor(e/16)+1+o*(Math.floor(t/16)+1))];let r=0,f=0,l=0,c=0,p=0,d=0,u=0,g=0;if(a){const{sdf:y,rgb:h,mat:m,flat:b}=a,v=H(w&15,e&15,t&15),B=s-1;for(let x=0;x<8;x++){const C=v+B*((x&1)+((x&2)<<3)+((x&4)<<6));if(y[C]>=0)continue;r++,f+=h[C*3],l+=h[C*3+1],c+=h[C*3+2],p+=m[C*2],d+=m[C*2+1];const S=b?.[C]??0;u+=+(S===1),g+=+(S>=2)}}n[i]=r?de|Math.round(f/r)|Math.round(l/r)<<8|Math.round(c/r)<<16:0,n[i+1]=r?Math.round(p/r)|Math.round(d/r)<<8|Qe(u,g,r)<<16:0}function Oe({field:w,cellRows:e}){for(let t=0;t<e.length;t++){let s=e[t];for(;s;){const n=s&-s;s^=n;const i=(1+Math.floor(t/17))*400+(1+t%17)*20+1+(31-Math.clz32(n));let o=0;for(let a=0;a<8;a++)w[i+(a&1)+(a&2)*10+(a&4)*100]&128&&(o|=1<<a);if(Ze[o])return!0}}return!1}function Ve(w,e,t){e.fill(0);const s=new Uint32Array(w.buffer,w.byteOffset,q/4);let n=0,i=131071;for(let r=0;r<17;r++)for(let f=0;f<17;f++){const l=(r+2)*100+(f+2)*5,c=(Q(s[l])>>>2|Q(s[l+1])<<2|Q(s[l+2])<<6|Q(s[l+3])<<10|Q(s[l+4])<<14)&131071;t[r*17+f]=c,n|=c,i&=c}if(!n||i===131071)return{vertexCount:0,edgeCount:0};let o=0;for(let r=0;r<16;r++)for(let f=0;f<16;f++){const l=r*17+f,c=t[l],p=(c^c>>>1)&65535,d=(c^t[l+1])&65535,u=(c^t[l+17])&65535;o+=ee(p)+ee(d)+ee(u);const g=p<<1,y=d|d<<1,h=u|u<<1;e[l]|=g,e[l+1]|=g|y,e[l+17]|=g|h,e[l+18]|=g|y|h}let a=0;for(const r of e)a+=ee(r);return{vertexCount:a,edgeCount:o}}function ht(w,e,t,s){if(!t?.indexCount||pe(t.vertexCount,t.indexCount)<0||t.strip.length%3||t.strip.some(r=>r>=t.prefixCount)||t.indexCount!==t.regularEdges*6+t.strip.length||t.vertexCount!==t.prefixCount+t.activeCells||t.vertices.length!==t.prefixCount*6||t.appearance.length!==t.prefixCount*8||t.masks.length!==384||t.cellRows.length!==F||t.seeds.length%2)return!1;ye(w,e[0],e[1],e[2],e[3]??0,s.field);const{field:n,cellRows:i}=s;i.fill(0);let o=0,a=0;for(let r=0;r<t.masks.length;r++){const f=r>>7,l=f===0?1:f===1?20:400,c=f===0?17:f===1?289:1,p=f===0?289:f===1?1:17;let d=t.masks[r];for(;d;){const u=(r&127)*32+31-Math.clz32(d&-d);d&=d-1;const g=u&15,y=u>>4&15,h=u>>8,m=g+20*y+400*h+842;if(!((n[m]^n[m+l])&128))return!1;const b=g+17*y+289*h+307;for(let v=0;v<4;v++){const B=b-(v&1?c:0)-(v&2?p:0);i[Math.floor(B/17)]|=1<<B%17}o++}}for(let r=0;r<t.seeds.length;r+=2){const f=t.seeds[r],l=Math.floor(f/17),c=1<<f%17;if(!(i[l]&c)||t.seeds[r+1]>=t.prefixCount)return!1;i[l]&=~c}for(let r=0;r<F;r++){if(i[r]!==t.cellRows[r])return!1;a+=ee(i[r])}return o!==t.regularEdges||a!==t.activeCells?!1:!e[3]||!Oe(s)}function fe(w,e,t){return w?4+(w.seeds.length?N*4:0)+w.vertices.byteLength+(t?w.prefixCount*e.slotSizes[3]/e.maxVertices:0)+(w.strip.length?ue(w.strip.byteLength)+4:0):0}function pt(w,e,t,s,n){const i=Math.floor(e),o=Math.floor(t),a=Math.floor(s);e-=i,t-=o,s-=a;const r=i+o*20+a*400+842;let f=0,l=0,c=0,p=0;for(let u=0;u<8;u++){const g=w[r+(u&1)+(u&2)*10+(u&4)*100],y=u&1?e:1-e,h=u&2?t:1-t,m=u&4?s:1-s;f+=g*y*h*m,l+=g*(u&1?1:-1)*h*m,c+=g*y*(u&2?1:-1)*m,p+=g*y*h*(u&4?1:-1)}const d=Math.sqrt(l*l+c*c+p*p);return d?n*Math.abs(f)/d:1/0}class ne{static async create(e,t={}){const s=t.materials===!0;return new ne(e,await this.compile(e,s),s,t)}static async compile(e,t){const s=e.createShaderModule({code:tt}),n=(await s.getCompilationInfo()).messages.filter(m=>m.type==="error");if(n.length)throw new Error(n.map(({lineNum:m,message:b})=>[m,b].join(" ")).join(`
`));const i=e.createBindGroupLayout({entries:Array.from({length:t?7:5},(m,b)=>({binding:b,visibility:GPUShaderStage.COMPUTE,buffer:{type:b===0||b===5?"read-only-storage":"storage"}}))}),o=e.createPipelineLayout({bindGroupLayouts:[i]}),a=e.createBindGroupLayout({entries:[3,7,8].map(m=>({binding:m,visibility:GPUShaderStage.COMPUTE,buffer:{type:m===7?"read-only-storage":"storage"}}))}),r=e.createPipelineLayout({bindGroupLayouts:[a]}),f=(m,b)=>e.createComputePipelineAsync({layout:b,compute:{module:s,entryPoint:m}}),[l,c,p]=await Promise.all([f(t?"materialCells":"cells",o),f("edges",o),f("compactIndices",r)]),d={layout:o,compute:{module:s,entryPoint:"materialCells",constants:{GLASS:1}}};let u,g;return{layout:i,cells:l,edges:c,compactLayout:a,compactIndices:p,compileGlassCells:()=>u??=e.createComputePipeline(d),prewarmGlassCells:()=>u??(g??=e.createComputePipelineAsync(d).then(m=>u??=m).finally(()=>{g=null}))}}constructor(e,t,s,n={}){this.device=e,Object.assign(this,t),this.colors=s,this.compact=n.compact===!0;const i=Se.get(e),o=n.budgetBytes??i?.limit??it;if(!Number.isSafeInteger(o)||o<0||i?.bytes>0&&i.limit!==o)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=i??{bytes:0,limit:o},this.budget.limit=o,Se.set(e,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||n.lodEnabled===!0,this.proxyLevels=Array.from({length:ce+1},()=>({dirty:new Map,blocked:new Map,excluded:new Set,meshes:0})),this.proxyBudget=1/0,this.spillToCpu=n.spillToCpu===!0,this.cpuKeys=new Set,this.regionRevision=0,this.tiers=(s&&this.compact?[...D,...D]:D).map((a,r)=>({...a,glass:r>=D.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[a.maxVertices*ie,a.maxIndices*2,j,...s?[a.maxVertices*(r>=D.length?Te:Ue)]:[]]})),this.scan=Array.from({length:_+1},()=>({field:new Uint8Array(q),cellRows:new Uint32Array(F)})),this.signRows=new Uint32Array(F),this.jobUpload=new ArrayBuffer(_*V),this.materialUpload=s?new ArrayBuffer(_*O):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}get additiveCapacityReached(){if(this.cpuKeys.size)return!0;const e=this.tiers.map(s=>0),t=e.slice();for(const[s,n]of this.tiers.entries()){if(!n.live.size)continue;const i=Math.min(8,Math.max(1,Math.ceil(n.live.size/16)));e[s]=n.live.size+i,t[s]=n.indexCount+Math.ceil(n.indexCount/n.live.size)*i}try{return this.planGrowth(e,t,this.budget.limit*.8),!1}catch(s){if(!(s instanceof RangeError))throw s;return!0}}planGrowth(e,t,s=this.budget.limit){const n=[];let i=this.scratch?0:ae(this.colors);const{maxBufferSize:o,maxStorageBufferBindingSize:a}=this.device.limits,r=Math.min(o,a);for(const[f,l]of this.tiers.entries()){if(!e[f])continue;const c=Math.max(l.capacity,2**Math.ceil(Math.log2(e[f]))),p=c>l.capacity?l.slotSizes.map(m=>m*c):[],d=p.reduce((m,b)=>m+b,0),u=this.compact&&!l.glass,g=u&&t[f]*4>(l.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(t[f])):0,y=u&&c>l.capacity?c*ke:0,h=u&&!l.mergedDraw?j:0;if(!(!d&&!g)){if(g>r||y>r||p.some(m=>m>r))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");n.push({tier:l,capacity:c,sizes:p,bytes:d,indexBytes:g,jobBytes:y,drawBytes:h}),i+=d+g+y+h}}if(this.budget.bytes+i>s)throw new RangeError("GPU Clay mesh byte budget exceeded");return n}createScratch(){const e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,t=n=>this.device.createBuffer({size:n,usage:e});this.scratch={jobs:t(_*V),lookup:t(he+Le),materials:this.colors?t(_*O):null};const s=ae(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(e,{tier:t,capacity:s,sizes:n,bytes:i}){const o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,a=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],r=n.map((m,b)=>this.device.createBuffer({size:m,usage:o|a[b]})),[f,l,c,p]=r,{jobs:d,lookup:u,materials:g}=this.scratch,y=[d,u,f,l,c,...this.colors?[g,p]:[]],h=this.device.createBindGroup({layout:this.layout,entries:y.map((m,b)=>({binding:b,resource:{buffer:m}}))});if(t.buffers){for(const[m,b]of t.buffers.entries())e.copyBufferToBuffer(b,0,r[m],0,b.size);this.retired.push({buffers:t.buffers,bytes:t.bytes})}this.allocatedBytes+=i-(t.bytes??0),this.budget.bytes+=i,Object.assign(t,{capacity:s,buffers:r,binding:h,bytes:i})}growCompaction({tier:e,indexBytes:t,jobBytes:s,drawBytes:n}){const i=(o,a,r)=>{if(!a)return;const f=e[o];e[o]=this.device.createBuffer({label:`Clay ${e.name} ${o}`,size:a,usage:r}),this.allocatedBytes+=a-(f?.size??0),this.budget.bytes+=a,f&&this.retired.push({buffers:[f],bytes:f.size})};i("mergedIndices",t,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),i("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),i("mergedDraw",n,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(e.visibleUpload=new Uint32Array(s/4)),e.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,e.buffers[1]],[7,e.visibleJobs],[8,e.mergedIndices]].map(([o,a])=>({binding:o,resource:{buffer:a}}))})}idleTrimDue(e=performance.now()){return e>=this.trimAfter&&this.tiers.some(t=>t.capacity>=4*Math.max(1,t.live.size))}trimIdleTiers(e=performance.now()){if(!this.idleTrimDue(e))return 0;this.trimAfter=e+2e3;const{device:t}=this;for(const s of this.tiers){if(s.capacity<4*Math.max(1,s.live.size))continue;const n=2**Math.ceil(Math.log2(Math.max(1,s.live.size))),i=s.slotSizes.map(u=>u*n),o=i.reduce((u,g)=>u+g,0),a=this.compact&&!s.glass,r=a?4*2**Math.ceil(Math.log2(Math.max(1,s.indexCount))):0,f=a?n*ke:0;if(this.budget.bytes+o+r+f>this.budget.limit)continue;const l=t.createCommandEncoder(),c=s.buffers,p={...s,buffers:null,bytes:0};this.growTier(l,{tier:p,capacity:n,sizes:i,bytes:o}),a&&this.growCompaction({tier:p,indexBytes:r,jobBytes:f});const d=new Map;for(const[u,g]of s.live){const y=d.size;for(const[h,m]of s.slotSizes.entries())h!==2&&l.copyBufferToBuffer(c[h],u*m,p.buffers[h],y*m,m);t.queue.writeBuffer(p.buffers[2],y*j,new Uint32Array([g.indexCount,1,y*s.maxIndices,y*s.maxVertices,0])),d.set(y,g)}t.queue.submit([l.finish()]),this.retired.push({buffers:c,bytes:s.bytes}),this.allocatedBytes-=s.bytes;for(const[u,g]of d)g.slot=u;return Object.assign(s,p,{live:d,nextSlot:d.size,free:[],revision:s.revision+1}),this.afterSubmit(),1}return 0}async prewarm(){if(this.scratch)return;const{device:e,tiers:t}=this,s=D.length,n=!!t[s];n&&(this.glassCells=await this.prewarmGlassCells());const i=[8,2,0],o=t.map((m,b)=>i[b%D.length]),a=t.map((m,b)=>m.maxIndices*o[b]),r=this.planGrowth(o,a,this.budget.limit-(n?2*(V+O):0)),f=new Xe,l=f.ensureChunk(0,0,0);for(let m=2;m<14;m++)for(let b=2;b<14;b++)for(let v=2;v<14;v++)l.sdf[H(v,b,m)]=Math.round((Math.hypot(v-8,b-8,m-8)-4.5)*16);const{vertexCount:c,edgeCount:p}=le(f,0,0,0),d={key:l.key,coords:[0,0,0],level:0,tier:t[0],tierIndex:0,vertexCount:c,indexCount:p*6},u=t.map(()=>[]);u[0].push({record:d});const g=[d];if(n){const m=f.ensureChunk(2,0,0);m.sdf.set(l.sdf),m.setGlass(H(8,4,8),Je);const b={...d,key:m.key,coords:[2,0,0],tier:t[s],tierIndex:s};u[s].push({record:b}),g.push(b)}const y=e.createCommandEncoder();this.commitJobs(f,y,u,[],u.map(m=>m[0]?.record.indexCount??0),r),e.queue.submit([y.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(d.tier,[d]);for(const m of u)m.length=0;const h=e.createCommandEncoder();this.commitJobs(f,h,u,g,t.map(()=>0)),e.queue.submit([h.finish()]),this.compact&&this.compactVisible(d.tier,[])}rebaseSlots(e,t){const s=[...this.slots.values()];this.slots.clear(),this.cpuKeys=new Set([...this.cpuKeys].flatMap(n=>{const[i,o,a,r=0]=J(n);return r+e<0?[]:[se(i,o,a,r+e)]}));for(const n of s){const i=n.level+e;if(i<0){t.push(n);continue}n.level=i,n.key=se(...n.coords,i),this.slots.set(n.key,n)}for(const n of this.proxySlots.values())t.push(n);for(const{dirty:n,blocked:i,excluded:o}of this.proxyLevels)n.clear(),i.clear(),o.clear()}rebuild(e,t,s,n,i=0,o){const a=this.tiers.map(x=>x.live.size),r=this.tiers.map(x=>x.indexCount),f=o??(e.dirtyColorChunks.size?new Set([...e.dirtyChunks,...e.dirtyColorChunks]):e.dirtyChunks),l=[];i&&this.rebaseSlots(i,l),this.trackProxies&&this.invalidateProxies(e,f,l,!!i);for(const{tierIndex:x,indexCount:C}of l)a[x]--,r[x]-=C;const c=new Set,p=this.tiers.map(()=>[]);let d=0,u=0;for(const x of o?o.keys():f){const[C,S,k,A=0]=J(x),U=this.slots.get(x),M=this.scan[Math.min(d,_)];let z=0,P=0,R;if(o&&!o.get(x)||!e.isLeaf(C,S,k,A))this.cpuKeys.delete(x),c.add(x);else if((!n||n.has(x))&&!this.cpuKeys.has(x)&&(o||ge(e,C,S,k,A))){if(c.add(x),!this.colors&&!e.dirtyChunks.has(x))continue;if(e.chunks.has(x)||(A===0?e.canMeshUniformAirChunk(C,S,k):e.getChunk(C+1,S,k,A)||e.getChunk(C,S+1,k,A)||e.getChunk(C,S,k+1,A)))if({vertexCount:z,edgeCount:P}=le(e,C,S,k,A,M.field,M.cellRows,this.signRows),A&&P&&Oe(M)){if(c.delete(x),o)continue;e.dirtyChunks.add(x),P=0}else P&&(R=He(e,C,S,k,A,M.cellRows))}else if((!n||n.has(x))&&!this.cpuKeys.has(x)){const G=[C,S,k,A],W=n?n.get(x):$e(e,...G);ht(e,G,W,M)?(R=W,z=R.vertexCount,P=R.regularEdges,c.add(x),e.recordMeshReads(x,R.reads,!1)):U&&e.dirtyChunks.add(x)}const T=P*6+(R?.strip.length??0),I=T&&this.colors&&this.compact&&(R?.glass||ct(M.cellRows)),L=T?pe(z,T)+(I?D.length:0):-1,E=this.tiers[L];U&&U.tier!==E&&(l.push(U),a[U.tierIndex]--,r[U.tierIndex]-=U.indexCount),E&&(U?.tier!==E&&a[L]++,r[L]+=T-(U?.tier===E?U.indexCount:0),u+=fe(R,E,this.colors),p[L].push({plan:R,record:{key:x,coords:[C,S,k],level:A,tier:E,tierIndex:L,vertexCount:z,indexCount:T,regularEdges:P,prefixCount:R?.prefixCount??0,mixed:!!R?.masks,lastIndex:R?.strip.at(-1)},cache:d<_?M:null}),d++)}const y=d>_||p.filter(x=>x.length).length>1?V+(this.colors?O:0):0,h=(x,C)=>this.planGrowth(a,r,this.budget.limit-C-y*x);let m,b=!1;if(d)try{m=h(d,u)}catch(x){if(!(x instanceof RangeError)||!this.proxySlots.size&&!this.spillToCpu&&!o)throw x;const C=new Set(l);for(const S of this.proxySlots.values()){if(C.has(S))continue;l.push(S),a[S.tierIndex]--,r[S.tierIndex]-=S.indexCount;const{dirty:k,blocked:A}=this.proxyLevels[S.coarse];k.delete(S.key),A.set(S.key,S.coords),b=!0}try{m=h(d,u)}catch(S){if(!(S instanceof RangeError)||!this.spillToCpu&&!o)throw S;const k=new Set;if(o){for(const M of p)for(const{record:z}of M){const P=this.slots.get(z.key);P&&P.tier!==z.tier&&k.add(P)}for(let M=l.length-1;M>=0;M--)k.has(l[M])&&l.splice(M,1)}for(const[M,z]of this.tiers.entries())a[M]=z.live.size,r[M]=z.indexCount;for(const{tierIndex:M,indexCount:z}of l)a[M]--,r[M]-=z;let A=0,U=0;for(const[M,z]of p.entries()){const P=this.tiers[M];let R=0;for(const T of z){const{key:I,indexCount:L}=T.record,E=this.slots.get(I),G=E?.tier===P,W=k.has(E);W&&(a[E.tierIndex]--,r[E.tierIndex]-=E.indexCount),a[M]+=+!G,r[M]+=L-(G?E.indexCount:0);try{const $=fe(T.plan,P,this.colors);h(A+1,U+$),U+=$,A++,z[R++]=T,W&&l.push(E)}catch($){if(!($ instanceof RangeError))throw $;o?(a[M]-=+!G,r[M]-=L-(G?E.indexCount:0),W&&(a[E.tierIndex]++,r[E.tierIndex]+=E.indexCount)):(a[M]--,r[M]-=L,G&&l.push(E)),c.delete(I),this.cpuKeys.add(I),e.dirtyChunks.add(I)}}z.length=R}m=A?h(A,U):void 0}}const v=this.commitJobs(e,t,p,l,r,m,s);b&&(this.proxyBudget=this.budget.bytes);for(const x of c)e.dirtyChunks.delete(x),e.clearDirtyColor(x);const B=p.reduce((x,C)=>x+C.length,0);return{updates:B,changed:B>0||l.length>0,...v,bytes:B*V+v.materialBytesUploaded,gpuKeys:[...c]}}invalidateProxies(e,t,s,n){this.regionRevision++;const i=!n&&this.proxySlots.size?new Set:null;for(const o of t.keys())this.visitRenderAncestors(J(o),(a,r,f)=>{const{dirty:l,blocked:c,excluded:p}=this.proxyLevels[f];c.delete(a),p.delete(a),l.set(a,r),i&&this.proxySlots.has(a)&&i.add(a)});if(i)for(const o of i)s.push(this.proxySlots.get(o))}visitRenderAncestors([e,t,s,n=0],i){const o=1<<n,a=Math.floor(e/o),r=Math.floor(t/o),f=Math.floor(s/o);for(let l=1;l<=ce;l++){const c=1<<l,p=2*c/16,d=Math.floor((a-p)/c),u=Math.floor((a+1+p)/c),g=Math.floor((r-p)/c),y=Math.floor((r+1+p)/c),h=Math.floor((f-p)/c),m=Math.floor((f+1+p)/c);for(let b=h;b<=m;b++)for(let v=g;v<=y;v++)for(let B=d;B<=u;B++){const x=at(B,v,b,l);i(x,[B,v,b],l)}}}retryBlockedProxies(){for(const{dirty:e,blocked:t}of this.proxyLevels){for(const[s,n]of t)e.set(s,n);t.clear()}}hasProxyWork(e){return e.strokeActive||e.dirtyChunks.size||e.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:t,blocked:s})=>t.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(e,t,s=0){const{dirty:n,blocked:i,excluded:o,meshes:a}=this.proxyLevels[e];if(!t)return a>0&&!n.size&&!i.size&&!o.size;let r=!1;for(const f of t){if(n.has(f)||i.has(f)||o.has(f))return!1;const l=this.proxySlots.get(f);if(l&&s*l.error>.5)return!1;r||=!!l}return r}packRenderNode(e,t,s,n){const i=1<<s,[o,a,r]=t.map(y=>y*i);for(let y=-1;y<=i;y++)for(let h=-1;h<=i;h++)for(let m=-1;m<=i;m++){if(!e.isLeaf(o+m,a+h,r+y,0))return null;const b=se(o+m,a+h,r+y);if(this.cpuKeys.has(b)||this.slots.get(b)?.tier.glass)return null}const f=ft(e,...t,s,n.field,n.cellRows,this.signRows),l=(i-1)/2,c=Array.from({length:16*i},(y,h)=>2+Math.floor((h-l)/i)),p=new Int8Array(n.field.buffer,n.field.byteOffset,q);let d=0,u,g;for(let y=0;y<i;y++)for(let h=0;h<i;h++)for(let m=0;m<i;m++){const b=e.getChunk(o+m,a+h,r+y);if(!b)continue;const{sdf:v,rgb:B,mat:x,flat:C}=b,S=[e.getChunk(o+m+1,a+h,r+y)?.sdf,e.getChunk(o+m,a+h+1,r+y)?.sdf,e.getChunk(o+m,a+h,r+y+1)?.sdf];for(let k=0;k<v.length;k++){const A=v[k]<0;if(A){const T=B[k*3]|B[k*3+1]<<8|B[k*3+2]<<16,I=x[k*2]|x[k*2+1]<<8|(C?.[k]??0)<<16;if(u??=T,g??=I,T!==u||I!==g)return null}const U=c[16*m+(k&15)]+20*c[16*h+(k>>4&15)]+400*c[16*y+(k>>8)];let M=!1;for(let T=0;T<8;T++){const I=(T&1)+(T&2)*10+(T&4)*100;if(!!(n.field[U+I]&128)===A){M=!0;break}}if(!M)return null;const z=k&15,P=k>>4&15,R=k>>8;for(let T=0;T<3;T++){const I=T===0?z:T===1?P:R,L=1<<4*T,E=I<15?v[k+L]:S[T]?.[k-15*L]??127;if(E<0===A)continue;const G=v[k]/(v[k]-E);d=Math.max(d,pt(p,(16*m+z-l+(T===0?G:0))/i,(16*h+P-l+(T===1?G:0))/i,(16*y+R-l+(T===2?G:0))/i,i))}}}return{...f,error:d}}updateProxies(e,t,s=4,n=1/0){if(!this.trackProxies||!this.hasProxyWork(e))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const i=this.tiers.map(c=>c.live.size),o=this.tiers.map(c=>c.indexCount),a=this.tiers.map(()=>[]);let r,f=0,l=0;for(let c=1;c<=ce;c++){const{dirty:p,blocked:d}=this.proxyLevels[c];for(const[u,g]of p){if(f>=Math.min(s,4)||f&&performance.now()>=n)break;f++,p.delete(u);const y=this.scan[l],h=this.packRenderNode(e,g,c,y);if(!h){this.proxyLevels[c].excluded.add(u);continue}const{vertexCount:m,edgeCount:b}=h;if(!b)continue;const v=b*6,B=pe(m,v);i[B]++,o[B]+=v;try{r=this.planGrowth(i,o,this.budget.limit-(l?(l+1)*(V+(this.colors?O:0)):0))}catch(x){if(!(x instanceof RangeError))throw x;i[B]--,o[B]-=v,d.set(u,g);continue}a[B].push({record:{key:u,coords:g,level:0,coarse:c,error:h.error,tier:this.tiers[B],tierIndex:B,vertexCount:m,indexCount:v},cache:y}),l++}}return l&&this.commitJobs(e,t,a,[],o,r),this.proxyBudget=this.budget.bytes,l}commitJobs(e,t,s,n,i,o,a){if(this.trimAfter=performance.now()+2e3,o?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const l of o)l.bytes&&this.growTier(t,l),this.compact&&!l.tier.glass&&this.growCompaction(l)}finally{this.device.popErrorScope().then(l=>{l&&(this.failure=l)},l=>{this.failure=l})}}for(const l of n){const{key:c,tier:p,slot:d,indexCount:u,coarse:g}=l;g?(this.proxySlots.delete(c),this.proxyLevels[g].meshes--):(this.slots.get(c)===l&&this.slots.delete(c),this.triangles-=u/3),p.live.delete(d),p.free.push(d),p.revision++,t.clearBuffer(p.buffers[2],d*j,j)}const r=s.reduce((l,c)=>l+Math.ceil(c.length/_),0);let f=0;for(const[l,c]of s.entries()){const p=this.tiers[l];p.indexCount=i[l],c.length&&p.revision++;for(const{record:d}of c){const{coarse:u,key:g}=d,y=u?this.proxySlots:this.slots,h=y.get(g),m=h?.slot??p.free.pop()??p.nextSlot++;d.slot=m,y.set(g,d),p.live.set(m,d),u?this.proxyLevels[u].meshes++:this.triangles+=(d.indexCount-(h?.indexCount??0))/3}for(let d=0;d<c.length;d+=_)f+=this.dispatch(e,t,p,c,d,r>1,a,!o?.some(u=>u.tier===p&&u.bytes))}return{batches:r,materialBytesUploaded:f}}compactVisible(e,t){const{visibleUpload:s,maxIndices:n,maxVertices:i,live:o,mergedDraw:a}=e;let r=0,f=0,l=0;for(const{slot:u}of t){const{indexCount:g,lastIndex:y}=o.get(u);s[l++]=u*(n/2),s[l++]=r,s[l++]=g&-2,g&1&&this.device.queue.writeBuffer(e.mergedIndices,(r+g-1)*4,new Uint32Array([u*i+y])),s[l++]=u*i,r+=g,f=Math.max(f,g)}const{queue:c}=this.device;if(this.mergedCommand[0]=r,c.writeBuffer(a,0,this.mergedCommand),!r)return!1;c.writeBuffer(e.visibleJobs,0,s,0,l);const p=this.device.createCommandEncoder(),d=p.beginComputePass({label:"Clay compact indices"});return d.setPipeline(this.compactIndices),d.setBindGroup(0,e.compactionBinding),d.dispatchWorkgroups(Math.ceil(f/128),t.length),d.end(),c.submit([p.finish()]),!0}stage(e){if(this.budget.bytes+e>this.budget.limit)throw new RangeError("GPU Clay staging budget exceeded");const t=this.device.createBuffer({size:e,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});return this.retired.push({buffers:[t],bytes:e}),this.budget.bytes+=e,t}stagePrefixes(e,t,s,n,i,o){let a=0;for(let u=n;u<n+i;u++)a+=fe(s[u].plan,t,this.colors);if((!a||!o)&&e.clearBuffer(this.scratch.lookup,0,i*4),!a)return[];const r=o?null:this.stage(a),f=o?new ArrayBuffer(a):r.getMappedRange(),l=[],c=[];let p=0;const d=(u,g,y,h)=>{h&&u.push([r,p,g,y,h]),p+=h};for(let u=0;u<i;u++){const{plan:g,record:y}=s[n+u];if(!g)continue;const{slot:h,indexCount:m,regularEdges:b}=y,{vertices:v,appearance:B,seeds:x,prefixCount:C,strip:S}=g;if(new Uint32Array(f,p,1)[0]=C,d(l,this.scratch.lookup,u*4,4),x.length){const k=new Uint32Array(f,p,N);for(let A=0;A<x.length;A+=2)k[x[A]]=x[A+1];d(l,this.scratch.lookup,he+u*N*4,N*4)}if(new Float32Array(f,p,v.length).set(v),d(l,t.buffers[0],h*t.slotSizes[0],v.byteLength),this.colors){const k=t.glass?8:7,A=new Float32Array(f,p,C*k);for(let U=0;U<C;U++)A.set(B.subarray(U*8,U*8+k),U*k);d(l,t.buffers[3],h*t.slotSizes[3],A.byteLength)}S.length&&(new Uint16Array(f,p,S.length).set(S),d(c,t.buffers[1],h*t.slotSizes[1]+b*12,ue(S.byteLength)),new Uint32Array(f,p,1)[0]=m,d(c,t.buffers[2],h*j,4))}if(o){this.device.queue.writeBuffer(this.scratch.lookup,0,new Uint32Array(i));for(const[,u,g,y,h]of l)this.device.queue.writeBuffer(g,y,f,u,h)}else{r.unmap();for(const u of l)e.copyBufferToBuffer(...u)}return c}dispatch(e,t,s,n,i,o,a,r){const f=Math.min(_,n.length-i),l=f*V,c=this.jobUpload,p=this.materialUpload;let d=0;for(let b=0;b<f;b++){const{record:v,cache:B,plan:x}=n[i+b],{coords:C,level:S,coarse:k,slot:A}=v,U=b*V,M=new Uint8Array(c,U,q),z=new Uint32Array(c,U+Pe,F);B?(M.set(B.field),z.set(B.cellRows)):x?.masks?(ye(e,...C,S,M),z.set(x.cellRows)):le(e,...C,S,M,z,this.signRows);const P=new Uint32Array(c,U+ze,4);if(P[3]=+!!x?.masks,x?.masks)new Uint32Array(c,U+Ie,384).set(x.masks);else if(x)for(let I=0;I<x.seeds.length;I+=2){const L=x.seeds[I];z[Math.floor(L/17)]&=~(1<<L%17)}const R=k?1<<k:1,T=(R-1)/(2*R);if(new Float32Array(c,U+q,4).set([C[0]*16+T,C[1]*16+T,C[2]*16+T,e.levelVoxelSize(S)*R]),new Uint32Array(c,U+q+16,4).set([A*s.maxVertices,A*s.maxIndices,A,s.maxVertices]),this.colors){const I=new Uint32Array(c,U+Re,Ee),L=new Uint32Array(p,d*O,O/4);P[2]=d,(k?ut:lt)(e,...C,k||S,z,L,P,I,v)||d++,v.hasFacetedVertices||=!!x?.faceted}}const u=d*O,g=this.scratch;if(o){const b=this.stage(l+u),v=new Uint8Array(b.getMappedRange());v.set(new Uint8Array(c,0,l)),u&&v.set(new Uint8Array(p,0,u),l),b.unmap(),t.copyBufferToBuffer(b,0,g.jobs,0,l),u&&t.copyBufferToBuffer(b,l,g.materials,0,u)}else this.device.queue.writeBuffer(g.jobs,0,c,0,l),u&&this.device.queue.writeBuffer(g.materials,0,p,0,u);const y=r&&!o&&!n.some(b=>b.plan?.strip.length),h=this.stagePrefixes(t,s,n,i,f,y),m=t.beginComputePass({timestampWrites:a?.pair("compute")});m.setBindGroup(0,s.binding),m.setPipeline(s.glass?this.glassCells??=this.compileGlassCells():this.cells),m.dispatchWorkgroups(Math.ceil(N/64),f),m.setPipeline(this.edges),m.dispatchWorkgroups(16**3/64,f),m.end();for(const b of h)t.copyBufferToBuffer(...b);return u}drawAll(e){for(const t of this.tiers){if(!t.live.size)continue;const[s,n,i]=t.buffers;e.setVertexBuffer(0,s),e.setIndexBuffer(n,"uint16");for(const[o,a]of t.live)a.coarse||e.drawIndexedIndirect(i,o*j)}}async read(e){const t=this.slots.get(e)??this.proxySlots.get(e);if(!t)return null;const{tier:s,slot:n,vertexCount:i,indexCount:o}=t,{device:a}=this,[r,f,l]=s.buffers,c=i*ie,p=ue(o*2),d=c+p,u=a.createBuffer({size:d+j,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const g=a.createCommandEncoder();g.copyBufferToBuffer(r,n*s.slotSizes[0],u,0,c),g.copyBufferToBuffer(f,n*s.slotSizes[1],u,c,p),g.copyBufferToBuffer(l,n*j,u,d,j),a.queue.submit([g.finish()]),await u.mapAsync(GPUMapMode.READ);const y=u.getMappedRange().slice(0),h=new Uint32Array(y,d,1)[0];return{vertices:new Float32Array(y,0,c/4),vertexStride:ie/4,indices:new Uint16Array(y,c,h)}}finally{u.destroy()}}async countTriangles(){const e=this.tiers.filter(i=>i.live.size).map(i=>({commands:i.buffers[2],slots:[...i.live.values()].filter(o=>!o.coarse).map(o=>o.slot)}));if(!e.length)return 0;const t=this.device,s=e.reduce((i,{commands:o})=>i+o.size,0),n=t.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const i=t.createCommandEncoder();let o=0;for(const{commands:f}of e)i.copyBufferToBuffer(f,0,n,o,f.size),o+=f.size;t.queue.submit([i.finish()]),await n.mapAsync(GPUMapMode.READ);const a=new Uint32Array(n.getMappedRange());let r=0;o=0;for(const{commands:f,slots:l}of e){for(const c of l)r+=a[(o+c*j)/4]/3;o+=f.size}return r}finally{n.destroy()}}afterSubmit(){if(!this.retired.length)return;const e=this.retired.splice(0),t=()=>this.release(e);this.device.queue.onSubmittedWorkDone().then(t,t)}release(e){for(const{buffers:t,bytes:s}of e){for(const n of t)n.destroy();this.budget.bytes-=s}}dispose(){const e=this.retired.splice(0);for(const t of this.tiers){t.buffers&&e.push({buffers:t.buffers,bytes:t.bytes});const s=[t.mergedIndices,t.mergedDraw,t.visibleJobs].filter(Boolean);s.length&&e.push({buffers:s,bytes:s.reduce((n,i)=>n+i.size,0)}),t.buffers=null,t.binding=null,t.mergedIndices=t.mergedDraw=t.visibleJobs=t.compactionBinding=t.visibleUpload=null,t.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:t,blocked:s,excluded:n}of this.proxyLevels)n.clear(),t.clear(),s.clear();this.triangles=0,this.scratch&&e.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:ae(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(e)}}const Me=new WeakMap,gt="Clay WebGPU surface",mt={destroy(){}};function Be(w,[e,t,s],n,i=0){const o=i?(1-1/(1<<i))*.5:0;return w.min.set(e*K+o-1,t*K+o-1,s*K+o-1).multiplyScalar(n),w.max.set((e+1)*K+o,(t+1)*K+o,(s+1)*K+o).multiplyScalar(n),w}function Ae(w,{buffers:[e,t,s,n],mergedIndices:i,mergedDraw:o},a){const r=a!==void 0,f=ie/4,l=(r?Te:Ue)/4,c=new we(new Float32Array(f*3),f),p=new we(new Float32Array(l*3),l),d=new Ne(r?new Uint16Array(3):new Uint32Array(3),1),u=new We(new Uint32Array(5),1),g=[[c,e],[p,n],[d,r?t:i],[u,r?s:o]];for(const[h,m]of g)w.get(h).buffer=m;const y=new Ye;return y.setAttribute("position",new Y(c,3,0)),y.setAttribute("normal",new Y(c,3,3)),y.setAttribute("color",new Y(p,3,0)),y.setAttribute("aRoughMetal",new Y(p,2,3)),y.setAttribute("aFlatness",new Y(p,2,5)),r&&y.setAttribute("aTranslucency",new Y(p,1,7)),y.setIndex(d),y.setIndirect(u,r?a*j:0),y.boundingSphere=new Ke,{geometry:y,bindings:g}}class De{static async create(e,t,s){const{device:n}=e;let i=Me.get(n);i||(i=ne.compile(n,!0),Me.set(n,i));const o=new ne(n,await i,!0,{...s,compact:!0});return new De(e,t,o,s)}constructor(e,t,s,{lodEnabled:n=!0,lodPixelThreshold:i=2.6}={}){this.backend=e,this.device=e.device,this.material=t,this.surface=s,this.renderTiers=s.tiers.map(o=>({tier:o,slotBounds:new Map,glassMeshes:o.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=n,this.lodPixelThreshold=i,this.lodLevel=0,this.regions=[],this.cut=new Set,this.cutRevision=0,this.compactionRuns=0,this.clipMatrix=new xe,this.inverseWorld=new xe,this.fineBounds=new Z,this.bufferSize=new qe,this.cameraPosition=new be,this.eyeTemp=new be,this.eyeFrusta=[new re,new re]}get mesh(){return this.renderTiers.find(e=>e.mesh?.visible)?.mesh??this.renderTiers.find(e=>e.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(e){this._previewKeys=e,this.cutFrame=void 0;for(const{glassMeshes:t}of this.renderTiers)if(t)for(const{key:s,mesh:n}of t.values())n.visible=!e?.has(s)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((e,t)=>e+t.renderedTriangles,0)}get hasCpuOverflow(){return this.surface.cpuKeys.size>0}forgetEmptyCpuChunk(e){this.surface.cpuKeys.delete(e)}get additiveCapacityReached(){return this.surface.additiveCapacityReached}get failure(){return this.surface.failure}async prewarm(e,t){await this.surface.prewarm(),this.volume=e,this.group=t,this.syncTiers()}*fineChunksInRegion(e){for(const{tier:t,slotBounds:s}of this.renderTiers)for(const[n,{box:i,coarse:o}]of s)!o&&e(i)&&(yield t.live.get(n))}*raycastChunks(e){for(const t of this.fineChunksInRegion(s=>e.intersectsBox(s)))this.previewKeys?.has(t.key)||(yield t)}needsPartition(e,t){return!this.surface.cpuKeys.has(t)&&!ge(e,...J(t))}canDispatch(e,t){return!this.surface.cpuKeys.has(t)&&ge(e,...J(t))}update(e,t,{live:s=e,gpuCandidates:n,liveKeys:i}={}){const o=s.rootLift,a=this.rootLift===void 0?0:o-this.rootLift;if(this.volume=s,this.group=t,!a&&!e.dirtyChunks.size&&!e.dirtyColorChunks.size)return[];const{device:r}=this,f=r.createCommandEncoder(),{gpuKeys:l,changed:c}=this.surface.rebuild(e,f,void 0,n,a,i);if(this.rootLift=o,n&&!e.maxChunkLevel)for(const p of e.dirtyChunks)this.surface.cpuKeys.add(p);return c&&(r.queue.submit([f.finish()]),this.surface.afterSubmit()),(c||a)&&this.syncTiers(),l}hasLodWork(e){return this.lodEnabled&&this.surface.hasProxyWork(e)}updateProxies(e,t=4,s=1/0){if(e!==this.volume||!this.hasLodWork(e))return 0;const n=this.device.createCommandEncoder(),i=this.surface.updateProxies(e,n,t,performance.now()+s);return i&&(this.device.queue.submit([n.finish()]),this.surface.afterSubmit(),this.syncTiers()),i}flushLodProxies(e){if(e!==this.volume)return 0;let t=0;for(;this.hasLodWork(e);)t+=this.updateProxies(e,_);return t}syncTiers(){this.cutFrame=void 0,this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const e of this.renderTiers){const{tier:t}=e;if(t.buffers){if(t.glass){this.hasGlass||=t.live.size>0,this.syncGlassTier(e);continue}(e.buffers!==t.buffers||e.mergedIndices!==t.mergedIndices)&&this.registerTier(e,this.group),e.mesh.visible=t.live.size>0,this.updateBounds(e,this.volume),e.mesh.visible||(e.renderedTriangles=0,this.compact(e,[]))}}}syncGlassTier({tier:e,glassMeshes:t,slotBounds:s}){for(const[n,i]of t){const o=e.live.get(n);(i.buffers!==e.buffers||!o||o.key!==i.key&&o!==i.record)&&(i.mesh.removeFromParent(),this.retireRegistration(i.registration),t.delete(n),s.delete(n))}for(const[n,i]of e.live){let o=t.get(n);if(!o){const l=Ae(this.backend,e,n),c=new ve(l.geometry,this.material.getGlassVariant());c.name="Clay WebGPU glass",c.matrixAutoUpdate=!1,c.matrixWorldAutoUpdate=!1,c.matrixWorld=this.group.matrixWorld,c.raycast=()=>{},et(c),o={key:i.key,mesh:c,registration:l,buffers:e.buffers},t.set(n,o),this.group.add(c)}o.key=i.key,o.record=i;const{mesh:a}=o,{geometry:r}=a,f=Be(r.boundingBox??=new Z,i.coords,this.volume.levelVoxelSize(i.level));i.mixed&&f.expandByScalar(this.volume.voxelSize),f.getBoundingSphere(r.boundingSphere),r.userData.hasFacetedVertices=i.hasFacetedVertices,a.visible=!this.previewKeys?.has(i.key),s.set(n,{box:f,coarse:0})}}registerTier(e,t){const{tier:s,registration:n}=e;e.mesh?.removeFromParent(),e.buffers=s.buffers,e.mergedIndices=s.mergedIndices,e.registration=Ae(this.backend,s);const i=e.mesh=new ve(e.registration.geometry,this.material);i.name=gt,i.userData.clayTier=s.name,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.matrixWorld=t.matrixWorld,i.raycast=()=>{},i.onBeforeRender=(o,a,r)=>this.cull(e,r,o),t.add(i),n&&this.retireRegistration(n)}updateBounds({tier:e,registration:t,slotBounds:s},n){const{geometry:i}=t,o=(i.boundingBox??=new Z).makeEmpty();let a=!1;for(const r of s.keys())e.live.has(r)||s.delete(r);for(const[r,{key:f,coords:l,level:c,coarse:p=0,mixed:d,hasFacetedVertices:u}]of e.live){a||=u===!0;const g=n.levelVoxelSize(c)*(1<<p);let y=s.get(r);if(y?.key!==f||y.size!==g||y.mixed!==d){const h=Be(y?.box??new Z,l,g,p);d&&h.expandByScalar(n.voxelSize);const m=(h.min.x+h.max.x)*.5,b=(h.min.y+h.max.y)*.5,v=(h.min.z+h.max.z)*.5;s.set(r,y={key:f,size:g,coarse:p,mixed:d,box:h,cx:m,cy:b,cz:v,distSq:0})}o.union(y.box),p||this.fineBounds.union(y.box)}o.getBoundingSphere(i.boundingSphere),i.userData.hasFacetedVertices=a}buildRegions(){const{surface:e}=this,t=new Map,s=this.regionByKey,n=a=>{for(;a.parent;)a.parent=a.parent.parent??a.parent,a=a.parent;return a},i=[];for(const a of e.slots.values()){const r={record:a,keys:[[],[],[]]};i.push(r),e.visitRenderAncestors([...a.coords,a.level],(f,l,c)=>{r.keys[c].push(f);const p=t.get(f);if(!p)t.set(f,r);else{const d=n(p),u=n(r);d!==u&&(u.parent=d)}})}const o=new Map;this.regionByKey=new Map,this.regionByProxy=new Map;for(const a of i){const r=n(a),{record:f,keys:l}=a;let c=o.get(r);c||(c={keys:[new Set,new Set,new Set],bounds:new Z,pinned:!1,level:s?.get(f.key)?.level??0},o.set(r,c)),this.regionByKey.set(f.key,c),c.keys[0].add(f.key),c.bounds.union(this.renderTiers[f.tierIndex].slotBounds.get(f.slot).box),c.pinned||=!!(f.level||f.mixed||f.tier.glass);for(let p=1;p<=2;p++)for(const d of l[p])c.keys[p].add(d),this.regionByProxy.set(d,c)}this.regions=[...o.values()],this.regionRevision=e.regionRevision}selectStereoCut(e,t,s){const{volume:n,surface:i}=this;this.regionRevision!==i.regionRevision&&this.buildRegions();const o=new Set,a=h=>i.visitRenderAncestors(J(h),m=>o.add(this.regionByProxy.get(m)));for(const h of n.dirtyChunks)a(h);for(const h of n.dirtyColorChunks)a(h);for(const h of i.cpuKeys)a(h);if(this.previewKeys)for(const h of this.previewKeys)a(h);const r=t.elements,f=Math.hypot(r[0],r[1],r[2]),l=Math.hypot(r[4],r[5],r[6]),c=Math.hypot(r[8],r[9],r[10]),p=Math.max(f,l,c),d=Math.min(f,l,c),u=s?.getRenderTarget?.()?.viewport?.w??s?.getDrawingBufferSize?.(this.bufferSize).y;this.inverseWorld.copy(t).invert();const g=this.spareCut??new Set;g.clear(),this.lodLevel=0;for(const h of this.regions){const m=h.level;if(h.level=0,this.lodEnabled&&p&&!h.pinned&&!o.has(h)){let b=0;for(const v of e){this.eyeTemp.setFromMatrixPosition(v.matrixWorld).applyMatrix4(this.inverseWorld);const B=Math.max(.05,h.bounds.distanceToPoint(this.eyeTemp)*d),x=(v.viewport?.w??u)||2145,C=n.voxelSize*p*.5*x*Math.abs(v.projectionMatrix.elements[5]);b=Math.max(b,v.isOrthographicCamera?C:C/B)}for(let v=1;v<=2;v++){const B=b*(1<<v-1),x=this.lodPixelThreshold;if((m>=v?B>x+.8:B>=x)||!i.proxyReady(v,h.keys[v],b))break;h.level=v}}this.lodLevel=Math.max(this.lodLevel,h.level);for(const b of h.keys[h.level])(!h.level||i.proxySlots.has(b))&&g.add(b)}let y=g.size!==this.cut.size;if(!y){for(const h of g)if(!this.cut.has(h)){y=!0;break}}return y&&this.cutRevision++,this.spareCut=this.cut,this.cut=g,g}cull(e,t,s){const{mesh:n,slotBounds:i,visibleEntries:o}=e,a=t.isArrayCamera?t.cameras:[t],r=s?.info?.frame;(r==null||this.cutFrame!==r||this.cutCamera!==t||this.regionRevision!==this.surface.regionRevision)&&(this.selectStereoCut(a,n.matrixWorld,s),this.cutFrame=r,this.cutCamera=t),o.length=0,this.cameraPosition.set(0,0,0);for(let l=0;l<a.length;l++){const c=a[l];this.clipMatrix.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(n.matrixWorld),(this.eyeFrusta[l]??=new re).setFromProjectionMatrix(this.clipMatrix,c.coordinateSystem,c.reversedDepth),this.eyeTemp.setFromMatrixPosition(c.matrixWorld),this.cameraPosition.add(this.eyeTemp)}a.length>1&&this.cameraPosition.multiplyScalar(1/a.length);let f=0;for(const[l,c]of i)this.cut.has(c.key)&&!this.previewKeys?.has(c.key)&&a.some((p,d)=>this.eyeFrusta[d].intersectsBox(c.box))&&(this.eyeTemp.set(c.cx,c.cy,c.cz).applyMatrix4(n.matrixWorld),c.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),c.slot=l,o.push(c),f+=e.tier.live.get(l).indexCount);e.renderedTriangles=f/3,o.length>1&&o.sort((l,c)=>l.distSq-c.distSq||l.slot-c.slot),this.compact(e,o)}compact(e,t){const{tier:s,compactedSlots:n,compactedRevision:i}=e;if(!(e.cutRevision===this.cutRevision&&i===s.revision&&n.length===t.length&&t.every(({slot:o},a)=>o===n[a]))){this.surface.compactVisible(s,t)&&this.compactionRuns++,n.length=t.length;for(let o=0;o<t.length;o++)n[o]=t[o].slot;e.compactedRevision=s.revision,e.cutRevision=this.cutRevision}}retireRegistration(e){const t=()=>{for(const[s]of e.bindings)this.backend.get(s).buffer=mt;e.geometry.dispose();for(const[s]of e.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(t,t)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)if(s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration),s.glassMeshes)for(const{mesh:n,registration:i}of s.glassMeshes.values())n.removeFromParent(),this.retireRegistration(i);const e=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>e.dispose(),()=>e.dispose())}}export{De as GpuClayMesh};
