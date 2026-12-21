import{G as He,e as _e,B as Ke,a3 as ze,a as $e,e4 as Je,a4 as J,g as Ee,a1 as Qe,d as Ze,V as Se,W as Ae,d_ as en,dt as nn}from"./OrbitControls-B3DnL_jJ.js";const je=160*1024*1024,ve=new WeakMap;function tn(e){return ve.has(e)||ve.set(e,new rn(e)),ve.get(e)}class rn{#t=new Map;#e=0;#n=0;#r=0;constructor(n){this.device=n}allocate(n){const{size:t}=n,r=this.#e+this.#n+t;if(!Number.isSafeInteger(t)||t<=0||t%4||r>je)return null;let i;try{i=this.device.createBuffer(n)}catch{return null}return i?(this.#t.set(i,t),this.#e+=t,this.#r=Math.max(r,this.#r),i):null}retire(n,t){const r=this.#t.get(n);if(!r)return;this.#t.delete(n),this.#e-=r,this.#n+=r;const i=()=>{n.destroy(),this.#n-=r};if(!t)i();else return t.then(i,i)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#r,limitBytes:je}}}const ae=4096,sn=656*4,re=ae*2,oe=2,R=5,P=e=>4/(1<<e);function on(e,n,t=0){return e>=40*n?-2:e>=16*n?-1:t}function Pe(e,n,t,r=0){return e+32768+65536*(n+32768+65536*(t+32768+65536*r))}const Z=e=>Math.max(0,Math.min(1,e)),Ie=e=>e?.x!==void 0?[e.x,e.y,e.z]:[e?.[0],e?.[1],e?.[2]];function an(e){const n=e.color??[123,196,247],t=typeof n=="number"?[n>>16&255,n>>8&255,n&255]:n.isColor?n.clone().convertLinearToSRGB().toArray():n,r=Math.max(t[0],t[1],t[2])<=1&&typeof n!="number"?255:1,i=s=>Math.round(Z(t[s]*r/255)*255);return(i(0)|i(1)<<8|i(2)<<16|Math.round(3*Z(e.roughness??.65))<<24|Math.round(3*Z(e.metallic??0))<<26|(e.flatness==null?0:e.flatness?2:1)<<28|(e.glass?1<<30:0)|2147483648)>>>0}function ln(e,n){if(!e)return null;const t=Ie(e.from??e.to).map(o=>o/n),r=Ie(e.to??e.from).map(o=>o/n),i=e.radius/n,s=e.detailLevel??0;if(!Number.isInteger(s)||s<-2||s>3)return null;const a=oe+on(e.radius,n,s),u=Z(e.strength??1),v=Z(e.blend??0)*i;if(![...t,...r,i,u,v].every(Number.isFinite)||!(i>0&&u>0)||!Number.isInteger(a)||a<0||a>R||!["add","carve"].includes(e.op??"add"))return null;const l=r.map((o,f)=>o-t[f]);return e.color!=null&&typeof e.color!="number"&&!e.color.isColor&&!(e.color.length>=3&&[e.color[0],e.color[1],e.color[2]].every(Number.isFinite))?null:{from:t,to:r,delta:l,radius:i,level:a,strength:u,blend:v,carve:e.op==="carve",paint:an(e)}}function ee({from:e,delta:n},t,r,i){const s=[0,1];for(let a=0;a<3;a++){if(!n[a])continue;const u=(t[a]-e[a])/n[a],v=(r[a]-e[a])/n[a];u>0&&u<1&&s.push(u),v>0&&v<1&&s.push(v)}s.length>2&&s.sort((a,u)=>a-u);for(let a=1;a<s.length;a++){const u=(s[a-1]+s[a])/2;let v=0,l=0,o=0;for(let d=0;d<3;d++){const k=e[d]+u*n[d];if(k>=t[d]&&k<=r[d])continue;const B=e[d]-(k<t[d]?t[d]:r[d]);v+=n[d]**2,l+=n[d]*B,o+=B*B}const f=v?Math.max(s[a-1],Math.min(s[a],-l/v)):0;if((v*f+2*l)*f+o<=i*i)return!0}return!1}function Fe(e,n,t,r=0,i=0){const s=e.radius+i,a=[],u=[];let v=1;for(let o=0;o<3;o++)if(a[o]=Math.floor((Math.min(e.from[o],e.to[o])-s-r)/n),u[o]=Math.floor((Math.max(e.from[o],e.to[o])+s+r)/n),v*=u[o]-a[o]+1,a[o]<-32768||u[o]>32767||v>ae*8)return null;const l=[];for(let o=a[2];o<=u[2];o++)for(let f=a[1];f<=u[1];f++)for(let d=a[0];d<=u[0];d++){const k=[d*n-r,f*n-r,o*n-r],B=[k[0]+n+2*r,k[1]+n+2*r,k[2]+n+2*r];ee(e,k,B,s)&&l.push({x:d,y:f,z:o,level:t,key:Pe(d,f,o,t)})}return l}class un{table=new Int32Array(re*4);entries=new Map;levels=new Uint32Array(R+1);clear(){this.entries.clear(),this.table.fill(0),this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(n){const t=[];let r=0;for(let i=R;i>=n.level;i--){if(i>n.level&&!this.levels[i])continue;const s=8*P(i),a=n.delta.reduce((l,o)=>l*(1+(Math.abs(o)+2*n.radius)/s),1);let u;if(i>n.level&&a>this.entries.size){u=[];for(const l of this.entries.values()){if(l.level!==i)continue;const o=[l.x*s,l.y*s,l.z*s];ee(n,o,o.map(f=>f+s),n.radius)&&u.push(l)}}else if(u=Fe(n,s,i),!u)return null;const v=[];for(const l of u){const o=this.entries.get(l.key);o?v.push(o):i===n.level&&(v.push(l),r++)}v.length&&t.push({level:i,bricks:v})}return this.entries.size+r<=ae?t:null}insert(n){const{x:t,y:r,z:i,level:s}=n;n.slot=this.entries.size,this.entries.set(n.key,n),this.levels[s]++;let a=(Math.imul(t,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791)^Math.imul(s,2654435761))&re-1;for(;this.table[a*4+3];)a=a+1&re-1;this.table.set([t,r,i,s<<16|n.slot+1],a*4)}}const O=Object.freeze({solid:!0}),cn=Object.freeze({}),ne=e=>16*P(e),Le=(e,n)=>({x:e.x*2+(n&1),y:e.y*2+(n>>1&1),z:e.z*2+(n>>2),level:e.level+1});function be(e,n,t=0){const r=ne(n.level),i=P(e.level)+t,s=[n.x*r-i,n.y*r-i,n.z*r-i];return ee(e,s,s.map(a=>a+r+2*i),e.radius+(e.blend||e.carve||t?.5*P(e.level):0))}function Te(e,n){const t=P(e.level),r=ne(n.level),i=e.carve?16:e.oldMax,s=e.radius-Math.sqrt(3)*t-((1-e.strength)*i+t/32)/e.strength;if(s<=r/2)return!1;const[a,u,v]=e.delta,l=a*a+u*u+v*v||1;for(let o=0;o<8;o++){const f=(n.x+(o&1))*r-e.from[0],d=(n.y+(o>>1&1))*r-e.from[1],k=(n.z+(o>>2))*r-e.from[2],B=Math.max(0,Math.min(1,(f*a+d*u+k*v)/l));if((f-B*a)**2+(d-B*u)**2+(k-B*v)**2>=s*s)return!1}return!0}function Re(e,n,t){if(e?.children)return e.children[t];if(!e?.add)return e;if(be(e.add,n))return Te(e.add,n)?O:e}function fn(e,n){if(!n.carve||n.strength!==1||e.level!==n.level)return!1;const t=n.radius-e.radius-(e.blend?.5*P(e.level):0);return t<0?!1:e.from.every((r,i)=>r===n.from[i]&&e.to[i]===n.to[i])?!0:t>.001&&ee(n,e.from,e.from,t-.001)&&ee(n,e.to,e.to,t-.001)}function We(e,n,t,r){if(!e&&t.carve||e===O&&!t.carve||!be(t,n))return e;if(Te(t,n))return t.carve?void 0:O;const i=e?.add;if(!(i&&fn(i,t))){if(n.level<r||e?.children){const s=[];for(let a=0;a<8;a++){const u=Le(n,a);s.push(We(Re(e,u,a),u,t,r))}return s.every(a=>!a)?void 0:s.every(a=>a===O)?O:{children:s}}return e?cn:{add:t}}}function Ce(e,n,t){const r=ne(t);return e?.level===t&&n.every((i,s)=>Math.abs(i-e.pos[s])<.8*r)?e:{level:t,pos:n.map(i=>Math.round(i/r)*r)}}function dn(e,n,t){function r(s,a,u,v){if(n!=null)return!1;const l=ne(v);for(const o of e){if(v>=o.level-t)continue;const f=o.pos;if(Math.abs((s+.5)*l-f[0])<1.5*l&&Math.abs((a+.5)*l-f[1])<1.5*l&&Math.abs((u+.5)*l-f[2])<1.5*l)return!0}return!1}function i({x:s,y:a,z:u,level:v}){let l=0,o=0;if(n==null){let f=1;for(let d=u-1;d<=u+1;d++)for(let k=a-1;k<=a+1;k++)for(let B=s-1;B<=s+1;B++,f<<=1)v&&!r(B>>1,k>>1,d>>1,v-1)?l|=f:r(B,k,d,v)&&(o|=f)}return{coarse:l,fine:o}}return{split:r,masks:i}}class pn{roots=new Map;clear(){this.roots.clear(),this.tip=this.eye=null,this.bias=0,this.oldMax=1,this.interior=0,this.rings=[]}constructor(n,t){this.capacity=n,this.fixed=t==null?null:t+oe,this.clear()}plan(n,t){const r=this.fixed??(n?Math.min(R,n.level+1):this.tip?.level),i=n?Ce(this.tip,n.to,r):this.tip,s=t?Ce(this.eye,t.pos,t.level):this.eye;if(!n&&(s===this.eye||this.fixed!=null))return;const a=this.fixed??0,u=n?new Map(this.roots):this.roots;if(n){n.oldMax=this.oldMax;const l=P(n.level),o=Fe(n,ne(a),a,l,.5*l);if(!o)return null;for(const f of o){const d=We(u.get(f.key)?.node,f,n,r);d?u.set(f.key,{b:f,node:d}):u.delete(f.key)}}const v=[i,s].filter(Boolean);for(let l=0;l<=(this.fixed==null?R:0);l++){const{split:o,masks:f}=dn(v,this.fixed,l),d=[],k=Array(R+1).fill(0);let B=0;const U=(F,A)=>{if(!A||d.length>this.capacity)return;const{x:j,y:D,z:Y,level:T}=F;if(o(j,D,Y,T))for(let M=0;M<8;M++){const E=Le(F,M);U(E,Re(A,E,M))}else if(A===O)B++;else{const M=P(T);k[T]++,d.push({...F,key:Pe(j,D,Y,T),pitch:M,...f(F),changed:!!(n&&be(n,F,2*M))})}};for(const{b:F,node:A}of u.values())U(F,A);if(d.length<=this.capacity)return{roots:u,leaves:d,tip:i,eye:s,rings:k,interior:B,bias:l,oldMax:n?.carve?Math.max(this.oldMax,4*P(n.level)):this.oldMax}}return null}commit({leaves:n,...t}){Object.assign(this,t)}}const vn=`// Distances and positions are in base voxel units. Only coverage bits make
// inherited samples authoritative. Missing corner weight goes to the parent.
struct Brick {
  sdf: array<u32, 128>,
  paint: array<u32, 512>,
  coverage: array<u32, 16>,
}
struct Params {
  first: u32,
  limit: u32,
  level: u32,
  levels: u32,
  _pad: f32,
  size: f32,
  radius: f32,
  strength: f32,
  start: vec3f,
  blend: f32,
  delta: vec3f,
  paint: u32,
  carve: u32,
}
struct Sample { d: f32, paint: u32 }
@group(0) @binding(0) var<uniform> cfg: Params;
@group(0) @binding(1) var<storage, read> table: array<vec4i>;
@group(0) @binding(2) var<storage, read_write> pool: array<Brick>;
@group(0) @binding(3) var<storage, read> jobs: array<vec4i>;

fn lookup(b: vec3i, level: u32) -> u32 {
  let p = vec3u(b);
  var h = ((p.x * 73856093u) ^ (p.y * 19349663u) ^ (p.z * 83492791u) ^ (level * 2654435761u)) & 8191u;
  for (var i = 0u; i < 8192u; i++) {
    let entry = table[h];
    if (entry.w == 0) { break; }
    if ((u32(entry.w) >> 16u) == level && all(entry.xyz == b)) {
      return (u32(entry.w) & 65535u) - 1u;
    }
    h = (h + 1u) & 8191u;
  }
  return 0xffffffffu;
}

fn xyz(i: u32, n: u32) -> vec3i {
  return vec3i(vec3u(i % n, (i / n) % n, i / (n * n)));
}

fn distanceAt(slot: u32, i: u32, scale: f32) -> f32 {
  let word = bitcast<i32>(pool[slot].sdf[i / 4u]);
  return f32(extractBits(word, (i % 4u) * 8u, 8u)) / (32.0 * scale);
}

fn field(pos: vec3f, levels: u32) -> Sample {
  var result = Sample(0.0, 0u);
  var remaining = 1.0;
  var best = 0.0;
  for (var l = 5i; l >= 0; l--) {
    let bit = 1u << u32(l);
    if ((levels & bit) == 0u) { continue; }
    let scale = f32(bit) * 0.25;
    let p = pos * scale;
    let base = vec3i(floor(p));
    var weight = 0.0;
    var cached = vec3i(0x7fffffff);
    var slot = 0xffffffffu;
    for (var j = 0u; j < 8u; j++) {
      let corner = xyz(j, 2u);
      let factors = mix(vec3f(1) - fract(p), fract(p), vec3f(corner));
      let w = factors.x * factors.y * factors.z;
      if (w == 0.0) { continue; }
      let q = base + corner;
      let b = q >> vec3u(3);
      if (any(b != cached)) {
        cached = b;
        slot = lookup(b, u32(l));
      }
      // A frame can contain later inserts. They are invisible until initialized.
      if (slot >= cfg.limit) { continue; }
      let local = vec3u(q) & vec3u(7);
      let i = local.x + 8u * local.y + 64u * local.z;
      if ((pool[slot].coverage[i / 32u] & (1u << (i % 32u))) == 0u) { continue; }
      result.d += remaining * w * distanceAt(slot, i, scale);
      weight += w;
      let color = pool[slot].paint[i];
      if (remaining * w > best && color != 0u) {
        best = remaining * w;
        result.paint = color;
      }
    }
    remaining *= 1.0 - weight;
    if (remaining <= 0.0) { break; }
  }
  result.d += remaining;
  return result;
}
`,gn=`var<workgroup> bytes: array<u32, 64>;
var<workgroup> masks: array<u32, 64>;

@compute @workgroup_size(64)
fn brush(@builtin(workgroup_id) g: vec3u, @builtin(local_invocation_index) lane: u32) {
  let job = jobs[cfg.first + g.y];
  let fresh = job.w < 0;
  let slot = select(u32(job.w), u32(~job.w), fresh);
  let i = g.x * 64u + lane;
  let scale = f32(1u << cfg.level) * 0.25;
  let p = vec3f(job.xyz * 8 + xyz(i, 8u)) / scale;
  let v = p - cfg.start;
  let t = clamp(dot(v, cfg.delta) / max(dot(cfg.delta, cfg.delta), 1e-20), 0.0, 1.0);
  let d = length(v - cfg.delta * t) - cfg.radius;
  var covered = false;
  if (!fresh) {
    covered = (pool[slot].coverage[i / 32u] & (1u << (i % 32u))) != 0u;
  }
  var old: Sample;
  if (covered) {
    old = Sample(distanceAt(slot, i, scale), pool[slot].paint[i]);
  } else {
    old = field(p, cfg.levels & ((1u << cfg.level) - 1u));
  }
  var value = old.d;
  var color = old.paint;
  if (d <= 0.5 / scale) {
    let sign = select(1.0, -1.0, cfg.carve != 0u);
    let a = old.d * sign;
    let h = max(cfg.blend - abs(a - d), 0.0);
    let united = min(a, d) - h * h / max(4.0 * cfg.blend, 1e-20);
    if (united < a) {
      value = mix(value, sign * united, cfg.strength);
      color = cfg.paint;
      covered = true;
    }
  }
  pool[slot].paint[i] = color;
  bytes[lane] = u32(i32(round(clamp(value * 32.0 * scale, -127.0, 127.0)))) & 255u;
  masks[lane] = u32(covered);
  // Every packed word belongs to exactly one workgroup.
  storageBarrier();
  workgroupBarrier();
  if (lane < 16u) {
    let j = lane * 4u;
    pool[slot].sdf[g.x * 16u + lane] = bytes[j] | (bytes[j+1u] << 8u) |
      (bytes[j+2u] << 16u) | (bytes[j+3u] << 24u);
  }
  if (lane < 2u) {
    var mask = 0u;
    for (var k = 0u; k < 32u; k++) { mask |= masks[lane * 32u + k] << k; }
    pool[slot].coverage[g.x * 2u + lane] = mask;
  }
}
`,hn=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
struct Counts { vertices: atomic<u32>, quads: atomic<u32> }
struct Draw {
  indexCount: atomic<u32>, instanceCount: u32, firstIndex: u32, baseVertex: i32, firstInstance: u32,
}
@group(0) @binding(4) var<storage, read_write> scratch: array<Sample>;
@group(0) @binding(5) var<storage, read_write> vertices: array<Vertex>;
@group(0) @binding(6) var<storage, read_write> appearance: array<f32>;
@group(0) @binding(7) var<storage, read_write> quads: array<vec2u>;
@group(0) @binding(8) var<storage, read_write> counts: array<Counts>;
@group(0) @binding(9) var<storage, read_write> indices: array<u32>;
@group(0) @binding(10) var<storage, read_write> merged: Draw;

// Temporary cell-to-vertex map, reused by the next batch after edges.
@group(0) @binding(11) var<storage, read_write> cellIds: array<u32>;
@group(0) @binding(12) var<storage, read> rings: array<vec4u>;
const cells = 5832u;
const strides = array<u32, 3>(1u, 3u, 9u);
fn linear(p: vec3i, n: i32) -> u32 {
  return u32(p.x + n * (p.y + n * p.z));
}
fn raw(batch: u32, p: vec3i) -> Sample {
  return scratch[batch * 9261u + linear(p + vec3i(2), 21)];
}
fn region(p: vec3i) -> u32 {
  return linear((p >> vec3u(4)) + vec3i(1), 3);
}
fn coarseCell(p: vec3i, mask: u32) -> bool {
  return (mask & (1u << region(p))) != 0u;
}
// A hanging node belongs to the coarser face. Interpolating the same
// coarse endpoints prevents a fine-only crossing on an unsplit edge.
fn at(batch: u32, p: vec3i, mask: u32) -> Sample {
  let odd = p & vec3i(1);
  if (mask == 0u || all(odd == vec3i(0)) || all((p & vec3i(15)) != vec3i(0))) {
    return raw(batch, p);
  }
  var incident = 1u << region(p);
  for (var a = 0u; a < 3u; a++) {
    if ((p[a] & 15) == 0) { incident |= incident >> strides[a]; }
  }
  if ((incident & mask) == 0u) { return raw(batch, p); }
  var result = Sample(0.0, 0u);
  var count = 0.0;
  for (var c = 0u; c < 8u; c++) {
    let q = xyz(c, 2u);
    if (any(q > odd)) { continue; }
    let s = raw(batch, p - odd + q * 2);
    result.d += s.d;
    count += 1.0;
    if (s.paint != 0u) { result.paint = s.paint; }
  }
  result.d /= count;
  return result;
}
fn cellIndex(batch: u32, p: vec3i, mask: u32) -> u32 {
  // A 2x2 group of ghost cells shares a single coarse dual vertex.
  let q = select(p, max(p & vec3i(-2), vec3i(-1)), coarseCell(p, mask));
  return batch * cells + linear(q + vec3i(1), 18);
}

@compute @workgroup_size(64)
fn resample(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= 9261u) { return; }
  let job = jobs[cfg.first + id.y];
  let local = xyz(id.x, 21u) - vec3i(2);
  let info = rings[job.w];
  // The second halo is needed only for a coarse neighbor's dual vertex.
  if (info.x == 0u && (any(local < vec3i(-1)) || any(local > vec3i(16))) && id.x != 0u) { return; }
  let p = job.xyz * 16 + local;
  let pitch = 4.0 / f32(1u << info.z);
  scratch[id.y * 9261u + id.x] = field(vec3f(p) * pitch, cfg.levels);
  if (id.x == 0u) {
    atomicStore(&counts[job.w].vertices, 0u);
    atomicStore(&counts[job.w].quads, 0u);
  }
}

fn writePaint(index: u32, paint: u32) {
  let rgb = unpack4x8unorm(paint).xyz;
  let c = select(pow((rgb + .055) / 1.055, vec3f(2.4)), rgb / 12.92, rgb <= vec3f(.04045));
  let base = index * 7u;
  appearance[base] = c.x;
  appearance[base+1u] = c.y;
  appearance[base+2u] = c.z;
  appearance[base+3u] = f32((paint >> 24u) & 3u) / 3.0;
  appearance[base+4u] = f32((paint >> 26u) & 3u) / 3.0;
  let mode = (paint >> 28u) & 3u;
  appearance[base+5u] = f32(mode == 1u);
  appearance[base+6u] = f32(mode == 2u);
}

@compute @workgroup_size(64)
fn dual(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= cells) { return; }
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  let p = xyz(id.x, 18u) - vec3i(1);
  let coarse = coarseCell(p, info.x);
  let cell = id.y * cells + id.x;
  if (cellIndex(id.y, p, info.x) != cell) { return; }
  cellIds[cell] = vertexLimit;
  if (info.x == 0u && any(p == vec3i(16))) { return; }
  let width = select(1, 2, coarse);
  let origin = select(p, p & vec3i(-2), coarse);
  let pitch = 4.0 / f32(1u << info.z);
  var d: array<f32, 8>;
  var inside = 0u;
  var paint = 0u;
  var nearest = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let s = at(id.y, origin + xyz(c, 2u) * width, info.x);
    d[c] = s.d;
    inside += u32(s.d < 0.0);
    if (s.paint != 0u && abs(s.d) < nearest) {
      nearest = abs(s.d);
      paint = s.paint;
    }
  }
  if (inside == 0u || inside == 8u) { return; }
  let local = atomicAdd(&counts[job.w].vertices, 1u);
  if (local >= vertexLimit) { return; }
  cellIds[cell] = local;
  var sum = vec3f(0);
  var n = vec3f(0);
  var count = 0.0;
  for (var c = 0u; c < 8u; c++) {
    for (var a = 0u; a < 3u; a++) {
      let bit = 1u << a;
      if ((c & bit) != 0u) { continue; }
      let b = d[c + bit];
      n[a] += b - d[c];
      if ((d[c] < 0.0) != (b < 0.0)) {
        var q = vec3f(xyz(c, 2u));
        q[a] = d[c] / (d[c] - b);
        sum += q;
        count += 1.0;
      }
    }
  }
  // Identical integer origins on both sides of a block boundary.
  let position = (vec3f(job.xyz * 16 + origin) / f32(width) +
    clamp(sum / count, vec3f(.001), vec3f(.999))) * ((pitch * f32(width)) * cfg.size);
  if (dot(n,n) < 1e-16) { n = vec3f(0,1,0); }
  n = normalize(n);
  let index = u32(job.w) * vertexLimit + local;
  vertices[index] = Vertex(array(position.x, position.y, position.z), array(n.x, n.y, n.z));
  writePaint(index, paint);
}

// Minimal-edge traversal. Among incident cells the first finest one
// owns the polygon. Include the positive faces when a coarse neighbor
// cannot own that edge. A repeated coarse vertex turns a quad into a fan
// triangle, encoded with the high bit of the last index.
@compute @workgroup_size(64)
fn edges(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= 4913u) { return; }
  let slot = u32(jobs[cfg.first + id.y].w);
  let info = rings[slot];
  let p = xyz(id.x, 17u);
  if (info.x == 0u && any(p == vec3i(16))) { return; }
  let negative = at(id.y, p, info.x).d < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    if (p[axis] == 16) { continue; }
    var end = p;
    end[axis]++;
    if (negative == (at(id.y, end, info.x).d < 0.0)) { continue; }
    var u = vec3i(0);
    var v = vec3i(0);
    u[(axis + 1u) % 3u] = 1;
    v[(axis + 2u) % 3u] = 1;
    let incident = vec4u(region(p), region(p-u), region(p-v), region(p-u-v));
    let bits = vec4u(1u) << incident;
    if (any((bits & vec4u(info.y)) != vec4u(0))) { continue; }
    var owner = 0u;
    for (var j = 0u; j < 4u; j++) {
      if ((bits[j] & info.x) == 0u) { owner = incident[j]; break; }
    }
    if (owner != 13u) { continue; }
    let a = cellIds[cellIndex(id.y, p, info.x)];
    let b = cellIds[cellIndex(id.y, p-u, info.x)];
    let c = cellIds[cellIndex(id.y, p-u-v, info.x)];
    let d = cellIds[cellIndex(id.y, p-v, info.x)];
    var ids = select(vec4u(a,d,c,b), vec4u(a,b,c,d), negative);
    if (any(ids >= vec4u(vertexLimit))) { continue; }
    if (ids.x == ids.y || ids.y == ids.z) {
      ids = vec4u(ids.x, ids.z, ids.w, 32768u);
    } else if (ids.z == ids.w || ids.w == ids.x) {
      ids.w = 32768u;
    }
    let q = atomicAdd(&counts[slot].quads, 1u);
    if (q < quadLimit) {
      quads[slot * quadLimit + q] = ids.xz | (ids.yw << vec2u(16u));
    }
  }
}

var<workgroup> offset: u32;
var<workgroup> triangles: atomic<u32>;
@compute @workgroup_size(64)
fn compact(@builtin(workgroup_id) g: vec3u, @builtin(local_invocation_index) lane: u32) {
  let slot = u32(jobs[cfg.first + g.x].w);
  let count = min(atomicLoad(&counts[slot].quads), quadLimit);
  var singles = 0u;
  let transition = rings[slot].x != 0u;
  if (transition) {
    for (var i = lane; i < count; i += 64u) {
      singles += quads[slot * quadLimit + i].y >> 31u;
    }
  }
  if (singles != 0u) { atomicAdd(&triangles, singles); }
  workgroupBarrier();
  if (lane == 0u) {
    offset = atomicAdd(&merged.indexCount, count * 6u - atomicLoad(&triangles) * 3u);
    atomicStore(&triangles, 0u);
  }
  workgroupBarrier();
  for (var i = lane; i < count; i += 64u) {
    let packed = quads[slot * quadLimit + i];
    let lo = (packed & vec2u(65535u)) + vec2u(slot * vertexLimit);
    let hi = (packed >> vec2u(16u)) + vec2u(slot * vertexLimit);
    let quad = packed.y < 0x80000000u;
    var dst = offset + 6u * i;
    if (transition) { dst = offset + atomicAdd(&triangles, select(3u, 6u, quad)); }
    indices[dst] = lo.x;
    indices[dst+1u] = hi.x;
    indices[dst+2u] = lo.y;
    if (quad) {
      indices[dst+3u] = lo.x;
      indices[dst+4u] = lo.y;
      indices[dst+5u] = hi.y;
    }
  }
}
`,L=1024,V=8,yn=18**3,he=1248,ye=1248,ie=16384,se=256,De=256,bn=24,mn=28,xn=new _e,ge=new WeakMap,G=4,Q=8,wn=16,qe=32,kn=64,_=128,Bn=256,Ne=[["params",se*De,kn|Q],["table",re*16,_|Q],["pool",ae*sn,_|G],["jobs",ie*16,_|Q],["scratch",V*21**3*8,_],["vertices",L*he*bn,_|qe|G],["appearance",L*he*mn,_|qe|G],["quads",L*ye*8,_],["draws",L*8,_|G],["indices",L*ye*6*4,_|wn|G],["merged",20,_|Bn|Q|G],["cellIds",V*yn*4,_],["rings",L*16,_|Q]],Mn=Ne.reduce((e,[,n])=>e+n,0),Ge={brush:[0,1,2,3],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};function zn(e){const n=e?.backend,t=n?.device;return!!(n?.isWebGPUBackend!==!1&&n?.get&&t?.createBuffer&&t.createShaderModule&&t.createComputePipeline&&t.createBindGroup&&t.createCommandEncoder&&t.queue?.writeBuffer&&t.queue.submit)}function Sn(e){if(ge.has(e))return ge.get(e);const n=s=>e.createShaderModule({code:vn+`
`+s}),t=n(gn),r=n(`const vertexLimit = ${he}u;
const quadLimit = ${ye}u;
`+hn),i={};for(const s of Object.keys(Ge))i[s]=e.createComputePipeline({label:"Clay V2 "+s,layout:"auto",compute:{module:s==="brush"?t:r,entryPoint:s}});return ge.set(e,i),i}function An(e,n,t){const r=new Ke,i=new ze(new Float32Array(18),6),s=new ze(new Float32Array(21),7),a=new $e(new Uint32Array(3),1),u=new Je(new Uint32Array(5),1),v=[[i,5],[s,6],[a,9],[u,10]];for(const[o,f]of v)e.get(o).buffer=n[f];r.setAttribute("position",new J(i,3,0)),r.setAttribute("normal",new J(i,3,3)),r.setAttribute("color",new J(s,3,0)),r.setAttribute("aRoughMetal",new J(s,2,3)),r.setAttribute("aFlatness",new J(s,2,5)),r.setIndex(a),r.setIndirect(u,0),r.boundingBox=new Ee,r.boundingSphere=new Qe,r.userData.hasFacetedVertices=!1;const l=new Ze(r,t);return l.name="Clay V2 WebGPU surface",l.visible=l.frustumCulled=!1,l.raycast=()=>{},{mesh:l,release(){for(const[o]of v)e.get(o).buffer={destroy(){}};r.dispose();for(const[o]of v)e.delete?.(o)}}}function In({renderer:e,material:n,group:t,baseVoxelSize:r=.006,displayLevel:i}={}){if(!Number.isFinite(r)||r<=0||i!=null&&(!Number.isInteger(i)||i<0||i>R-oe))throw new RangeError("Invalid Clay V2 grid");const s=new pn(L,i),a=new Uint32Array(L*4),u=new Se,v=new Se,l=new He;l.name="Clay V2",t?.add(l);const o=new un,f=new Map,d=new Set,k=[],B=new Uint32Array(se*64),U=new Float32Array(B.buffer),F=new Int32Array(ie*4),A=[],j=[],D=new Map,Y=[],T=new _e,M={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayCapacity:L,displayVoxelSize:r/2**(i??1),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let E,N,me,I,te=!1,C=0,W=0,le=0,ue=0,X=[],ce=0,H=null;function K(c){return M.lastRefusal=c,M.refusals++,!1}function fe(){if(te||!n||!zn(e))return!1;if(I)return E===e.backend.device;E=e.backend.device,N=tn(E);const c=N.getStats();if(c.liveBytes+c.retiredBytes+Mn>c.limitBytes)return!1;try{me=Sn(E);for(const[y,g,p]of Ne){const m=N.allocate({label:"Clay V2 "+y,size:g,usage:p});if(!m)throw new Error("Allocation refused");j.push(m)}return I=An(e.backend,j,n),l.add(I.mesh),!0}catch(y){for(const g of j.splice(0))N.retire(g);return M.initializationError=y.message,!1}}fe();function de(c,y=0,g){const p=W++*64;return B.set([c,o.entries.size,y,ue],p),U[p+5]=r,g&&(U.set([g.radius,g.strength,...g.from,g.blend,...g.delta],p+6),B[p+15]=g.paint,B[p+16]=Number(g.carve)),p*4}function pe({x:c,y,z:g,slot:p},m=!1){F.set([c,y,g,m?~p:p],C++*4)}function xe(c){s.commit(c);const y=new Set(c.leaves.map(p=>p.key));for(const[p,m]of f)y.has(p)||(f.delete(p),d.delete(m),k.push(m.slot),M.recycledBlocks++);const g=I.mesh.geometry.boundingBox.makeEmpty();for(const p of c.leaves){const{x:m,y:S,z,pitch:b,coarse:h,fine:x}=p;let w=f.get(p.key);if(!w){const q=new Ee,$=b*r;q.min.set(m*16-2,S*16-2,z*16-2).multiplyScalar($),q.max.set(m*16+18,S*16+18,z*16+18).multiplyScalar($),w={...p,slot:k.pop()??f.size,box:q},f.set(p.key,w),d.add(w)}g.union(w.box),(p.changed||w.coarse!==h||w.fine!==x)&&d.add(w),w.coarse=h,w.fine=x,a.set([h,x,p.level,0],4*w.slot)}M.displayVoxelSize=P(Math.max(0,c.rings.findLastIndex(p=>p)))*r}function Oe(c){if(!fe())return K("unavailable");const y=ln(c,r);if(!y)return K("invalid segment");const g=o.plan(y);if(!g)return K("authored capacity");const p=s.plan(y);if(!p)return K("display capacity");const m=p.leaves.length,S=g.reduce((z,b)=>z+b.bricks.length,0);if(C+S+2*m>ie||W+g.length+Math.ceil(m/V)+1>se)return K("command capacity");H??=ce;for(const{level:z,bricks:b}of g){const h=C;for(const x of b){const w=x.slot===void 0;w&&o.insert(x),pe(x,w)}ue|=1<<z,A.push(["brush",de(h,z,y),8,b.length])}return M.authoredVoxelSize=P(y.level)*r,(y.paint>>>28&3)===2&&(I.mesh.geometry.userData.hasFacetedVertices=!0),xe(p),!0}function Ve(c){l.updateWorldMatrix(!0,!0,!0),M.visibilityFallback=null;const y=c?.cameras?.[0]??c;if(y?.matrixWorld&&i==null){c.cameras?.length||y.updateWorldMatrix?.(!0,!1),u.setFromMatrixPosition(y.matrixWorld);const b=c.cameras?.[1]?.matrixWorld;b&&u.lerp(v.setFromMatrixPosition(b),.5),l.worldToLocal(u).divideScalar(r);const h=l.matrixWorld.getMaxScaleOnAxis();if(Number.isFinite(u.lengthSq())&&h>0){const x=oe+1;let w=s.eye?.level??x;for(;w<R&&h>=2**(w-x+1);)w++;for(;w>x&&h<.85*2**(w-x);)w--;const q=s.plan(null,{pos:u.toArray(),level:w});q&&C+2*q.leaves.length<=ie&&W+Math.ceil(q.leaves.length/V)+1<=se&&xe(q)}}const g=[...f.values()];if(!c)return g;function p(b){return M.visibilityFallback=b,g}const m=c.isArrayCamera||c.cameras?.length>0,S=m?c.cameras:[c];if(!S?.length)return p("waiting for eyes");for(let b=0;b<S.length;b++){const h=S[b];m||h.updateWorldMatrix?.(!0,!1);const x=h?.projectionMatrix,w=h?.matrixWorldInverse,q=h?.coordinateSystem??c.coordinateSystem??Ae;if(!x?.isMatrix4||!w?.isMatrix4||x.equals(xn)||q!==Ae&&q!==en)return p("invalid eye");T.multiplyMatrices(x,w).multiply(l.matrixWorld);const $=T.determinant();if(!Number.isFinite($)||$===0)return p("invalid transform");const Be=Y[b]??=new nn;if(Be.setFromProjectionMatrix(T,q,h.reversedDepth??c.reversedDepth),Be.planes.some(Me=>!Number.isFinite(Me.constant+Me.normal.lengthSq())))return p("invalid frustum")}const z=g.filter(b=>S.some((h,x)=>Y[x].intersectsBox(b.box)));return m&&!z.length?p("stereo all-miss"):z}function Ue(c,y,g,p,m){const S=me[y];let z=D.get(S);z||D.set(S,z=new Map),z.has(g)||z.set(g,E.createBindGroup({layout:S.getBindGroupLayout(0),entries:Ge[y].map(b=>({binding:b,resource:b===0?{buffer:j[0],offset:g,size:De}:{buffer:j[b]}}))})),c.setPipeline(S),c.setBindGroup(0,z.get(g)),c.dispatchWorkgroups(p,m,1)}function Ye(c){if(ce++,!f.size&&!A.length||!fe())return!1;const y=performance.now(),g=Ve(c);if(!A.length&&!d.size&&X.length===g.length&&g.every((h,x)=>X[x]===h))return!1;M.lastBrushBricks=C,M.lastDisplayBlocks=d.size;let p=C;for(const h of d)pe(h);for(;p<C;p+=V){const h=de(p),x=Math.min(V,C-p);A.push(["resample",h,145,x],["dual",h,92,x],["edges",h,77,x])}if(g.length){const h=de(C);for(const x of g)pe(x);A.push(["compact",h,g.length,1])}const m=E.queue;le!==o.entries.size&&(m.writeBuffer(j[1],0,o.table),le=o.entries.size),d.size&&m.writeBuffer(j[12],0,a),W&&m.writeBuffer(j[0],0,B,0,W*64),C&&m.writeBuffer(j[3],0,F,0,C*4),m.writeBuffer(j[10],0,new Uint32Array([0,1,0,0,0]));const S=E.createCommandEncoder(),z=S.beginComputePass();for(const h of A)Ue(z,...h);z.end(),m.submit([S.finish()]),H!==null&&(M.triggerToSubmitFrames=ce-H),H=null;const{mesh:b}=I;return f.size||b.geometry.boundingBox.makeEmpty(),b.geometry.boundingBox.getBoundingSphere(b.geometry.boundingSphere),b.visible=g.length>0,X=g,d.clear(),C=W=A.length=0,M.lastComputeCpuMs=performance.now()-y,!0}function we(){if(o.clear(),f.clear(),k.length=0,s.clear(),d.clear(),le=ue=C=W=A.length=0,H=null,X=[],M.visibilityFallback=null,I){const{mesh:c}=I;c.visible=!1,c.geometry.boundingBox.makeEmpty(),c.geometry.boundingSphere.makeEmpty(),c.geometry.userData.hasFacetedVertices=!1}}function Xe(){if(te||(te=!0,we(),l.removeFromParent(),!I))return;I.mesh.removeFromParent();const c=E.queue.onSubmittedWorkDone?.()??Promise.resolve();c.then(I.release,I.release);for(const y of j.splice(0))N.retire(y,c);D.clear(),I=null}function ke(){const c=N?.getStats();return{...M,...o.getStats(),activeBricks:o.entries.size,displayBlocks:f.size,interiorBlocks:s.interior,displayRings:s.rings.slice(),ringBias:s.bias??0,visibleBlocks:X.length,gpuPeakBytes:c?.peakBytes??0,gpuLiveBytes:c?.liveBytes??0,gpuRetiredBytes:c?.retiredBytes??0,ready:!!I&&!te}}return{applyStrokeSegment:Oe,flushCompute:Ye,getMeshGroup:()=>l,clear:we,dispose:Xe,getStats:ke,getTelemetry:ke}}export{mn as APPEARANCE_BYTES,Mn as ARENA_BYTES,un as AuthoredPool,je as LIMIT_BYTES,ye as SLOT_QUADS,he as SLOT_VERTICES,rn as V2Allocator,bn as VERTEX_BYTES,on as brushLevel,In as createClayV2Engine,zn as isWebGPUReady};
