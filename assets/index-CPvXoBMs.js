import{G as hn,e as Ee,g as $,B as Ue,V as je,a3 as We,a as pn,e4 as gn,a4 as de,a1 as vn,d as mn,W as Ne,d_ as yn,dt as bn}from"./OrbitControls-B3DnL_jJ.js";import{v as wn}from"./main-B2nXB2sc.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-Ph1L2dPd.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const Ve=160*1024*1024,Ce=new WeakMap;function xn(n){return Ce.has(n)||Ce.set(n,new kn(n)),Ce.get(n)}class kn{#t=new Map;#e=0;#n=0;#r=0;constructor(e){this.device=e}allocate(e){const{size:t}=e,r=this.#e+this.#n+t;if(!Number.isSafeInteger(t)||t<=0||t%4||r>Ve)return null;let i;try{i=this.device.createBuffer(e)}catch{return null}return i?(this.#t.set(i,t),this.#e+=t,this.#r=Math.max(r,this.#r),i):null}retire(e,t){const r=this.#t.get(e);if(!r)return;this.#t.delete(e),this.#e-=r,this.#n+=r;const i=()=>{e.destroy(),this.#n-=r};if(!t)i();else return t.then(i,i)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#r,limitBytes:Ve}}}const ze=8192,Bn=656*4,we=ze*2,ie=4,J=7,Ye=127/32,F=n=>16/(1<<n);function Mn(n,e,t=0){const r=n>=48*e?-4:n>=24*e?-3:n>=12*e?-2:n>=6*e?-1:3;return Math.max(-ie,Math.min(t,r)||0)}function oe(n,e,t,r=0){return n+32768+65536*(e+32768+65536*(t+32768+65536*r))}const pe=n=>Math.max(0,Math.min(1,n)),De=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function zn(n){const e=n.color??[123,196,247],t=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,r=Math.max(t[0],t[1],t[2])<=1&&typeof e!="number"?255:1,i=o=>Math.round(pe(t[o]*r/255)*255);return(i(0)|i(1)<<8|i(2)<<16|Math.round(3*pe(n.roughness??.65))<<24|Math.round(3*pe(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function Sn(n,e){if(!n)return null;const t=De(n.from??n.to).map(s=>s/e),r=De(n.to??n.from).map(s=>s/e),i=n.radius/e,o=n.detailLevel??0;if(!Number.isInteger(o)||o<-ie||o>3)return null;const l=ie+Mn(n.radius,e,o),c=pe(n.strength??1),d=pe(n.blend??0)*i;if(![...t,...r,i,c,d].every(Number.isFinite)||!(i>0&&c>0)||!Number.isInteger(l)||l<0||l>J||!["add","carve"].includes(n.op??"add"))return null;const a=r.map((s,u)=>s-t[u]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{from:t,to:r,delta:a,radius:i,level:l,strength:c,blend:d,carve:n.op==="carve",paint:zn(n)}}function ge({from:n,delta:e},t,r,i){const o=[0,1];for(let l=0;l<3;l++){if(!e[l])continue;const c=(t[l]-n[l])/e[l],d=(r[l]-n[l])/e[l];c>0&&c<1&&o.push(c),d>0&&d<1&&o.push(d)}o.length>2&&o.sort((l,c)=>l-c);for(let l=1;l<o.length;l++){const c=(o[l-1]+o[l])/2;let d=0,a=0,s=0;for(let f=0;f<3;f++){const y=n[f]+c*e[f];if(y>=t[f]&&y<=r[f])continue;const b=n[f]-(y<t[f]?t[f]:r[f]);d+=e[f]**2,a+=e[f]*b,s+=b*b}const u=d?Math.max(o[l-1],Math.min(o[l],-a/d)):0;if((d*u+2*a)*u+s<=i*i)return!0}return!1}function Me(n,e,t,r=0,i=0){const o=n.radius+i,l=[],c=[];let d=1;for(let s=0;s<3;s++)if(l[s]=Math.floor((Math.min(n.from[s],n.to[s])-o-r)/e),c[s]=Math.floor((Math.max(n.from[s],n.to[s])+o+r)/e),d*=c[s]-l[s]+1,l[s]<-32768||c[s]>32767||d>ze*8)return null;const a=[];for(let s=l[2];s<=c[2];s++)for(let u=l[1];u<=c[1];u++)for(let f=l[0];f<=c[0];f++){const y=[f*e-r,u*e-r,s*e-r],b=[y[0]+e+2*r,y[1]+e+2*r,y[2]+e+2*r];ge(n,y,b,o)&&a.push({x:f,y:u,z:s,level:t,key:oe(f,u,s,t)})}return a}class An{table=new Int32Array(we*4);entries=new Map;levels=new Uint32Array(J+1);clear(){this.entries.clear(),this.table.fill(0),this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const t=[];let r=0;for(let i=J;i>=e.level;i--){if(i>e.level&&!this.levels[i])continue;const o=8*F(i),l=Ye*F(e.level)+e.blend,c=e.delta.reduce((s,u)=>s*(1+(Math.abs(u)+2*(e.radius+l))/o),1);let d;if(i>e.level&&c>this.entries.size){d=[];for(const s of this.entries.values()){if(s.level!==i)continue;const u=[s.x*o,s.y*o,s.z*o];ge(e,u,u.map(f=>f+o),e.radius+l)&&d.push(s)}}else if(d=Me(e,o,i,0,l),!d)return null;const a=[];for(const s of d){const u=this.entries.get(s.key);u?a.push(u):i===e.level&&(a.push(s),r++)}a.length&&t.push({level:i,bricks:a})}return this.entries.size+r<=ze?t:null}insert(e){const{x:t,y:r,z:i,level:o}=e;e.slot=this.entries.size,this.entries.set(e.key,e),this.levels[o]++;let l=(Math.imul(t,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791)^Math.imul(o,2654435761))&we-1;for(;this.table[l*4+3];)l=l+1&we-1;e.hash=l*4,this.table.set([t,r,i,o<<28|e.slot+1],e.hash)}setOwner(e,t){e.owner=t,this.table[e.hash+3]=e.level<<28|t<<14|e.slot+1}}const N=Object.freeze({solid:!0}),Xe=Object.freeze({}),ne=n=>8*F(n),ae=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1});function ve(n,e,t=0){const r=F(n.level),i=ne(e.level),o=t+(n.carve||n.blend?r:r/32),l=[e.x*i-o,e.y*i-o,e.z*i-o];return ge(n,l,l.map(c=>c+i+2*o),n.radius+.5*n.blend+(n.blend||n.carve?.5*r:0))}function He(n,e){const t=F(n.level),r=ne(e.level),i=((1-n.strength)*Ye*t+t/32)/n.strength,o=Math.max(0,n.radius-i),l=n.strength===1&&!n.carve?Math.sqrt(Math.max(0,o*o-.75*t*t)):o-Math.sqrt(3)*t;if(l<=r/2)return!1;const[c,d,a]=n.delta,s=c*c+d*d+a*a||1;for(let u=0;u<8;u++){const f=(e.x+(u&1))*r-n.from[0],y=(e.y+(u>>1&1))*r-n.from[1],b=(e.z+(u>>2))*r-n.from[2],g=Math.max(0,Math.min(1,(f*c+y*d+b*a)/s));if((f-g*c)**2+(y-g*d)**2+(b-g*a)**2>=l*l)return!1}return!0}function te(n,e,t){if(n?.children)return n.children[t];if(!n?.add)return n;if(ve(n.add,e))return He(n.add,e)?N:n}function Ke(n,e){if(!e.carve||e.strength!==1||n.level!==e.level)return!1;const t=e.radius-n.radius-(n.blend?.5*F(n.level):0);return t<0?!1:n.from.every((r,i)=>r===e.from[i]&&n.to[i]===e.to[i])?!0:t>.001&&ge(e,n.from,n.from,t-.001)&&ge(e,n.to,n.to,t-.001)}function $e(n,e,t,r){if(!n&&t.carve||n===N&&!t.carve||!ve(t,e))return n;if(He(t,e))return t.carve?void 0:N;const i=n?.add;if(!(i&&Ke(i,t))){if(e.level<r||n?.children){const o=[];for(let l=0;l<8;l++){const c=ae(e,l);o.push($e(te(n,c,l),c,t,r))}return o.every(l=>!l)?void 0:o.every(l=>l===N)?N:{children:o}}return n?Xe:{add:t}}}function qn(n,e){const{x:t,y:r,z:i,level:o}=n,l=ne(o),c=(s,u)=>Math.max(0,Math.abs(e[s]-(u+.5)*l)-.5*l),d=Math.hypot(c(0,t),c(1,r),c(2,i));let a=n.target;for(;a>0&&d>800*F(a);)a--;for(;a<o&&d<500*F(a+1);)a++;return a}function xe(n,{x:e,y:t,z:r,level:i}){let o=n.get(oe(e>>i,t>>i,r>>i))?.node;for(let l=1;l<=i&&o;l++){const c={x:e>>i-l,y:t>>i-l,z:r>>i-l,level:l};o=te(o,c,c.x&1|(c.y&1)<<1|(c.z&1)<<2)}return o}function jn(n,e,t){const r=new Set,i=Array.from({length:J},()=>[]);function o(a,s,u,f){const y=oe(a,s,u,f);if(r.has(y))return;const b=xe(t,{x:a,y:s,z:u,level:f});!b||b===N||(r.add(y),f&&i[f].push({x:a,y:s,z:u,level:f}))}for(const{x:a,y:s,z:u,level:f,target:y}of n.values())for(let b=y-1;b>=0;b--){const g=f-b;o(a>>g,s>>g,u>>g,b)}for(let a=J-1;a>0;a--)for(const s of i[a]){const u=xe(t,s);if(!(!u||u===N))for(let f=0;f<8;f++){const y=ae(s,f),b=te(u,y,f);if(!(!b||b===N))for(let g=y.z-1>>2;g<=y.z+1>>2;g++)for(let h=y.y-1>>2;h<=y.y+1>>2;h++)for(let B=y.x-1>>2;B<=y.x+1>>2;B++)o(B,h,g,a-1)}}const l=(a,s,u,f)=>r.has(oe(a,s,u,f));function c(a,s,u,f,y,b,g){const h={x:f,y,z:b,level:g},B=xe(t,h);if(!B||B===N)return!1;for(let m=0;m<8;m++){if(f!==a&&(m&1)!==+(f<a)||y!==s&&(m>>1&1)!==+(y<s)||b!==u&&m>>2!==+(b<u))continue;const M=ae(h,m);if(te(B,M,m))return!0}return!1}function d({x:a,y:s,z:u,level:f}){let y=0,b=0;if(e==null){let g=1;for(let h=u-1;h<=u+1;h++)for(let B=s-1;B<=s+1;B++)for(let m=a-1;m<=a+1;m++,g<<=1)f&&!l(m>>1,B>>1,h>>1,f-1)?y|=g:l(m,B,h,f)&&c(a,s,u,m,B,h,f)&&(b|=g)}return{coarse:y,fine:b}}return{split:l,masks:d}}function Je(n,e){const t=n.delta,r=e.delta,i=n.from.map((g,h)=>g-e.from[h]),o=(g,h)=>g[0]*h[0]+g[1]*h[1]+g[2]*h[2],l=o(t,t),c=o(r,r),d=o(t,r),a=o(t,i),s=o(r,i),u=l*c-d*d,f=n.radius+e.radius+Math.max(n.blend,e.blend),y=(g,h)=>(i[0]+g*t[0]-h*r[0])**2+(i[1]+g*t[1]-h*r[1])**2+(i[2]+g*t[2]-h*r[2])**2<=f*f,b=g=>Math.max(0,Math.min(1,g));if(u>0){const g=(d*s-c*a)/u,h=(l*s-d*a)/u;if(g>=0&&g<=1&&h>=0&&h<=1&&y(g,h))return!0}return y(0,b(s/(c||1)))||y(1,b((s+d)/(c||1)))||y(b(-a/(l||1)),0)||y(b((d-a)/(l||1)),1)}function Qe(n,e,t){return!n||n===e?e:e?n===N||e===N?N:!n.children&&!e.children?Xe:{children:Array.from({length:8},(i,o)=>{const l=ae(t,o);return Qe(te(n,l,o),te(e,l,o),l)})}:n}function Ze(n,e,t){return!n||!ve(t,e)?!1:n.add?Je(n.add,t):!n.children||n.children.some((r,i)=>Ze(r,ae(e,i),t))}function Cn(n,e,t){if(n.singleAdd&&Ke(n.singleAdd,e))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const r=e.level,i=F(r),o=t??0,l=t??Math.min(J,r+1),c=Me(e,ne(o),o,i,e.blend+.5*i);if(!c)return!1;for(const d of c){const a=$e(n.roots.get(d.key)?.node,d,e,l);a?n.roots.set(d.key,{b:d,node:a}):n.roots.delete(d.key)}if(t==null&&r){const d=Me(e,ne(r),r,i,e.blend+.5*i);if(!d)return!1;for(const a of d)ve(e,a)&&n.requests.set(a.key,{...a,target:r})}if(n.requests.size){const d=new Set(c.map(a=>a.key));for(const[a,s]of n.requests){if(!d.has(oe(s.x>>s.level,s.y>>s.level,s.z>>s.level)))continue;const u=xe(n.roots,s);(!u||u===N)&&n.requests.delete(a)}}return n.levels|=1<<r,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function Ie(n,e){const t=ne(n.level);return((n.x+.5)*t-e[0])**2+((n.y+.5)*t-e[1])**2+((n.z+.5)*t-e[2])**2}class In{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,t){this.capacity=e,this.fixed=t==null?null:t+ie,this.clear()}plan(e,t,r){const i=t?.pos??this.eye,o=new Map(this.domains),l=new Set;let c=this.nextOwner;if(e){for(const I of r??[])I.owner&&l.add(I.owner);const h=Me(e,ne(0),0,F(e.level),e.blend+.5*F(e.level));if(!h)return null;if(this.fixed!=null)for(const I of o.keys())l.add(I);else for(const I of h)for(const O of this.rootOwners.get(I.key)??[]){if(l.has(O))continue;const C=o.get(O);(C.singleAdd?Je(C.singleAdd,e):Ze(C.roots.get(I.key).node,I,e))&&l.add(O)}const B=l.size?Math.min(...l):c++,m=o.get(B),M={owner:B,levels:m?.levels??0,roots:new Map(m?.roots),requests:new Map(m?.requests),fresh:!m,singleAdd:l.size===1?m.singleAdd:null};for(const I of l){if(I===B)continue;const O=o.get(I);M.levels|=O.levels;for(const[C,{b:E,node:Q}]of O.roots)M.roots.set(C,{b:E,node:Qe(M.roots.get(C)?.node,Q,E)});for(const[C,E]of O.requests)(M.requests.get(C)?.target??-1)<E.target&&M.requests.set(C,E);o.delete(I)}if(e.sequence=this.sequence+1,e.owner=B,!Cn(M,e,this.fixed))return null;e.levels=M.levels,o.set(B,M)}else{if(this.fixed!=null||!i||this.eye&&i.every((B,m)=>Math.abs(B-this.eye[m])<8))return;let h=!1;for(const[B,m]of o){const M=new Map(m.requests);for(const[I,O]of M){const C=qn(O,i);C!==O.target&&(M.set(I,{...O,target:C}),h=!0)}o.set(B,{...m,requests:M})}if(!h&&!this.paged&&!this.coarsened){this.eye=i;return}}const d=[...o.values()].map(h=>({...h})),a=e?.to??i;let s,u,f=0,y=0;const b=Math.floor(this.capacity*.88);for(;;){s=[],u=0;for(const{owner:m,levels:M,requests:I,roots:O}of d){const C=o.get(m),E=!f&&this.cuts.get(C);if(E){u+=E.interior;for(const _ of E.leaves)s.push(_);continue}const Q=s.length,me=u,{split:le,masks:T}=jn(I,this.fixed,O),Y=(_,K)=>{if(!K)return;const{x:L,y:Z,z:R,level:D}=_;if(le(L,Z,R,D))for(let G=0;G<8;G++){const X=ae(_,G);Y(X,te(K,X,G))}else if(K===N)u++;else{const G=F(D),X=T(_),ue=(X.coarse?4:2)*G;s.push({..._,key:m+"/"+oe(L,Z,R,D),pitch:G,owner:m,levels:M,...X,changed:!!(e&&m===e.owner&&ve(e,_,ue+F(e.level)))})}};for(const{b:_,node:K}of O.values())Y(_,K);!f&&s.length<=b&&this.cuts.set(C,{interior:u-me,leaves:s.slice(Q).map(_=>_.changed?{..._,changed:!1}:_)})}if(this.fixed!=null){if(s.length>this.capacity)return null;break}if(s.length<=b)break;if(!f)for(const m of d)m.requests=new Map(m.requests);const h=[];for(const{requests:m}of d)for(const M of m.values())M.target&&h.push({requests:m,b:M,dist:Ie(M,a)});if(!h.length){s.length>this.capacity&&(s.sort((m,M)=>Ie(m,a)-Ie(M,a)),y=s.length-this.capacity,s.length=this.capacity);break}h.sort((m,M)=>M.dist-m.dist);const B=Math.min(h.length,Math.max(Math.ceil(h.length/8),s.length-b));for(let m=0;m<B;m++){const{requests:M,b:I}=h[m];M.set(I.key,{...I,target:I.target-1})}f+=B}const g=Array(J+1).fill(0);for(const h of s)g[h.level]++;return{domains:o,joined:l,edited:e?.owner,nextOwner:c,sequence:e?.sequence??this.sequence,leaves:s,eye:e?null:i,rings:g,interior:u,coarsened:f,paged:y}}commit({leaves:e,joined:t,edited:r,...i}){if(r&&this.fixed==null){for(const o of t)for(const l of this.domains.get(o).roots.keys()){const c=this.rootOwners.get(l);c.delete(o),c.size||this.rootOwners.delete(l)}for(const o of i.domains.get(r).roots.keys())this.rootOwners.has(o)||this.rootOwners.set(o,new Set),this.rootOwners.get(o).add(r)}Object.assign(this,i)}}const En=`// Distances and positions are in base voxel units. Only coverage bits make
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
  for (var l = 7i; l >= 0; l--) {
    let bit = 1u << u32(l);
    if ((levels & bit) == 0u) { continue; }
    let scale = f32(bit) * 0.0625;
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
  result.d += remaining * (127.0 / (2.0 * f32(1u << baseLevel)));
  return result;
}
`,_n=`var<workgroup> bytes: array<u32, 64>;
var<workgroup> masks: array<u32, 64>;

