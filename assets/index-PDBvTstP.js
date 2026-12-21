import{G as dn,e as Ie,g as $,B as Ue,V as qe,a3 as We,a as hn,e4 as pn,a4 as ce,a1 as gn,d as vn,W as Ne,d_ as mn,dt as yn}from"./OrbitControls-B3DnL_jJ.js";import{v as bn}from"./main-EKvptltR.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-Ph1L2dPd.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const Ve=160*1024*1024,je=new WeakMap;function wn(n){return je.has(n)||je.set(n,new xn(n)),je.get(n)}class xn{#t=new Map;#e=0;#n=0;#r=0;constructor(e){this.device=e}allocate(e){const{size:t}=e,r=this.#e+this.#n+t;if(!Number.isSafeInteger(t)||t<=0||t%4||r>Ve)return null;let i;try{i=this.device.createBuffer(e)}catch{return null}return i?(this.#t.set(i,t),this.#e+=t,this.#r=Math.max(r,this.#r),i):null}retire(e,t){const r=this.#t.get(e);if(!r)return;this.#t.delete(e),this.#e-=r,this.#n+=r;const i=()=>{e.destroy(),this.#n-=r};if(!t)i();else return t.then(i,i)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#r,limitBytes:Ve}}}const Be=8192,kn=656*4,be=Be*2,ie=4,J=7,Pe=127/32,F=n=>16/(1<<n);function Bn(n,e,t=0){const r=n>=48*e?-4:n>=24*e?-3:n>=12*e?-2:n>=6*e?-1:3;return Math.max(-ie,Math.min(t,r)||0)}function de(n,e,t,r=0){return n+32768+65536*(e+32768+65536*(t+32768+65536*r))}const he=n=>Math.max(0,Math.min(1,n)),De=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function Mn(n){const e=n.color??[123,196,247],t=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,r=Math.max(t[0],t[1],t[2])<=1&&typeof e!="number"?255:1,i=o=>Math.round(he(t[o]*r/255)*255);return(i(0)|i(1)<<8|i(2)<<16|Math.round(3*he(n.roughness??.65))<<24|Math.round(3*he(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function zn(n,e){if(!n)return null;const t=De(n.from??n.to).map(s=>s/e),r=De(n.to??n.from).map(s=>s/e),i=n.radius/e,o=n.detailLevel??0;if(!Number.isInteger(o)||o<-ie||o>3)return null;const a=ie+Bn(n.radius,e,o),c=he(n.strength??1),h=he(n.blend??0)*i;if(![...t,...r,i,c,h].every(Number.isFinite)||!(i>0&&c>0)||!Number.isInteger(a)||a<0||a>J||!["add","carve"].includes(n.op??"add"))return null;const l=r.map((s,u)=>s-t[u]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{from:t,to:r,delta:l,radius:i,level:a,strength:c,blend:h,carve:n.op==="carve",paint:Mn(n)}}function pe({from:n,delta:e},t,r,i){const o=[0,1];for(let a=0;a<3;a++){if(!e[a])continue;const c=(t[a]-n[a])/e[a],h=(r[a]-n[a])/e[a];c>0&&c<1&&o.push(c),h>0&&h<1&&o.push(h)}o.length>2&&o.sort((a,c)=>a-c);for(let a=1;a<o.length;a++){const c=(o[a-1]+o[a])/2;let h=0,l=0,s=0;for(let p=0;p<3;p++){const v=n[p]+c*e[p];if(v>=t[p]&&v<=r[p])continue;const y=n[p]-(v<t[p]?t[p]:r[p]);h+=e[p]**2,l+=e[p]*y,s+=y*y}const u=h?Math.max(o[a-1],Math.min(o[a],-l/h)):0;if((h*u+2*l)*u+s<=i*i)return!0}return!1}function ke(n,e,t,r=0,i=0){const o=n.radius+i,a=[],c=[];let h=1;for(let s=0;s<3;s++)if(a[s]=Math.floor((Math.min(n.from[s],n.to[s])-o-r)/e),c[s]=Math.floor((Math.max(n.from[s],n.to[s])+o+r)/e),h*=c[s]-a[s]+1,a[s]<-32768||c[s]>32767||h>Be*8)return null;const l=[];for(let s=a[2];s<=c[2];s++)for(let u=a[1];u<=c[1];u++)for(let p=a[0];p<=c[0];p++){const v=[p*e-r,u*e-r,s*e-r],y=[v[0]+e+2*r,v[1]+e+2*r,v[2]+e+2*r];pe(n,v,y,o)&&l.push({x:p,y:u,z:s,level:t,key:de(p,u,s,t)})}return l}class Sn{table=new Int32Array(be*4);entries=new Map;levels=new Uint32Array(J+1);clear(){this.entries.clear(),this.table.fill(0),this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const t=[];let r=0;for(let i=J;i>=e.level;i--){if(i>e.level&&!this.levels[i])continue;const o=8*F(i),a=Pe*F(e.level)+e.blend,c=e.delta.reduce((s,u)=>s*(1+(Math.abs(u)+2*(e.radius+a))/o),1);let h;if(i>e.level&&c>this.entries.size){h=[];for(const s of this.entries.values()){if(s.level!==i)continue;const u=[s.x*o,s.y*o,s.z*o];pe(e,u,u.map(p=>p+o),e.radius+a)&&h.push(s)}}else if(h=ke(e,o,i,0,a),!h)return null;const l=[];for(const s of h){const u=this.entries.get(s.key);u?l.push(u):i===e.level&&(l.push(s),r++)}l.length&&t.push({level:i,bricks:l})}return this.entries.size+r<=Be?t:null}insert(e){const{x:t,y:r,z:i,level:o}=e;e.slot=this.entries.size,this.entries.set(e.key,e),this.levels[o]++;let a=(Math.imul(t,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791)^Math.imul(o,2654435761))&be-1;for(;this.table[a*4+3];)a=a+1&be-1;e.hash=a*4,this.table.set([t,r,i,o<<28|e.slot+1],e.hash)}setOwner(e,t){e.owner=t,this.table[e.hash+3]=e.level<<28|t<<14|e.slot+1}}const U=Object.freeze({solid:!0}),Ye=Object.freeze({}),te=n=>8*F(n),oe=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1});function ge(n,e,t=0){const r=F(n.level),i=te(e.level),o=t+(n.carve||n.blend?r:r/32),a=[e.x*i-o,e.y*i-o,e.z*i-o];return pe(n,a,a.map(c=>c+i+2*o),n.radius+.5*n.blend+(n.blend||n.carve?.5*r:0))}function Xe(n,e){const t=F(n.level),r=te(e.level),i=((1-n.strength)*Pe*t+t/32)/n.strength,o=Math.max(0,n.radius-i),a=n.strength===1&&!n.carve?Math.sqrt(Math.max(0,o*o-.75*t*t)):o-Math.sqrt(3)*t;if(a<=r/2)return!1;const[c,h,l]=n.delta,s=c*c+h*h+l*l||1;for(let u=0;u<8;u++){const p=(e.x+(u&1))*r-n.from[0],v=(e.y+(u>>1&1))*r-n.from[1],y=(e.z+(u>>2))*r-n.from[2],d=Math.max(0,Math.min(1,(p*c+v*h+y*l)/s));if((p-d*c)**2+(v-d*h)**2+(y-d*l)**2>=a*a)return!1}return!0}function ne(n,e,t){if(n?.children)return n.children[t];if(!n?.add)return n;if(ge(n.add,e))return Xe(n.add,e)?U:n}function He(n,e){if(!e.carve||e.strength!==1||n.level!==e.level)return!1;const t=e.radius-n.radius-(n.blend?.5*F(n.level):0);return t<0?!1:n.from.every((r,i)=>r===e.from[i]&&n.to[i]===e.to[i])?!0:t>.001&&pe(e,n.from,n.from,t-.001)&&pe(e,n.to,n.to,t-.001)}function Ke(n,e,t,r){if(!n&&t.carve||n===U&&!t.carve||!ge(t,e))return n;if(Xe(t,e))return t.carve?void 0:U;const i=n?.add;if(!(i&&He(i,t))){if(e.level<r||n?.children){const o=[];for(let a=0;a<8;a++){const c=oe(e,a);o.push(Ke(ne(n,c,a),c,t,r))}return o.every(a=>!a)?void 0:o.every(a=>a===U)?U:{children:o}}return n?Ye:{add:t}}}function An(n,e){const{x:t,y:r,z:i,level:o}=n,a=te(o),c=(s,u)=>Math.max(0,Math.abs(e[s]-(u+.5)*a)-.5*a),h=Math.hypot(c(0,t),c(1,r),c(2,i));let l=n.target;for(;l>0&&h>800*F(l);)l--;for(;l<o&&h<500*F(l+1);)l++;return l}function qn(n,e,t){const r=new Set,i=Array.from({length:J},()=>[]);function o(s,u,p,v){const y=de(s,u,p,v);r.has(y)||(r.add(y),v&&i[v].push({x:s,y:u,z:p,level:v}))}for(const{x:s,y:u,z:p,level:v,target:y}of n.values())for(let d=y-1;d>=0;d--){const f=v-d;o(s>>f,u>>f,p>>f,d)}function a({x:s,y:u,z:p,level:v}){let y=t.get(de(s>>v,u>>v,p>>v))?.node;for(let d=1;d<=v&&y;d++){const f={x:s>>v-d,y:u>>v-d,z:p>>v-d,level:d};y=ne(y,f,f.x&1|(f.y&1)<<1|(f.z&1)<<2)}return y}for(let s=J-1;s>0;s--)for(const u of i[s]){const p=a(u);if(!(!p||p===U))for(let v=0;v<8;v++){const y=oe(u,v),d=ne(p,y,v);if(!(!d||d===U))for(let f=y.z-1>>2;f<=y.z+1>>2;f++)for(let M=y.y-1>>2;M<=y.y+1>>2;M++)for(let b=y.x-1>>2;b<=y.x+1>>2;b++)o(b,M,f,s-1)}}const c=(s,u,p,v)=>r.has(de(s,u,p,v));function h(s,u,p,v,y,d,f){const M={x:v,y,z:d,level:f},b=a(M);if(!b||b===U)return!1;for(let w=0;w<8;w++){if(v!==s&&(w&1)!==+(v<s)||y!==u&&(w>>1&1)!==+(y<u)||d!==p&&w>>2!==+(d<p))continue;const C=oe(M,w);if(ne(b,C,w))return!0}return!1}function l({x:s,y:u,z:p,level:v}){let y=0,d=0;if(e==null){let f=1;for(let M=p-1;M<=p+1;M++)for(let b=u-1;b<=u+1;b++)for(let w=s-1;w<=s+1;w++,f<<=1)v&&!c(w>>1,b>>1,M>>1,v-1)?y|=f:c(w,b,M,v)&&h(s,u,p,w,b,M,v)&&(d|=f)}return{coarse:y,fine:d}}return{split:c,masks:l}}function $e(n,e){const t=n.delta,r=e.delta,i=n.from.map((d,f)=>d-e.from[f]),o=(d,f)=>d[0]*f[0]+d[1]*f[1]+d[2]*f[2],a=o(t,t),c=o(r,r),h=o(t,r),l=o(t,i),s=o(r,i),u=a*c-h*h,p=n.radius+e.radius+Math.max(n.blend,e.blend),v=(d,f)=>(i[0]+d*t[0]-f*r[0])**2+(i[1]+d*t[1]-f*r[1])**2+(i[2]+d*t[2]-f*r[2])**2<=p*p,y=d=>Math.max(0,Math.min(1,d));if(u>0){const d=(h*s-c*l)/u,f=(a*s-h*l)/u;if(d>=0&&d<=1&&f>=0&&f<=1&&v(d,f))return!0}return v(0,y(s/(c||1)))||v(1,y((s+h)/(c||1)))||v(y(-l/(a||1)),0)||v(y((h-l)/(a||1)),1)}function Je(n,e,t){return!n||n===e?e:e?n===U||e===U?U:!n.children&&!e.children?Ye:{children:Array.from({length:8},(i,o)=>{const a=oe(t,o);return Je(ne(n,a,o),ne(e,a,o),a)})}:n}function Qe(n,e,t){return!n||!ge(t,e)?!1:n.add?$e(n.add,t):!n.children||n.children.some((r,i)=>Qe(r,oe(e,i),t))}function jn(n,e,t){if(n.singleAdd&&He(n.singleAdd,e))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const r=e.level,i=F(r),o=t??0,a=t??Math.min(J,r+1),c=ke(e,te(o),o,i,e.blend+.5*i);if(!c)return!1;for(const h of c){const l=Ke(n.roots.get(h.key)?.node,h,e,a);l?n.roots.set(h.key,{b:h,node:l}):n.roots.delete(h.key)}if(t==null&&r){const h=ke(e,te(r),r,i,e.blend+.5*i);if(!h)return!1;for(const l of h)ge(e,l)&&n.requests.set(l.key,{...l,target:r})}return n.levels|=1<<r,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function Ce(n,e){const t=te(n.level);return((n.x+.5)*t-e[0])**2+((n.y+.5)*t-e[1])**2+((n.z+.5)*t-e[2])**2}class Cn{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,t){this.capacity=e,this.fixed=t==null?null:t+ie,this.clear()}plan(e,t,r){const i=t?.pos??this.eye,o=new Map(this.domains),a=new Set;let c=this.nextOwner;if(e){for(const C of r??[])C.owner&&a.add(C.owner);const f=ke(e,te(0),0,F(e.level),e.blend+.5*F(e.level));if(!f)return null;if(this.fixed!=null)for(const C of o.keys())a.add(C);else for(const C of f)for(const O of this.rootOwners.get(C.key)??[]){if(a.has(O))continue;const I=o.get(O);(I.singleAdd?$e(I.singleAdd,e):Qe(I.roots.get(C.key).node,C,e))&&a.add(O)}const M=a.size?Math.min(...a):c++,b=o.get(M),w={owner:M,levels:b?.levels??0,roots:new Map(b?.roots),requests:new Map(b?.requests),fresh:!b,singleAdd:a.size===1?b.singleAdd:null};for(const C of a){if(C===M)continue;const O=o.get(C);w.levels|=O.levels;for(const[I,{b:E,node:Q}]of O.roots)w.roots.set(I,{b:E,node:Je(w.roots.get(I)?.node,Q,E)});for(const[I,E]of O.requests)(w.requests.get(I)?.target??-1)<E.target&&w.requests.set(I,E);o.delete(C)}if(e.sequence=this.sequence+1,e.owner=M,!jn(w,e,this.fixed))return null;e.levels=w.levels,o.set(M,w)}else{if(this.fixed!=null||!i||this.eye&&i.every((M,b)=>Math.abs(M-this.eye[b])<8))return;let f=!1;for(const[M,b]of o){const w=new Map(b.requests);for(const[C,O]of w){const I=An(O,i);I!==O.target&&(w.set(C,{...O,target:I}),f=!0)}o.set(M,{...b,requests:w})}if(!f&&!this.paged&&!this.coarsened){this.eye=i;return}}const h=[...o.values()].map(f=>({...f})),l=e?.to??i;let s,u,p=0,v=0;const y=Math.floor(this.capacity*.88);for(;;){s=[],u=0;for(const{owner:b,levels:w,requests:C,roots:O}of h){const I=o.get(b),E=!p&&this.cuts.get(I);if(E){u+=E.interior;for(const _ of E.leaves)s.push(_);continue}const Q=s.length,ve=u,{split:ae,masks:T}=qn(C,this.fixed,O),Y=(_,H)=>{if(!H)return;const{x:L,y:Z,z:R,level:V}=_;if(ae(L,Z,R,V))for(let D=0;D<8;D++){const K=oe(_,D);Y(K,ne(H,K,D))}else if(H===U)u++;else{const D=F(V);s.push({..._,key:b+"/"+de(L,Z,R,V),pitch:D,owner:b,levels:w,...T(_),changed:!!(e&&b===e.owner&&ge(e,_,4*D+Pe*F(e.level)))})}};for(const{b:_,node:H}of O.values())Y(_,H);!p&&s.length<=y&&this.cuts.set(I,{interior:u-ve,leaves:s.slice(Q).map(_=>_.changed?{..._,changed:!1}:_)})}if(this.fixed!=null){if(s.length>this.capacity)return null;break}if(s.length<=y)break;if(!p)for(const b of h)b.requests=new Map(b.requests);const f=[];for(const{requests:b}of h)for(const w of b.values())w.target&&f.push({requests:b,b:w,dist:Ce(w,l)});if(!f.length){s.length>this.capacity&&(s.sort((b,w)=>Ce(b,l)-Ce(w,l)),v=s.length-this.capacity,s.length=this.capacity);break}f.sort((b,w)=>w.dist-b.dist);const M=Math.min(f.length,Math.max(Math.ceil(f.length/8),s.length-y));for(let b=0;b<M;b++){const{requests:w,b:C}=f[b];w.set(C.key,{...C,target:C.target-1})}p+=M}const d=Array(J+1).fill(0);for(const f of s)d[f.level]++;return{domains:o,joined:a,edited:e?.owner,nextOwner:c,sequence:e?.sequence??this.sequence,leaves:s,eye:e?null:i,rings:d,interior:u,coarsened:p,paged:v}}commit({leaves:e,joined:t,edited:r,...i}){if(r&&this.fixed==null){for(const o of t)for(const a of this.domains.get(o).roots.keys()){const c=this.rootOwners.get(a);c.delete(o),c.size||this.rootOwners.delete(a)}for(const o of i.domains.get(r).roots.keys())this.rootOwners.has(o)||this.rootOwners.set(o,new Set),this.rootOwners.get(o).add(r)}Object.assign(this,i)}}const In=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,En=`var<workgroup> bytes: array<u32, 64>;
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
`,_n=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,X=2200,se=16,Pn=10**3,Ee=512,_e=512,we=24576,xe=512,Ze=256,Ln=24,On=28,Fn=new Ie,ee=new WeakMap,re=4,fe=8,Tn=16,Ge=32,Rn=64,G=128,Wn=256,en=[["params",xe*Ze,Rn|fe],["table",be*16,G|fe],["pool",Be*kn,G|re],["jobs",we*16,G|fe],["scratch",se*17**3*8,G],["vertices",X*Ee*Ln,G|Ge|re],["appearance",X*Ee*On,G|Ge|re],["quads",X*_e*8,G],["draws",X*8,G|re],["indices",X*_e*6*4,G|Tn|re],["merged",20,G|Wn|fe|re],["cellIds",se*Pn*4,G],["rings",X*16,G|fe]],Nn=en.reduce((n,[,e])=>n+e,0),nn={brush:[0,1,2,3],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};function tn(n){const e=n?.backend,t=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&t?.createBuffer&&t.createShaderModule&&t.createComputePipeline&&t.createBindGroup&&t.createCommandEncoder&&t.queue?.writeBuffer&&t.queue.submit)}function rn(n){const e=i=>n.createShaderModule({code:In+`
`+i}),t=e(En),r=e(`const vertexLimit = ${Ee}u;
const quadLimit = ${_e}u;
`+_n);return Object.keys(nn).map(i=>({label:"Clay V2 "+i,layout:"auto",compute:{module:i==="brush"?t:r,entryPoint:i}}))}const ye=new WeakMap;function $n(n){if(!tn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(ee.has(e))return Promise.resolve(!0);if(!ye.has(e)){const t=Promise.resolve().then(async()=>{if(ee.has(e))return!0;if(!e.createComputePipelineAsync)sn(e);else{const r=await Promise.all(rn(e).map(async i=>[i.compute.entryPoint,await e.createComputePipelineAsync(i)]));ee.has(e)||ee.set(e,Object.fromEntries(r))}return!0}).catch(()=>!1).finally(()=>ye.delete(e));ye.set(e,t)}return ye.get(e)}function sn(n){if(ee.has(n))return ee.get(n);const e=Object.fromEntries(rn(n).map(t=>[t.compute.entryPoint,n.createComputePipeline(t)]));return ee.set(n,e),e}function Vn(n,e,t){const r=new Ue,i=new We(new Float32Array(18),6),o=new We(new Float32Array(21),7),a=new hn(new Uint32Array(3),1),c=new pn(new Uint32Array(5),1),h=[[i,5],[o,6],[a,9],[c,10]];for(const[s,u]of h)n.get(s).buffer=e[u];r.setAttribute("position",new ce(i,3,0)),r.setAttribute("normal",new ce(i,3,3)),r.setAttribute("color",new ce(o,3,0)),r.setAttribute("aRoughMetal",new ce(o,2,3)),r.setAttribute("aFlatness",new ce(o,2,5)),r.setIndex(a),r.setIndirect(c,0),r.boundingBox=new $,r.boundingSphere=new gn,r.userData.hasFacetedVertices=!1;const l=new vn(r,t);return l.name="Clay V2 WebGPU surface",l.visible=l.frustumCulled=!1,l.raycast=()=>{},{mesh:l,release(){for(const[s]of h)n.get(s).buffer={destroy(){}};r.dispose();for(const[s]of h)n.delete?.(s)}}}function Jn({renderer:n,material:e,group:t,baseVoxelSize:r=.006,displayLevel:i}={}){if(!Number.isFinite(r)||r<=0||i!=null&&(!Number.isInteger(i)||i<-ie||i>J-ie))throw new RangeError("Invalid Clay V2 grid");const o=new Cn(X,i),a=new Uint32Array(X*4),c=new qe,h=new qe,l=new dn,s=new Ie,u=new $,p=new $,v=new qe;let y=0;l.name="Clay V2",t?.add(l);const d=new Sn,f=new Map,M=new Set,b=[],w=new Uint32Array(xe*64),C=new Float32Array(w.buffer),O=new Int32Array(we*4),I=[],E=[],Q=new Map,ve=[],ae=new Ie,T={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayCapacity:X,displayVoxelSize:r/2**(i??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let Y,_,H,L,Z=!1,R=0,V=0,D=0,K=[],Me=0,le=null;function ue(m){return T.lastRefusal=m,T.refusals++,!1}function ze(){if(Z||!e||!tn(n))return!1;if(L)return Y===n.backend.device;Y=n.backend.device,_=wn(Y);const m=_.getStats();if(m.liveBytes+m.retiredBytes+Nn>m.limitBytes)return!1;try{H=sn(Y);for(const[k,x,g]of en){const A=_.allocate({label:"Clay V2 "+k,size:x,usage:g});if(!A)throw new Error("Allocation refused");E.push(A)}return L=Vn(n.backend,E,e),l.add(L.mesh),!0}catch(k){for(const x of E.splice(0))_.retire(x);return T.initializationError=k.message,!1}}ze();function Se(m,k=0,x){const g=V++*64;return w.set([m,d.entries.size,k,x?.levels??0,x?.owner??0],g),C[g+5]=r,x&&(C.set([x.radius,x.strength,...x.from,x.blend,...x.delta],g+6),w[g+15]=x.paint,w[g+16]=Number(x.carve)),g*4}function Ae({x:m,y:k,z:x,slot:g},A=!1){O.set([m,k,x,A?~g:g],R++*4)}function Le(m){o.commit(m);const k=new Set(m.leaves.map(g=>g.key));for(const[g,A]of f)k.has(g)||(f.delete(g),M.delete(A),b.push(A.slot),T.recycledBlocks++);const x=L.mesh.geometry.boundingBox.makeEmpty();for(const g of m.leaves){const{x:A,y:P,z:B,pitch:q,coarse:j,fine:z}=g;let S=f.get(g.key);if(!S){const W=new $,N=q*r;W.min.set(A*8-2,P*8-2,B*8-2).multiplyScalar(N),W.max.set(A*8+10,P*8+10,B*8+10).multiplyScalar(N),S={...g,slot:b.pop()??f.size,box:W},f.set(g.key,S),M.add(S)}x.union(S.box),(g.changed||S.coarse!==j||S.fine!==z)&&M.add(S),S.coarse=j,S.fine=z,a.set([j,z,g.level,g.owner<<8|g.levels],4*S.slot)}x.getBoundingSphere(L.mesh.geometry.boundingSphere),T.displayVoxelSize=F(Math.max(0,m.rings.findLastIndex(g=>g)))*r}function on(m){if(!ze())return ue("unavailable");const k=zn(m,r);if(!k)return ue("invalid segment");const x=d.plan(k);if(!x)return ue("authored capacity");const g=o.plan(k,null,x.at(-1)?.bricks);if(!g)return ue("display capacity");for(const B of x)B.level>k.level&&(B.bricks=B.bricks.filter(q=>g.joined.has(q.owner)));if(g.joined.size>1){const B=new Map;for(const q of d.entries.values()){if(!g.joined.has(q.owner))continue;const j=q.level,z=k.levels&~o.domains.get(q.owner).levels&(1<<j)-1;if(!z)continue;const S=j<<8|z;B.has(S)||B.set(S,{level:j,parents:z,bricks:[]}),B.get(S).bricks.push(q)}x.unshift(...[...B.values()].sort((q,j)=>q.level-j.level))}const A=g.leaves.length,P=x.reduce((B,q)=>B+q.bricks.length,0);if(R+P+2*A>we||V+x.length+Math.ceil(A/se)+1>xe)return ue("command capacity");if(g.joined.size>1){for(const B of d.entries.values())g.joined.has(B.owner)&&d.setOwner(B,k.owner);for(let B=4;B<V*64;B+=64)g.joined.has(w[B])&&(w[B]=k.owner);D=0}le??=Me;for(const{level:B,bricks:q,parents:j}of x){if(!q.length)continue;const z=R;for(const W of q){const N=W.slot===void 0;N&&(d.insert(W),d.setOwner(W,k.owner)),Ae(W,N)}const S=j?{...k,carve:2,levels:j}:k;I.push(["brush",Se(z,B,S),8,q.length])}return T.authoredVoxelSize=F(k.level)*r,(k.paint>>>28&3)===2&&(L.mesh.geometry.userData.hasFacetedVertices=!0),Le(g),f.size?k.carve?u.intersect(L.mesh.geometry.boundingBox):(p.makeEmpty().expandByPoint(v.fromArray(k.from)).expandByPoint(v.fromArray(k.to)).expandByScalar(k.radius+1.5*F(k.level)),p.min.multiplyScalar(r),p.max.multiplyScalar(r),u.union(p)):u.makeEmpty(),!0}function an(m,k){l.updateWorldMatrix(!0,!0,!0),T.visibilityFallback=null;const x=m?.cameras?.[0]??m;if(s.equals(l.matrixWorld)?y&&y--:(s.copy(l.matrixWorld),y=12),!k&&!y&&x?.matrixWorld&&i==null){m.cameras?.length||x.updateWorldMatrix?.(!0,!1),c.setFromMatrixPosition(x.matrixWorld);const j=m.cameras?.[1]?.matrixWorld;if(j&&c.lerp(h.setFromMatrixPosition(j),.5),l.worldToLocal(c).divideScalar(r),Number.isFinite(c.lengthSq())&&l.matrixWorld.determinant()!==0){const z=o.plan(null,{pos:c.toArray()});z&&R+2*z.leaves.length<=we&&V+Math.ceil(z.leaves.length/se)+1<=xe&&Le(z)}}const g=[...f.values()];if(!m)return g;function A(j){return T.visibilityFallback=j,g}const P=m.isArrayCamera||m.cameras?.length>0,B=P?m.cameras:[m];if(!B?.length)return A("waiting for eyes");for(let j=0;j<B.length;j++){const z=B[j];P||z.updateWorldMatrix?.(!0,!1);const S=z?.projectionMatrix,W=z?.matrixWorldInverse,N=z?.coordinateSystem??m.coordinateSystem??Ne;if(!S?.isMatrix4||!W?.isMatrix4||S.equals(Fn)||N!==Ne&&N!==mn)return A("invalid eye");ae.multiplyMatrices(S,W).multiply(l.matrixWorld);const me=ae.determinant();if(!Number.isFinite(me)||me===0)return A("invalid transform");const Te=ve[j]??=new yn;if(Te.setFromProjectionMatrix(ae,N,z.reversedDepth??m.reversedDepth),Te.planes.some(Re=>!Number.isFinite(Re.constant+Re.normal.lengthSq())))return A("invalid frustum")}const q=g.filter(j=>B.some((z,S)=>ve[S].intersectsBox(j.box)));return P&&!q.length?A("stereo all-miss"):q}function ln(m,k,x,g,A){const P=H[k];let B=Q.get(P);B||Q.set(P,B=new Map),B.has(x)||B.set(x,Y.createBindGroup({layout:P.getBindGroupLayout(0),entries:nn[k].map(q=>({binding:q,resource:q===0?{buffer:E[0],offset:x,size:Ze}:{buffer:E[q]}}))})),m.setPipeline(P),m.setBindGroup(0,B.get(x)),m.dispatchWorkgroups(g,A,1)}function un(m,{strokeActive:k=!1}={}){if(Me++,!f.size&&!I.length||!ze())return!1;const x=performance.now(),g=an(m,k);if(!I.length&&!M.size&&K.length===g.length&&g.every((z,S)=>K[S]===z))return!1;T.lastBrushBricks=R,T.lastDisplayBlocks=M.size;let A=R;for(const z of M)Ae(z);for(;A<R;A+=se){const z=Se(A),S=Math.min(se,R-A);let W=13;for(let N=A;N<A+S;N++){const me=O[N*4+3];a[me*4]&&(W=17)}I.push(["resample",z,Math.ceil(W**3/64),S],["dual",z,16,S],["edges",z,12,S])}if(g.length){const z=Se(R);for(const S of g)Ae(S);I.push(["compact",z,g.length,1])}const P=Y.queue;D!==d.entries.size&&(P.writeBuffer(E[1],0,d.table),D=d.entries.size),M.size&&P.writeBuffer(E[12],0,a),V&&P.writeBuffer(E[0],0,w,0,V*64),R&&P.writeBuffer(E[3],0,O,0,R*4),P.writeBuffer(E[10],0,new Uint32Array([0,1,0,0,0]));const B=Y.createCommandEncoder(),q=B.beginComputePass();for(const z of I)ln(q,...z);q.end(),P.submit([B.finish()]),le!==null&&(T.triggerToSubmitFrames=Me-le),le=null;const{mesh:j}=L;return j.visible=g.length>0,K=g,M.clear(),R=V=I.length=0,T.lastComputeCpuMs=performance.now()-x,!0}function Oe(){if(u.makeEmpty(),d.clear(),f.clear(),b.length=0,o.clear(),M.clear(),D=R=V=I.length=0,le=null,K=[],T.visibilityFallback=null,L){const{mesh:m}=L;m.visible=!1,m.geometry.boundingBox.makeEmpty(),m.geometry.boundingSphere.makeEmpty(),m.geometry.userData.hasFacetedVertices=!1}}function cn(){if(Z||(Z=!0,Oe(),l.removeFromParent(),!L))return;L.mesh.removeFromParent();const m=Y.queue.onSubmittedWorkDone?.()??Promise.resolve();m.then(L.release,L.release);for(const k of E.splice(0))_.retire(k,m);Q.clear(),L=null}function Fe(){const m=_?.getStats(),k=r*F(Math.max(0,d.levels.findLastIndex(g=>g))),x=r*F(Math.max(0,d.levels.findIndex(g=>g)));return{...T,...d.getStats(),voxelSize:x,minVoxelSize:k,chunks:d.entries.size,meshChunks:f.size,triangles:f.size?null:0,meshBackend:"gpu",activeBricks:d.entries.size,displayBlocks:f.size,interiorBlocks:o.interior,coarsenedRequests:o.coarsened,pagedBlocks:o.paged,displayRings:o.rings.slice(),ringBias:0,visibleBlocks:K.length,gpuPeakBytes:m?.peakBytes??0,gpuLiveBytes:m?.liveBytes??0,gpuRetiredBytes:m?.retiredBytes??0,ready:!!L&&!Z}}function fn(m=new $){return m.copy(u)}return{applyStrokeSegment:on,flushCompute:un,getBounds:fn,getMeshGroup:()=>l,clear:Oe,dispose:cn,getStats:Fe,getTelemetry:Fe}}function Qn(n,e){const t=new $,r=new Ue;r.boundingBox=new $;const i={visible:!0,geometry:r},o=new Map,a=new Map([["v2",i]]);function c(l=new $){return bn(n,l),e.v2Engine?l.union(e.v2Engine.getBounds(t)):l}function h(){const l=n.getStats(),s=e.v2Engine?.getStats();return s?.meshChunks?{...l,chunks:l.chunks+s.chunks,meshChunks:l.meshChunks+s.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:l.chunks?Math.max(l.voxelSize,s.voxelSize):s.voxelSize,minVoxelSize:l.chunks?Math.min(l.minVoxelSize,s.minVoxelSize):s.minVoxelSize}:l}return new Proxy(n,{set:(l,s,u)=>Reflect.set(l,s,u),get(l,s){if(s==="getStats")return h;if(s==="getBounds")return c;if((s==="meshBackend"||s==="chunkMeshes"||s==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(t).isEmpty())return s==="meshBackend"?"v2":s==="hasInstalledSurface"?!0:(l.meshBackend==="cpu"?r.boundingBox.copy(t):c(r.boundingBox),l.chunkMeshes.size?new Map(l.chunkMeshes).set("v2",i):a);const u=l[s];return typeof u!="function"?u:(o.has(u)||o.set(u,u.bind(l)),o.get(u))}})}export{On as APPEARANCE_BYTES,Nn as ARENA_BYTES,Sn as AuthoredPool,Ve as LIMIT_BYTES,_e as SLOT_QUADS,Ee as SLOT_VERTICES,xn as V2Allocator,Ln as VERTEX_BYTES,Bn as brushLevel,Jn as createClayV2Engine,Qn as createV2LayerView,tn as isWebGPUReady,$n as prewarmClayV2Pipelines};
