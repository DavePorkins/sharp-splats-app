import{G as gn,e as Ce,g as Z,B as Xe,V as Ae,W as We,d_ as vn,dt as bn,a3 as Ve,a as yn,e4 as mn,a4 as pe,a1 as wn,d as xn}from"./OrbitControls-B3DnL_jJ.js";import{v as kn}from"./main-PFry9yil.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-Ph1L2dPd.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const Ge=224*1024*1024,Ie=new WeakMap;function Bn(n){return Ie.has(n)||Ie.set(n,new Mn(n)),Ie.get(n)}class Mn{#t=new Map;#e=0;#n=0;#r=0;constructor(e){this.device=e}allocate(e){const{size:t}=e,r=this.#e+this.#n+t;if(!Number.isSafeInteger(t)||t<=0||t%4||r>Ge)return null;let i;try{i=this.device.createBuffer(e)}catch{return null}return i?(this.#t.set(i,t),this.#e+=t,this.#r=Math.max(r,this.#r),i):null}retire(e,t){const r=this.#t.get(e);if(!r)return;this.#t.delete(e),this.#e-=r,this.#n+=r;const i=()=>{e.destroy(),this.#n-=r};if(!t)i();else return t.then(i,i)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#r,limitBytes:Ge}}}const ze=8192,zn=656*4,xe=ze*2,oe=4,ae=7,He=127/32,O=n=>16/(1<<n);function Sn(n,e,t=0){const r=n>=48*e?-4:n>=24*e?-3:n>=12*e?-2:n>=6*e?-1:3;return Math.max(-oe,Math.min(t,r)||0)}function te(n,e,t,r=0){return n+32768+65536*(e+32768+65536*(t+32768+65536*r))}const ve=n=>Math.max(0,Math.min(1,n)),Ue=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function qn(n){const e=n.color??[123,196,247],t=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,r=Math.max(t[0],t[1],t[2])<=1&&typeof e!="number"?255:1,i=a=>Math.round(ve(t[a]*r/255)*255);return(i(0)|i(1)<<8|i(2)<<16|Math.round(3*ve(n.roughness??.65))<<24|Math.round(3*ve(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function jn(n,e){if(!n)return null;const t=Ue(n.from??n.to).map(s=>s/e),r=Ue(n.to??n.from).map(s=>s/e),i=n.radius/e,a=n.detailLevel??0;if(!Number.isInteger(a)||a<-oe||a>3)return null;const o=oe+Sn(n.radius,e,a),u=ve(n.strength??1),h=ve(n.blend??0)*i;if(![...t,...r,i,u,h].every(Number.isFinite)||!(i>0&&u>0)||!Number.isInteger(o)||o<0||o>ae||!["add","carve"].includes(n.op??"add"))return null;const l=r.map((s,f)=>s-t[f]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{from:t,to:r,delta:l,radius:i,level:o,strength:u,blend:h,carve:n.op==="carve",paint:qn(n)}}function be({from:n,delta:e},t,r,i){const a=[0,1];for(let o=0;o<3;o++){if(!e[o])continue;const u=(t[o]-n[o])/e[o],h=(r[o]-n[o])/e[o];u>0&&u<1&&a.push(u),h>0&&h<1&&a.push(h)}a.length>2&&a.sort((o,u)=>o-u);for(let o=1;o<a.length;o++){const u=(a[o-1]+a[o])/2;let h=0,l=0,s=0;for(let p=0;p<3;p++){const S=n[p]+u*e[p];if(S>=t[p]&&S<=r[p])continue;const j=n[p]-(S<t[p]?t[p]:r[p]);h+=e[p]**2,l+=e[p]*j,s+=j*j}const f=h?Math.max(a[o-1],Math.min(a[o],-l/h)):0;if((h*f+2*l)*f+s<=i*i)return!0}return!1}function Me(n,e,t,r=0,i=0){const a=n.radius+i,o=[],u=[];let h=1;for(let s=0;s<3;s++)if(o[s]=Math.floor((Math.min(n.from[s],n.to[s])-a-r)/e),u[s]=Math.floor((Math.max(n.from[s],n.to[s])+a+r)/e),h*=u[s]-o[s]+1,o[s]<-32768||u[s]>32767||h>ze*8)return null;const l=[];for(let s=o[2];s<=u[2];s++)for(let f=o[1];f<=u[1];f++)for(let p=o[0];p<=u[0];p++){const S=[p*e-r,f*e-r,s*e-r],j=[S[0]+e+2*r,S[1]+e+2*r,S[2]+e+2*r];be(n,S,j,a)&&l.push({x:p,y:f,z:s,level:t,key:te(p,f,s,t)})}return l}class An{table=new Int32Array(xe*4);entries=new Map;levels=new Uint32Array(ae+1);clear(){this.entries.clear(),this.table.fill(0),this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const t=[];let r=0;for(let i=ae;i>=e.level;i--){if(i>e.level&&!this.levels[i])continue;const a=8*O(i),o=He*O(e.level)+e.blend,u=e.delta.reduce((s,f)=>s*(1+(Math.abs(f)+2*(e.radius+o))/a),1);let h;if(i>e.level&&u>this.entries.size){h=[];for(const s of this.entries.values()){if(s.level!==i)continue;const f=[s.x*a,s.y*a,s.z*a];be(e,f,f.map(p=>p+a),e.radius+o)&&h.push(s)}}else if(h=Me(e,a,i,0,o),!h)return null;const l=[];for(const s of h){const f=this.entries.get(s.key);f?l.push(f):i===e.level&&(l.push(s),r++)}l.length&&t.push({level:i,bricks:l})}return this.entries.size+r<=ze?t:null}insert(e){const{x:t,y:r,z:i,level:a}=e;e.slot=this.entries.size,this.entries.set(e.key,e),this.levels[a]++;let o=(Math.imul(t,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791)^Math.imul(a,2654435761))&xe-1;for(;this.table[o*4+3];)o=o+1&xe-1;e.hash=o*4,this.table.set([t,r,i,a<<28|e.slot+1],e.hash)}setOwner(e,t){e.owner=t,this.table[e.hash+3]=e.level<<28|t<<14|e.slot+1}}const Y=Object.freeze({solid:!0}),Ke=Object.freeze({}),re=n=>8*O(n),ye=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1});function le(n,e,t=0){const r=O(n.level),i=re(e.level),a=t+(n.carve||n.blend?r:r/32),o=[e.x*i-a,e.y*i-a,e.z*i-a];return be(n,o,o.map(u=>u+i+2*a),n.radius+.5*n.blend+(n.blend||n.carve?.5*r:0))}function $e(n,e){const t=O(n.level),r=re(e.level),i=((1-n.strength)*He*t+t/32)/n.strength,a=Math.max(0,n.radius-i),o=n.strength===1&&!n.carve?Math.sqrt(Math.max(0,a*a-.75*t*t)):a-Math.sqrt(3)*t;if(o<=r/2)return!1;const[u,h,l]=n.delta,s=u*u+h*h+l*l||1;for(let f=0;f<8;f++){const p=(e.x+(f&1))*r-n.from[0],S=(e.y+(f>>1&1))*r-n.from[1],j=(e.z+(f>>2))*r-n.from[2],M=Math.max(0,Math.min(1,(p*u+S*h+j*l)/s));if((p-M*u)**2+(S-M*h)**2+(j-M*l)**2>=o*o)return!1}return!0}function ue(n,e,t){if(n?.children)return n.children[t];if(!n?.add)return n;if(le(n.add,e))return $e(n.add,e)?Y:n}function Je(n,e){if(!e.carve||e.strength!==1||n.level!==e.level)return!1;const t=e.radius-n.radius-(n.blend?.5*O(n.level):0);return t<0?!1:n.from.every((r,i)=>r===e.from[i]&&n.to[i]===e.to[i])?!0:t>.001&&be(e,n.from,n.from,t-.001)&&be(e,n.to,n.to,t-.001)}function Qe(n,e,t,r){if(!n&&t.carve||n===Y&&!t.carve||!le(t,e))return n;if($e(t,e))return t.carve?void 0:Y;const i=n?.add;if(!(i&&Je(i,t))){if(e.level<r||n?.children){const a=[];for(let o=0;o<8;o++){const u=ye(e,o);a.push(Qe(ue(n,u,o),u,t,r))}return a.every(o=>!o)?void 0:a.every(o=>o===Y)?Y:{children:a}}return n?Ke:{add:t}}}function In(n,e){const{x:t,y:r,z:i,level:a}=n,o=re(a),u=(s,f)=>Math.max(0,Math.abs(e[s]-(f+.5)*o)-.5*o),h=Math.hypot(u(0,t),u(1,r),u(2,i));let l=n.residentTarget;for(;l>0&&h>800*O(l);)l--;for(;l<n.authoredLevel&&h<500*O(l+1);)l++;return l}function Ee(n,{x:e,y:t,z:r,level:i}){let a=n.get(te(e>>i,t>>i,r>>i))?.node;for(let o=1;o<=i&&a;o++){const u={x:e>>i-o,y:t>>i-o,z:r>>i-o,level:o};a=ue(a,u,u.x&1|(u.y&1)<<1|(u.z&1)<<2)}return a}function Cn(n,e,t){const r=new Set;function i(l,s,f,p){const S=te(l,s,f,p);if(r.has(S))return;const j=Ee(t,{x:l,y:s,z:f,level:p});!j||j===Y||r.add(S)}for(const{x:l,y:s,z:f,level:p,residentTarget:S}of n.values())for(let j=S-1;j>=0;j--){const M=p-j;i(l>>M,s>>M,f>>M,j)}const a=(l,s,f,p)=>r.has(te(l,s,f,p));function o(l,s,f,p,S,j,M){const d={x:p,y:S,z:j,level:M},x=Ee(t,d);if(!x||x===Y)return!1;for(let g=0;g<8;g++){if(p!==l&&(g&1)!==+(p<l)||S!==s&&(g>>1&1)!==+(S<s)||j!==f&&g>>2!==+(j<f))continue;const m=ye(d,g);if(ue(x,m,g))return!0}return!1}const u=new Map;function h({x:l,y:s,z:f,level:p}){let S=0,j=0;if(e==null){let d=1;for(let x=f-1;x<=f+1;x++)for(let g=s-1;g<=s+1;g++)for(let m=l-1;m<=l+1;m++,d<<=1)p&&!a(m>>1,g>>1,x>>1,p-1)?S|=d:a(m,g,x,p)&&o(l,s,f,m,g,x,p)&&(j|=d)}const M=[];if(S)for(let d=1;d<=p;d++){const x=te(l>>d,s>>d,f>>d,p-d);if(u.has(x)){M.push(u.get(x));continue}let g=0,m=1;for(let A=-1;A<=1;A++)for(let _=-1;_<=1;_++)for(let C=-1;C<=1;C++,m<<=1)a((l>>d)+C,(s>>d)+_,(f>>d)+A,p-d)||(g|=m);u.set(x,g),M.push(g)}for(;M.length;){const d=(1<<M.length)-1;let x=8192;for(const[g,m]of[[l,1],[s,3],[f,9]])(g&d)===0&&(x|=x>>m),(g&d)===d&&(x|=x<<m);if(M.at(-1)&x)break;M.pop()}return{coarse:S,fine:j,parents:M}}return{split:a,masks:h}}function Ze(n,e){const t=n.delta,r=e.delta,i=n.from.map((M,d)=>M-e.from[d]),a=(M,d)=>M[0]*d[0]+M[1]*d[1]+M[2]*d[2],o=a(t,t),u=a(r,r),h=a(t,r),l=a(t,i),s=a(r,i),f=o*u-h*h,p=n.radius+e.radius+Math.max(n.blend,e.blend),S=(M,d)=>(i[0]+M*t[0]-d*r[0])**2+(i[1]+M*t[1]-d*r[1])**2+(i[2]+M*t[2]-d*r[2])**2<=p*p,j=M=>Math.max(0,Math.min(1,M));if(f>0){const M=(h*s-u*l)/f,d=(o*s-h*l)/f;if(M>=0&&M<=1&&d>=0&&d<=1&&S(M,d))return!0}return S(0,j(s/(u||1)))||S(1,j((s+h)/(u||1)))||S(j(-l/(o||1)),0)||S(j((h-l)/(o||1)),1)}function en(n,e,t){return!n||n===e?e:e?n===Y||e===Y?Y:!n.children&&!e.children?Ke:{children:Array.from({length:8},(i,a)=>{const o=ye(t,a);return en(ue(n,o,a),ue(e,o,a),o)})}:n}function nn(n,e,t){return!n||!le(t,e)?!1:n.add?Ze(n.add,t):!n.children||n.children.some((r,i)=>nn(r,ye(e,i),t))}function En(n,e,t){if(n.singleAdd&&Je(n.singleAdd,e))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const r=e.level,i=O(r),a=t??0,o=t??Math.min(ae,r+1),u=Me(e,re(a),a,i,e.blend+.5*i);if(!u)return!1;for(const h of u){const l=Qe(n.roots.get(h.key)?.node,h,e,o);l?n.roots.set(h.key,{b:h,node:l}):n.roots.delete(h.key)}if(t==null&&r){const h=Me(e,re(r),r,i,e.blend+.5*i);if(!h)return!1;for(const l of h)le(e,l)&&n.requests.set(l.key,{...l,authoredLevel:r,residentTarget:r,stamp:e.sequence})}if(n.requests.size){const h=new Set(u.map(l=>l.key));for(const[l,s]of n.requests){if(!h.has(te(s.x>>s.level,s.y>>s.level,s.z>>s.level)))continue;const f=Ee(n.roots,s);(!f||f===Y)&&n.requests.delete(l)}}return n.levels|=1<<r,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function _n(n,e){const t=re(n.level);return((n.x+.5)*t-e[0])**2+((n.y+.5)*t-e[1])**2+((n.z+.5)*t-e[2])**2}class Pn{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,t){this.capacity=e,this.fixed=t==null?null:t+oe,this.clear()}plan(e,t,r){const i=t?.pos??this.eye,a=new Map(this.domains),o=new Set;let u=this.nextOwner;if(e){for(const A of r??[])A.owner&&o.add(A.owner);const d=Me(e,re(0),0,O(e.level),e.blend+.5*O(e.level));if(!d)return null;if(this.fixed!=null)for(const A of a.keys())o.add(A);else for(const A of d)for(const _ of this.rootOwners.get(A.key)??[]){if(o.has(_))continue;const C=a.get(_);(C.singleAdd?Ze(C.singleAdd,e):nn(C.roots.get(A.key).node,A,e))&&o.add(_)}const x=o.size?Math.min(...o):u++,g=a.get(x),m={owner:x,levels:g?.levels??0,roots:new Map(g?.roots),requests:new Map(g?.requests),blended:g?.blended??!1,fresh:!g,singleAdd:o.size===1?g.singleAdd:null};for(const A of o){if(A===x)continue;const _=a.get(A);m.levels|=_.levels,m.blended||=_.blended;for(const[C,{b:L,node:X}]of _.roots)m.roots.set(C,{b:L,node:en(m.roots.get(C)?.node,X,L)});for(const[C,L]of _.requests)(m.requests.get(C)?.residentTarget??-1)<L.residentTarget&&m.requests.set(C,L);a.delete(A)}if(e.sequence=this.sequence+1,e.owner=x,!En(m,e,this.fixed))return null;m.blended||=!!(e.blend&&m.levels>>e.level+1),e.levels=m.levels,a.set(x,m)}else{if(this.fixed!=null||!i||this.eye&&i.every((x,g)=>Math.abs(x-this.eye[g])<8))return;let d=!1;for(const[x,g]of a){const m=new Map(g.requests);for(const[A,_]of m){const C=In(_,i);C!==_.residentTarget&&(m.set(A,{..._,residentTarget:C}),d=!0)}a.set(x,{...g,requests:m})}if(!d&&!this.paged){this.eye=i;return}}const h=[...a.values()],l=e?.to??i;let s,f,p=0,S=0;const j=this.capacity;for(;;){s=[],f=0;for(const{owner:g,levels:m,requests:A,roots:_}of h){const C=a.get(g),L=!p&&this.cuts.get(C);if(L){f+=L.interior;for(const P of L.leaves)s.push(P);continue}const X=s.length,me=f,{split:ce,masks:D}=Cn(A,this.fixed,_),H=(P,J)=>{if(!J)return;const{x:R,y:ee,z:F,level:W}=P;if(ce(R,ee,F,W))for(let V=0;V<8;V++){const K=ye(P,V);H(K,ue(J,K,V))}else if(J===Y)f++;else{const V=O(W),K=D(P),fe=(2<<K.parents.length)*V;s.push({...P,key:g+"/"+te(R,ee,F,W),pitch:V,owner:g,levels:m,blended:C.blended,...K,changed:!!(e&&g===e.owner&&le(e,P,fe+O(e.level)))})}};for(const{b:P,node:J}of _.values())H(P,J);!p&&s.length<=j&&this.cuts.set(C,{interior:f-me,leaves:s.slice(X).map(P=>P.changed?{...P,changed:!1}:P)})}if(this.fixed!=null){if(s.length>this.capacity)return null;break}if(s.length<=j)break;if(!p)for(const[g,m]of h.entries())h[g]={...m,requests:new Map(m.requests)},a.set(m.owner,h[g]);const d=[];for(const{requests:g}of h)for(const m of g.values())!m.residentTarget||e&&(m.stamp===e.sequence||le(e,m))||d.push({requests:g,b:m,dist:_n(m,l)});if(!d.length)return null;d.sort((g,m)=>m.dist-g.dist);const x=Math.min(d.length,Math.max(Math.ceil(d.length/8),s.length-j));for(let g=0;g<x;g++){const{requests:m,b:A}=d[g];m.set(A.key,{...A,residentTarget:A.residentTarget-1})}p+=x}const M=Array(ae+1).fill(0);for(const d of s)M[d.level]++;return{domains:a,joined:o,edited:e?.owner,nextOwner:u,sequence:e?.sequence??this.sequence,leaves:s,eye:e&&!this.coarsened&&!p?null:i,rings:M,interior:f,coarsened:this.coarsened+p,paged:S}}commit({leaves:e,joined:t,edited:r,...i}){if(r&&this.fixed==null){for(const a of t)for(const o of this.domains.get(a).roots.keys()){const u=this.rootOwners.get(o);u.delete(a),u.size||this.rootOwners.delete(o)}for(const a of i.domains.get(r).roots.keys())this.rootOwners.has(a)||this.rootOwners.set(a,new Set),this.rootOwners.get(a).add(r)}Object.assign(this,i)}}const Tn=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,Ln=`var<workgroup> bytes: array<u32, 64>;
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
`,Fn=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
// Nested grids share one batch slot. Two extra nodes per side cover
// the ghost cell and its central differences at each owning pitch.
const offsets = array<u32,8>(0,2197,2926,3269,3485,3701,3917,4133);
fn sideAt(d: u32) -> i32 { return max(1, 8 >> d) + 5; }
fn raw(batch: u32, p: vec3i, d: u32) -> Sample {
  return scratch[batch * 4913u + offsets[d] + linear(((p + ((jobs[cfg.first+batch].xyz*8) & vec3i((1 << d)-1))) >> vec3u(d)) + vec3i(2), sideAt(d))];
}
fn region(p: vec3i) -> u32 {
  return linear((p >> vec3u(3)) + vec3i(1), 3);
}
// Coordinates here are global integers in units of the job's cell.
// Arithmetic shifts retain floor alignment across negative octants.
fn depth(job: vec4i, p: vec3i, point: bool) -> u32 {
  for (var d = rings[job.w].z >> 9u; d > 0u; d--) {
    let mask = rings[512 + job.w*2 + i32((d-1u)/4u)][(d-1u)%4u];
    let q = job.xyz*8 + p;
    let r = (q >> vec3u(d+3u)) - (job.xyz >> vec3u(d));
    var bits = 1u << linear(r + vec3i(1),3);
    if (point) {
      for (var a = 0u; a < 3u; a++) {
        if ((q[a] & ((8 << d)-1)) == 0) { bits |= bits >> strides[a]; }
      }
    }
    if ((bits & mask) != 0u) { return d; }
  }
  return 0u;
}
// A coarse face corner may itself hang from another face. Traverse
// those constraints depth first, in canonical corner order.
fn at(batch: u32, p: vec3i, mask: u32, start: u32) -> Sample {
  if (mask == 0u || (start == 0u && all((p & vec3i(7)) != vec3i(0)))) {
    return raw(batch,p,start);
  }
  let job = jobs[cfg.first + batch];
  var points: array<vec3i, 25>;
  var weights: array<f32, 25>;
  var levels: array<u32, 25>;
  points[0] = p;
  weights[0] = 1.0;
  levels[0] = start;
  var top = 1u;
  var result = Sample(0.0,0u);
  while (top > 0u) {
    top--;
    let q = points[top];
    let w = weights[top];
    let d = max(levels[top], depth(job,q,true));
    let width = 1 << d;
    let rem = (job.xyz*8 + q) & vec3i(width-1);
    if (all(rem == vec3i(0))) {
      let s = raw(batch,q,d);
      result.d += w*s.d;
      if (s.paint != 0u) { result.paint = s.paint; }
      continue;
    }
    let f = vec3f(rem)/f32(width);
    for (var c = 0u; c < 8u; c++) {
      let corner = xyz(c,2u);
      let factors = mix(vec3f(1)-f,f,vec3f(corner));
      let weight = factors.x*factors.y*factors.z;
      if (weight == 0.0) { continue; }
      points[top] = q-rem+corner*width;
      weights[top] = w*weight;
      levels[top] = d;
      top++;
    }
  }
  return result;
}
fn cellDepth(job: vec4i, p: vec3i, mask: u32) -> u32 {
  if ((mask & (1u << region(p))) == 0u) { return 0u; }
  return depth(job,p,false);
}
fn cellIndex(batch: u32, p: vec3i, mask: u32) -> u32 {
  let job = jobs[cfg.first + batch];
  let width = 1 << cellDepth(job,p,mask);
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let q = max(origin,vec3i(-1));
  return batch * cells + linear(q + vec3i(1), 10);
}

@compute @workgroup_size(64)
fn resample(@builtin(global_invocation_id) id: vec3u) {
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  var d = 0u;
  if (id.x >= 2197u) {
    if (info.x == 0u || id.x >= 4349u) { return; }
    while (d < 7u && id.x >= offsets[d+1u]) { d++; }
    if (d > (info.z >> 9u)) { return; }
  }
  let local = xyz(id.x-offsets[d],u32(sideAt(d))) - vec3i(2);
  let p = ((job.xyz*8) >> vec3u(d)) + local;
  let pitch = 16.0 / f32(1u << ((info.z & 255u)-d));
  let sample = field(vec3f(p) * pitch, info.w & 255u, info.w >> 8u);
  let index = id.y * 4913u + id.x;
  // Coarse blends over quantized fine overrides can leave alternating
  // signs within one SDF code of zero. Use the same conservative isovalue
  // on both sides of every seam, before hanging-node interpolation.
  let finest = firstLeadingBit(info.w & 255u);
  let bias = select(0.0, 0.5 / f32(1u << finest), (info.z & 256u) != 0u);
  scratch[index] = Sample(min(sample.d + bias, pitch * 127.0 / 32.0), sample.paint);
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
  let dep = cellDepth(job,p,info.x);
  let cell = id.y * cells + id.x;
  if (cellIndex(id.y, p, info.x) != cell) { return; }
  cellIds[cell] = vertexLimit;
  if (info.x == 0u && any(p == vec3i(8))) { return; }
  let width = 1 << dep;
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let pitch = 16.0 / f32(1u << (info.z & 255u));
  var d: array<f32, 8>;
  var inside = 0u;
  var paint = 0u;
  var nearest = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let s = at(id.y, origin + xyz(c, 2u) * width, info.x, dep);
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
  // copies sample at the owning cell's pitch, even across an adaptive interface.
  for (var c = 0u; c < 8u; c++) {
    let q = xyz(c, 2u);
    let point = origin + q * width;
    let factors = mix(vec3f(1) - uvw, uvw, vec3f(q));
    let w = factors.x * factors.y * factors.z;
    for (var axis = 0u; axis < 3u; axis++) {
      var e = vec3i(0);
      e[axis] = width;
      n[axis] += w * (raw(id.y, point + e, dep).d - raw(id.y, point - e, dep).d);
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
  let negative = at(id.y, p, info.x, 0u).d < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    if (p[axis] == 8) { continue; }
    var end = p;
    end[axis]++;
    if (negative == (at(id.y, end, info.x, 0u).d < 0.0)) { continue; }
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
`,N=512,ie=16,On=10**3,_e=512,Pe=512,ke=24576,Be=512,tn=256,Dn=24,Nn=28,Rn=new Ce,ne=new WeakMap,se=4,ge=8,Wn=16,Ye=32,Vn=64,U=128,Gn=256,Te=[["params",Be*tn,Vn|ge],["table",xe*16,U|ge],["pool",ze*zn,U|se],["jobs",ke*16,U|ge],["scratch",ie*17**3*8,U],["vertices",N*_e*Dn,U|Ye|se],["appearance",N*_e*Nn,U|Ye|se],["quads",N*Pe*8,U],["draws",N*8,U|se],["indices",N*Pe*6*4,U|Wn|se],["merged",20,U|Gn|ge|se],["cellIds",ie*On*4,U],["rings",N*48,U|ge]],rn=new Set([5,6,7,8,9,10,12]),Un=Te.reduce((n,[,e],t)=>n+(rn.has(t)?e:0),0),Yn=Te.reduce((n,[,e])=>n+e,0),sn={brush:[0,1,2,3],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};function on(n){const e=n?.backend,t=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&t?.createBuffer&&t.createShaderModule&&t.createComputePipeline&&t.createBindGroup&&t.createCommandEncoder&&t.queue?.writeBuffer&&t.queue.submit)}function an(n){const e=i=>n.createShaderModule({code:Tn+`
`+i}),t=e(Ln),r=e(`const vertexLimit = ${_e}u;
const quadLimit = ${Pe}u;
`+Fn);return Object.keys(sn).map(i=>({label:"Clay V2 "+i,layout:"auto",compute:{module:i==="brush"?t:r,entryPoint:i}}))}const we=new WeakMap;function nt(n){if(!on(n))return Promise.resolve(!1);const{device:e}=n.backend;if(ne.has(e))return Promise.resolve(!0);if(!we.has(e)){const t=Promise.resolve().then(async()=>{if(ne.has(e))return!0;if(!e.createComputePipelineAsync)ln(e);else{const r=await Promise.all(an(e).map(async i=>[i.compute.entryPoint,await e.createComputePipelineAsync(i)]));ne.has(e)||ne.set(e,Object.fromEntries(r))}return!0}).catch(()=>!1).finally(()=>we.delete(e));we.set(e,t)}return we.get(e)}function ln(n){if(ne.has(n))return ne.get(n);const e=Object.fromEntries(an(n).map(t=>[t.compute.entryPoint,n.createComputePipeline(t)]));return ne.set(n,e),e}function Xn(n,e,t){const r=new Xe,i=new Ve(new Float32Array(18),6),a=new Ve(new Float32Array(21),7),o=new yn(new Uint32Array(3),1),u=new mn(new Uint32Array(5),1),h=[[i,5],[a,6],[o,9],[u,10]];for(const[s,f]of h)n.get(s).buffer=e[f];r.setAttribute("position",new pe(i,3,0)),r.setAttribute("normal",new pe(i,3,3)),r.setAttribute("color",new pe(a,3,0)),r.setAttribute("aRoughMetal",new pe(a,2,3)),r.setAttribute("aFlatness",new pe(a,2,5)),r.setIndex(o),r.setIndirect(u,0),r.boundingBox=new Z,r.boundingSphere=new wn,r.userData.hasFacetedVertices=!1;const l=new xn(r,t);return l.name="Clay V2 WebGPU surface",l.visible=l.frustumCulled=!1,l.raycast=()=>{},{mesh:l,release(){for(const[s]of h)n.get(s).buffer={destroy(){}};r.dispose();for(const[s]of h)n.delete?.(s)}}}function tt({renderer:n,material:e,group:t,baseVoxelSize:r=.006,displayLevel:i,maxPages:a=1/0}={}){if(a!==1/0&&(!Number.isSafeInteger(a)||a<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(r)||r<=0||i!=null&&(!Number.isInteger(i)||i<-oe||i>ae-oe))throw new RangeError("Invalid Clay V2 grid");const o=new Pn(N,i),u=[],h=new Ae,l=new Ae,s=new gn,f=new Ce,p=new Z,S=new Z,j=new Ae;let M=0;s.name="Clay V2",t?.add(s);const d=new An,x=new Map,g=new Set,m=[],A=new Uint32Array(Be*64),_=new Float32Array(A.buffer),C=new Int32Array(ke*4),L=[],X=[],me=[],ce=new Ce,D={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:r/2**(i??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let H,P,J,R,ee=!1,F=0,W=0,V=0,K=[],fe=0,de=null;function he(v){return D.lastRefusal=v,D.refusals++,!1}function Se(){if(ee||!e||!on(n))return!1;if(R)return H===n.backend.device;H=n.backend.device,P=Bn(H);const v=P.getStats();if(v.liveBytes+v.retiredBytes+Yn>v.limitBytes)return!1;try{return J=ln(H),Le()?(R=u[0],!0):!1}catch(y){for(const w of X.splice(0))P.retire(w);return D.initializationError=y.message,!1}}function Le(){const v=u.length,y=X.slice(),w=[];try{for(const[I,[T,q,b]]of Te.entries()){if(v&&!rn.has(I))continue;const B="Clay V2 "+T+(v?"/"+v:""),z=P.allocate({label:B,size:q,usage:b});if(!z)throw new Error("Allocation refused");w.push(z),y[I]=z}const c={...Xn(n.backend,y,e),buffers:y,owned:w,groups:new Map,previous:[],ringInfo:new Uint32Array(N*12)};return v||X.push(...y),s.add(c.mesh),u.push(c),!0}catch(c){for(const I of w)P.retire(I);return D.initializationError=c.message,!1}}function Fe(...v){const{liveBytes:y,retiredBytes:w,limitBytes:c}=P.getStats(),I=Math.floor((c-y-w)/Un);o.capacity=N*Math.min(a,u.length+I);const T=o.plan(...v);for(;T&&T.leaves.length>u.length*N;)if(!Le())return o.capacity=u.length*N,o.plan(...v);return T}Se();function qe(v,y=0,w){const c=W++*64;return A.set([v,d.entries.size,y,w?.levels??0,w?.owner??0],c),_[c+5]=r,w&&(_.set([w.radius,w.strength,...w.from,w.blend,...w.delta],c+6),A[c+15]=w.paint,A[c+16]=Number(w.carve)),c*4}function je({x:v,y,z:w,slot:c},I=!1){C.set([v,y,w,I?~c:c],F++*4)}function Oe(v){o.commit(v);const y=new Set(v.leaves.map(c=>c.key));for(const[c,I]of x)y.has(c)||(x.delete(c),g.delete(I),m.push(I.globalSlot),D.recycledBlocks++);const w=R.mesh.geometry.boundingBox.makeEmpty();for(const c of v.leaves){const{x:I,y:T,z:q,pitch:b,coarse:B,fine:z}=c;let k=x.get(c.key);if(!k){const $=new Z,Q=m.pop()??x.size;k={...c,globalSlot:Q,page:u[Math.floor(Q/N)],slot:Q%N,box:$},x.set(c.key,k),g.add(k)}const E=1<<c.parents.length,G=b*r;k.box.min.set(I*8-E,T*8-E,q*8-E).multiplyScalar(G),k.box.max.set(I*8+8+E,T*8+8+E,q*8+8+E).multiplyScalar(G),w.union(k.box),(k.blended!==c.blended||c.blended&&k.levels!==c.levels||c.changed||c.parents.length!==k.parents.length||c.parents.some(($,Q)=>$!==k.parents[Q])||k.coarse!==B||k.fine!==z)&&g.add(k),k.blended=c.blended,k.levels=c.levels,k.parents=c.parents,k.page.ringInfo.set(c.parents,N*4+k.slot*8),k.coarse=B,k.fine=z,k.page.ringInfo.set([B,z,c.level|Number(c.blended)<<8|c.parents.length<<9,c.owner<<8|c.levels],4*k.slot)}for(const{mesh:c}of u)c.geometry.boundingBox.copy(w),w.getBoundingSphere(c.geometry.boundingSphere),c.geometry.userData.hasFacetedVertices=R.mesh.geometry.userData.hasFacetedVertices;D.displayVoxelSize=O(Math.max(0,v.rings.findLastIndex(c=>c)))*r}function un(v){if(!Se())return he("unavailable");const y=jn(v,r);if(!y)return he("invalid segment");const w=d.plan(y);if(!w)return he("authored capacity");const c=Fe(y,null,w.at(-1)?.bricks);if(!c)return he("display capacity");for(const q of w)q.level>y.level&&(q.bricks=q.bricks.filter(b=>c.joined.has(b.owner)));if(c.joined.size>1){const q=new Map;for(const b of d.entries.values()){if(!c.joined.has(b.owner))continue;const B=b.level,z=y.levels&~o.domains.get(b.owner).levels&(1<<B)-1;if(!z)continue;const k=B<<8|z;q.has(k)||q.set(k,{level:B,parents:z,bricks:[]}),q.get(k).bricks.push(b)}w.unshift(...[...q.values()].sort((b,B)=>b.level-B.level))}const I=c.leaves.length,T=w.reduce((q,b)=>q+b.bricks.length,0);if(F+T+2*I>ke||W+w.length+Math.ceil(I/ie)+2*u.length-1>Be)return he("command capacity");if(c.joined.size>1){for(const q of d.entries.values())c.joined.has(q.owner)&&d.setOwner(q,y.owner);for(let q=4;q<W*64;q+=64)c.joined.has(A[q])&&(A[q]=y.owner);V=0}de??=fe;for(const{level:q,bricks:b,parents:B}of w){if(!b.length)continue;const z=F;for(const E of b){const G=E.slot===void 0;G&&(d.insert(E),d.setOwner(E,y.owner)),je(E,G)}const k=B?{...y,carve:2,levels:B}:y;L.push(["brush",qe(z,q,k),8,b.length])}return D.authoredVoxelSize=O(y.level)*r,(y.paint>>>28&3)===2&&(R.mesh.geometry.userData.hasFacetedVertices=!0),Oe(c),x.size?y.carve?p.intersect(R.mesh.geometry.boundingBox):(S.makeEmpty().expandByPoint(j.fromArray(y.from)).expandByPoint(j.fromArray(y.to)).expandByScalar(y.radius+1.5*O(y.level)),S.min.multiplyScalar(r),S.max.multiplyScalar(r),p.union(S)):p.makeEmpty(),!0}function cn(v,y){s.updateWorldMatrix(!0,!0,!0),D.visibilityFallback=null;const w=v?.cameras?.[0]??v;if(f.equals(s.matrixWorld)?M&&M--:(f.copy(s.matrixWorld),M=12),!y&&!M&&w?.matrixWorld&&i==null){v.cameras?.length||w.updateWorldMatrix?.(!0,!1),h.setFromMatrixPosition(w.matrixWorld);const B=v.cameras?.[1]?.matrixWorld;if(B&&h.lerp(l.setFromMatrixPosition(B),.5),s.worldToLocal(h).divideScalar(r),Number.isFinite(h.lengthSq())&&s.matrixWorld.determinant()!==0){const z=Fe(null,{pos:h.toArray()});z&&F+2*z.leaves.length<=ke&&W+Math.ceil(z.leaves.length/ie)+2*u.length-1<=Be&&Oe(z)}}const c=[...x.values()];if(!v)return c;function I(B){return D.visibilityFallback=B,c}const T=v.isArrayCamera||v.cameras?.length>0,q=T?v.cameras:[v];if(!q?.length)return I("waiting for eyes");for(let B=0;B<q.length;B++){const z=q[B];T||z.updateWorldMatrix?.(!0,!1);const k=z?.projectionMatrix,E=z?.matrixWorldInverse,G=z?.coordinateSystem??v.coordinateSystem??We;if(!k?.isMatrix4||!E?.isMatrix4||k.equals(Rn)||G!==We&&G!==vn)return I("invalid eye");ce.multiplyMatrices(k,E).multiply(s.matrixWorld);const $=ce.determinant();if(!Number.isFinite($)||$===0)return I("invalid transform");const Q=me[B]??=new bn;if(Q.setFromProjectionMatrix(ce,G,z.reversedDepth??v.reversedDepth),Q.planes.some(Re=>!Number.isFinite(Re.constant+Re.normal.lengthSq())))return I("invalid frustum")}const b=c.filter(B=>q.some((z,k)=>me[k].intersectsBox(B.box)));return T&&!b.length?I("stereo all-miss"):b}function fn(v,y,w,c,I,{buffers:T,groups:q}=R){const b=J[y];let B=q.get(b);B||q.set(b,B=new Map),B.has(w)||B.set(w,H.createBindGroup({layout:b.getBindGroupLayout(0),entries:sn[y].map(z=>({binding:z,resource:z===0?{buffer:T[0],offset:w,size:tn}:{buffer:T[z]}}))})),v.setPipeline(b),v.setBindGroup(0,B.get(w)),v.dispatchWorkgroups(c,I,1)}function dn(v,{strokeActive:y=!1}={}){if(fe++,!x.size&&!L.length||!Se())return!1;const w=performance.now(),c=cn(v,y);if(!L.length&&!g.size&&K.length===c.length&&c.every((b,B)=>K[B]===b))return!1;D.lastBrushBricks=F,D.lastDisplayBlocks=g.size;const I=H.queue;for(const b of u)b.shown=[],b.pending=[];for(const b of c)b.page.shown.push(b);for(const b of g)b.page.pending.push(b);for(const b of u){const B=b.shown;let z=F;for(const k of b.pending)je(k);if(!(z===F&&B.length===b.previous.length&&B.every((k,E)=>k===b.previous[E]))){for(z<F&&I.writeBuffer(b.buffers[12],0,b.ringInfo);z<F;z+=ie){const k=qe(z),E=Math.min(ie,F-z);let G=13;for(let $=z;$<z+E;$++)b.ringInfo[C[$*4+3]*4]&&(G=17);L.push(["resample",k,Math.ceil(G**3/64),E,b],["dual",k,16,E,b],["edges",k,12,E,b])}if(I.writeBuffer(b.buffers[10],0,new Uint32Array([0,1,0,0,0])),B.length){const k=qe(F);for(const E of B)je(E);L.push(["compact",k,B.length,1,b])}b.previous=B,b.mesh.visible=B.length>0}}V!==d.entries.size&&(I.writeBuffer(X[1],0,d.table),V=d.entries.size),W&&I.writeBuffer(X[0],0,A,0,W*64),F&&I.writeBuffer(X[3],0,C,0,F*4);const T=H.createCommandEncoder(),q=T.beginComputePass();for(const b of L)fn(q,...b);return q.end(),I.submit([T.finish()]),de!==null&&(D.triggerToSubmitFrames=fe-de),de=null,K=c,g.clear(),F=W=L.length=0,D.lastComputeCpuMs=performance.now()-w,!0}function De(){p.makeEmpty(),d.clear(),x.clear(),m.length=0,o.clear(),g.clear(),V=F=W=L.length=0,de=null,K=[],D.visibilityFallback=null;for(const v of u){v.previous=v.pending=v.shown=[];const{mesh:y}=v;y.visible=!1,y.geometry.boundingBox.makeEmpty(),y.geometry.boundingSphere.makeEmpty(),y.geometry.userData.hasFacetedVertices=!1}}function hn(){if(ee||(ee=!0,De(),s.removeFromParent(),!R))return;const v=H.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const y of u.splice(0)){y.mesh.removeFromParent(),v.then(y.release,y.release);for(const w of y.owned)P.retire(w,v);y.groups.clear()}X.length=0,R=null}function Ne(){const v=P?.getStats(),y=r*O(Math.max(0,d.levels.findLastIndex(c=>c))),w=r*O(Math.max(0,d.levels.findIndex(c=>c)));return{...D,displayPages:u.length,displayCapacity:u.length*N,...d.getStats(),voxelSize:w,minVoxelSize:y,chunks:d.entries.size,meshChunks:x.size,triangles:x.size?null:0,meshBackend:"gpu",activeBricks:d.entries.size,displayBlocks:x.size,interiorBlocks:o.interior,coarsenedRequests:o.coarsened,pagedBlocks:o.paged,displayRings:o.rings.slice(),ringBias:0,visibleBlocks:K.length,gpuPeakBytes:v?.peakBytes??0,gpuLiveBytes:v?.liveBytes??0,gpuRetiredBytes:v?.retiredBytes??0,ready:!!R&&!ee}}function pn(v=new Z){return v.copy(p)}return{applyStrokeSegment:un,flushCompute:dn,getBounds:pn,getMeshGroup:()=>s,clear:De,dispose:hn,getStats:Ne,getTelemetry:Ne}}function rt(n,e){const t=new Z,r=new Xe;r.boundingBox=new Z;const i={visible:!0,geometry:r},a=new Map,o=new Map([["v2",i]]);function u(l=new Z){return kn(n,l),e.v2Engine?l.union(e.v2Engine.getBounds(t)):l}function h(){const l=n.getStats(),s=e.v2Engine?.getStats();return s?.meshChunks?{...l,chunks:l.chunks+s.chunks,meshChunks:l.meshChunks+s.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:l.chunks?Math.max(l.voxelSize,s.voxelSize):s.voxelSize,minVoxelSize:l.chunks?Math.min(l.minVoxelSize,s.minVoxelSize):s.minVoxelSize}:l}return new Proxy(n,{set:(l,s,f)=>Reflect.set(l,s,f),get(l,s){if(s==="getStats")return h;if(s==="getBounds")return u;if((s==="meshBackend"||s==="chunkMeshes"||s==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(t).isEmpty())return s==="meshBackend"?"v2":s==="hasInstalledSurface"?!0:(l.meshBackend==="cpu"?r.boundingBox.copy(t):u(r.boundingBox),l.chunkMeshes.size?new Map(l.chunkMeshes).set("v2",i):o);const f=l[s];return typeof f!="function"?f:(a.has(f)||a.set(f,f.bind(l)),a.get(f))}})}export{Nn as APPEARANCE_BYTES,Yn as ARENA_BYTES,An as AuthoredPool,Ge as LIMIT_BYTES,N as PAGE_BLOCKS,Un as PAGE_BYTES,Pe as SLOT_QUADS,_e as SLOT_VERTICES,Mn as V2Allocator,Dn as VERTEX_BYTES,Sn as brushLevel,tt as createClayV2Engine,rt as createV2LayerView,on as isWebGPUReady,nt as prewarmClayV2Pipelines};
