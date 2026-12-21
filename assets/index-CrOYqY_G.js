import{G as sn,e as Ae,g as K,B as Ue,V as Me,a3 as Oe,a as on,e4 as an,a4 as oe,a1 as ln,d as un,W as Ne,d_ as cn,dt as fn}from"./OrbitControls-B3DnL_jJ.js";import{v as dn}from"./main-DeP7WDjj.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-Ph1L2dPd.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const We=160*1024*1024,ze=new WeakMap;function pn(e){return ze.has(e)||ze.set(e,new hn(e)),ze.get(e)}class hn{#t=new Map;#e=0;#n=0;#r=0;constructor(n){this.device=n}allocate(n){const{size:i}=n,r=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||r>We)return null;let o;try{o=this.device.createBuffer(n)}catch{return null}return o?(this.#t.set(o,i),this.#e+=i,this.#r=Math.max(r,this.#r),o):null}retire(n,i){const r=this.#t.get(n);if(!r)return;this.#t.delete(n),this.#e-=r,this.#n+=r;const o=()=>{n.destroy(),this.#n-=r};if(!i)o();else return i.then(o,o)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#r,limitBytes:We}}}const me=8192,vn=656*4,he=me*2,Ee=2,$=5,_e=127/32,L=e=>4/(1<<e);function gn(e,n,i=0){return e>=40*n?-2:e>=16*n?-1:i}function le(e,n,i,r=0){return e+32768+65536*(n+32768+65536*(i+32768+65536*r))}const ue=e=>Math.max(0,Math.min(1,e)),De=e=>e?.x!==void 0?[e.x,e.y,e.z]:[e?.[0],e?.[1],e?.[2]];function yn(e){const n=e.color??[123,196,247],i=typeof n=="number"?[n>>16&255,n>>8&255,n&255]:n.isColor?n.clone().convertLinearToSRGB().toArray():n,r=Math.max(i[0],i[1],i[2])<=1&&typeof n!="number"?255:1,o=s=>Math.round(ue(i[s]*r/255)*255);return(o(0)|o(1)<<8|o(2)<<16|Math.round(3*ue(e.roughness??.65))<<24|Math.round(3*ue(e.metallic??0))<<26|(e.flatness==null?0:e.flatness?2:1)<<28|(e.glass?1<<30:0)|2147483648)>>>0}function mn(e,n){if(!e)return null;const i=De(e.from??e.to).map(t=>t/n),r=De(e.to??e.from).map(t=>t/n),o=e.radius/n,s=e.detailLevel??0;if(!Number.isInteger(s)||s<-2||s>3)return null;const a=Ee+gn(e.radius,n,s),f=ue(e.strength??1),d=ue(e.blend??0)*o;if(![...i,...r,o,f,d].every(Number.isFinite)||!(o>0&&f>0)||!Number.isInteger(a)||a<0||a>$||!["add","carve"].includes(e.op??"add"))return null;const l=r.map((t,u)=>t-i[u]);return e.color!=null&&typeof e.color!="number"&&!e.color.isColor&&!(e.color.length>=3&&[e.color[0],e.color[1],e.color[2]].every(Number.isFinite))?null:{from:i,to:r,delta:l,radius:o,level:a,strength:f,blend:d,carve:e.op==="carve",paint:yn(e)}}function fe({from:e,delta:n},i,r,o){const s=[0,1];for(let a=0;a<3;a++){if(!n[a])continue;const f=(i[a]-e[a])/n[a],d=(r[a]-e[a])/n[a];f>0&&f<1&&s.push(f),d>0&&d<1&&s.push(d)}s.length>2&&s.sort((a,f)=>a-f);for(let a=1;a<s.length;a++){const f=(s[a-1]+s[a])/2;let d=0,l=0,t=0;for(let h=0;h<3;h++){const g=e[h]+f*n[h];if(g>=i[h]&&g<=r[h])continue;const b=e[h]-(g<i[h]?i[h]:r[h]);d+=n[h]**2,l+=n[h]*b,t+=b*b}const u=d?Math.max(s[a-1],Math.min(s[a],-l/d)):0;if((d*u+2*l)*u+t<=o*o)return!0}return!1}function je(e,n,i,r=0,o=0){const s=e.radius+o,a=[],f=[];let d=1;for(let t=0;t<3;t++)if(a[t]=Math.floor((Math.min(e.from[t],e.to[t])-s-r)/n),f[t]=Math.floor((Math.max(e.from[t],e.to[t])+s+r)/n),d*=f[t]-a[t]+1,a[t]<-32768||f[t]>32767||d>me*8)return null;const l=[];for(let t=a[2];t<=f[2];t++)for(let u=a[1];u<=f[1];u++)for(let h=a[0];h<=f[0];h++){const g=[h*n-r,u*n-r,t*n-r],b=[g[0]+n+2*r,g[1]+n+2*r,g[2]+n+2*r];fe(e,g,b,s)&&l.push({x:h,y:u,z:t,level:i,key:le(h,u,t,i)})}return l}class bn{table=new Int32Array(he*4);entries=new Map;levels=new Uint32Array($+1);clear(){this.entries.clear(),this.table.fill(0),this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(n){const i=[];let r=0;for(let o=$;o>=n.level;o--){if(o>n.level&&!this.levels[o])continue;const s=8*L(o),a=_e*L(n.level),f=n.delta.reduce((t,u)=>t*(1+(Math.abs(u)+2*(n.radius+a))/s),1);let d;if(o>n.level&&f>this.entries.size){d=[];for(const t of this.entries.values()){if(t.level!==o)continue;const u=[t.x*s,t.y*s,t.z*s];fe(n,u,u.map(h=>h+s),n.radius+a)&&d.push(t)}}else if(d=je(n,s,o,0,a),!d)return null;const l=[];for(const t of d){const u=this.entries.get(t.key);u?l.push(u):o===n.level&&(l.push(t),r++)}l.length&&i.push({level:o,bricks:l})}return this.entries.size+r<=me?i:null}insert(n){const{x:i,y:r,z:o,level:s}=n;n.slot=this.entries.size,this.entries.set(n.key,n),this.levels[s]++;let a=(Math.imul(i,73856093)^Math.imul(r,19349663)^Math.imul(o,83492791)^Math.imul(s,2654435761))&he-1;for(;this.table[a*4+3];)a=a+1&he-1;n.hash=a*4,this.table.set([i,r,o,s<<28|n.slot+1],n.hash)}setOwner(n,i){n.owner=i,this.table[n.hash+3]=n.level<<28|i<<14|n.slot+1}}const X=Object.freeze({solid:!0}),xn=Object.freeze({}),te=e=>8*L(e),ye=(e,n)=>({x:e.x*2+(n&1),y:e.y*2+(n>>1&1),z:e.z*2+(n>>2),level:e.level+1});function be(e,n,i=0){const r=L(e.level),o=te(n.level),s=i+(e.carve||e.blend?r:r/32),a=[n.x*o-s,n.y*o-s,n.z*o-s];return fe(e,a,a.map(f=>f+o+2*s),e.radius+(e.blend||e.carve?.5*r:0))}function Ye(e,n){const i=L(e.level),r=te(n.level),o=((1-e.strength)*_e*i+i/32)/e.strength,s=Math.max(0,e.radius-o),a=e.strength===1&&!e.carve?Math.sqrt(Math.max(0,s*s-.75*i*i)):s-Math.sqrt(3)*i;if(a<=r/2)return!1;const[f,d,l]=e.delta,t=f*f+d*d+l*l||1;for(let u=0;u<8;u++){const h=(n.x+(u&1))*r-e.from[0],g=(n.y+(u>>1&1))*r-e.from[1],b=(n.z+(u>>2))*r-e.from[2],p=Math.max(0,Math.min(1,(h*f+g*d+b*l)/t));if((h-p*f)**2+(g-p*d)**2+(b-p*l)**2>=a*a)return!1}return!0}function ce(e,n,i){if(e?.children)return e.children[i];if(!e?.add)return e;if(be(e.add,n))return Ye(e.add,n)?X:e}function Xe(e,n){if(!n.carve||n.strength!==1||e.level!==n.level)return!1;const i=n.radius-e.radius-(e.blend?.5*L(e.level):0);return i<0?!1:e.from.every((r,o)=>r===n.from[o]&&e.to[o]===n.to[o])?!0:i>.001&&fe(n,e.from,e.from,i-.001)&&fe(n,e.to,e.to,i-.001)}function He(e,n,i,r){if(!e&&i.carve||e===X&&!i.carve||!be(i,n))return e;if(Ye(i,n))return i.carve?void 0:X;const o=e?.add;if(!(o&&Xe(o,i))){if(n.level<r||e?.children){const s=[];for(let a=0;a<8;a++){const f=ye(n,a);s.push(He(ce(e,f,a),f,i,r))}return s.every(a=>!a)?void 0:s.every(a=>a===X)?X:{children:s}}return e?xn:{add:i}}}function wn(e,n){const{x:i,y:r,z:o,level:s}=e,a=te(s),f=(t,u)=>Math.max(0,Math.abs(n[t]-(u+.5)*a)-.5*a),d=Math.hypot(f(0,i),f(1,r),f(2,o));let l=e.target;for(;l>0&&d>800*L(l);)l--;for(;l<s&&d<500*L(l+1);)l++;return l}function kn(e,n,i){const r=new Set,o=Array.from({length:$},()=>[]);function s(t,u,h,g){const b=le(t,u,h,g);r.has(b)||(r.add(b),g&&o[g].push({x:t,y:u,z:h,level:g}))}for(const{x:t,y:u,z:h,level:g,target:b}of e.values())for(let p=b-1;p>=0;p--){const c=g-p;s(t>>c,u>>c,h>>c,p)}function a({x:t,y:u,z:h,level:g}){let b=i.get(le(t>>g,u>>g,h>>g))?.node;for(let p=1;p<=g&&b;p++){const c={x:t>>g-p,y:u>>g-p,z:h>>g-p,level:p};b=ce(b,c,c.x&1|(c.y&1)<<1|(c.z&1)<<2)}return b}for(let t=$-1;t>0;t--)for(const u of o[t]){const h=a(u);if(!(!h||h===X))for(let g=0;g<8;g++){const b=ye(u,g),p=ce(h,b,g);if(!(!p||p===X))for(let c=b.z-1>>2;c<=b.z+1>>2;c++)for(let M=b.y-1>>2;M<=b.y+1>>2;M++)for(let m=b.x-1>>2;m<=b.x+1>>2;m++)s(m,M,c,t-1)}}const f=(t,u,h,g)=>r.has(le(t,u,h,g));function d(t,u,h,g,b,p,c){const M={x:g,y:b,z:p,level:c},m=a(M);if(!m||m===X)return!1;for(let x=0;x<8;x++){if(g!==t&&(x&1)!==+(g<t)||b!==u&&(x>>1&1)!==+(b<u)||p!==h&&x>>2!==+(p<h))continue;const E=ye(M,x);if(ce(m,E,x))return!0}return!1}function l({x:t,y:u,z:h,level:g}){let b=0,p=0;if(n==null){let c=1;for(let M=h-1;M<=h+1;M++)for(let m=u-1;m<=u+1;m++)for(let x=t-1;x<=t+1;x++,c<<=1)g&&!f(x>>1,m>>1,M>>1,g-1)?b|=c:f(x,m,M,g)&&d(t,u,h,x,m,M,g)&&(p|=c)}return{coarse:b,fine:p}}return{split:f,masks:l}}function Bn(e,n){const i=e.delta,r=n.delta,o=e.from.map((p,c)=>p-n.from[c]),s=(p,c)=>p[0]*c[0]+p[1]*c[1]+p[2]*c[2],a=s(i,i),f=s(r,r),d=s(i,r),l=s(i,o),t=s(r,o),u=a*f-d*d,h=e.radius+n.radius,g=(p,c)=>(o[0]+p*i[0]-c*r[0])**2+(o[1]+p*i[1]-c*r[1])**2+(o[2]+p*i[2]-c*r[2])**2<=h*h,b=p=>Math.max(0,Math.min(1,p));if(u>0){const p=(d*t-f*l)/u,c=(a*t-d*l)/u;if(p>=0&&p<=1&&c>=0&&c<=1&&g(p,c))return!0}return g(0,b(t/(f||1)))||g(1,b((t+d)/(f||1)))||g(b(-l/(a||1)),0)||g(b((d-l)/(a||1)),1)}function Ve(e,n,i){if(n.carve&&e.history.every(d=>d.carve||Xe(d,n)))return e.roots.clear(),e.requests.clear(),e.history.length=0,e.levels|=1<<n.level,!0;const r=n.level,o=L(r),s=i??0,a=i??Math.min($,r+1),f=je(n,te(s),s,o,.5*o);if(!f)return!1;for(const d of f){const l=He(e.roots.get(d.key)?.node,d,n,a);l?e.roots.set(d.key,{b:d,node:l}):e.roots.delete(d.key)}if(i==null&&r){const d=je(n,te(r),r,o,.5*o);if(!d)return!1;for(const l of d)be(n,l)&&e.requests.set(l.key,{...l,target:r})}return e.levels|=1<<r,e.history.push(n),!0}function Se(e,n){const i=te(e.level);return((e.x+.5)*i-n[0])**2+((e.y+.5)*i-n[1])**2+((e.z+.5)*i-n[2])**2}class Mn{clear(){this.domains=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(n,i){this.capacity=n,this.fixed=i==null?null:i+Ee,this.clear()}plan(n,i,r){const o=i?.pos??this.eye,s=new Map(this.domains),a=new Set;let f=this.nextOwner;if(n){for(const x of r??[])x.owner&&a.add(x.owner);for(const[x,E]of s)a.has(x)||(this.fixed!=null||E.history.some(_=>!_.carve&&Bn(_,n)))&&a.add(x);const c=a.size?Math.min(...a):f++,M=s.get(c);let m;if(a.size===1)m={owner:c,levels:M.levels,roots:new Map(M.roots),requests:new Map(M.requests),history:M.history.slice()};else{m={owner:c,levels:0,roots:new Map,requests:new Map,history:[]};const x=[];for(const E of a){for(const _ of s.get(E).history)x.push(_);s.delete(E)}for(const E of x.sort((_,F)=>_.sequence-F.sequence))Ve(m,E,this.fixed)}if(n.sequence=this.sequence+1,n.owner=c,!Ve(m,n,this.fixed))return null;n.levels=m.levels,s.set(c,m)}else{if(this.fixed!=null||!o||this.eye&&o.every((M,m)=>Math.abs(M-this.eye[m])<8))return;let c=!1;for(const[M,m]of s){const x=new Map(m.requests);for(const[E,_]of x){const F=wn(_,o);F!==_.target&&(x.set(E,{..._,target:F}),c=!0)}s.set(M,{...m,requests:x})}if(!c&&!this.paged&&!this.coarsened){this.eye=o;return}}const d=[...s.values()].map(c=>({...c})),l=n?.to??o;let t,u,h=0,g=0;const b=Math.floor(this.capacity*.88);for(;;){t=[],u=0;for(const{owner:m,levels:x,requests:E,roots:_}of d){const{split:F,masks:R}=kn(E,this.fixed,_),Q=(V,G)=>{if(!G)return;const{x:P,y:D,z:U,level:Z}=V;if(F(P,D,U,Z))for(let C=0;C<8;C++){const J=ye(V,C);Q(J,ce(G,J,C))}else if(G===X)u++;else{const C=L(Z);t.push({...V,key:m+"/"+le(P,D,U,Z),pitch:C,owner:m,levels:x,masks:R,changed:!!(n&&m===n.owner&&(a.size>1||be(n,V,4*C+_e*L(n.level))))})}};for(const{b:V,node:G}of _.values())Q(V,G)}if(this.fixed!=null){if(t.length>this.capacity)return null;break}if(t.length<=b)break;if(!h)for(const m of d)m.requests=new Map(m.requests);const c=[];for(const{requests:m}of d)for(const x of m.values())x.target&&c.push({requests:m,b:x,dist:Se(x,l)});if(!c.length){t.length>this.capacity&&(t.sort((m,x)=>Se(m,l)-Se(x,l)),g=t.length-this.capacity,t.length=this.capacity);break}c.sort((m,x)=>x.dist-m.dist);const M=Math.min(c.length,Math.max(Math.ceil(c.length/8),t.length-b));for(let m=0;m<M;m++){const{requests:x,b:E}=c[m];x.set(E.key,{...E,target:E.target-1})}h+=M}const p=Array($+1).fill(0);for(const c of t)p[c.level]++,Object.assign(c,c.masks(c)),c.masks=void 0;return{domains:s,joined:a,nextOwner:f,sequence:n?.sequence??this.sequence,leaves:t,eye:n?null:o,rings:p,interior:u,coarsened:h,paged:g}}commit({leaves:n,joined:i,...r}){Object.assign(this,r)}}const zn=`// Distances and positions are in base voxel units. Only coverage bits make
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
  owner: u32,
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

