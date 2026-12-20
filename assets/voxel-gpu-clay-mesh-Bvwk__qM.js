import{e as ye,g as H,s as De,V as xe,ej as ie,d as be,a3 as ve,a as qe,e3 as We,B as Ke,a4 as K,a0 as Ne}from"./OrbitControls-HEcIVwgH.js";import{V as Ye,t as J,ac as Xe,x as X,r as ee,bS as Je,bT as He,bU as $e,bV as Ze,D as ne,o as we,aj as Qe,C as N}from"./mr-tracking-CEo7rvVO.js";import"./i18n-tpaz98V8.js";const et=`// Uniform-grid Surface Nets. The positive sign-changing edge is owned by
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
`,I=64,te=24,Ae=28,Ue=32,j=20,Ce=16,q=20**3,O=18**3*8,F=17**2,W=17**3,Te=q+32,ze=Te+16,Pe=ze+F*4,Re=Math.ceil(18**3/32),Ee=Pe+Re*4,V=Ee+384*4,le=v=>v+3&-4,fe=1<<24,tt=1<<25,ue=I*4,Le=I*W*4,re=v=>I*(V+(v?O:0))+ue+Le,st=160*1024**2,ke=new WeakMap,it=[[0,14,2,0],[1,0,16,2],[2,0,2,18]],nt=ne[0]|ne[1]<<8|ne[2]<<16,rt=we[0]|we[1]<<8,Q=new Array(27),Y=new Uint32Array(324),oe=2,pe=[],ot=(v,e,t,s)=>`lod${s}:${ee(v,e,t)}`,D=Object.freeze([Object.freeze({name:"small",maxVertices:640,maxIndices:3840}),Object.freeze({name:"medium",maxVertices:1536,maxIndices:9216}),Object.freeze({name:"large",maxVertices:W,maxIndices:16**3*3*6})]);function de(v,e){return D.findIndex(t=>v<=t.maxVertices&&e<=t.maxIndices)}function he(v,e,t,s,n=0){if(!v.maxChunkLevel)return n===0;for(let i=-1;i<=1;i++)for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++)if(!v.isLeaf(e+a,t+r,s+i,n))return!1;return!0}function Ie(v,e,t,s,n){let i=0;for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)Q[i++]=v.getChunk(e+o,t+a,s+r,n)}function _e(v){Y.fill(0);for(let e=0;e<17;e++)for(let t=0;t<17;t++){const s=v[e*17+t];if(!s)continue;const n=s|s<<1,i=e*18+t;Y[i]|=n,Y[i+1]|=n,Y[i+18]|=n,Y[i+19]|=n}return Y}function at(v){if(!Q.some(t=>t?.glass))return!1;const e=_e(v);for(let t=0;t<18;t++)for(let s=0;s<18;s++){let n=e[t*18+s];const i=(t+15>>4)*9+(s+15>>4)*3,r=J(0,s-1&15,t-1&15);for(;n;){const a=n&-n;n^=a;const o=31-Math.clz32(a);if(Q[i+(o+15>>4)]?.glass?.[r+(o-1&15)])return!0}}return!1}function ct(v,e,t,s,n,i,r,a,o,f){return Ie(v,e,t,s,n),Ge(i,r,a,o,f)}function Ge(v,e,t,s,n,i=0){const r=_e(v);let a=!0,o=!1,f=0,c=0,l=-1;const p=n?.tier?.glass;s.fill(0);for(let d=0;d<18;d++){const u=d+15>>4;for(let g=0;g<18;g++){const y=d*18+g;let h=r[y];if(!h)continue;const m=u*9+(g+15>>4)*3,b=(d-1&15)<<8|(g-1&15)<<4,w=y*18;let M=0;for(;h;){const x=h&-h,k=31-Math.clz32(x);h^=x;let S=0,C=0;const A=(w+k)*2;if(i)ut((k-1)*i,(g-1)*i,(d-1)*i,i,e,A),S=e[A],C=e[A+1];else{const U=Q[m+(k+15>>4)];if(U){const R=b|k-1&15,P=R*3,z=R*2,T=U.rgb[P]|U.rgb[P+1]<<8|U.rgb[P+2]<<16;C=U.mat[z]|U.mat[z+1]<<8|(U.flat?.[R]??0)<<16,p&&U.glass&&(C|=U.glass[R]<<24);const E=U.sdf[R]<0||T!==nt||C!==rt;S=T|(E?fe:0)}e[A]=S,e[A+1]=C}const B=C>>>16&255;B>=2&&(o=!0),a&&(l<0?l=B:B!==l&&(a=!1),S&fe&&(f?(S!==f||C!==c)&&(a=!1):(f=S,c=C),M|=x))}if(a&&M){const x=w>>>5,k=w&31;s[x]|=M<<k,k>14&&(s[x+1]|=M>>>32-k)}}}return t[0]=a?f|tt:0,t[1]=a?c|Math.max(0,l)<<16:0,n&&(n.hasFacetedVertices=o),a}function ge(v,e,t,s,n,i){Ie(v,e,t,s,n),i.fill(127);for(let r=-2;r<18;r++)for(let a=-2;a<18;a++){const o=(r+2)*400+(a+2)*20,f=((r>>4)+1)*9+((a>>4)+1)*3;for(const[c,l,p,d]of it){const u=Q[f+c]?.sdf;if(!u)continue;const g=J(l,a&15,r&15);i.set(u.subarray(g,g+p),o+d)}}}function $(v){return Math.imul(v>>>7&16843009,16909320)>>>24}function Z(v){return v-=v>>>1&1431655765,v=(v&858993459)+(v>>>2&858993459),Math.imul(v+(v>>>4)&252645135,16843009)>>>24}function ae(v,e,t,s,n=0,i=new Uint8Array(q),r=new Uint32Array(F),a=new Uint32Array(F)){return ge(v,e,t,s,n,i),Oe(i,r,a)}function je(v,e,t,s,n,i){const r=n+2;for(let a=-1;a<=n;a++)for(let o=-1;o<=n;o++)for(let f=-1;f<=n;f++){const c=v.getChunk(e*n+f,t*n+o,s*n+a);i?c&&i(c.sdf,f,o,a):pe[f+1+r*(o+1+r*(a+1))]=c}}function lt(v,e,t,s,n,i=new Uint8Array(q),r=new Uint32Array(F),a=new Uint32Array(F)){const o=1<<n,f=o-1,c=16/o;return i.fill(Math.round(127/o)),je(v,e,t,s,o,(l,p,d,u)=>{const g=p*c,y=d*c,h=u*c,m=Math.max(g,-2),b=Math.min(g+c,18);for(let w=Math.max(h,-2);w<Math.min(h+c,18);w++)for(let M=Math.max(y,-2);M<Math.min(y+c,18);M++){const x=(w+2)*400+(M+2)*20+2;let k=J((m-g)*o,(M-y)*o,(w-h)*o);const S=f*16,C=f*256;for(let A=m;A<b;A++,k+=o){const B=l[k]+l[k+f]+l[k+S]+l[k+S+f]+l[k+C]+l[k+C+f]+l[k+C+S]+l[k+C+S+f],U=Math.round(B/(8*o));i[x+A]=B<0?Math.min(-1,U):U}}}),Oe(i,r,a)}function ft(v,e,t,s,n,i,r,a,o,f){const c=1<<n;je(v,e,t,s,c);const l=Ge(i,r,a,o,f,c);return pe.length=0,l}function ut(v,e,t,s,n,i){const r=s+2,a=pe[Math.floor(v/16)+1+r*(Math.floor(e/16)+1+r*(Math.floor(t/16)+1))];let o=0,f=0,c=0,l=0,p=0,d=0,u=0,g=0;if(a){const{sdf:y,rgb:h,mat:m,flat:b}=a,w=J(v&15,e&15,t&15),M=s-1;for(let x=0;x<8;x++){const k=w+M*((x&1)+((x&2)<<3)+((x&4)<<6));if(y[k]>=0)continue;o++,f+=h[k*3],c+=h[k*3+1],l+=h[k*3+2],p+=m[k*2],d+=m[k*2+1];const S=b?.[k]??0;u+=+(S===1),g+=+(S>=2)}}n[i]=o?fe|Math.round(f/o)|Math.round(c/o)<<8|Math.round(l/o)<<16:0,n[i+1]=o?Math.round(p/o)|Math.round(d/o)<<8|Ze(u,g,o)<<16:0}function Fe({field:v,cellRows:e}){for(let t=0;t<e.length;t++){let s=e[t];for(;s;){const n=s&-s;s^=n;const i=(1+Math.floor(t/17))*400+(1+t%17)*20+1+(31-Math.clz32(n));let r=0;for(let a=0;a<8;a++)v[i+(a&1)+(a&2)*10+(a&4)*100]&128&&(r|=1<<a);if($e[r])return!0}}return!1}function Oe(v,e,t){e.fill(0);const s=new Uint32Array(v.buffer,v.byteOffset,q/4);let n=0,i=131071;for(let o=0;o<17;o++)for(let f=0;f<17;f++){const c=(o+2)*100+(f+2)*5,l=($(s[c])>>>2|$(s[c+1])<<2|$(s[c+2])<<6|$(s[c+3])<<10|$(s[c+4])<<14)&131071;t[o*17+f]=l,n|=l,i&=l}if(!n||i===131071)return{vertexCount:0,edgeCount:0};let r=0;for(let o=0;o<16;o++)for(let f=0;f<16;f++){const c=o*17+f,l=t[c],p=(l^l>>>1)&65535,d=(l^t[c+1])&65535,u=(l^t[c+17])&65535;r+=Z(p)+Z(d)+Z(u);const g=p<<1,y=d|d<<1,h=u|u<<1;e[c]|=g,e[c+1]|=g|y,e[c+17]|=g|h,e[c+18]|=g|y|h}let a=0;for(const o of e)a+=Z(o);return{vertexCount:a,edgeCount:r}}function dt(v,e,t,s){if(!t?.regularEdges||de(t.vertexCount,t.indexCount)<0||t.strip.length%3||t.strip.some(o=>o>=t.prefixCount)||t.indexCount!==t.regularEdges*6+t.strip.length||t.vertexCount!==t.prefixCount+t.activeCells||t.vertices.length!==t.prefixCount*6||t.appearance.length!==t.prefixCount*8||t.masks.length!==384||t.cellRows.length!==F||t.seeds.length%2)return!1;ge(v,e[0],e[1],e[2],e[3]??0,s.field);const{field:n,cellRows:i}=s;i.fill(0);let r=0,a=0;for(let o=0;o<t.masks.length;o++){const f=o>>7,c=f===0?1:f===1?20:400,l=f===0?17:f===1?289:1,p=f===0?289:f===1?1:17;let d=t.masks[o];for(;d;){const u=(o&127)*32+31-Math.clz32(d&-d);d&=d-1;const g=u&15,y=u>>4&15,h=u>>8,m=g+20*y+400*h+842;if(!((n[m]^n[m+c])&128))return!1;const b=g+17*y+289*h+307;for(let w=0;w<4;w++){const M=b-(w&1?l:0)-(w&2?p:0);i[Math.floor(M/17)]|=1<<M%17}r++}}for(let o=0;o<t.seeds.length;o+=2){const f=t.seeds[o],c=Math.floor(f/17),l=1<<f%17;if(!(i[c]&l)||t.seeds[o+1]>=t.prefixCount)return!1;i[c]&=~l}for(let o=0;o<F;o++){if(i[o]!==t.cellRows[o])return!1;a+=Z(i[o])}return r!==t.regularEdges||a!==t.activeCells?!1:!e[3]||!Fe(s)}function ce(v,e,t){return v?4+(v.seeds.length?W*4:0)+v.vertices.byteLength+(t?v.prefixCount*e.slotSizes[3]/e.maxVertices:0)+(v.strip.length?le(v.strip.byteLength)+4:0):0}function ht(v,e,t,s,n){const i=Math.floor(e),r=Math.floor(t),a=Math.floor(s);e-=i,t-=r,s-=a;const o=i+r*20+a*400+842;let f=0,c=0,l=0,p=0;for(let u=0;u<8;u++){const g=v[o+(u&1)+(u&2)*10+(u&4)*100],y=u&1?e:1-e,h=u&2?t:1-t,m=u&4?s:1-s;f+=g*y*h*m,c+=g*(u&1?1:-1)*h*m,l+=g*y*(u&2?1:-1)*m,p+=g*y*h*(u&4?1:-1)}const d=Math.sqrt(c*c+l*l+p*p);return d?n*Math.abs(f)/d:1/0}class se{static async create(e,t={}){const s=t.materials===!0;return new se(e,await this.compile(e,s),s,t)}static async compile(e,t){const s=e.createShaderModule({code:et}),n=(await s.getCompilationInfo()).messages.filter(m=>m.type==="error");if(n.length)throw new Error(n.map(({lineNum:m,message:b})=>[m,b].join(" ")).join(`
`));const i=e.createBindGroupLayout({entries:Array.from({length:t?7:5},(m,b)=>({binding:b,visibility:GPUShaderStage.COMPUTE,buffer:{type:b===0||b===5?"read-only-storage":"storage"}}))}),r=e.createPipelineLayout({bindGroupLayouts:[i]}),a=e.createBindGroupLayout({entries:[3,7,8].map(m=>({binding:m,visibility:GPUShaderStage.COMPUTE,buffer:{type:m===7?"read-only-storage":"storage"}}))}),o=e.createPipelineLayout({bindGroupLayouts:[a]}),f=(m,b)=>e.createComputePipelineAsync({layout:b,compute:{module:s,entryPoint:m}}),[c,l,p]=await Promise.all([f(t?"materialCells":"cells",r),f("edges",r),f("compactIndices",o)]),d={layout:r,compute:{module:s,entryPoint:"materialCells",constants:{GLASS:1}}};let u,g;return{layout:i,cells:c,edges:l,compactLayout:a,compactIndices:p,compileGlassCells:()=>u??=e.createComputePipeline(d),prewarmGlassCells:()=>u??(g??=e.createComputePipelineAsync(d).then(m=>u??=m).finally(()=>{g=null}))}}constructor(e,t,s,n={}){this.device=e,Object.assign(this,t),this.colors=s,this.compact=n.compact===!0;const i=ke.get(e),r=n.budgetBytes??i?.limit??st;if(!Number.isSafeInteger(r)||r<0||i?.bytes>0&&i.limit!==r)throw new RangeError("GPU Clay requires a consistent device byte budget");this.budget=i??{bytes:0,limit:r},this.budget.limit=r,ke.set(e,this.budget),this.slots=new Map,this.proxySlots=new Map,this.trackProxies=this.compact||n.lodEnabled===!0,this.proxyLevels=Array.from({length:oe+1},()=>({dirty:new Map,blocked:new Map,excluded:new Set,meshes:0})),this.proxyBudget=1/0,this.spillToCpu=n.spillToCpu===!0,this.cpuKeys=new Set,this.regionRevision=0,this.tiers=(s&&this.compact?[...D,...D]:D).map((a,o)=>({...a,glass:o>=D.length,capacity:0,nextSlot:0,live:new Map,free:[],indexCount:0,revision:0,slotSizes:[a.maxVertices*te,a.maxIndices*2,j,...s?[a.maxVertices*(o>=D.length?Ue:Ae)]:[]]})),this.scan=Array.from({length:I+1},()=>({field:new Uint8Array(q),cellRows:new Uint32Array(F)})),this.signRows=new Uint32Array(F),this.jobUpload=new ArrayBuffer(I*V),this.materialUpload=s?new ArrayBuffer(I*O):null,this.retired=[],this.allocatedBytes=0,this.triangles=0,this.mergedCommand=new Uint32Array([0,1,0,0,0])}get additiveCapacityReached(){if(this.cpuKeys.size)return!0;const e=this.tiers.map(s=>0),t=e.slice();for(const[s,n]of this.tiers.entries()){if(!n.live.size)continue;const i=Math.min(8,Math.max(1,Math.ceil(n.live.size/16)));e[s]=n.live.size+i,t[s]=n.indexCount+Math.ceil(n.indexCount/n.live.size)*i}try{return this.planGrowth(e,t,this.budget.limit*.8),!1}catch(s){if(!(s instanceof RangeError))throw s;return!0}}planGrowth(e,t,s=this.budget.limit){const n=[];let i=this.scratch?0:re(this.colors);const{maxBufferSize:r,maxStorageBufferBindingSize:a}=this.device.limits,o=Math.min(r,a);for(const[f,c]of this.tiers.entries()){if(!e[f])continue;const l=Math.max(c.capacity,2**Math.ceil(Math.log2(e[f]))),p=l>c.capacity?c.slotSizes.map(m=>m*l):[],d=p.reduce((m,b)=>m+b,0),u=this.compact&&!c.glass,g=u&&t[f]*4>(c.mergedIndices?.size??0)?4*2**Math.ceil(Math.log2(t[f])):0,y=u&&l>c.capacity?l*Ce:0,h=u&&!c.mergedDraw?j:0;if(!(!d&&!g)){if(g>o||y>o||p.some(m=>m>o))throw new RangeError("GPU Clay mesh exceeds a device buffer limit");n.push({tier:c,capacity:l,sizes:p,bytes:d,indexBytes:g,jobBytes:y,drawBytes:h}),i+=d+g+y+h}}if(this.budget.bytes+i>s)throw new RangeError("GPU Clay mesh byte budget exceeded");return n}createScratch(){const e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,t=n=>this.device.createBuffer({size:n,usage:e});this.scratch={jobs:t(I*V),lookup:t(ue+Le),materials:this.colors?t(I*O):null};const s=re(this.colors);this.allocatedBytes+=s,this.budget.bytes+=s}growTier(e,{tier:t,capacity:s,sizes:n,bytes:i}){const r=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,a=[GPUBufferUsage.VERTEX,GPUBufferUsage.INDEX,GPUBufferUsage.INDIRECT,GPUBufferUsage.VERTEX],o=n.map((m,b)=>this.device.createBuffer({size:m,usage:r|a[b]})),[f,c,l,p]=o,{jobs:d,lookup:u,materials:g}=this.scratch,y=[d,u,f,c,l,...this.colors?[g,p]:[]],h=this.device.createBindGroup({layout:this.layout,entries:y.map((m,b)=>({binding:b,resource:{buffer:m}}))});if(t.buffers){for(const[m,b]of t.buffers.entries())e.copyBufferToBuffer(b,0,o[m],0,b.size);this.retired.push({buffers:t.buffers,bytes:t.bytes})}this.allocatedBytes+=i-(t.bytes??0),this.budget.bytes+=i,Object.assign(t,{capacity:s,buffers:o,binding:h,bytes:i})}growCompaction({tier:e,indexBytes:t,jobBytes:s,drawBytes:n}){const i=(r,a,o)=>{if(!a)return;const f=e[r];e[r]=this.device.createBuffer({label:`Clay ${e.name} ${r}`,size:a,usage:o}),this.allocatedBytes+=a-(f?.size??0),this.budget.bytes+=a,f&&this.retired.push({buffers:[f],bytes:f.size})};i("mergedIndices",t,GPUBufferUsage.STORAGE|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),i("visibleJobs",s,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),i("mergedDraw",n,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),s&&(e.visibleUpload=new Uint32Array(s/4)),e.compactionBinding=this.device.createBindGroup({layout:this.compactLayout,entries:[[3,e.buffers[1]],[7,e.visibleJobs],[8,e.mergedIndices]].map(([r,a])=>({binding:r,resource:{buffer:a}}))})}idleTrimDue(e=performance.now()){return e>=this.trimAfter&&this.tiers.some(t=>t.capacity>=4*Math.max(1,t.live.size))}trimIdleTiers(e=performance.now()){if(!this.idleTrimDue(e))return 0;this.trimAfter=e+2e3;const{device:t}=this;for(const s of this.tiers){if(s.capacity<4*Math.max(1,s.live.size))continue;const n=2**Math.ceil(Math.log2(Math.max(1,s.live.size))),i=s.slotSizes.map(u=>u*n),r=i.reduce((u,g)=>u+g,0),a=this.compact&&!s.glass,o=a?4*2**Math.ceil(Math.log2(Math.max(1,s.indexCount))):0,f=a?n*Ce:0;if(this.budget.bytes+r+o+f>this.budget.limit)continue;const c=t.createCommandEncoder(),l=s.buffers,p={...s,buffers:null,bytes:0};this.growTier(c,{tier:p,capacity:n,sizes:i,bytes:r}),a&&this.growCompaction({tier:p,indexBytes:o,jobBytes:f});const d=new Map;for(const[u,g]of s.live){const y=d.size;for(const[h,m]of s.slotSizes.entries())h!==2&&c.copyBufferToBuffer(l[h],u*m,p.buffers[h],y*m,m);t.queue.writeBuffer(p.buffers[2],y*j,new Uint32Array([g.indexCount,1,y*s.maxIndices,y*s.maxVertices,0])),d.set(y,g)}t.queue.submit([c.finish()]),this.retired.push({buffers:l,bytes:s.bytes}),this.allocatedBytes-=s.bytes;for(const[u,g]of d)g.slot=u;return Object.assign(s,p,{live:d,nextSlot:d.size,free:[],revision:s.revision+1}),this.afterSubmit(),1}return 0}async prewarm(){if(this.scratch)return;const{device:e,tiers:t}=this,s=D.length,n=!!t[s];n&&(this.glassCells=await this.prewarmGlassCells());const i=[8,2,0],r=t.map((m,b)=>i[b%D.length]),a=t.map((m,b)=>m.maxIndices*r[b]),o=this.planGrowth(r,a,this.budget.limit-(n?2*(V+O):0)),f=new Ye,c=f.ensureChunk(0,0,0);for(let m=2;m<14;m++)for(let b=2;b<14;b++)for(let w=2;w<14;w++)c.sdf[J(w,b,m)]=Math.round((Math.hypot(w-8,b-8,m-8)-4.5)*16);const{vertexCount:l,edgeCount:p}=ae(f,0,0,0),d={key:c.key,coords:[0,0,0],level:0,tier:t[0],tierIndex:0,vertexCount:l,indexCount:p*6},u=t.map(()=>[]);u[0].push({record:d});const g=[d];if(n){const m=f.ensureChunk(2,0,0);m.sdf.set(c.sdf),m.setGlass(J(8,4,8),Xe);const b={...d,key:m.key,coords:[2,0,0],tier:t[s],tierIndex:s};u[s].push({record:b}),g.push(b)}const y=e.createCommandEncoder();this.commitJobs(f,y,u,[],u.map(m=>m[0]?.record.indexCount??0),o),e.queue.submit([y.finish()]),this.afterSubmit(),this.compact&&this.compactVisible(d.tier,[d]);for(const m of u)m.length=0;const h=e.createCommandEncoder();this.commitJobs(f,h,u,g,t.map(()=>0)),e.queue.submit([h.finish()]),this.compact&&this.compactVisible(d.tier,[])}rebaseSlots(e,t){const s=[...this.slots.values()];this.slots.clear(),this.cpuKeys=new Set([...this.cpuKeys].flatMap(n=>{const[i,r,a,o=0]=X(n);return o+e<0?[]:[ee(i,r,a,o+e)]}));for(const n of s){const i=n.level+e;if(i<0){t.push(n);continue}n.level=i,n.key=ee(...n.coords,i),this.slots.set(n.key,n)}for(const n of this.proxySlots.values())t.push(n);for(const{dirty:n,blocked:i,excluded:r}of this.proxyLevels)n.clear(),i.clear(),r.clear()}rebuild(e,t,s,n,i=0){const r=this.tiers.map(x=>x.live.size),a=this.tiers.map(x=>x.indexCount),o=e.dirtyColorChunks.size?new Set([...e.dirtyChunks,...e.dirtyColorChunks]):e.dirtyChunks,f=[];i&&this.rebaseSlots(i,f),this.trackProxies&&this.invalidateProxies(e,o,f,!!i);for(const{tierIndex:x,indexCount:k}of f)r[x]--,a[x]-=k;const c=new Set;let l=!1;if(this.colors&&this.compact){for(const x of e.chunks.values())if(x.glass){l=!0;break}}const p=this.tiers.map(()=>[]);let d=0,u=0;for(const x of o){const[k,S,C,A=0]=X(x),B=this.slots.get(x),U=this.scan[Math.min(d,I)];let R=0,P=0,z;if(!e.isLeaf(k,S,C,A))this.cpuKeys.delete(x),c.add(x);else if((!n||n.has(x))&&!this.cpuKeys.has(x)&&he(e,k,S,C,A)){if(c.add(x),!this.colors&&!e.dirtyChunks.has(x))continue;(e.chunks.has(x)||(A===0?e.canMeshUniformAirChunk(k,S,C):e.getChunk(k+1,S,C,A)||e.getChunk(k,S+1,C,A)||e.getChunk(k,S,C+1,A)))&&({vertexCount:R,edgeCount:P}=ae(e,k,S,C,A,U.field,U.cellRows,this.signRows),A&&P&&Fe(U)?(c.delete(x),e.dirtyChunks.add(x),P=0):P&&(z=Je(e,k,S,C,A,U.cellRows)))}else if((!n||n.has(x))&&!this.cpuKeys.has(x)){const G=[k,S,C,A],me=n?n.get(x):He(e,...G);dt(e,G,me,U)?(z=me,R=z.vertexCount,P=z.regularEdges,c.add(x),e.recordMeshReads(x,z.reads,!1)):B&&e.dirtyChunks.add(x)}const T=P*6+(z?.strip.length??0),E=P&&l&&(z?.glass||at(U.cellRows)),L=P?de(R,T)+(E?D.length:0):-1,_=this.tiers[L];B&&B.tier!==_&&(f.push(B),r[B.tierIndex]--,a[B.tierIndex]-=B.indexCount),_&&(B?.tier!==_&&r[L]++,a[L]+=T-(B?.tier===_?B.indexCount:0),u+=ce(z,_,this.colors),p[L].push({plan:z,record:{key:x,coords:[k,S,C],level:A,tier:_,tierIndex:L,vertexCount:R,indexCount:T,regularEdges:P,prefixCount:z?.prefixCount??0,mixed:!!z?.masks,lastIndex:z?.strip.at(-1)},cache:d<I?U:null}),d++)}const y=d>I||p.filter(x=>x.length).length>1?V+(this.colors?O:0):0,h=(x,k)=>this.planGrowth(r,a,this.budget.limit-k-y*x);let m,b=!1;if(d)try{m=h(d,u)}catch(x){if(!(x instanceof RangeError)||!this.proxySlots.size&&!this.spillToCpu)throw x;const k=new Set(f);for(const S of this.proxySlots.values()){if(k.has(S))continue;f.push(S),r[S.tierIndex]--,a[S.tierIndex]-=S.indexCount;const{dirty:C,blocked:A}=this.proxyLevels[S.coarse];C.delete(S.key),A.set(S.key,S.coords),b=!0}try{m=h(d,u)}catch(S){if(!(S instanceof RangeError)||!this.spillToCpu)throw S;for(const[B,U]of this.tiers.entries())r[B]=U.live.size,a[B]=U.indexCount;for(const{tierIndex:B,indexCount:U}of f)r[B]--,a[B]-=U;let C=0,A=0;for(const[B,U]of p.entries()){const R=this.tiers[B];let P=0;for(const z of U){const{key:T,indexCount:E}=z.record,L=this.slots.get(T),_=L?.tier===R;r[B]+=+!_,a[B]+=E-(_?L.indexCount:0);try{const G=ce(z.plan,R,this.colors);h(C+1,A+G),A+=G,C++,U[P++]=z}catch(G){if(!(G instanceof RangeError))throw G;r[B]--,a[B]-=E,_&&f.push(L),c.delete(T),this.cpuKeys.add(T),e.dirtyChunks.add(T)}}U.length=P}m=C?h(C,A):void 0}}const w=this.commitJobs(e,t,p,f,a,m,s);b&&(this.proxyBudget=this.budget.bytes);for(const x of c)e.dirtyChunks.delete(x),e.clearDirtyColor(x);const M=p.reduce((x,k)=>x+k.length,0);return{updates:M,changed:M>0||f.length>0,...w,bytes:M*V+w.materialBytesUploaded,gpuKeys:[...c]}}invalidateProxies(e,t,s,n){this.regionRevision++;const i=!n&&this.proxySlots.size?new Set:null;for(const r of t)this.visitRenderAncestors(X(r),(a,o,f)=>{const{dirty:c,blocked:l,excluded:p}=this.proxyLevels[f];l.delete(a),p.delete(a),c.set(a,o),i&&this.proxySlots.has(a)&&i.add(a)});if(i)for(const r of i)s.push(this.proxySlots.get(r))}visitRenderAncestors([e,t,s,n=0],i){const r=1<<n,a=Math.floor(e/r),o=Math.floor(t/r),f=Math.floor(s/r);for(let c=1;c<=oe;c++){const l=1<<c,p=2*l/16,d=Math.floor((a-p)/l),u=Math.floor((a+1+p)/l),g=Math.floor((o-p)/l),y=Math.floor((o+1+p)/l),h=Math.floor((f-p)/l),m=Math.floor((f+1+p)/l);for(let b=h;b<=m;b++)for(let w=g;w<=y;w++)for(let M=d;M<=u;M++){const x=ot(M,w,b,c);i(x,[M,w,b],c)}}}retryBlockedProxies(){for(const{dirty:e,blocked:t}of this.proxyLevels){for(const[s,n]of t)e.set(s,n);t.clear()}}hasProxyWork(e){return e.strokeActive||e.dirtyChunks.size||e.dirtyColorChunks.size?!1:this.proxyLevels.some(({dirty:t,blocked:s})=>t.size||s.size&&this.budget.bytes<this.proxyBudget)}proxyReady(e,t,s=0){const{dirty:n,blocked:i,excluded:r,meshes:a}=this.proxyLevels[e];if(!t)return a>0&&!n.size&&!i.size&&!r.size;let o=!1;for(const f of t){if(n.has(f)||i.has(f)||r.has(f))return!1;const c=this.proxySlots.get(f);if(c&&s*c.error>.5)return!1;o||=!!c}return o}packRenderNode(e,t,s,n){const i=1<<s,[r,a,o]=t.map(y=>y*i);for(let y=-1;y<=i;y++)for(let h=-1;h<=i;h++)for(let m=-1;m<=i;m++){if(!e.isLeaf(r+m,a+h,o+y,0))return null;const b=ee(r+m,a+h,o+y);if(this.cpuKeys.has(b)||this.slots.get(b)?.tier.glass)return null}const f=lt(e,...t,s,n.field,n.cellRows,this.signRows),c=(i-1)/2,l=Array.from({length:16*i},(y,h)=>2+Math.floor((h-c)/i)),p=new Int8Array(n.field.buffer,n.field.byteOffset,q);let d=0,u,g;for(let y=0;y<i;y++)for(let h=0;h<i;h++)for(let m=0;m<i;m++){const b=e.getChunk(r+m,a+h,o+y);if(!b)continue;const{sdf:w,rgb:M,mat:x,flat:k}=b,S=[e.getChunk(r+m+1,a+h,o+y)?.sdf,e.getChunk(r+m,a+h+1,o+y)?.sdf,e.getChunk(r+m,a+h,o+y+1)?.sdf];for(let C=0;C<w.length;C++){const A=w[C]<0;if(A){const T=M[C*3]|M[C*3+1]<<8|M[C*3+2]<<16,E=x[C*2]|x[C*2+1]<<8|(k?.[C]??0)<<16;if(u??=T,g??=E,T!==u||E!==g)return null}const B=l[16*m+(C&15)]+20*l[16*h+(C>>4&15)]+400*l[16*y+(C>>8)];let U=!1;for(let T=0;T<8;T++){const E=(T&1)+(T&2)*10+(T&4)*100;if(!!(n.field[B+E]&128)===A){U=!0;break}}if(!U)return null;const R=C&15,P=C>>4&15,z=C>>8;for(let T=0;T<3;T++){const E=T===0?R:T===1?P:z,L=1<<4*T,_=E<15?w[C+L]:S[T]?.[C-15*L]??127;if(_<0===A)continue;const G=w[C]/(w[C]-_);d=Math.max(d,ht(p,(16*m+R-c+(T===0?G:0))/i,(16*h+P-c+(T===1?G:0))/i,(16*y+z-c+(T===2?G:0))/i,i))}}}return{...f,error:d}}updateProxies(e,t,s=4,n=1/0){if(!this.trackProxies||!this.hasProxyWork(e))return 0;this.budget.bytes<this.proxyBudget&&this.retryBlockedProxies();const i=this.tiers.map(l=>l.live.size),r=this.tiers.map(l=>l.indexCount),a=this.tiers.map(()=>[]);let o,f=0,c=0;for(let l=1;l<=oe;l++){const{dirty:p,blocked:d}=this.proxyLevels[l];for(const[u,g]of p){if(f>=Math.min(s,4)||f&&performance.now()>=n)break;f++,p.delete(u);const y=this.scan[c],h=this.packRenderNode(e,g,l,y);if(!h){this.proxyLevels[l].excluded.add(u);continue}const{vertexCount:m,edgeCount:b}=h;if(!b)continue;const w=b*6,M=de(m,w);i[M]++,r[M]+=w;try{o=this.planGrowth(i,r,this.budget.limit-(c?(c+1)*(V+(this.colors?O:0)):0))}catch(x){if(!(x instanceof RangeError))throw x;i[M]--,r[M]-=w,d.set(u,g);continue}a[M].push({record:{key:u,coords:g,level:0,coarse:l,error:h.error,tier:this.tiers[M],tierIndex:M,vertexCount:m,indexCount:w},cache:y}),c++}}return c&&this.commitJobs(e,t,a,[],r,o),this.proxyBudget=this.budget.bytes,c}commitJobs(e,t,s,n,i,r,a){if(this.trimAfter=performance.now()+2e3,r?.length){this.device.pushErrorScope("out-of-memory");try{this.scratch||this.createScratch();for(const c of r)c.bytes&&this.growTier(t,c),this.compact&&!c.tier.glass&&this.growCompaction(c)}finally{this.device.popErrorScope().then(c=>{c&&(this.failure=c)},c=>{this.failure=c})}}for(const c of n){const{key:l,tier:p,slot:d,indexCount:u,coarse:g}=c;g?(this.proxySlots.delete(l),this.proxyLevels[g].meshes--):(this.slots.get(l)===c&&this.slots.delete(l),this.triangles-=u/3),p.live.delete(d),p.free.push(d),p.revision++,t.clearBuffer(p.buffers[2],d*j,j)}const o=s.reduce((c,l)=>c+Math.ceil(l.length/I),0);let f=0;for(const[c,l]of s.entries()){const p=this.tiers[c];p.indexCount=i[c],l.length&&p.revision++;for(const{record:d}of l){const{coarse:u,key:g}=d,y=u?this.proxySlots:this.slots,h=y.get(g),m=h?.slot??p.free.pop()??p.nextSlot++;d.slot=m,y.set(g,d),p.live.set(m,d),u?this.proxyLevels[u].meshes++:this.triangles+=(d.indexCount-(h?.indexCount??0))/3}for(let d=0;d<l.length;d+=I)f+=this.dispatch(e,t,p,l,d,o>1,a,!r?.some(u=>u.tier===p&&u.bytes))}return{batches:o,materialBytesUploaded:f}}compactVisible(e,t){const{visibleUpload:s,maxIndices:n,maxVertices:i,live:r,mergedDraw:a}=e;let o=0,f=0,c=0;for(const{slot:u}of t){const{indexCount:g,lastIndex:y}=r.get(u);s[c++]=u*(n/2),s[c++]=o,s[c++]=g&-2,g&1&&this.device.queue.writeBuffer(e.mergedIndices,(o+g-1)*4,new Uint32Array([u*i+y])),s[c++]=u*i,o+=g,f=Math.max(f,g)}const{queue:l}=this.device;if(this.mergedCommand[0]=o,l.writeBuffer(a,0,this.mergedCommand),!o)return!1;l.writeBuffer(e.visibleJobs,0,s,0,c);const p=this.device.createCommandEncoder(),d=p.beginComputePass({label:"Clay compact indices"});return d.setPipeline(this.compactIndices),d.setBindGroup(0,e.compactionBinding),d.dispatchWorkgroups(Math.ceil(f/128),t.length),d.end(),l.submit([p.finish()]),!0}stage(e){if(this.budget.bytes+e>this.budget.limit)throw new RangeError("GPU Clay staging budget exceeded");const t=this.device.createBuffer({size:e,mappedAtCreation:!0,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC});return this.retired.push({buffers:[t],bytes:e}),this.budget.bytes+=e,t}stagePrefixes(e,t,s,n,i,r){let a=0;for(let u=n;u<n+i;u++)a+=ce(s[u].plan,t,this.colors);if((!a||!r)&&e.clearBuffer(this.scratch.lookup,0,i*4),!a)return[];const o=r?null:this.stage(a),f=r?new ArrayBuffer(a):o.getMappedRange(),c=[],l=[];let p=0;const d=(u,g,y,h)=>{h&&u.push([o,p,g,y,h]),p+=h};for(let u=0;u<i;u++){const{plan:g,record:y}=s[n+u];if(!g)continue;const{slot:h,indexCount:m,regularEdges:b}=y,{vertices:w,appearance:M,seeds:x,prefixCount:k,strip:S}=g;if(new Uint32Array(f,p,1)[0]=k,d(c,this.scratch.lookup,u*4,4),x.length){const C=new Uint32Array(f,p,W);for(let A=0;A<x.length;A+=2)C[x[A]]=x[A+1];d(c,this.scratch.lookup,ue+u*W*4,W*4)}if(new Float32Array(f,p,w.length).set(w),d(c,t.buffers[0],h*t.slotSizes[0],w.byteLength),this.colors){const C=t.glass?8:7,A=new Float32Array(f,p,k*C);for(let B=0;B<k;B++)A.set(M.subarray(B*8,B*8+C),B*C);d(c,t.buffers[3],h*t.slotSizes[3],A.byteLength)}S.length&&(new Uint16Array(f,p,S.length).set(S),d(l,t.buffers[1],h*t.slotSizes[1]+b*12,le(S.byteLength)),new Uint32Array(f,p,1)[0]=m,d(l,t.buffers[2],h*j,4))}if(r){this.device.queue.writeBuffer(this.scratch.lookup,0,new Uint32Array(i));for(const[,u,g,y,h]of c)this.device.queue.writeBuffer(g,y,f,u,h)}else{o.unmap();for(const u of c)e.copyBufferToBuffer(...u)}return l}dispatch(e,t,s,n,i,r,a,o){const f=Math.min(I,n.length-i),c=f*V,l=this.jobUpload,p=this.materialUpload;let d=0;for(let b=0;b<f;b++){const{record:w,cache:M,plan:x}=n[i+b],{coords:k,level:S,coarse:C,slot:A}=w,B=b*V,U=new Uint8Array(l,B,q),R=new Uint32Array(l,B+ze,F);M?(U.set(M.field),R.set(M.cellRows)):x?.masks?(ge(e,...k,S,U),R.set(x.cellRows)):ae(e,...k,S,U,R,this.signRows);const P=new Uint32Array(l,B+Te,4);if(P[3]=+!!x?.masks,x?.masks)new Uint32Array(l,B+Ee,384).set(x.masks);else if(x)for(let E=0;E<x.seeds.length;E+=2){const L=x.seeds[E];R[Math.floor(L/17)]&=~(1<<L%17)}const z=C?1<<C:1,T=(z-1)/(2*z);if(new Float32Array(l,B+q,4).set([k[0]*16+T,k[1]*16+T,k[2]*16+T,e.levelVoxelSize(S)*z]),new Uint32Array(l,B+q+16,4).set([A*s.maxVertices,A*s.maxIndices,A,s.maxVertices]),this.colors){const E=new Uint32Array(l,B+Pe,Re),L=new Uint32Array(p,d*O,O/4);P[2]=d,(C?ft:ct)(e,...k,C||S,R,L,P,E,w)||d++,w.hasFacetedVertices||=!!x?.faceted}}const u=d*O,g=this.scratch;if(r){const b=this.stage(c+u),w=new Uint8Array(b.getMappedRange());w.set(new Uint8Array(l,0,c)),u&&w.set(new Uint8Array(p,0,u),c),b.unmap(),t.copyBufferToBuffer(b,0,g.jobs,0,c),u&&t.copyBufferToBuffer(b,c,g.materials,0,u)}else this.device.queue.writeBuffer(g.jobs,0,l,0,c),u&&this.device.queue.writeBuffer(g.materials,0,p,0,u);const y=o&&!r&&!n.some(b=>b.plan?.strip.length),h=this.stagePrefixes(t,s,n,i,f,y),m=t.beginComputePass({timestampWrites:a?.pair("compute")});m.setBindGroup(0,s.binding),m.setPipeline(s.glass?this.glassCells??=this.compileGlassCells():this.cells),m.dispatchWorkgroups(Math.ceil(W/64),f),m.setPipeline(this.edges),m.dispatchWorkgroups(16**3/64,f),m.end();for(const b of h)t.copyBufferToBuffer(...b);return u}drawAll(e){for(const t of this.tiers){if(!t.live.size)continue;const[s,n,i]=t.buffers;e.setVertexBuffer(0,s),e.setIndexBuffer(n,"uint16");for(const[r,a]of t.live)a.coarse||e.drawIndexedIndirect(i,r*j)}}async read(e){const t=this.slots.get(e)??this.proxySlots.get(e);if(!t)return null;const{tier:s,slot:n,vertexCount:i,indexCount:r}=t,{device:a}=this,[o,f,c]=s.buffers,l=i*te,p=le(r*2),d=l+p,u=a.createBuffer({size:d+j,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const g=a.createCommandEncoder();g.copyBufferToBuffer(o,n*s.slotSizes[0],u,0,l),g.copyBufferToBuffer(f,n*s.slotSizes[1],u,l,p),g.copyBufferToBuffer(c,n*j,u,d,j),a.queue.submit([g.finish()]),await u.mapAsync(GPUMapMode.READ);const y=u.getMappedRange().slice(0),h=new Uint32Array(y,d,1)[0];return{vertices:new Float32Array(y,0,l/4),vertexStride:te/4,indices:new Uint16Array(y,l,h)}}finally{u.destroy()}}async countTriangles(){const e=this.tiers.filter(i=>i.live.size).map(i=>({commands:i.buffers[2],slots:[...i.live.values()].filter(r=>!r.coarse).map(r=>r.slot)}));if(!e.length)return 0;const t=this.device,s=e.reduce((i,{commands:r})=>i+r.size,0),n=t.createBuffer({size:s,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const i=t.createCommandEncoder();let r=0;for(const{commands:f}of e)i.copyBufferToBuffer(f,0,n,r,f.size),r+=f.size;t.queue.submit([i.finish()]),await n.mapAsync(GPUMapMode.READ);const a=new Uint32Array(n.getMappedRange());let o=0;r=0;for(const{commands:f,slots:c}of e){for(const l of c)o+=a[(r+l*j)/4]/3;r+=f.size}return o}finally{n.destroy()}}afterSubmit(){if(!this.retired.length)return;const e=this.retired.splice(0),t=()=>this.release(e);this.device.queue.onSubmittedWorkDone().then(t,t)}release(e){for(const{buffers:t,bytes:s}of e){for(const n of t)n.destroy();this.budget.bytes-=s}}dispose(){const e=this.retired.splice(0);for(const t of this.tiers){t.buffers&&e.push({buffers:t.buffers,bytes:t.bytes});const s=[t.mergedIndices,t.mergedDraw,t.visibleJobs].filter(Boolean);s.length&&e.push({buffers:s,bytes:s.reduce((n,i)=>n+i.size,0)}),t.buffers=null,t.binding=null,t.mergedIndices=t.mergedDraw=t.visibleJobs=t.compactionBinding=t.visibleUpload=null,t.live.clear()}this.slots.clear(),this.proxySlots.clear();for(const{dirty:t,blocked:s,excluded:n}of this.proxyLevels)n.clear(),t.clear(),s.clear();this.triangles=0,this.scratch&&e.push({buffers:Object.values(this.scratch).filter(Boolean),bytes:re(this.colors)}),this.scratch=null,this.allocatedBytes=0,this.release(e)}}const Se=new WeakMap,pt="Clay WebGPU surface",gt={destroy(){}};function Me(v,[e,t,s],n,i=0){const r=i?(1-1/(1<<i))*.5:0;return v.min.set(e*N+r-1,t*N+r-1,s*N+r-1).multiplyScalar(n),v.max.set((e+1)*N+r,(t+1)*N+r,(s+1)*N+r).multiplyScalar(n),v}function Be(v,{buffers:[e,t,s,n],mergedIndices:i,mergedDraw:r},a){const o=a!==void 0,f=te/4,c=(o?Ue:Ae)/4,l=new ve(new Float32Array(f*3),f),p=new ve(new Float32Array(c*3),c),d=new qe(o?new Uint16Array(3):new Uint32Array(3),1),u=new We(new Uint32Array(5),1),g=[[l,e],[p,n],[d,o?t:i],[u,o?s:r]];for(const[h,m]of g)v.get(h).buffer=m;const y=new Ke;return y.setAttribute("position",new K(l,3,0)),y.setAttribute("normal",new K(l,3,3)),y.setAttribute("color",new K(p,3,0)),y.setAttribute("aRoughMetal",new K(p,2,3)),y.setAttribute("aFlatness",new K(p,2,5)),o&&y.setAttribute("aTranslucency",new K(p,1,7)),y.setIndex(d),y.setIndirect(u,o?a*j:0),y.boundingSphere=new Ne,{geometry:y,bindings:g}}class Ve{static async create(e,t,s){const{device:n}=e;let i=Se.get(n);i||(i=se.compile(n,!0),Se.set(n,i));const r=new se(n,await i,!0,{...s,compact:!0});return new Ve(e,t,r,s)}constructor(e,t,s,{lodEnabled:n=!0,lodPixelThreshold:i=2.6}={}){this.backend=e,this.device=e.device,this.material=t,this.surface=s,this.renderTiers=s.tiers.map(r=>({tier:r,slotBounds:new Map,glassMeshes:r.glass?new Map:null,visibleEntries:[],compactedSlots:[],compactedRevision:-1,renderedTriangles:0})),this.lodEnabled=n,this.lodPixelThreshold=i,this.lodLevel=0,this.regions=[],this.cut=new Set,this.cutRevision=0,this.compactionRuns=0,this.clipMatrix=new ye,this.inverseWorld=new ye,this.fineBounds=new H,this.bufferSize=new De,this.cameraPosition=new xe,this.eyeTemp=new xe,this.eyeFrusta=[new ie,new ie]}get mesh(){return this.renderTiers.find(e=>e.mesh?.visible)?.mesh??this.renderTiers.find(e=>e.glassMeshes?.size)?.glassMeshes.values().next().value?.mesh}get previewKeys(){return this._previewKeys}set previewKeys(e){this._previewKeys=e,this.cutFrame=void 0;for(const{glassMeshes:t}of this.renderTiers)if(t)for(const{key:s,mesh:n}of t.values())n.visible=!e?.has(s)}get meshes(){return this.surface.slots.size}get stats(){return this.surface.triangles}get renderedTriangles(){return this.renderTiers.reduce((e,t)=>e+t.renderedTriangles,0)}get hasCpuOverflow(){return this.surface.cpuKeys.size>0}forgetEmptyCpuChunk(e){this.surface.cpuKeys.delete(e)}get additiveCapacityReached(){return this.surface.additiveCapacityReached}get failure(){return this.surface.failure}async prewarm(e,t){await this.surface.prewarm(),this.volume=e,this.group=t,this.syncTiers()}*fineChunksInRegion(e){for(const{tier:t,slotBounds:s}of this.renderTiers)for(const[n,{box:i,coarse:r}]of s)!r&&e(i)&&(yield t.live.get(n))}*raycastChunks(e){for(const t of this.fineChunksInRegion(s=>e.intersectsBox(s)))this.previewKeys?.has(t.key)||(yield t)}needsPartition(e,t){return!this.surface.cpuKeys.has(t)&&!he(e,...X(t))}canDispatch(e,t){return!this.surface.cpuKeys.has(t)&&he(e,...X(t))}update(e,t,s){const n=(s?.live??e).rootLift,i=this.rootLift===void 0?0:n-this.rootLift;if(this.volume=s?.live??e,this.group=t,!i&&!e.dirtyChunks.size&&!e.dirtyColorChunks.size)return[];const{device:r}=this,a=r.createCommandEncoder(),{gpuKeys:o,changed:f}=this.surface.rebuild(e,a,void 0,s?.gpuCandidates,i);if(this.rootLift=n,s&&!e.maxChunkLevel)for(const c of e.dirtyChunks)this.surface.cpuKeys.add(c);return f&&(r.queue.submit([a.finish()]),this.surface.afterSubmit()),(f||i)&&this.syncTiers(),o}hasLodWork(e){return this.lodEnabled&&this.surface.hasProxyWork(e)}updateProxies(e,t=4,s=1/0){if(e!==this.volume||!this.hasLodWork(e))return 0;const n=this.device.createCommandEncoder(),i=this.surface.updateProxies(e,n,t,performance.now()+s);return i&&(this.device.queue.submit([n.finish()]),this.surface.afterSubmit(),this.syncTiers()),i}flushLodProxies(e){if(e!==this.volume)return 0;let t=0;for(;this.hasLodWork(e);)t+=this.updateProxies(e,I);return t}syncTiers(){this.cutFrame=void 0,this.fineBounds.makeEmpty(),this.hasGlass=!1;for(const e of this.renderTiers){const{tier:t}=e;if(t.buffers){if(t.glass){this.hasGlass||=t.live.size>0,this.syncGlassTier(e);continue}(e.buffers!==t.buffers||e.mergedIndices!==t.mergedIndices)&&this.registerTier(e,this.group),e.mesh.visible=t.live.size>0,this.updateBounds(e,this.volume),e.mesh.visible||(e.renderedTriangles=0,this.compact(e,[]))}}}syncGlassTier({tier:e,glassMeshes:t,slotBounds:s}){for(const[n,i]of t){const r=e.live.get(n);(i.buffers!==e.buffers||!r||r.key!==i.key&&r!==i.record)&&(i.mesh.removeFromParent(),this.retireRegistration(i.registration),t.delete(n),s.delete(n))}for(const[n,i]of e.live){let r=t.get(n);if(!r){const c=Be(this.backend,e,n),l=new be(c.geometry,this.material.getGlassVariant());l.name="Clay WebGPU glass",l.matrixAutoUpdate=!1,l.matrixWorldAutoUpdate=!1,l.matrixWorld=this.group.matrixWorld,l.raycast=()=>{},Qe(l),r={key:i.key,mesh:l,registration:c,buffers:e.buffers},t.set(n,r),this.group.add(l)}r.key=i.key,r.record=i;const{mesh:a}=r,{geometry:o}=a,f=Me(o.boundingBox??=new H,i.coords,this.volume.levelVoxelSize(i.level));i.mixed&&f.expandByScalar(this.volume.voxelSize),f.getBoundingSphere(o.boundingSphere),o.userData.hasFacetedVertices=i.hasFacetedVertices,a.visible=!this.previewKeys?.has(i.key),s.set(n,{box:f,coarse:0})}}registerTier(e,t){const{tier:s,registration:n}=e;e.mesh?.removeFromParent(),e.buffers=s.buffers,e.mergedIndices=s.mergedIndices,e.registration=Be(this.backend,s);const i=e.mesh=new be(e.registration.geometry,this.material);i.name=pt,i.userData.clayTier=s.name,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.matrixWorld=t.matrixWorld,i.raycast=()=>{},i.onBeforeRender=(r,a,o)=>this.cull(e,o,r),t.add(i),n&&this.retireRegistration(n)}updateBounds({tier:e,registration:t,slotBounds:s},n){const{geometry:i}=t,r=(i.boundingBox??=new H).makeEmpty();let a=!1;for(const o of s.keys())e.live.has(o)||s.delete(o);for(const[o,{key:f,coords:c,level:l,coarse:p=0,mixed:d,hasFacetedVertices:u}]of e.live){a||=u===!0;const g=n.levelVoxelSize(l)*(1<<p);let y=s.get(o);if(y?.key!==f||y.size!==g||y.mixed!==d){const h=Me(y?.box??new H,c,g,p);d&&h.expandByScalar(n.voxelSize);const m=(h.min.x+h.max.x)*.5,b=(h.min.y+h.max.y)*.5,w=(h.min.z+h.max.z)*.5;s.set(o,y={key:f,size:g,coarse:p,mixed:d,box:h,cx:m,cy:b,cz:w,distSq:0})}r.union(y.box),p||this.fineBounds.union(y.box)}r.getBoundingSphere(i.boundingSphere),i.userData.hasFacetedVertices=a}buildRegions(){const{surface:e}=this,t=new Map,s=this.regionByKey,n=a=>{for(;a.parent;)a.parent=a.parent.parent??a.parent,a=a.parent;return a},i=[];for(const a of e.slots.values()){const o={record:a,keys:[[],[],[]]};i.push(o),e.visitRenderAncestors([...a.coords,a.level],(f,c,l)=>{o.keys[l].push(f);const p=t.get(f);if(!p)t.set(f,o);else{const d=n(p),u=n(o);d!==u&&(u.parent=d)}})}const r=new Map;this.regionByKey=new Map,this.regionByProxy=new Map;for(const a of i){const o=n(a),{record:f,keys:c}=a;let l=r.get(o);l||(l={keys:[new Set,new Set,new Set],bounds:new H,pinned:!1,level:s?.get(f.key)?.level??0},r.set(o,l)),this.regionByKey.set(f.key,l),l.keys[0].add(f.key),l.bounds.union(this.renderTiers[f.tierIndex].slotBounds.get(f.slot).box),l.pinned||=!!(f.level||f.mixed||f.tier.glass);for(let p=1;p<=2;p++)for(const d of c[p])l.keys[p].add(d),this.regionByProxy.set(d,l)}this.regions=[...r.values()],this.regionRevision=e.regionRevision}selectStereoCut(e,t,s){const{volume:n,surface:i}=this;this.regionRevision!==i.regionRevision&&this.buildRegions();const r=new Set,a=h=>i.visitRenderAncestors(X(h),m=>r.add(this.regionByProxy.get(m)));for(const h of n.dirtyChunks)a(h);for(const h of n.dirtyColorChunks)a(h);for(const h of i.cpuKeys)a(h);if(this.previewKeys)for(const h of this.previewKeys)a(h);const o=t.elements,f=Math.hypot(o[0],o[1],o[2]),c=Math.hypot(o[4],o[5],o[6]),l=Math.hypot(o[8],o[9],o[10]),p=Math.max(f,c,l),d=Math.min(f,c,l),u=s?.getRenderTarget?.()?.viewport?.w??s?.getDrawingBufferSize?.(this.bufferSize).y;this.inverseWorld.copy(t).invert();const g=this.spareCut??new Set;g.clear(),this.lodLevel=0;for(const h of this.regions){const m=h.level;if(h.level=0,this.lodEnabled&&p&&!h.pinned&&!r.has(h)){let b=0;for(const w of e){this.eyeTemp.setFromMatrixPosition(w.matrixWorld).applyMatrix4(this.inverseWorld);const M=Math.max(.05,h.bounds.distanceToPoint(this.eyeTemp)*d),x=(w.viewport?.w??u)||2145,k=n.voxelSize*p*.5*x*Math.abs(w.projectionMatrix.elements[5]);b=Math.max(b,w.isOrthographicCamera?k:k/M)}for(let w=1;w<=2;w++){const M=b*(1<<w-1),x=this.lodPixelThreshold;if((m>=w?M>x+.8:M>=x)||!i.proxyReady(w,h.keys[w],b))break;h.level=w}}this.lodLevel=Math.max(this.lodLevel,h.level);for(const b of h.keys[h.level])(!h.level||i.proxySlots.has(b))&&g.add(b)}let y=g.size!==this.cut.size;if(!y){for(const h of g)if(!this.cut.has(h)){y=!0;break}}return y&&this.cutRevision++,this.spareCut=this.cut,this.cut=g,g}cull(e,t,s){const{mesh:n,slotBounds:i,visibleEntries:r}=e,a=t.isArrayCamera?t.cameras:[t],o=s?.info?.frame;(o==null||this.cutFrame!==o||this.cutCamera!==t||this.regionRevision!==this.surface.regionRevision)&&(this.selectStereoCut(a,n.matrixWorld,s),this.cutFrame=o,this.cutCamera=t),r.length=0,this.cameraPosition.set(0,0,0);for(let c=0;c<a.length;c++){const l=a[c];this.clipMatrix.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(n.matrixWorld),(this.eyeFrusta[c]??=new ie).setFromProjectionMatrix(this.clipMatrix,l.coordinateSystem,l.reversedDepth),this.eyeTemp.setFromMatrixPosition(l.matrixWorld),this.cameraPosition.add(this.eyeTemp)}a.length>1&&this.cameraPosition.multiplyScalar(1/a.length);let f=0;for(const[c,l]of i)this.cut.has(l.key)&&!this.previewKeys?.has(l.key)&&a.some((p,d)=>this.eyeFrusta[d].intersectsBox(l.box))&&(this.eyeTemp.set(l.cx,l.cy,l.cz).applyMatrix4(n.matrixWorld),l.distSq=this.eyeTemp.distanceToSquared(this.cameraPosition),l.slot=c,r.push(l),f+=e.tier.live.get(c).indexCount);e.renderedTriangles=f/3,r.length>1&&r.sort((c,l)=>c.distSq-l.distSq||c.slot-l.slot),this.compact(e,r)}compact(e,t){const{tier:s,compactedSlots:n,compactedRevision:i}=e;if(!(e.cutRevision===this.cutRevision&&i===s.revision&&n.length===t.length&&t.every(({slot:r},a)=>r===n[a]))){this.surface.compactVisible(s,t)&&this.compactionRuns++,n.length=t.length;for(let r=0;r<t.length;r++)n[r]=t[r].slot;e.compactedRevision=s.revision,e.cutRevision=this.cutRevision}}retireRegistration(e){const t=()=>{for(const[s]of e.bindings)this.backend.get(s).buffer=gt;e.geometry.dispose();for(const[s]of e.bindings)this.backend.delete(s)};this.device.queue.onSubmittedWorkDone().then(t,t)}dispose(){if(!this.surface)return;for(const s of this.renderTiers)if(s.mesh?.removeFromParent(),s.registration&&this.retireRegistration(s.registration),s.glassMeshes)for(const{mesh:n,registration:i}of s.glassMeshes.values())n.removeFromParent(),this.retireRegistration(i);const e=this.surface;this.surface=null,this.device.queue.onSubmittedWorkDone().then(()=>e.dispose(),()=>e.dispose())}}export{Ve as GpuClayMesh};