@compute @workgroup_size(64)
fn brush(@builtin(workgroup_id) g: vec3u, @builtin(local_invocation_index) lane: u32) {
  let job = jobs[cfg.first + g.y];
  let fresh = job.w < 0;
  let slot = select(u32(job.w), u32(~job.w), fresh);
  let i = g.x * 64u + lane;
  let scale = f32(1u << cfg.level) * 0.0625;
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
  } else if (d <= 127.0 / (32.0 * scale) + cfg.blend) {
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
`,Pn=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
  let pitch = 16.0 / f32(1u << info.z);
  let sample = field(vec3f(p) * pitch, info.w & 255u, info.w >> 8u);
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
  let pitch = 16.0 / f32(1u << info.z);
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
`,H=2200,se=16,Ln=10**3,_e=512,Pe=512,ke=24576,Be=512,en=256,On=24,Fn=28,Tn=new Ee,ee=new WeakMap,re=4,he=8,Rn=16,Ge=32,Wn=64,U=128,Nn=256,nn=[["params",Be*en,Wn|he],["table",we*16,U|he],["pool",ze*Bn,U|re],["jobs",ke*16,U|he],["scratch",se*17**3*8,U],["vertices",H*_e*On,U|Ge|re],["appearance",H*_e*Fn,U|Ge|re],["quads",H*Pe*8,U],["draws",H*8,U|re],["indices",H*Pe*6*4,U|Rn|re],["merged",20,U|Nn|he|re],["cellIds",se*Ln*4,U],["rings",H*16,U|he]],Vn=nn.reduce((n,[,e])=>n+e,0),tn={brush:[0,1,2,3],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};function rn(n){const e=n?.backend,t=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&t?.createBuffer&&t.createShaderModule&&t.createComputePipeline&&t.createBindGroup&&t.createCommandEncoder&&t.queue?.writeBuffer&&t.queue.submit)}function sn(n){const e=i=>n.createShaderModule({code:En+`
`+i}),t=e(_n),r=e(`const vertexLimit = ${_e}u;
const quadLimit = ${Pe}u;
`+Pn);return Object.keys(tn).map(i=>({label:"Clay V2 "+i,layout:"auto",compute:{module:i==="brush"?t:r,entryPoint:i}}))}const be=new WeakMap;function Jn(n){if(!rn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(ee.has(e))return Promise.resolve(!0);if(!be.has(e)){const t=Promise.resolve().then(async()=>{if(ee.has(e))return!0;if(!e.createComputePipelineAsync)on(e);else{const r=await Promise.all(sn(e).map(async i=>[i.compute.entryPoint,await e.createComputePipelineAsync(i)]));ee.has(e)||ee.set(e,Object.fromEntries(r))}return!0}).catch(()=>!1).finally(()=>be.delete(e));be.set(e,t)}return be.get(e)}function on(n){if(ee.has(n))return ee.get(n);const e=Object.fromEntries(sn(n).map(t=>[t.compute.entryPoint,n.createComputePipeline(t)]));return ee.set(n,e),e}function Dn(n,e,t){const r=new Ue,i=new We(new Float32Array(18),6),o=new We(new Float32Array(21),7),l=new pn(new Uint32Array(3),1),c=new gn(new Uint32Array(5),1),d=[[i,5],[o,6],[l,9],[c,10]];for(const[s,u]of d)n.get(s).buffer=e[u];r.setAttribute("position",new de(i,3,0)),r.setAttribute("normal",new de(i,3,3)),r.setAttribute("color",new de(o,3,0)),r.setAttribute("aRoughMetal",new de(o,2,3)),r.setAttribute("aFlatness",new de(o,2,5)),r.setIndex(l),r.setIndirect(c,0),r.boundingBox=new $,r.boundingSphere=new vn,r.userData.hasFacetedVertices=!1;const a=new mn(r,t);return a.name="Clay V2 WebGPU surface",a.visible=a.frustumCulled=!1,a.raycast=()=>{},{mesh:a,release(){for(const[s]of d)n.get(s).buffer={destroy(){}};r.dispose();for(const[s]of d)n.delete?.(s)}}}function Qn({renderer:n,material:e,group:t,baseVoxelSize:r=.006,displayLevel:i}={}){if(!Number.isFinite(r)||r<=0||i!=null&&(!Number.isInteger(i)||i<-ie||i>J-ie))throw new RangeError("Invalid Clay V2 grid");const o=new In(H,i),l=new Uint32Array(H*4),c=new je,d=new je,a=new hn,s=new Ee,u=new $,f=new $,y=new je;let b=0;a.name="Clay V2",t?.add(a);const g=new An,h=new Map,B=new Set,m=[],M=new Uint32Array(Be*64),I=new Float32Array(M.buffer),O=new Int32Array(ke*4),C=[],E=[],Q=new Map,me=[],le=new Ee,T={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayCapacity:H,displayVoxelSize:r/2**(i??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let Y,_,K,L,Z=!1,R=0,D=0,G=0,X=[],ue=0,ce=null;function fe(v){return T.lastRefusal=v,T.refusals++,!1}function Se(){if(Z||!e||!rn(n))return!1;if(L)return Y===n.backend.device;Y=n.backend.device,_=xn(Y);const v=_.getStats();if(v.liveBytes+v.retiredBytes+Vn>v.limitBytes)return!1;try{K=on(Y);for(const[x,w,p]of nn){const A=_.allocate({label:"Clay V2 "+x,size:w,usage:p});if(!A)throw new Error("Allocation refused");E.push(A)}return L=Dn(n.backend,E,e),a.add(L.mesh),!0}catch(x){for(const w of E.splice(0))_.retire(w);return T.initializationError=x.message,!1}}Se();function Ae(v,x=0,w){const p=D++*64;return M.set([v,g.entries.size,x,w?.levels??0,w?.owner??0],p),I[p+5]=r,w&&(I.set([w.radius,w.strength,...w.from,w.blend,...w.delta],p+6),M[p+15]=w.paint,M[p+16]=Number(w.carve)),p*4}function qe({x:v,y:x,z:w,slot:p},A=!1){O.set([v,x,w,A?~p:p],R++*4)}function Le(v){o.commit(v);const x=new Set(v.leaves.map(p=>p.key));for(const[p,A]of h)x.has(p)||(h.delete(p),B.delete(A),m.push(A.slot),T.recycledBlocks++);const w=L.mesh.geometry.boundingBox.makeEmpty();for(const p of v.leaves){const{x:A,y:P,z:k,pitch:q,coarse:j,fine:z}=p;let S=h.get(p.key);if(!S){const W=new $,V=q*r;W.min.set(A*8-2,P*8-2,k*8-2).multiplyScalar(V),W.max.set(A*8+10,P*8+10,k*8+10).multiplyScalar(V),S={...p,slot:m.pop()??h.size,box:W},h.set(p.key,S),B.add(S)}w.union(S.box),(p.changed||S.coarse!==j||S.fine!==z)&&B.add(S),S.coarse=j,S.fine=z,l.set([j,z,p.level,p.owner<<8|p.levels],4*S.slot)}w.getBoundingSphere(L.mesh.geometry.boundingSphere),T.displayVoxelSize=F(Math.max(0,v.rings.findLastIndex(p=>p)))*r}function an(v){if(!Se())return fe("unavailable");const x=Sn(v,r);if(!x)return fe("invalid segment");const w=g.plan(x);if(!w)return fe("authored capacity");const p=o.plan(x,null,w.at(-1)?.bricks);if(!p)return fe("display capacity");for(const k of w)k.level>x.level&&(k.bricks=k.bricks.filter(q=>p.joined.has(q.owner)));if(p.joined.size>1){const k=new Map;for(const q of g.entries.values()){if(!p.joined.has(q.owner))continue;const j=q.level,z=x.levels&~o.domains.get(q.owner).levels&(1<<j)-1;if(!z)continue;const S=j<<8|z;k.has(S)||k.set(S,{level:j,parents:z,bricks:[]}),k.get(S).bricks.push(q)}w.unshift(...[...k.values()].sort((q,j)=>q.level-j.level))}const A=p.leaves.length,P=w.reduce((k,q)=>k+q.bricks.length,0);if(R+P+2*A>ke||D+w.length+Math.ceil(A/se)+1>Be)return fe("command capacity");if(p.joined.size>1){for(const k of g.entries.values())p.joined.has(k.owner)&&g.setOwner(k,x.owner);for(let k=4;k<D*64;k+=64)p.joined.has(M[k])&&(M[k]=x.owner);G=0}ce??=ue;for(const{level:k,bricks:q,parents:j}of w){if(!q.length)continue;const z=R;for(const W of q){const V=W.slot===void 0;V&&(g.insert(W),g.setOwner(W,x.owner)),qe(W,V)}const S=j?{...x,carve:2,levels:j}:x;C.push(["brush",Ae(z,k,S),8,q.length])}return T.authoredVoxelSize=F(x.level)*r,(x.paint>>>28&3)===2&&(L.mesh.geometry.userData.hasFacetedVertices=!0),Le(p),h.size?x.carve?u.intersect(L.mesh.geometry.boundingBox):(f.makeEmpty().expandByPoint(y.fromArray(x.from)).expandByPoint(y.fromArray(x.to)).expandByScalar(x.radius+1.5*F(x.level)),f.min.multiplyScalar(r),f.max.multiplyScalar(r),u.union(f)):u.makeEmpty(),!0}function ln(v,x){a.updateWorldMatrix(!0,!0,!0),T.visibilityFallback=null;const w=v?.cameras?.[0]??v;if(s.equals(a.matrixWorld)?b&&b--:(s.copy(a.matrixWorld),b=12),!x&&!b&&w?.matrixWorld&&i==null){v.cameras?.length||w.updateWorldMatrix?.(!0,!1),c.setFromMatrixPosition(w.matrixWorld);const j=v.cameras?.[1]?.matrixWorld;if(j&&c.lerp(d.setFromMatrixPosition(j),.5),a.worldToLocal(c).divideScalar(r),Number.isFinite(c.lengthSq())&&a.matrixWorld.determinant()!==0){const z=o.plan(null,{pos:c.toArray()});z&&R+2*z.leaves.length<=ke&&D+Math.ceil(z.leaves.length/se)+1<=Be&&Le(z)}}const p=[...h.values()];if(!v)return p;function A(j){return T.visibilityFallback=j,p}const P=v.isArrayCamera||v.cameras?.length>0,k=P?v.cameras:[v];if(!k?.length)return A("waiting for eyes");for(let j=0;j<k.length;j++){const z=k[j];P||z.updateWorldMatrix?.(!0,!1);const S=z?.projectionMatrix,W=z?.matrixWorldInverse,V=z?.coordinateSystem??v.coordinateSystem??Ne;if(!S?.isMatrix4||!W?.isMatrix4||S.equals(Tn)||V!==Ne&&V!==yn)return A("invalid eye");le.multiplyMatrices(S,W).multiply(a.matrixWorld);const ye=le.determinant();if(!Number.isFinite(ye)||ye===0)return A("invalid transform");const Te=me[j]??=new bn;if(Te.setFromProjectionMatrix(le,V,z.reversedDepth??v.reversedDepth),Te.planes.some(Re=>!Number.isFinite(Re.constant+Re.normal.lengthSq())))return A("invalid frustum")}const q=p.filter(j=>k.some((z,S)=>me[S].intersectsBox(j.box)));return P&&!q.length?A("stereo all-miss"):q}function un(v,x,w,p,A){const P=K[x];let k=Q.get(P);k||Q.set(P,k=new Map),k.has(w)||k.set(w,Y.createBindGroup({layout:P.getBindGroupLayout(0),entries:tn[x].map(q=>({binding:q,resource:q===0?{buffer:E[0],offset:w,size:en}:{buffer:E[q]}}))})),v.setPipeline(P),v.setBindGroup(0,k.get(w)),v.dispatchWorkgroups(p,A,1)}function cn(v,{strokeActive:x=!1}={}){if(ue++,!h.size&&!C.length||!Se())return!1;const w=performance.now(),p=ln(v,x);if(!C.length&&!B.size&&X.length===p.length&&p.every((z,S)=>X[S]===z))return!1;T.lastBrushBricks=R,T.lastDisplayBlocks=B.size;let A=R;for(const z of B)qe(z);for(;A<R;A+=se){const z=Ae(A),S=Math.min(se,R-A);let W=13;for(let V=A;V<A+S;V++){const ye=O[V*4+3];l[ye*4]&&(W=17)}C.push(["resample",z,Math.ceil(W**3/64),S],["dual",z,16,S],["edges",z,12,S])}if(p.length){const z=Ae(R);for(const S of p)qe(S);C.push(["compact",z,p.length,1])}const P=Y.queue;G!==g.entries.size&&(P.writeBuffer(E[1],0,g.table),G=g.entries.size),B.size&&P.writeBuffer(E[12],0,l),D&&P.writeBuffer(E[0],0,M,0,D*64),R&&P.writeBuffer(E[3],0,O,0,R*4),P.writeBuffer(E[10],0,new Uint32Array([0,1,0,0,0]));const k=Y.createCommandEncoder(),q=k.beginComputePass();for(const z of C)un(q,...z);q.end(),P.submit([k.finish()]),ce!==null&&(T.triggerToSubmitFrames=ue-ce),ce=null;const{mesh:j}=L;return j.visible=p.length>0,X=p,B.clear(),R=D=C.length=0,T.lastComputeCpuMs=performance.now()-w,!0}function Oe(){if(u.makeEmpty(),g.clear(),h.clear(),m.length=0,o.clear(),B.clear(),G=R=D=C.length=0,ce=null,X=[],T.visibilityFallback=null,L){const{mesh:v}=L;v.visible=!1,v.geometry.boundingBox.makeEmpty(),v.geometry.boundingSphere.makeEmpty(),v.geometry.userData.hasFacetedVertices=!1}}function fn(){if(Z||(Z=!0,Oe(),a.removeFromParent(),!L))return;L.mesh.removeFromParent();const v=Y.queue.onSubmittedWorkDone?.()??Promise.resolve();v.then(L.release,L.release);for(const x of E.splice(0))_.retire(x,v);Q.clear(),L=null}function Fe(){const v=_?.getStats(),x=r*F(Math.max(0,g.levels.findLastIndex(p=>p))),w=r*F(Math.max(0,g.levels.findIndex(p=>p)));return{...T,...g.getStats(),voxelSize:w,minVoxelSize:x,chunks:g.entries.size,meshChunks:h.size,triangles:h.size?null:0,meshBackend:"gpu",activeBricks:g.entries.size,displayBlocks:h.size,interiorBlocks:o.interior,coarsenedRequests:o.coarsened,pagedBlocks:o.paged,displayRings:o.rings.slice(),ringBias:0,visibleBlocks:X.length,gpuPeakBytes:v?.peakBytes??0,gpuLiveBytes:v?.liveBytes??0,gpuRetiredBytes:v?.retiredBytes??0,ready:!!L&&!Z}}function dn(v=new $){return v.copy(u)}return{applyStrokeSegment:an,flushCompute:cn,getBounds:dn,getMeshGroup:()=>a,clear:Oe,dispose:fn,getStats:Fe,getTelemetry:Fe}}function Zn(n,e){const t=new $,r=new Ue;r.boundingBox=new $;const i={visible:!0,geometry:r},o=new Map,l=new Map([["v2",i]]);function c(a=new $){return wn(n,a),e.v2Engine?a.union(e.v2Engine.getBounds(t)):a}function d(){const a=n.getStats(),s=e.v2Engine?.getStats();return s?.meshChunks?{...a,chunks:a.chunks+s.chunks,meshChunks:a.meshChunks+s.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:a.chunks?Math.max(a.voxelSize,s.voxelSize):s.voxelSize,minVoxelSize:a.chunks?Math.min(a.minVoxelSize,s.minVoxelSize):s.minVoxelSize}:a}return new Proxy(n,{set:(a,s,u)=>Reflect.set(a,s,u),get(a,s){if(s==="getStats")return d;if(s==="getBounds")return c;if((s==="meshBackend"||s==="chunkMeshes"||s==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(t).isEmpty())return s==="meshBackend"?"v2":s==="hasInstalledSurface"?!0:(a.meshBackend==="cpu"?r.boundingBox.copy(t):c(r.boundingBox),a.chunkMeshes.size?new Map(a.chunkMeshes).set("v2",i):l);const u=a[s];return typeof u!="function"?u:(o.has(u)||o.set(u,u.bind(a)),o.get(u))}})}export{Fn as APPEARANCE_BYTES,Vn as ARENA_BYTES,An as AuthoredPool,Ve as LIMIT_BYTES,Pe as SLOT_QUADS,_e as SLOT_VERTICES,kn as V2Allocator,On as VERTEX_BYTES,Mn as brushLevel,Qn as createClayV2Engine,Zn as createV2LayerView,rn as isWebGPUReady,Jn as prewarmClayV2Pipelines};
