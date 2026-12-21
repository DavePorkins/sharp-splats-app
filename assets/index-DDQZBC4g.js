import{G as nn,e as ze,g as G,B as Ge,V as ke,a3 as Re,a as tn,e4 as rn,a4 as ne,a1 as sn,d as on,W as We,d_ as an,dt as ln}from"./OrbitControls-B3DnL_jJ.js";import{v as un}from"./main-DQrvO-rl.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-Ph1L2dPd.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const Ne=160*1024*1024,Be=new WeakMap;function cn(e){return Be.has(e)||Be.set(e,new fn(e)),Be.get(e)}class fn{#t=new Map;#e=0;#n=0;#r=0;constructor(n){this.device=n}allocate(n){const{size:i}=n,r=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||r>Ne)return null;let o;try{o=this.device.createBuffer(n)}catch{return null}return o?(this.#t.set(o,i),this.#e+=i,this.#r=Math.max(r,this.#r),o):null}retire(n,i){const r=this.#t.get(n);if(!r)return;this.#t.delete(n),this.#e-=r,this.#n+=r;const o=()=>{n.destroy(),this.#n-=r};if(!i)o();else return i.then(o,o)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#r,limitBytes:Ne}}}const de=4096,dn=656*4,ae=de*2,Ie=2,O=5,C=e=>4/(1<<e);function pn(e,n,i=0){return e>=40*n?-2:e>=16*n?-1:i}function J(e,n,i,r=0){return e+32768+65536*(n+32768+65536*(i+32768+65536*r))}const re=e=>Math.max(0,Math.min(1,e)),Ve=e=>e?.x!==void 0?[e.x,e.y,e.z]:[e?.[0],e?.[1],e?.[2]];function hn(e){const n=e.color??[123,196,247],i=typeof n=="number"?[n>>16&255,n>>8&255,n&255]:n.isColor?n.clone().convertLinearToSRGB().toArray():n,r=Math.max(i[0],i[1],i[2])<=1&&typeof n!="number"?255:1,o=s=>Math.round(re(i[s]*r/255)*255);return(o(0)|o(1)<<8|o(2)<<16|Math.round(3*re(e.roughness??.65))<<24|Math.round(3*re(e.metallic??0))<<26|(e.flatness==null?0:e.flatness?2:1)<<28|(e.glass?1<<30:0)|2147483648)>>>0}function gn(e,n){if(!e)return null;const i=Ve(e.from??e.to).map(t=>t/n),r=Ve(e.to??e.from).map(t=>t/n),o=e.radius/n,s=e.detailLevel??0;if(!Number.isInteger(s)||s<-2||s>3)return null;const a=Ie+pn(e.radius,n,s),c=re(e.strength??1),y=re(e.blend??0)*o;if(![...i,...r,o,c,y].every(Number.isFinite)||!(o>0&&c>0)||!Number.isInteger(a)||a<0||a>O||!["add","carve"].includes(e.op??"add"))return null;const l=r.map((t,u)=>t-i[u]);return e.color!=null&&typeof e.color!="number"&&!e.color.isColor&&!(e.color.length>=3&&[e.color[0],e.color[1],e.color[2]].every(Number.isFinite))?null:{from:i,to:r,delta:l,radius:o,level:a,strength:c,blend:y,carve:e.op==="carve",paint:hn(e)}}function se({from:e,delta:n},i,r,o){const s=[0,1];for(let a=0;a<3;a++){if(!n[a])continue;const c=(i[a]-e[a])/n[a],y=(r[a]-e[a])/n[a];c>0&&c<1&&s.push(c),y>0&&y<1&&s.push(y)}s.length>2&&s.sort((a,c)=>a-c);for(let a=1;a<s.length;a++){const c=(s[a-1]+s[a])/2;let y=0,l=0,t=0;for(let p=0;p<3;p++){const h=e[p]+c*n[p];if(h>=i[p]&&h<=r[p])continue;const m=e[p]-(h<i[p]?i[p]:r[p]);y+=n[p]**2,l+=n[p]*m,t+=m*m}const u=y?Math.max(s[a-1],Math.min(s[a],-l/y)):0;if((y*u+2*l)*u+t<=o*o)return!0}return!1}function Se(e,n,i,r=0,o=0){const s=e.radius+o,a=[],c=[];let y=1;for(let t=0;t<3;t++)if(a[t]=Math.floor((Math.min(e.from[t],e.to[t])-s-r)/n),c[t]=Math.floor((Math.max(e.from[t],e.to[t])+s+r)/n),y*=c[t]-a[t]+1,a[t]<-32768||c[t]>32767||y>de*8)return null;const l=[];for(let t=a[2];t<=c[2];t++)for(let u=a[1];u<=c[1];u++)for(let p=a[0];p<=c[0];p++){const h=[p*n-r,u*n-r,t*n-r],m=[h[0]+n+2*r,h[1]+n+2*r,h[2]+n+2*r];se(e,h,m,s)&&l.push({x:p,y:u,z:t,level:i,key:J(p,u,t,i)})}return l}class vn{table=new Int32Array(ae*4);entries=new Map;levels=new Uint32Array(O+1);clear(){this.entries.clear(),this.table.fill(0),this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(n){const i=[];let r=0;for(let o=O;o>=n.level;o--){if(o>n.level&&!this.levels[o])continue;const s=8*C(o),a=n.delta.reduce((l,t)=>l*(1+(Math.abs(t)+2*n.radius)/s),1);let c;if(o>n.level&&a>this.entries.size){c=[];for(const l of this.entries.values()){if(l.level!==o)continue;const t=[l.x*s,l.y*s,l.z*s];se(n,t,t.map(u=>u+s),n.radius)&&c.push(l)}}else if(c=Se(n,s,o),!c)return null;const y=[];for(const l of c){const t=this.entries.get(l.key);t?y.push(t):o===n.level&&(y.push(l),r++)}y.length&&i.push({level:o,bricks:y})}return this.entries.size+r<=de?i:null}insert(n){const{x:i,y:r,z:o,level:s}=n;n.slot=this.entries.size,this.entries.set(n.key,n),this.levels[s]++;let a=(Math.imul(i,73856093)^Math.imul(r,19349663)^Math.imul(o,83492791)^Math.imul(s,2654435761))&ae-1;for(;this.table[a*4+3];)a=a+1&ae-1;this.table.set([i,r,o,s<<16|n.slot+1],a*4)}}const V=Object.freeze({solid:!0}),yn=Object.freeze({}),pe=e=>16*C(e),ce=(e,n)=>({x:e.x*2+(n&1),y:e.y*2+(n>>1&1),z:e.z*2+(n>>2),level:e.level+1});function fe(e,n,i=0){const r=pe(n.level),o=C(e.level)+i,s=[n.x*r-o,n.y*r-o,n.z*r-o];return se(e,s,s.map(a=>a+r+2*o),e.radius+(e.blend||e.carve||i?.5*C(e.level):0))}function Oe(e,n){const i=C(e.level),r=pe(n.level),o=e.carve?16:e.oldMax,s=e.radius-Math.sqrt(3)*i-((1-e.strength)*o+i/32)/e.strength;if(s<=r/2)return!1;const[a,c,y]=e.delta,l=a*a+c*c+y*y||1;for(let t=0;t<8;t++){const u=(n.x+(t&1))*r-e.from[0],p=(n.y+(t>>1&1))*r-e.from[1],h=(n.z+(t>>2))*r-e.from[2],m=Math.max(0,Math.min(1,(u*a+p*c+h*y)/l));if((u-m*a)**2+(p-m*c)**2+(h-m*y)**2>=s*s)return!1}return!0}function ie(e,n,i){if(e?.children)return e.children[i];if(!e?.add)return e;if(fe(e.add,n))return Oe(e.add,n)?V:e}function mn(e,n){if(!n.carve||n.strength!==1||e.level!==n.level)return!1;const i=n.radius-e.radius-(e.blend?.5*C(e.level):0);return i<0?!1:e.from.every((r,o)=>r===n.from[o]&&e.to[o]===n.to[o])?!0:i>.001&&se(n,e.from,e.from,i-.001)&&se(n,e.to,e.to,i-.001)}function Ue(e,n,i,r){if(!e&&i.carve||e===V&&!i.carve||!fe(i,n))return e;if(Oe(i,n))return i.carve?void 0:V;const o=e?.add;if(!(o&&mn(o,i))){if(n.level<r||e?.children){const s=[];for(let a=0;a<8;a++){const c=ce(n,a);s.push(Ue(ie(e,c,a),c,i,r))}return s.every(a=>!a)?void 0:s.every(a=>a===V)?V:{children:s}}return e?yn:{add:i}}}function bn(e,n){const{x:i,y:r,z:o,level:s}=e,a=pe(s),c=(t,u)=>Math.max(0,Math.abs(n[t]-(u+.5)*a)-.5*a),y=Math.hypot(c(0,i),c(1,r),c(2,o));let l=e.target;for(;l>0&&y>800*C(l);)l--;for(;l<s&&y<500*C(l+1);)l++;return l}function xn(e,n,i){const r=new Set,o=Array.from({length:O},()=>[]);function s(t,u,p,h){const m=J(t,u,p,h);r.has(m)||(r.add(m),h&&o[h].push({x:t,y:u,z:p,level:h}))}for(const{x:t,y:u,z:p,level:h,target:m}of e.values())for(let f=m-1;f>=0;f--){const d=h-f;s(t>>d,u>>d,p>>d,f)}function a({x:t,y:u,z:p,level:h}){let m=i.get(J(t>>h,u>>h,p>>h))?.node;for(let f=1;f<=h&&m;f++){const d={x:t>>h-f,y:u>>h-f,z:p>>h-f,level:f};m=ie(m,d,d.x&1|(d.y&1)<<1|(d.z&1)<<2)}return m}for(let t=O-1;t>0;t--)for(const u of o[t]){const p=a(u);if(!(!p||p===V))for(let h=0;h<8;h++){const m=ce(u,h),f=ie(p,m,h);if(!(!f||f===V))for(let d=m.z-1>>2;d<=m.z+1>>2;d++)for(let b=m.y-1>>2;b<=m.y+1>>2;b++)for(let B=m.x-1>>2;B<=m.x+1>>2;B++)s(B,b,d,t-1)}}const c=(t,u,p,h)=>r.has(J(t,u,p,h));function y(t,u,p,h,m,f,d){const b={x:h,y:m,z:f,level:d},B=a(b);if(!B||B===V)return!1;for(let z=0;z<8;z++){if(h!==t&&(z&1)!==+(h<t)||m!==u&&(z>>1&1)!==+(m<u)||f!==p&&z>>2!==+(f<p))continue;const F=ce(b,z);if(ie(B,F,z))return!0}return!1}function l({x:t,y:u,z:p,level:h}){let m=0,f=0;if(n==null){let d=1;for(let b=p-1;b<=p+1;b++)for(let B=u-1;B<=u+1;B++)for(let z=t-1;z<=t+1;z++,d<<=1)h&&!c(z>>1,B>>1,b>>1,h-1)?m|=d:c(z,B,b,h)&&y(t,u,p,z,B,b,h)&&(f|=d)}return{coarse:m,fine:f}}return{split:c,masks:l}}class wn{roots=new Map;clear(){this.roots.clear(),this.requests=new Map,this.eye=null,this.oldMax=1,this.interior=0,this.rings=[]}constructor(n,i){this.capacity=n,this.fixed=i==null?null:i+Ie,this.clear()}plan(n,i,r){const o=this.fixed??(n&&Math.min(O,n.level+1));let s=this.requests;const a=i?.pos??this.eye;if(n){if(this.fixed==null&&n.level){const f=n.level;if(r??=Se(n,8*C(f),f),!r)return null;for(const d of r)for(let b=d.z-1>>1;b<=d.z+1>>1;b++)for(let B=d.y-1>>1;B<=d.y+1>>1;B++)for(let z=d.x-1>>1;z<=d.x+1>>1;z++){const F=J(z,B,b,f);if(s.has(F))continue;const P={x:z,y:B,z:b,level:f,target:f};fe(n,P)&&(s===this.requests&&(s=new Map(s)),s.set(F,P))}}}else{if(this.fixed!=null||!a||this.eye&&a.every((f,d)=>Math.abs(f-this.eye[d])<8))return;for(const[f,d]of s){const b=bn(d,a);b!==d.target&&(s===this.requests&&(s=new Map(s)),s.set(f,{...d,target:b}))}if(s===this.requests){this.eye=a;return}}const c=this.fixed??0,y=n?new Map(this.roots):this.roots;if(n){n.oldMax=this.oldMax;const f=C(n.level),d=Se(n,pe(c),c,f,.5*f);if(!d)return null;for(const b of d){const B=Ue(y.get(b.key)?.node,b,n,o);B?y.set(b.key,{b,node:B}):y.delete(b.key)}}const{split:l,masks:t}=xn(s,this.fixed,y),u=[],p=Array(O+1).fill(0);let h=0;const m=(f,d)=>{if(!d||u.length>this.capacity)return;const{x:b,y:B,z,level:F}=f;if(l(b,B,z,F))for(let P=0;P<8;P++){const R=ce(f,P);m(R,ie(d,R,P))}else if(d===V)h++;else{const P=C(F);p[F]++,u.push({...f,key:J(b,B,z,F),pitch:P,...t(f),changed:!!(n&&fe(n,f,2*P))})}};for(const{b:f,node:d}of y.values())m(f,d);return u.length>this.capacity?null:{roots:y,leaves:u,requests:s,eye:n&&s!==this.requests?null:a,rings:p,interior:h,oldMax:n?.carve?Math.max(this.oldMax,4*C(n.level)):this.oldMax}}commit({leaves:n,...i}){Object.assign(this,i)}}const kn=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,Bn=`var<workgroup> bytes: array<u32, 64>;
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
`,Mn=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,N=1024,$=8,zn=18**3,Ae=1248,qe=1248,le=16384,ue=256,Ye=256,Sn=24,An=28,qn=new ze,Me=new WeakMap,K=4,te=8,In=16,De=32,Cn=64,T=128,jn=256,Xe=[["params",ue*Ye,Cn|te],["table",ae*16,T|te],["pool",de*dn,T|K],["jobs",le*16,T|te],["scratch",$*21**3*8,T],["vertices",N*Ae*Sn,T|De|K],["appearance",N*Ae*An,T|De|K],["quads",N*qe*8,T],["draws",N*8,T|K],["indices",N*qe*6*4,T|In|K],["merged",20,T|jn|te|K],["cellIds",$*zn*4,T],["rings",N*16,T|te]],En=Xe.reduce((e,[,n])=>e+n,0),He={brush:[0,1,2,3],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};function _n(e){const n=e?.backend,i=n?.device;return!!(n?.isWebGPUBackend!==!1&&n?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function Pn(e){if(Me.has(e))return Me.get(e);const n=s=>e.createShaderModule({code:kn+`
`+s}),i=n(Bn),r=n(`const vertexLimit = ${Ae}u;
const quadLimit = ${qe}u;
`+Mn),o={};for(const s of Object.keys(He))o[s]=e.createComputePipeline({label:"Clay V2 "+s,layout:"auto",compute:{module:s==="brush"?i:r,entryPoint:s}});return Me.set(e,o),o}function Ln(e,n,i){const r=new Ge,o=new Re(new Float32Array(18),6),s=new Re(new Float32Array(21),7),a=new tn(new Uint32Array(3),1),c=new rn(new Uint32Array(5),1),y=[[o,5],[s,6],[a,9],[c,10]];for(const[t,u]of y)e.get(t).buffer=n[u];r.setAttribute("position",new ne(o,3,0)),r.setAttribute("normal",new ne(o,3,3)),r.setAttribute("color",new ne(s,3,0)),r.setAttribute("aRoughMetal",new ne(s,2,3)),r.setAttribute("aFlatness",new ne(s,2,5)),r.setIndex(a),r.setIndirect(c,0),r.boundingBox=new G,r.boundingSphere=new sn,r.userData.hasFacetedVertices=!1;const l=new on(r,i);return l.name="Clay V2 WebGPU surface",l.visible=l.frustumCulled=!1,l.raycast=()=>{},{mesh:l,release(){for(const[t]of y)e.get(t).buffer={destroy(){}};r.dispose();for(const[t]of y)e.delete?.(t)}}}function Gn({renderer:e,material:n,group:i,baseVoxelSize:r=.006,displayLevel:o}={}){if(!Number.isFinite(r)||r<=0||o!=null&&(!Number.isInteger(o)||o<0||o>O-Ie))throw new RangeError("Invalid Clay V2 grid");const s=new wn(N,o),a=new Uint32Array(N*4),c=new ke,y=new ke,l=new nn,t=new ze,u=new G,p=new G,h=new ke;let m=0;l.name="Clay V2",i?.add(l);const f=new vn,d=new Map,b=new Set,B=[],z=new Uint32Array(ue*64),F=new Float32Array(z.buffer),P=new Int32Array(le*4),R=[],W=[],he=new Map,Ce=[],ge=new ze,_={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayCapacity:N,displayVoxelSize:r/2**(o??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let D,Y,je,j,oe=!1,L=0,U=0,ve=0,ye=0,Q=[],me=0,Z=null;function ee(g){return _.lastRefusal=g,_.refusals++,!1}function be(){if(oe||!n||!_n(e))return!1;if(j)return D===e.backend.device;D=e.backend.device,Y=cn(D);const g=Y.getStats();if(g.liveBytes+g.retiredBytes+En>g.limitBytes)return!1;try{je=Pn(D);for(const[w,x,v]of Xe){const S=Y.allocate({label:"Clay V2 "+w,size:x,usage:v});if(!S)throw new Error("Allocation refused");W.push(S)}return j=Ln(e.backend,W,n),l.add(j.mesh),!0}catch(w){for(const x of W.splice(0))Y.retire(x);return _.initializationError=w.message,!1}}be();function xe(g,w=0,x){const v=U++*64;return z.set([g,f.entries.size,w,ye],v),F[v+5]=r,x&&(F.set([x.radius,x.strength,...x.from,x.blend,...x.delta],v+6),z[v+15]=x.paint,z[v+16]=Number(x.carve)),v*4}function we({x:g,y:w,z:x,slot:v},S=!1){P.set([g,w,x,S?~v:v],L++*4)}function Ee(g){s.commit(g);const w=new Set(g.leaves.map(v=>v.key));for(const[v,S]of d)w.has(v)||(d.delete(v),b.delete(S),B.push(S.slot),_.recycledBlocks++);const x=j.mesh.geometry.boundingBox.makeEmpty();for(const v of g.leaves){const{x:S,y:q,z:A,pitch:E,coarse:I,fine:k}=v;let M=d.get(v.key);if(!M){const X=new G,H=E*r;X.min.set(S*16-2,q*16-2,A*16-2).multiplyScalar(H),X.max.set(S*16+18,q*16+18,A*16+18).multiplyScalar(H),M={...v,slot:B.pop()??d.size,box:X},d.set(v.key,M),b.add(M)}x.union(M.box),(v.changed||M.coarse!==I||M.fine!==k)&&b.add(M),M.coarse=I,M.fine=k,a.set([I,k,v.level,0],4*M.slot)}x.getBoundingSphere(j.mesh.geometry.boundingSphere),_.displayVoxelSize=C(Math.max(0,g.rings.findLastIndex(v=>v)))*r}function Ke(g){if(!be())return ee("unavailable");const w=gn(g,r);if(!w)return ee("invalid segment");const x=f.plan(w);if(!x)return ee("authored capacity");const v=s.plan(w,null,x.at(-1)?.bricks);if(!v)return ee("display capacity");const S=v.leaves.length,q=x.reduce((A,E)=>A+E.bricks.length,0);if(L+q+2*S>le||U+x.length+Math.ceil(S/$)+1>ue)return ee("command capacity");Z??=me;for(const{level:A,bricks:E}of x){const I=L;for(const k of E){const M=k.slot===void 0;M&&f.insert(k),we(k,M)}ye|=1<<A,R.push(["brush",xe(I,A,w),8,E.length])}return _.authoredVoxelSize=C(w.level)*r,(w.paint>>>28&3)===2&&(j.mesh.geometry.userData.hasFacetedVertices=!0),Ee(v),d.size?w.carve?u.intersect(j.mesh.geometry.boundingBox):(p.makeEmpty().expandByPoint(h.fromArray(w.from)).expandByPoint(h.fromArray(w.to)).expandByScalar(w.radius+1.5*C(w.level)),p.min.multiplyScalar(r),p.max.multiplyScalar(r),u.union(p)):u.makeEmpty(),!0}function $e(g,w){l.updateWorldMatrix(!0,!0,!0),_.visibilityFallback=null;const x=g?.cameras?.[0]??g;if(t.equals(l.matrixWorld)?m&&m--:(t.copy(l.matrixWorld),m=12),!w&&!m&&x?.matrixWorld&&o==null){g.cameras?.length||x.updateWorldMatrix?.(!0,!1),c.setFromMatrixPosition(x.matrixWorld);const I=g.cameras?.[1]?.matrixWorld;if(I&&c.lerp(y.setFromMatrixPosition(I),.5),l.worldToLocal(c).divideScalar(r),Number.isFinite(c.lengthSq())&&l.matrixWorld.determinant()!==0){const k=s.plan(null,{pos:c.toArray()});k&&L+2*k.leaves.length<=le&&U+Math.ceil(k.leaves.length/$)+1<=ue&&Ee(k)}}const v=[...d.values()];if(!g)return v;function S(I){return _.visibilityFallback=I,v}const q=g.isArrayCamera||g.cameras?.length>0,A=q?g.cameras:[g];if(!A?.length)return S("waiting for eyes");for(let I=0;I<A.length;I++){const k=A[I];q||k.updateWorldMatrix?.(!0,!1);const M=k?.projectionMatrix,X=k?.matrixWorldInverse,H=k?.coordinateSystem??g.coordinateSystem??We;if(!M?.isMatrix4||!X?.isMatrix4||M.equals(qn)||H!==We&&H!==an)return S("invalid eye");ge.multiplyMatrices(M,X).multiply(l.matrixWorld);const Le=ge.determinant();if(!Number.isFinite(Le)||Le===0)return S("invalid transform");const Fe=Ce[I]??=new ln;if(Fe.setFromProjectionMatrix(ge,H,k.reversedDepth??g.reversedDepth),Fe.planes.some(Te=>!Number.isFinite(Te.constant+Te.normal.lengthSq())))return S("invalid frustum")}const E=v.filter(I=>A.some((k,M)=>Ce[M].intersectsBox(I.box)));return q&&!E.length?S("stereo all-miss"):E}function Je(g,w,x,v,S){const q=je[w];let A=he.get(q);A||he.set(q,A=new Map),A.has(x)||A.set(x,D.createBindGroup({layout:q.getBindGroupLayout(0),entries:He[w].map(E=>({binding:E,resource:E===0?{buffer:W[0],offset:x,size:Ye}:{buffer:W[E]}}))})),g.setPipeline(q),g.setBindGroup(0,A.get(x)),g.dispatchWorkgroups(v,S,1)}function Qe(g,{strokeActive:w=!1}={}){if(me++,!d.size&&!R.length||!be())return!1;const x=performance.now(),v=$e(g,w);if(!R.length&&!b.size&&Q.length===v.length&&v.every((k,M)=>Q[M]===k))return!1;_.lastBrushBricks=L,_.lastDisplayBlocks=b.size;let S=L;for(const k of b)we(k);for(;S<L;S+=$){const k=xe(S),M=Math.min($,L-S);R.push(["resample",k,145,M],["dual",k,92,M],["edges",k,77,M])}if(v.length){const k=xe(L);for(const M of v)we(M);R.push(["compact",k,v.length,1])}const q=D.queue;ve!==f.entries.size&&(q.writeBuffer(W[1],0,f.table),ve=f.entries.size),b.size&&q.writeBuffer(W[12],0,a),U&&q.writeBuffer(W[0],0,z,0,U*64),L&&q.writeBuffer(W[3],0,P,0,L*4),q.writeBuffer(W[10],0,new Uint32Array([0,1,0,0,0]));const A=D.createCommandEncoder(),E=A.beginComputePass();for(const k of R)Je(E,...k);E.end(),q.submit([A.finish()]),Z!==null&&(_.triggerToSubmitFrames=me-Z),Z=null;const{mesh:I}=j;return I.visible=v.length>0,Q=v,b.clear(),L=U=R.length=0,_.lastComputeCpuMs=performance.now()-x,!0}function _e(){if(u.makeEmpty(),f.clear(),d.clear(),B.length=0,s.clear(),b.clear(),ve=ye=L=U=R.length=0,Z=null,Q=[],_.visibilityFallback=null,j){const{mesh:g}=j;g.visible=!1,g.geometry.boundingBox.makeEmpty(),g.geometry.boundingSphere.makeEmpty(),g.geometry.userData.hasFacetedVertices=!1}}function Ze(){if(oe||(oe=!0,_e(),l.removeFromParent(),!j))return;j.mesh.removeFromParent();const g=D.queue.onSubmittedWorkDone?.()??Promise.resolve();g.then(j.release,j.release);for(const w of W.splice(0))Y.retire(w,g);he.clear(),j=null}function Pe(){const g=Y?.getStats(),w=r*C(Math.max(0,f.levels.findLastIndex(v=>v))),x=r*C(Math.max(0,f.levels.findIndex(v=>v)));return{..._,...f.getStats(),voxelSize:x,minVoxelSize:w,chunks:f.entries.size,meshChunks:d.size,triangles:d.size?null:0,meshBackend:"gpu",activeBricks:f.entries.size,displayBlocks:d.size,interiorBlocks:s.interior,displayRings:s.rings.slice(),ringBias:0,visibleBlocks:Q.length,gpuPeakBytes:g?.peakBytes??0,gpuLiveBytes:g?.liveBytes??0,gpuRetiredBytes:g?.retiredBytes??0,ready:!!j&&!oe}}function en(g=new G){return g.copy(u)}return{applyStrokeSegment:Ke,flushCompute:Qe,getBounds:en,getMeshGroup:()=>l,clear:_e,dispose:Ze,getStats:Pe,getTelemetry:Pe}}function On(e,n){const i=new G,r=new Ge;r.boundingBox=new G;const o={visible:!0,geometry:r},s=new Map,a=new Map([["v2",o]]);function c(l=new G){return un(e,l),n.v2Engine?l.union(n.v2Engine.getBounds(i)):l}function y(){const l=e.getStats(),t=n.v2Engine?.getStats();return t?.meshChunks?{...l,chunks:l.chunks+t.chunks,meshChunks:l.meshChunks+t.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:l.chunks?Math.max(l.voxelSize,t.voxelSize):t.voxelSize,minVoxelSize:l.chunks?Math.min(l.minVoxelSize,t.minVoxelSize):t.minVoxelSize}:l}return new Proxy(e,{set:(l,t,u)=>Reflect.set(l,t,u),get(l,t){if(t==="getStats")return y;if(t==="getBounds")return c;if((t==="meshBackend"||t==="chunkMeshes"||t==="hasInstalledSurface")&&n.v2Engine&&!n.v2Engine.getBounds(i).isEmpty())return t==="meshBackend"?"v2":t==="hasInstalledSurface"?!0:(l.meshBackend==="cpu"?r.boundingBox.copy(i):c(r.boundingBox),l.chunkMeshes.size?new Map(l.chunkMeshes).set("v2",o):a);const u=l[t];return typeof u!="function"?u:(s.has(u)||s.set(u,u.bind(l)),s.get(u))}})}export{An as APPEARANCE_BYTES,En as ARENA_BYTES,vn as AuthoredPool,Ne as LIMIT_BYTES,qe as SLOT_QUADS,Ae as SLOT_VERTICES,fn as V2Allocator,Sn as VERTEX_BYTES,pn as brushLevel,Gn as createClayV2Engine,On as createV2LayerView,_n as isWebGPUReady};