fn lookup(b: vec3i, level: u32, owner: u32) -> u32 {
  let p = vec3u(b);
  let length = arrayLength(&table);
  var h = ((p.x * 73856093u) ^ (p.y * 19349663u) ^ (p.z * 83492791u) ^ (level * 2654435761u)) & (length - 1u);
  for (var i = 0u; i < length; i++) {
    let entry = table[h];
    if (entry.w == 0) { break; }
    if ((u32(entry.w) >> 28u) == level && all(entry.xyz == b)) {
      if (((u32(entry.w) >> 14u) & 16383u) != owner) { break; }
      return (u32(entry.w) & 16383u) - 1u;
    }
    h = (h + 1u) & (length - 1u);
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

fn field(pos: vec3f, levels: u32, owner: u32) -> Sample {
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
        slot = lookup(b, u32(l), owner);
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
  // Uncovered weight is saturated air at the coarsest participating pitch.
  let baseLevel = firstTrailingBit(max(levels, 1u));
  result.d += remaining * (127.0 / (8.0 * f32(1u << baseLevel)));
  return result;
}
`,Sn=`var<workgroup> bytes: array<u32, 64>;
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
  } else if (cfg.carve != 2u) {
    old = field(p, cfg.levels & ((1u << cfg.level) - 1u), cfg.owner);
  }
  var value = old.d;
  var color = old.paint;
  if (cfg.carve == 2u) {
    // Reconcile previously independent positive bands on first contact.
    if (covered && old.d >= 0.0 && field(p, cfg.levels, cfg.owner).d <= old.d) {
      covered = false;
    }
  } else if (d <= 127.0 / (32.0 * scale)) {
    let sign = select(1.0, -1.0, cfg.carve != 0u);
    let a = old.d * sign;
    let h = max(cfg.blend - abs(a - d), 0.0);
    let united = min(a, d) - h * h / max(4.0 * cfg.blend, 1e-20);
    if (united < a) {
      // Pressure interpolates against air in this brush's own metric.
      let extent = 127.0 / (32.0 * scale);
      value = mix(clamp(value, -extent, extent), sign * united, cfg.strength);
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
`,qn=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
const cells = 1000u;
const strides = array<u32, 3>(1u, 3u, 9u);
fn linear(p: vec3i, n: i32) -> u32 {
  return u32(p.x + n * (p.y + n * p.z));
}
fn raw(batch: u32, p: vec3i) -> Sample {
  return scratch[batch * 4913u + linear(p + vec3i(4), 17)];
}
fn region(p: vec3i) -> u32 {
  return linear((p >> vec3u(3)) + vec3i(1), 3);
}
fn coarseCell(p: vec3i, mask: u32) -> bool {
  return (mask & (1u << region(p))) != 0u;
}
// A hanging node belongs to the coarser face. Interpolating the same
// coarse endpoints prevents a fine-only crossing on an unsplit edge.
fn at(batch: u32, p: vec3i, mask: u32) -> Sample {
  let odd = p & vec3i(1);
  if (mask == 0u || all(odd == vec3i(0)) || all((p & vec3i(7)) != vec3i(0))) {
    return raw(batch, p);
  }
  var incident = 1u << region(p);
  for (var a = 0u; a < 3u; a++) {
    if ((p[a] & 7) == 0) { incident |= incident >> strides[a]; }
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
  return batch * cells + linear(q + vec3i(1), 10);
}

@compute @workgroup_size(64)
fn resample(@builtin(global_invocation_id) id: vec3u) {
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  // A coarse ghost vertex needs a gradient one coarse step beyond
  // its corners. Ordinary blocks sample just the inner 13^3 points.
  let side = select(13u, 17u, info.x != 0u);
  if (id.x >= side * side * side) { return; }
  let local = xyz(id.x, side) - vec3i(i32((side - 9u) / 2u));
  let p = job.xyz * 8 + local;
  let pitch = 4.0 / f32(1u << info.z);
  let sample = field(vec3f(p) * pitch, info.w & 63u, info.w >> 6u);
  // A fine cut of a multiscale domain has the same exterior saturation
  // as an isolated fine brush, even where no parent sample is present.
  let index = id.y * 4913u + linear(local + vec3i(4), 17);
  scratch[index] = Sample(min(sample.d, pitch * 127.0 / 32.0), sample.paint);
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
  let p = xyz(id.x, 10u) - vec3i(1);
  let coarse = coarseCell(p, info.x);
  let cell = id.y * cells + id.x;
  if (cellIndex(id.y, p, info.x) != cell) { return; }
  cellIds[cell] = vertexLimit;
  if (info.x == 0u && any(p == vec3i(8))) { return; }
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
      if ((d[c] < 0.0) != (b < 0.0)) {
        var q = vec3f(xyz(c, 2u));
        q[a] = d[c] / (d[c] - b);
        sum += q;
        count += 1.0;
      }
    }
  }
  let uvw = clamp(sum / count, vec3f(.001), vec3f(.999));
  // Interpolate the three central differences at the dual vertex. Ghost
  // copies sample at the owning cell's pitch, even across a 2:1 interface.
  for (var c = 0u; c < 8u; c++) {
    let q = xyz(c, 2u);
    let point = origin + q * width;
    let factors = mix(vec3f(1) - uvw, uvw, vec3f(q));
    let w = factors.x * factors.y * factors.z;
    for (var axis = 0u; axis < 3u; axis++) {
      var e = vec3i(0);
      e[axis] = width;
      n[axis] += w * (raw(id.y, point + e).d - raw(id.y, point - e).d);
    }
  }
  let position = (vec3f(job.xyz * 8 + origin) / f32(width) + uvw) * ((pitch * f32(width)) * cfg.size);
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
  if (id.x >= 729u) { return; }
  let slot = u32(jobs[cfg.first + id.y].w);
  let info = rings[slot];
  let p = xyz(id.x, 9u);
  if (info.x == 0u && any(p == vec3i(8))) { return; }
  let negative = at(id.y, p, info.x).d < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    if (p[axis] == 8) { continue; }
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
`,Y=3072,ne=16,An=10**3,Ce=368,Ie=368,ve=24576,ge=512,Ke=256,jn=24,Cn=28,In=new Ae,qe=new WeakMap,ee=4,ae=8,En=16,Ge=32,_n=64,W=128,Pn=256,$e=[["params",ge*Ke,_n|ae],["table",he*16,W|ae],["pool",me*vn,W|ee],["jobs",ve*16,W|ae],["scratch",ne*17**3*8,W],["vertices",Y*Ce*jn,W|Ge|ee],["appearance",Y*Ce*Cn,W|Ge|ee],["quads",Y*Ie*8,W],["draws",Y*8,W|ee],["indices",Y*Ie*6*4,W|En|ee],["merged",20,W|Pn|ae|ee],["cellIds",ne*An*4,W],["rings",Y*16,W|ae]],Ln=$e.reduce((e,[,n])=>e+n,0),Je={brush:[0,1,2,3],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};function Fn(e){const n=e?.backend,i=n?.device;return!!(n?.isWebGPUBackend!==!1&&n?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function Tn(e){if(qe.has(e))return qe.get(e);const n=s=>e.createShaderModule({code:zn+`
`+s}),i=n(Sn),r=n(`const vertexLimit = ${Ce}u;
const quadLimit = ${Ie}u;
`+qn),o={};for(const s of Object.keys(Je))o[s]=e.createComputePipeline({label:"Clay V2 "+s,layout:"auto",compute:{module:s==="brush"?i:r,entryPoint:s}});return qe.set(e,o),o}function Rn(e,n,i){const r=new Ue,o=new Oe(new Float32Array(18),6),s=new Oe(new Float32Array(21),7),a=new on(new Uint32Array(3),1),f=new an(new Uint32Array(5),1),d=[[o,5],[s,6],[a,9],[f,10]];for(const[t,u]of d)e.get(t).buffer=n[u];r.setAttribute("position",new oe(o,3,0)),r.setAttribute("normal",new oe(o,3,3)),r.setAttribute("color",new oe(s,3,0)),r.setAttribute("aRoughMetal",new oe(s,2,3)),r.setAttribute("aFlatness",new oe(s,2,5)),r.setIndex(a),r.setIndirect(f,0),r.boundingBox=new K,r.boundingSphere=new ln,r.userData.hasFacetedVertices=!1;const l=new un(r,i);return l.name="Clay V2 WebGPU surface",l.visible=l.frustumCulled=!1,l.raycast=()=>{},{mesh:l,release(){for(const[t]of d)e.get(t).buffer={destroy(){}};r.dispose();for(const[t]of d)e.delete?.(t)}}}function Yn({renderer:e,material:n,group:i,baseVoxelSize:r=.006,displayLevel:o}={}){if(!Number.isFinite(r)||r<=0||o!=null&&(!Number.isInteger(o)||o<0||o>$-Ee))throw new RangeError("Invalid Clay V2 grid");const s=new Mn(Y,o),a=new Uint32Array(Y*4),f=new Me,d=new Me,l=new sn,t=new Ae,u=new K,h=new K,g=new Me;let b=0;l.name="Clay V2",i?.add(l);const p=new bn,c=new Map,M=new Set,m=[],x=new Uint32Array(ge*64),E=new Float32Array(x.buffer),_=new Int32Array(ve*4),F=[],R=[],Q=new Map,V=[],G=new Ae,P={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayCapacity:Y,displayVoxelSize:r/2**(o??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let D,U,Z,C,J=!1,O=0,H=0,de=0,re=[],xe=0,ie=null;function se(y){return P.lastRefusal=y,P.refusals++,!1}function we(){if(J||!n||!Fn(e))return!1;if(C)return D===e.backend.device;D=e.backend.device,U=pn(D);const y=U.getStats();if(y.liveBytes+y.retiredBytes+Ln>y.limitBytes)return!1;try{Z=Tn(D);for(const[k,w,v]of $e){const q=U.allocate({label:"Clay V2 "+k,size:w,usage:v});if(!q)throw new Error("Allocation refused");R.push(q)}return C=Rn(e.backend,R,n),l.add(C.mesh),!0}catch(k){for(const w of R.splice(0))U.retire(w);return P.initializationError=k.message,!1}}we();function ke(y,k=0,w){const v=H++*64;return x.set([y,p.entries.size,k,w?.levels??0,w?.owner??0],v),E[v+5]=r,w&&(E.set([w.radius,w.strength,...w.from,w.blend,...w.delta],v+6),x[v+15]=w.paint,x[v+16]=Number(w.carve)),v*4}function Be({x:y,y:k,z:w,slot:v},q=!1){_.set([y,k,w,q?~v:v],O++*4)}function Pe(y){s.commit(y);const k=new Set(y.leaves.map(v=>v.key));for(const[v,q]of c)k.has(v)||(c.delete(v),M.delete(q),m.push(q.slot),P.recycledBlocks++);const w=C.mesh.geometry.boundingBox.makeEmpty();for(const v of y.leaves){const{x:q,y:I,z:B,pitch:A,coarse:j,fine:z}=v;let S=c.get(v.key);if(!S){const T=new K,N=A*r;T.min.set(q*8-2,I*8-2,B*8-2).multiplyScalar(N),T.max.set(q*8+10,I*8+10,B*8+10).multiplyScalar(N),S={...v,slot:m.pop()??c.size,box:T},c.set(v.key,S),M.add(S)}w.union(S.box),(v.changed||S.coarse!==j||S.fine!==z)&&M.add(S),S.coarse=j,S.fine=z,a.set([j,z,v.level,v.owner<<6|v.levels],4*S.slot)}w.getBoundingSphere(C.mesh.geometry.boundingSphere),P.displayVoxelSize=L(Math.max(0,y.rings.findLastIndex(v=>v)))*r}function Qe(y){if(!we())return se("unavailable");const k=mn(y,r);if(!k)return se("invalid segment");const w=p.plan(k);if(!w)return se("authored capacity");const v=s.plan(k,null,w.at(-1)?.bricks);if(!v)return se("display capacity");for(const B of w)B.level>k.level&&(B.bricks=B.bricks.filter(A=>v.joined.has(A.owner)));if(v.joined.size>1){const B=new Map;for(const A of p.entries.values()){if(!v.joined.has(A.owner))continue;const j=A.level,z=k.levels&~s.domains.get(A.owner).levels&(1<<j)-1;if(!z)continue;const S=j<<6|z;B.has(S)||B.set(S,{level:j,parents:z,bricks:[]}),B.get(S).bricks.push(A)}w.unshift(...[...B.values()].sort((A,j)=>A.level-j.level))}const q=v.leaves.length,I=w.reduce((B,A)=>B+A.bricks.length,0);if(O+I+2*q>ve||H+w.length+Math.ceil(q/ne)+1>ge)return se("command capacity");if(v.joined.size>1){for(const B of p.entries.values())v.joined.has(B.owner)&&p.setOwner(B,k.owner);for(let B=4;B<H*64;B+=64)v.joined.has(x[B])&&(x[B]=k.owner);de=0}ie??=xe;for(const{level:B,bricks:A,parents:j}of w){if(!A.length)continue;const z=O;for(const T of A){const N=T.slot===void 0;N&&(p.insert(T),p.setOwner(T,k.owner)),Be(T,N)}const S=j?{...k,carve:2,levels:j}:k;F.push(["brush",ke(z,B,S),8,A.length])}return P.authoredVoxelSize=L(k.level)*r,(k.paint>>>28&3)===2&&(C.mesh.geometry.userData.hasFacetedVertices=!0),Pe(v),c.size?k.carve?u.intersect(C.mesh.geometry.boundingBox):(h.makeEmpty().expandByPoint(g.fromArray(k.from)).expandByPoint(g.fromArray(k.to)).expandByScalar(k.radius+1.5*L(k.level)),h.min.multiplyScalar(r),h.max.multiplyScalar(r),u.union(h)):u.makeEmpty(),!0}function Ze(y,k){l.updateWorldMatrix(!0,!0,!0),P.visibilityFallback=null;const w=y?.cameras?.[0]??y;if(t.equals(l.matrixWorld)?b&&b--:(t.copy(l.matrixWorld),b=12),!k&&!b&&w?.matrixWorld&&o==null){y.cameras?.length||w.updateWorldMatrix?.(!0,!1),f.setFromMatrixPosition(w.matrixWorld);const j=y.cameras?.[1]?.matrixWorld;if(j&&f.lerp(d.setFromMatrixPosition(j),.5),l.worldToLocal(f).divideScalar(r),Number.isFinite(f.lengthSq())&&l.matrixWorld.determinant()!==0){const z=s.plan(null,{pos:f.toArray()});z&&O+2*z.leaves.length<=ve&&H+Math.ceil(z.leaves.length/ne)+1<=ge&&Pe(z)}}const v=[...c.values()];if(!y)return v;function q(j){return P.visibilityFallback=j,v}const I=y.isArrayCamera||y.cameras?.length>0,B=I?y.cameras:[y];if(!B?.length)return q("waiting for eyes");for(let j=0;j<B.length;j++){const z=B[j];I||z.updateWorldMatrix?.(!0,!1);const S=z?.projectionMatrix,T=z?.matrixWorldInverse,N=z?.coordinateSystem??y.coordinateSystem??Ne;if(!S?.isMatrix4||!T?.isMatrix4||S.equals(In)||N!==Ne&&N!==cn)return q("invalid eye");G.multiplyMatrices(S,T).multiply(l.matrixWorld);const pe=G.determinant();if(!Number.isFinite(pe)||pe===0)return q("invalid transform");const Te=V[j]??=new fn;if(Te.setFromProjectionMatrix(G,N,z.reversedDepth??y.reversedDepth),Te.planes.some(Re=>!Number.isFinite(Re.constant+Re.normal.lengthSq())))return q("invalid frustum")}const A=v.filter(j=>B.some((z,S)=>V[S].intersectsBox(j.box)));return I&&!A.length?q("stereo all-miss"):A}function en(y,k,w,v,q){const I=Z[k];let B=Q.get(I);B||Q.set(I,B=new Map),B.has(w)||B.set(w,D.createBindGroup({layout:I.getBindGroupLayout(0),entries:Je[k].map(A=>({binding:A,resource:A===0?{buffer:R[0],offset:w,size:Ke}:{buffer:R[A]}}))})),y.setPipeline(I),y.setBindGroup(0,B.get(w)),y.dispatchWorkgroups(v,q,1)}function nn(y,{strokeActive:k=!1}={}){if(xe++,!c.size&&!F.length||!we())return!1;const w=performance.now(),v=Ze(y,k);if(!F.length&&!M.size&&re.length===v.length&&v.every((z,S)=>re[S]===z))return!1;P.lastBrushBricks=O,P.lastDisplayBlocks=M.size;let q=O;for(const z of M)Be(z);for(;q<O;q+=ne){const z=ke(q),S=Math.min(ne,O-q);let T=13;for(let N=q;N<q+S;N++){const pe=_[N*4+3];a[pe*4]&&(T=17)}F.push(["resample",z,Math.ceil(T**3/64),S],["dual",z,16,S],["edges",z,12,S])}if(v.length){const z=ke(O);for(const S of v)Be(S);F.push(["compact",z,v.length,1])}const I=D.queue;de!==p.entries.size&&(I.writeBuffer(R[1],0,p.table),de=p.entries.size),M.size&&I.writeBuffer(R[12],0,a),H&&I.writeBuffer(R[0],0,x,0,H*64),O&&I.writeBuffer(R[3],0,_,0,O*4),I.writeBuffer(R[10],0,new Uint32Array([0,1,0,0,0]));const B=D.createCommandEncoder(),A=B.beginComputePass();for(const z of F)en(A,...z);A.end(),I.submit([B.finish()]),ie!==null&&(P.triggerToSubmitFrames=xe-ie),ie=null;const{mesh:j}=C;return j.visible=v.length>0,re=v,M.clear(),O=H=F.length=0,P.lastComputeCpuMs=performance.now()-w,!0}function Le(){if(u.makeEmpty(),p.clear(),c.clear(),m.length=0,s.clear(),M.clear(),de=O=H=F.length=0,ie=null,re=[],P.visibilityFallback=null,C){const{mesh:y}=C;y.visible=!1,y.geometry.boundingBox.makeEmpty(),y.geometry.boundingSphere.makeEmpty(),y.geometry.userData.hasFacetedVertices=!1}}function tn(){if(J||(J=!0,Le(),l.removeFromParent(),!C))return;C.mesh.removeFromParent();const y=D.queue.onSubmittedWorkDone?.()??Promise.resolve();y.then(C.release,C.release);for(const k of R.splice(0))U.retire(k,y);Q.clear(),C=null}function Fe(){const y=U?.getStats(),k=r*L(Math.max(0,p.levels.findLastIndex(v=>v))),w=r*L(Math.max(0,p.levels.findIndex(v=>v)));return{...P,...p.getStats(),voxelSize:w,minVoxelSize:k,chunks:p.entries.size,meshChunks:c.size,triangles:c.size?null:0,meshBackend:"gpu",activeBricks:p.entries.size,displayBlocks:c.size,interiorBlocks:s.interior,coarsenedRequests:s.coarsened,pagedBlocks:s.paged,displayRings:s.rings.slice(),ringBias:0,visibleBlocks:re.length,gpuPeakBytes:y?.peakBytes??0,gpuLiveBytes:y?.liveBytes??0,gpuRetiredBytes:y?.retiredBytes??0,ready:!!C&&!J}}function rn(y=new K){return y.copy(u)}return{applyStrokeSegment:Qe,flushCompute:nn,getBounds:rn,getMeshGroup:()=>l,clear:Le,dispose:tn,getStats:Fe,getTelemetry:Fe}}function Xn(e,n){const i=new K,r=new Ue;r.boundingBox=new K;const o={visible:!0,geometry:r},s=new Map,a=new Map([["v2",o]]);function f(l=new K){return dn(e,l),n.v2Engine?l.union(n.v2Engine.getBounds(i)):l}function d(){const l=e.getStats(),t=n.v2Engine?.getStats();return t?.meshChunks?{...l,chunks:l.chunks+t.chunks,meshChunks:l.meshChunks+t.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:l.chunks?Math.max(l.voxelSize,t.voxelSize):t.voxelSize,minVoxelSize:l.chunks?Math.min(l.minVoxelSize,t.minVoxelSize):t.minVoxelSize}:l}return new Proxy(e,{set:(l,t,u)=>Reflect.set(l,t,u),get(l,t){if(t==="getStats")return d;if(t==="getBounds")return f;if((t==="meshBackend"||t==="chunkMeshes"||t==="hasInstalledSurface")&&n.v2Engine&&!n.v2Engine.getBounds(i).isEmpty())return t==="meshBackend"?"v2":t==="hasInstalledSurface"?!0:(l.meshBackend==="cpu"?r.boundingBox.copy(i):f(r.boundingBox),l.chunkMeshes.size?new Map(l.chunkMeshes).set("v2",o):a);const u=l[t];return typeof u!="function"?u:(s.has(u)||s.set(u,u.bind(l)),s.get(u))}})}export{Cn as APPEARANCE_BYTES,Ln as ARENA_BYTES,bn as AuthoredPool,We as LIMIT_BYTES,Ie as SLOT_QUADS,Ce as SLOT_VERTICES,hn as V2Allocator,jn as VERTEX_BYTES,gn as brushLevel,Yn as createClayV2Engine,Xn as createV2LayerView,Fn as isWebGPUReady};
