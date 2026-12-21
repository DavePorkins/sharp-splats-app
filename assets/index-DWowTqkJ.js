import{G as _n,e as Ge,g as se,B as hn,V as Ve,W as un,d_ as Pn,dt as On,a3 as cn,a as Ln,e4 as Rn,a4 as je,a1 as Dn,d as Nn}from"./OrbitControls-B3DnL_jJ.js";import{v as Vn}from"./main-BSPvRUxh.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-DhC0MoAi.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const fn=224*1024*1024,We=new WeakMap;function Wn(n){return We.has(n)||We.set(n,new Gn(n)),We.get(n)}class Gn{#t=new Map;#e=0;#n=0;#r=0;constructor(e){this.device=e}allocate(e){const{size:r}=e,t=this.#e+this.#n+r;if(!Number.isSafeInteger(r)||r<=0||r%4||t>fn)return null;let i;try{i=this.device.createBuffer(e)}catch{return null}return i?(this.#t.set(i,r),this.#e+=r,this.#r=Math.max(t,this.#r),i):null}retire(e,r){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const i=()=>{e.destroy(),this.#n-=t};if(!r)i();else return r.then(i,i)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#r,limitBytes:fn}}}const ye=8192,Z=656*4,_e=ye*2,we=4,xe=7,pn=127/32,R=n=>16/(1<<n);function Un(n,e,r=0){const t=n>=48*e?-4:n>=24*e?-3:n>=12*e?-2:n>=6*e?-1:3;return Math.max(-we,Math.min(r,t)||0)}function fe(n,e,r,t=0){return n+32768+65536*(e+32768+65536*(r+32768+65536*t))}const Ie=n=>Math.max(0,Math.min(1,n)),be=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function Yn(n){const e=n.color??[123,196,247],r=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(r[0],r[1],r[2])<=1&&typeof e!="number"?255:1,i=a=>Math.round(Ie(r[a]*t/255)*255);return(i(0)|i(1)<<8|i(2)<<16|Math.round(3*Ie(n.roughness??.65))<<24|Math.round(3*Ie(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function Xn(n,e){if(!n)return null;const r=be(n.from??n.to).map(j=>j/e),t=be(n.to??n.from).map(j=>j/e),i=n.radius/e,a=n.detailLevel??0;if(!Number.isInteger(a)||a<-we||a>3)return null;const o=we+Un(n.radius,e,a),c=Ie(n.strength??1),m=Ie(n.blend??0)*i;if(![...r,...t,i,c,m].every(Number.isFinite)||!(i>0&&c>0)||!Number.isInteger(o)||o<0||o>xe)return null;const l=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),s=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),d=be(n.shapeScale??[1,1,1]),b=n.torusTubeRatio??.35,q=n.quaternion??[0,0,0,1],I=[...be(q),q.w??q[3]],z=Math.hypot(...I),p=be(n.plane?.point??(l===6?null:[0,0,0])).map(j=>j/e),k=be(n.plane?.normal??(l===6?null:[0,1,0])),y=Math.hypot(...k);if(l<0||l===2||s<0||!d.every(j=>Number.isFinite(j)&&j>0)||!Number.isFinite(b)||b<=.05||b>.95||![z,y,...p].every(Number.isFinite)||!z||!y)return null;const M=n.channels??{},E=["color","roughness","metallic","flatness","glass"].reduce((j,P,ie)=>M[P]??ie!==4?j|[16777215,3<<24,3<<26,3<<28,1<<30][ie]:j,0),T=i*Math.max(1,...d)*(s===1?Math.sqrt(3):s===2||s===3?Math.SQRT2:1),_=t.map((j,P)=>j-r[P]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:l,shape:s,scale:d,tube:b,mask:E,point:p,normal:k.map(j=>j/y),rotation:I.map(j=>j/z),complex:s!==0||d.some(j=>j!==1),from:r,to:t,delta:_,radius:T,brushRadius:i,level:o,strength:c,blend:m,carve:n.op==="carve",paint:Yn(n)}}function ke({from:n,delta:e},r,t,i){const a=[0,1];for(let o=0;o<3;o++){if(!e[o])continue;const c=(r[o]-n[o])/e[o],m=(t[o]-n[o])/e[o];c>0&&c<1&&a.push(c),m>0&&m<1&&a.push(m)}a.length>2&&a.sort((o,c)=>o-c);for(let o=1;o<a.length;o++){const c=(a[o-1]+a[o])/2;let m=0,l=0,s=0;for(let b=0;b<3;b++){const q=n[b]+c*e[b];if(q>=r[b]&&q<=t[b])continue;const I=n[b]-(q<r[b]?r[b]:t[b]);m+=e[b]**2,l+=e[b]*I,s+=I*I}const d=m?Math.max(a[o-1],Math.min(a[o],-l/m)):0;if((m*d+2*l)*d+s<=i*i)return!0}return!1}function Pe(n,e,r,t=0,i=0){const a=n.radius+i,o=[],c=[];let m=1;for(let s=0;s<3;s++)if(o[s]=Math.floor((Math.min(n.from[s],n.to[s])-a-t)/e),c[s]=Math.floor((Math.max(n.from[s],n.to[s])+a+t)/e),m*=c[s]-o[s]+1,o[s]<-32768||c[s]>32767||m>ye*8)return null;const l=[];for(let s=o[2];s<=c[2];s++)for(let d=o[1];d<=c[1];d++)for(let b=o[0];b<=c[0];b++){const q=[b*e-t,d*e-t,s*e-t],I=[q[0]+e+2*t,q[1]+e+2*t,q[2]+e+2*t];ke(n,q,I,a)&&l.push({x:b,y:d,z:s,level:r,key:fe(b,d,s,r)})}return l}class Hn{table=new Int32Array(_e*4);entries=new Map;levels=new Uint32Array(xe+1);revision=0;free=[];restore(e){this.clear();const r=new Set;for(const t of e){r.add(t.slot);const i={...t};this.insert(i),this.setOwner(i,t.owner)}for(let t=ye-1;t>=0;t--)r.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const r=[];let t=0;for(let i=xe;i>=e.level;i--){if(i>e.level&&!this.levels[i])continue;const a=8*R(i),o=pn*R(e.level)+e.blend,c=e.delta.reduce((s,d)=>s*(1+(Math.abs(d)+2*(e.radius+o))/a),1);let m;if(i>e.level&&c>this.entries.size){m=[];for(const s of this.entries.values()){if(s.level!==i)continue;const d=[s.x*a,s.y*a,s.z*a];ke(e,d,d.map(b=>b+a),e.radius+o)&&m.push(s)}}else if(m=Pe(e,a,i,0,o),!m)return null;const l=[];for(const s of m){const d=this.entries.get(s.key);d?l.push(d):i===e.level&&(l.push(s),t++)}l.length&&r.push({level:i,bricks:l})}return this.entries.size+t<=ye?r:null}insert(e){const{x:r,y:t,z:i,level:a}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[a]++;let o=(Math.imul(r,73856093)^Math.imul(t,19349663)^Math.imul(i,83492791)^Math.imul(a,2654435761))&_e-1;for(;this.table[o*4+3];)o=o+1&_e-1;e.hash=o*4,this.table.set([r,t,i,a<<28|e.slot+1],e.hash)}setOwner(e,r){this.revision++,e.owner=r,this.table[e.hash+3]=e.level<<28|r<<14|e.slot+1}}const J=Object.freeze({solid:!0}),gn=Object.freeze({}),de=n=>8*R(n),Ce=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1});function Be(n,e,r=0){const t=R(n.level),i=de(e.level),a=r+(n.carve||n.blend?t:t/32),o=[e.x*i-a,e.y*i-a,e.z*i-a];return ke(n,o,o.map(c=>c+i+2*a),n.radius+.5*n.blend+(n.blend||n.carve?.5*t:0))}function vn(n,e){if(n.complex)return!1;const r=R(n.level),t=de(e.level),i=((1-n.strength)*pn*r+r/32)/n.strength,a=Math.max(0,n.radius-i),o=n.strength===1&&!n.carve?Math.sqrt(Math.max(0,a*a-.75*r*r)):a-Math.sqrt(3)*r;if(o<=t/2)return!1;const[c,m,l]=n.delta,s=c*c+m*m+l*l||1;for(let d=0;d<8;d++){const b=(e.x+(d&1))*t-n.from[0],q=(e.y+(d>>1&1))*t-n.from[1],I=(e.z+(d>>2))*t-n.from[2],z=Math.max(0,Math.min(1,(b*c+q*m+I*l)/s));if((b-z*c)**2+(q-z*m)**2+(I-z*l)**2>=o*o)return!1}return!0}function Me(n,e,r){if(n?.children)return n.children[r];if(!n?.add)return n;if(Be(n.add,e))return vn(n.add,e)?J:n}function mn(n,e){if(e.complex||!e.carve||e.strength!==1||n.level!==e.level)return!1;const r=e.radius-n.radius-(n.blend?.5*R(n.level):0);return r<0?!1:n.from.every((t,i)=>t===e.from[i]&&n.to[i]===e.to[i])?!0:r>.001&&ke(e,n.from,n.from,r-.001)&&ke(e,n.to,n.to,r-.001)}function bn(n,e,r,t){if(!n&&r.carve||n===J&&!r.carve||!Be(r,e))return n;if(vn(r,e))return r.carve?void 0:J;const i=n?.add;if(!(i&&mn(i,r))){if(e.level<t||n?.children){const a=[];for(let o=0;o<8;o++){const c=Ce(e,o);a.push(bn(Me(n,c,o),c,r,t))}return a.every(o=>!o)?void 0:a.every(o=>o===J)?J:{children:a}}return n?gn:{add:r}}}function Kn(n,e){const{x:r,y:t,z:i,level:a}=n,o=de(a),c=(s,d)=>Math.max(0,Math.abs(e[s]-(d+.5)*o)-.5*o),m=Math.hypot(c(0,r),c(1,t),c(2,i));let l=n.residentTarget;for(;l>0&&m>800*R(l);)l--;for(;l<n.authoredLevel&&m<500*R(l+1);)l++;return l}function Ue(n,{x:e,y:r,z:t,level:i}){let a=n.get(fe(e>>i,r>>i,t>>i))?.node;for(let o=1;o<=i&&a;o++){const c={x:e>>i-o,y:r>>i-o,z:t>>i-o,level:o};a=Me(a,c,c.x&1|(c.y&1)<<1|(c.z&1)<<2)}return a}function Qn(n,e,r){const t=new Set;function i(l,s,d,b){const q=fe(l,s,d,b);if(t.has(q))return;const I=Ue(r,{x:l,y:s,z:d,level:b});!I||I===J||t.add(q)}for(const{x:l,y:s,z:d,level:b,residentTarget:q}of n.values())for(let I=q-1;I>=0;I--){const z=b-I;i(l>>z,s>>z,d>>z,I)}const a=(l,s,d,b)=>t.has(fe(l,s,d,b));function o(l,s,d,b,q,I,z){const p={x:b,y:q,z:I,level:z},k=Ue(r,p);if(!k||k===J)return!1;for(let y=0;y<8;y++){if(b!==l&&(y&1)!==+(b<l)||q!==s&&(y>>1&1)!==+(q<s)||I!==d&&y>>2!==+(I<d))continue;const M=Ce(p,y);if(Me(k,M,y))return!0}return!1}const c=new Map;function m({x:l,y:s,z:d,level:b}){let q=0,I=0;if(e==null){let p=1;for(let k=d-1;k<=d+1;k++)for(let y=s-1;y<=s+1;y++)for(let M=l-1;M<=l+1;M++,p<<=1)b&&!a(M>>1,y>>1,k>>1,b-1)?q|=p:a(M,y,k,b)&&o(l,s,d,M,y,k,b)&&(I|=p)}const z=[];if(q)for(let p=1;p<=b;p++){const k=fe(l>>p,s>>p,d>>p,b-p);if(c.has(k)){z.push(c.get(k));continue}let y=0,M=1;for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++)for(let _=-1;_<=1;_++,M<<=1)a((l>>p)+_,(s>>p)+T,(d>>p)+E,b-p)||(y|=M);c.set(k,y),z.push(y)}for(;z.length;){const p=(1<<z.length)-1;let k=8192;for(const[y,M]of[[l,1],[s,3],[d,9]])(y&p)===0&&(k|=k>>M),(y&p)===p&&(k|=k<<M);if(z.at(-1)&k)break;z.pop()}return{coarse:q,fine:I,parents:z}}return{split:a,masks:m}}function yn(n,e){const r=n.delta,t=e.delta,i=n.from.map((z,p)=>z-e.from[p]),a=(z,p)=>z[0]*p[0]+z[1]*p[1]+z[2]*p[2],o=a(r,r),c=a(t,t),m=a(r,t),l=a(r,i),s=a(t,i),d=o*c-m*m,b=n.radius+e.radius+Math.max(n.blend,e.blend),q=(z,p)=>(i[0]+z*r[0]-p*t[0])**2+(i[1]+z*r[1]-p*t[1])**2+(i[2]+z*r[2]-p*t[2])**2<=b*b,I=z=>Math.max(0,Math.min(1,z));if(d>0){const z=(m*s-c*l)/d,p=(o*s-m*l)/d;if(z>=0&&z<=1&&p>=0&&p<=1&&q(z,p))return!0}return q(0,I(s/(c||1)))||q(1,I((s+m)/(c||1)))||q(I(-l/(o||1)),0)||q(I((m-l)/(o||1)),1)}function wn(n,e,r){return!n||n===e?e:e?n===J||e===J?J:!n.children&&!e.children?gn:{children:Array.from({length:8},(i,a)=>{const o=Ce(r,a);return wn(Me(n,o,a),Me(e,o,a),o)})}:n}function xn(n,e,r){return!n||!Be(r,e)?!1:n.add?yn(n.add,r):!n.children||n.children.some((t,i)=>xn(t,Ce(e,i),r))}function $n(n,e,r){if(n.singleAdd&&mn(n.singleAdd,e))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const t=e.level,i=R(t),a=r??0,o=r??Math.min(xe,t+1),c=Pe(e,de(a),a,i,e.blend+.5*i);if(!c)return!1;for(const m of c){const l=bn(n.roots.get(m.key)?.node,m,e,o);l?n.roots.set(m.key,{b:m,node:l}):n.roots.delete(m.key)}if(r==null&&t){const m=Pe(e,de(t),t,i,e.blend+.5*i);if(!m)return!1;for(const l of m)Be(e,l)&&n.requests.set(l.key,{...l,authoredLevel:t,residentTarget:t,stamp:e.sequence})}if(n.requests.size){const m=new Set(c.map(l=>l.key));for(const[l,s]of n.requests){if(!m.has(fe(s.x>>s.level,s.y>>s.level,s.z>>s.level)))continue;const d=Ue(n.roots,s);(!d||d===J)&&n.requests.delete(l)}}return n.levels|=1<<t,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function Jn(n,e){const r=de(n.level);return((n.x+.5)*r-e[0])**2+((n.y+.5)*r-e[1])**2+((n.z+.5)*r-e[2])**2}class Zn{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,r){this.capacity=e,this.fixed=r==null?null:r+we,this.clear()}plan(e,r,t){const i=r?.pos??this.eye,a=new Map(this.domains),o=new Set;let c=this.nextOwner;if(e){for(const E of t??[])E.owner&&o.add(E.owner);const p=Pe(e,de(0),0,R(e.level),e.blend+.5*R(e.level));if(!p)return null;if(this.fixed!=null)for(const E of a.keys())o.add(E);else for(const E of p)for(const T of this.rootOwners.get(E.key)??[]){if(o.has(T))continue;const _=a.get(T);(_.singleAdd?yn(_.singleAdd,e):xn(_.roots.get(E.key).node,E,e))&&o.add(T)}const k=o.size?Math.min(...o):c++,y=a.get(k),M={owner:k,levels:y?.levels??0,roots:new Map(y?.roots),requests:new Map(y?.requests),blended:y?.blended??!1,fresh:!y,singleAdd:o.size===1?y.singleAdd:null};for(const E of o){if(E===k)continue;const T=a.get(E);M.levels|=T.levels,M.blended||=T.blended;for(const[_,{b:j,node:P}]of T.roots)M.roots.set(_,{b:j,node:wn(M.roots.get(_)?.node,P,j)});for(const[_,j]of T.requests)(M.requests.get(_)?.residentTarget??-1)<j.residentTarget&&M.requests.set(_,j);a.delete(E)}if(e.sequence=this.sequence+1,e.owner=k,!$n(M,e,this.fixed))return null;M.blended||=!!(e.blend&&M.levels>>e.level+1),e.levels=M.levels,a.set(k,M)}else{if(this.fixed!=null||!i||this.eye&&i.every((k,y)=>Math.abs(k-this.eye[y])<8))return;let p=!1;for(const[k,y]of a){const M=new Map(y.requests);for(const[E,T]of M){const _=Kn(T,i);_!==T.residentTarget&&(M.set(E,{...T,residentTarget:_}),p=!0)}a.set(k,{...y,requests:M})}if(!p&&!this.paged){this.eye=i;return}}const m=[...a.values()],l=e?.to??i;let s,d,b=0,q=0;const I=this.capacity;for(;;){s=[],d=0;for(const{owner:y,levels:M,requests:E,roots:T}of m){const _=a.get(y),j=!b&&this.cuts.get(_);if(j){d+=j.interior;for(const O of j.leaves)s.push(O);continue}const P=s.length,ie=d,{split:Se,masks:D}=Qn(E,this.fixed,T),U=(O,ne)=>{if(!ne)return;const{x:V,y:oe,z:L,level:X}=O;if(Se(V,oe,L,X))for(let Q=0;Q<8;Q++){const $=Ce(O,Q);U($,Me(ne,$,Q))}else if(ne===J)d++;else{const Q=R(X),$=D(O),he=(2<<$.parents.length)*Q;s.push({...O,key:y+"/"+fe(V,oe,L,X),pitch:Q,owner:y,levels:M,blended:_.blended,...$,changed:!!(e&&y===e.owner&&Be(e,O,he+R(e.level)))})}};for(const{b:O,node:ne}of T.values())U(O,ne);!b&&s.length<=I&&this.cuts.set(_,{interior:d-ie,leaves:s.slice(P).map(O=>O.changed?{...O,changed:!1}:O)})}if(this.fixed!=null){if(s.length>this.capacity)return null;break}if(s.length<=I)break;if(!b)for(const[y,M]of m.entries())m[y]={...M,requests:new Map(M.requests)},a.set(M.owner,m[y]);const p=[];for(const{requests:y}of m)for(const M of y.values())!M.residentTarget||e&&(M.stamp===e.sequence||Be(e,M))||p.push({requests:y,b:M,dist:Jn(M,l)});if(!p.length)return null;p.sort((y,M)=>M.dist-y.dist);const k=Math.min(p.length,Math.max(Math.ceil(p.length/8),s.length-I));for(let y=0;y<k;y++){const{requests:M,b:E}=p[y];M.set(E.key,{...E,residentTarget:E.residentTarget-1})}b+=k}const z=Array(xe+1).fill(0);for(const p of s)z[p.level]++;return{domains:a,joined:o,edited:e?.owner,nextOwner:c,sequence:e?.sequence??this.sequence,leaves:s,eye:e&&!this.coarsened&&!b?null:i,rings:z,interior:d,coarsened:this.coarsened+b,paged:q}}commit({leaves:e,joined:r,edited:t,...i}){if(t&&this.fixed==null){for(const a of r)for(const o of this.domains.get(a).roots.keys()){const c=this.rootOwners.get(o);c.delete(a),c.size||this.rootOwners.delete(o)}for(const a of i.domains.get(t).roots.keys())this.rootOwners.has(a)||this.rootOwners.set(a,new Set),this.rootOwners.get(a).add(t)}Object.assign(this,i)}}const et=`// Distances and positions are in base voxel units. Only coverage bits make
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
  shape: u32,
  channels: u32,
  tube: f32,
  rotation: vec4f,
  axes: vec3f,
  planePoint: vec3f,
  normal: vec3f,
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

fn authoredField(pos: vec3f, levels: u32, owner: u32) -> Sample {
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

// Dual contouring shares one vertex per cell. A checkerboard face would
// therefore emit four polygons on one edge. Trim its nearer solid corner
// only for display, using a global tie break shared by all ghost cells.
fn field(pos: vec3f, levels: u32, owner: u32) -> Sample {
  let s = authoredField(pos,levels,owner);
  if (cfg.shape == 0u || countOneBits(levels) != 1u) { return s; }
  let pitch = 16.0 / f32(levels);
  if (s.d >= 0.0 || s.d < -pitch) { return s; }
  var steps: array<vec3f,6>;
  var count = 0u;
  for (var i = 0u; i < 6u; i++) {
    var step = vec3f(0);
    step[i/2u] = select(-pitch,pitch,(i&1u)!=0u);
    if (authoredField(pos+step,levels,owner).d < 0.0) { continue; }
    for (var j = 0u; j < count; j++) {
      let diagonal = steps[j]+step;
      if (all(diagonal == vec3f(0))) { continue; }
      let opposite = authoredField(pos+diagonal,levels,owner).d;
      if (opposite < s.d || (opposite == s.d && step[i/2u] > 0.0)) {
        return Sample(pitch/64.0,s.paint);
      }
    }
    steps[count] = step;
    count++;
  }
  return s;
}
`,nt=`@group(0) @binding(14) var<storage, read_write> filtered: array<u32>;

fn outside(v: vec2f) -> f32 {
  return length(max(v, vec2f(0))) + min(max(v.x,v.y),0.0);
}
fn brushDistance(v: vec3f) -> f32 {
  let r = cfg.radius;
  let axes = cfg.axes;
  if (cfg.shape == 0u && all(axes == vec3f(1))) { return length(v) - r; }
  let q = -cfg.rotation.xyz;
  let local = v + 2.0 * cross(q, cross(q,v) + cfg.rotation.w*v);
  if (cfg.shape == 1u) {
    let b = abs(local) - axes*r;
    return length(max(b,vec3f(0))) + min(max(b.x,max(b.y,b.z)),0.0);
  }
  let p = local / axes;
  let smallest = min(axes.x,min(axes.y,axes.z));
  if (cfg.shape == 0u) {
    // Closest point on an ellipsoid via its monotone Lagrange multiplier.
    // Normalize by r and handle the singular interior branch on a major axis.
    let x = local/r;
    let a2 = axes*axes;
    let minimum = smallest*smallest;
    let inside = length(p) < r;
    if (inside && all(select(vec3f(0),x,a2 == vec3f(minimum)) == vec3f(0))) {
      let other = axes*x/select(a2-minimum,vec3f(1),a2 == vec3f(minimum));
      let missing = 1.0-dot(other,other);
      if (missing >= 0.0) {
        let diff = x-axes*other;
        return -r*sqrt(dot(diff,diff)+minimum*missing);
      }
    }
    var lo = select(0.0,-minimum,inside);
    var hi = select(length(axes*x),0.0,inside);
    for (var j = 0u; j < 20u; j++) {
      let mid = (lo+hi)*0.5;
      let y = axes*x/max(a2+mid,vec3f(1e-20));
      if (dot(y,y) > 1.0) { lo = mid; } else { hi = mid; }
    }
    return select(r,-r,inside)*length(x-a2*x/max(a2+hi,vec3f(1e-20)));
  }
  let h = vec2f(length(p.xz),p.y);
  if (cfg.shape == 2u) { return outside(abs(h)-r)*smallest; }
  if (cfg.shape == 3u) {
    let side = vec2f(-r,2*r);
    let offset = h - vec2f(r,-r);
    let edge = offset - side*clamp(dot(offset,side)/dot(side,side),0.0,1.0);
    let base = vec2f(max(h.x-r,0.0),h.y+r);
    return min(length(edge),length(base))*smallest*select(1.0,-1.0,h.y > -r && 2*h.x+h.y < r);
  }
  return (length(h-vec2f(r*(1-cfg.tube),0))-r*cfg.tube)*smallest;
}

var<workgroup> bytes: array<u32, 64>;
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
  let d = brushDistance(v - cfg.delta * t);
  var covered = false;
  if (!fresh) {
    covered = (pool[slot].coverage[i / 32u] & (1u << (i % 32u))) != 0u;
  }
  var old: Sample;
  if (covered) {
    old = Sample(distanceAt(slot, i, scale), pool[slot].paint[i]);
  } else if (cfg.carve < 2u) {
    old = authoredField(p, cfg.levels & ((1u << cfg.level) - 1u), cfg.owner);
  }
  var value = old.d;
  var color = old.paint;
  if (cfg.carve >= 3u) {
    // Preserve even the inactive bytes of inherited samples.
    value = distanceAt(slot,i,scale);
    color = pool[slot].paint[i];
    if (covered && d <= 0.0 && abs(value)*scale < 3.96) {
      let u = clamp(1.0+d/cfg.radius,0.0,1.0);
      let weight = (1.0-u*u)*cfg.strength;
      if (cfg.carve == 3u && abs(value)*scale <= 1.5) {
        color = (color & ~cfg.channels) | (cfg.paint & cfg.channels);
      } else if (cfg.carve == 4u || cfg.carve == 5u) {
        value += select(-1.0,1.0,cfg.carve == 5u)*weight/scale;
      } else if (cfg.carve == 6u) {
        let plane = dot(p-cfg.planePoint,cfg.normal);
        value += clamp(plane-value,-1.5/scale,1.5/scale)*weight;
      } else if (cfg.carve == 7u) {
        var sum = value;
        for (var j = 0u; j < 3u; j++) {
          var step = vec3f(0);
          step[j] = 1.0/scale;
          sum += authoredField(p+step,cfg.levels,cfg.owner).d + authoredField(p-step,cfg.levels,cfg.owner).d;
        }
        value = mix(value,sum/7.0,weight);
      }
    }
  } else if (cfg.carve == 2u) {
    // Reconcile previously independent positive bands on first contact.
    if (covered && old.d >= 0.0 && authoredField(p, cfg.levels, cfg.owner).d <= old.d) {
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
  if (cfg.carve != 7u) { pool[slot].paint[i] = color; }
  bytes[lane] = u32(i32(round(clamp(value * 32.0 * scale, -127.0, 127.0)))) & 255u;
  masks[lane] = u32(covered);
  // Every packed word belongs to exactly one workgroup.
  storageBarrier();
  workgroupBarrier();
  if (lane < 16u) {
    let j = lane * 4u;
    let packed = bytes[j] | (bytes[j+1u] << 8u) |
      (bytes[j+2u] << 16u) | (bytes[j+3u] << 24u);
    let index = g.x * 16u + lane;
    if (cfg.carve == 7u) { filtered[slot*128u+index] = packed; }
    else { pool[slot].sdf[index] = packed; }
  }
  if (lane < 2u && cfg.carve != 7u) {
    var mask = 0u;
    for (var k = 0u; k < 32u; k++) { mask |= masks[lane * 32u + k] << k; }
    pool[slot].coverage[g.x * 2u + lane] = mask;
  }
}
`,tt=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,G=512,ue=16,rt=10**3,Ye=512,Xe=512,qe=24576,Ae=512,kn=256,st=24,it=28,ot=new Ge,ce=new WeakMap,te=4,re=8,at=16,dn=32,lt=64,K=128,ut=256,He=3500,Ke=[["params",Ae*kn,lt|re],["table",_e*16,K|re],["pool",ye*Z,K|te|re],["jobs",qe*16,K|re],["scratch",ue*17**3*8,K],["vertices",G*Ye*st,K|dn|te],["appearance",G*Ye*it,K|dn|te],["quads",G*Xe*8,K],["draws",G*8,K|te],["indices",G*Xe*6*4,K|at|te],["merged",20,K|ut|re|te],["cellIds",ue*rt*4,K],["rings",G*48,K|re],["history",He*Z,te|re],["filtered",ye*512,K|te|re]],Bn=new Set([5,6,7,8,9,10,12]),ct=Ke.reduce((n,[,e],r)=>n+(Bn.has(r)?e:0),0),ft=Ke.reduce((n,[,e])=>n+e,0),Mn={brush:[0,1,2,3,14],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};function Sn(n){const e=n?.backend,r=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&r?.createBuffer&&r.createShaderModule&&r.createComputePipeline&&r.createBindGroup&&r.createCommandEncoder&&r.queue?.writeBuffer&&r.queue.submit)}function zn(n){const e=i=>n.createShaderModule({code:et+`
`+i}),r=e(nt),t=e(`const vertexLimit = ${Ye}u;
const quadLimit = ${Xe}u;
`+tt);return Object.keys(Mn).map(i=>({label:"Clay V2 "+i,layout:"auto",compute:{module:i==="brush"?r:t,entryPoint:i}}))}const Fe=new WeakMap;function wt(n){if(!Sn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(ce.has(e))return Promise.resolve(!0);if(!Fe.has(e)){const r=Promise.resolve().then(async()=>{if(ce.has(e))return!0;if(!e.createComputePipelineAsync)jn(e);else{const t=await Promise.all(zn(e).map(async i=>[i.compute.entryPoint,await e.createComputePipelineAsync(i)]));ce.has(e)||ce.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>Fe.delete(e));Fe.set(e,r)}return Fe.get(e)}function jn(n){if(ce.has(n))return ce.get(n);const e=Object.fromEntries(zn(n).map(r=>[r.compute.entryPoint,n.createComputePipeline(r)]));return ce.set(n,e),e}function dt(n,e,r){const t=new hn,i=new cn(new Float32Array(18),6),a=new cn(new Float32Array(21),7),o=new Ln(new Uint32Array(3),1),c=new Rn(new Uint32Array(5),1),m=[[i,5],[a,6],[o,9],[c,10]];for(const[s,d]of m)n.get(s).buffer=e[d];t.setAttribute("position",new je(i,3,0)),t.setAttribute("normal",new je(i,3,3)),t.setAttribute("color",new je(a,3,0)),t.setAttribute("aRoughMetal",new je(a,2,3)),t.setAttribute("aFlatness",new je(a,2,5)),t.setIndex(o),t.setIndirect(c,0),t.boundingBox=new se,t.boundingSphere=new Dn,t.userData.hasFacetedVertices=!1;const l=new Nn(t,r);return l.name="Clay V2 WebGPU surface",l.visible=l.frustumCulled=!1,l.raycast=()=>{},{mesh:l,release(){for(const[s]of m)n.get(s).buffer={destroy(){}};t.dispose();for(const[s]of m)n.delete?.(s)}}}function xt({renderer:n,material:e,group:r,baseVoxelSize:t=.006,displayLevel:i,maxPages:a=1/0}={}){if(a!==1/0&&(!Number.isSafeInteger(a)||a<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||i!=null&&(!Number.isInteger(i)||i<-we||i>xe-we))throw new RangeError("Invalid Clay V2 grid");const o=new Zn(G,i),c=[],m=new Ve,l=new Ve,s=new _n,d=new Ge,b=new se,q=new se,I=new Ve;let z=0;s.name="Clay V2",r?.add(s);const p=new Hn,k=new Map,y=new Set,M=[],E=new Uint32Array(Ae*64),T=new Float32Array(E.buffer),_=new Int32Array(qe*4),j=[],P=[],ie=[],Se=new Ge,D={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(i??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let U,O,ne,V,oe=!1,L=0,X=0,Q=0,$=[],he=0,pe=null;function ae(h){return D.lastRefusal=h,D.refusals++,!1}function Oe(){if(oe||!e||!Sn(n))return!1;if(V)return U===n.backend.device;U=n.backend.device,O=Wn(U);const h=O.getStats();if(h.liveBytes+h.retiredBytes+ft>h.limitBytes)return!1;try{return ne=jn(U),Qe()?(V=c[0],!0):!1}catch(f){for(const g of P.splice(0))O.retire(g);return D.initializationError=f.message,!1}}function Qe(){const h=c.length,f=P.slice(),g=[];try{for(const[C,[F,S,v]]of Ke.entries()){if(h&&!Bn.has(C))continue;const B="Clay V2 "+F+(h?"/"+h:""),w=O.allocate({label:B,size:S,usage:v});if(!w)throw new Error("Allocation refused");g.push(w),f[C]=w}const u={...dt(n.backend,f,e),buffers:f,owned:g,groups:new Map,previous:[],ringInfo:new Uint32Array(G*12)};return h||P.push(...f),s.add(u.mesh),c.push(u),!0}catch(u){for(const C of g)O.retire(C);return D.initializationError=u.message,!1}}function $e(...h){const{liveBytes:f,retiredBytes:g,limitBytes:u}=O.getStats(),C=Math.floor((u-f-g)/ct);o.capacity=G*Math.min(a,c.length+C);const F=o.plan(...h);for(;F&&F.leaves.length>c.length*G;)if(!Qe())return o.capacity=c.length*G,o.plan(...h);return F}Oe();function Ee(h,f=0,g){const u=X++*64;return E.set([h,p.entries.size,f,g?.levels??0,g?.owner??0],u),T[u+5]=t,E[u+17]=Number(ge&&i==null),g&&(T.set([g.brushRadius,g.strength,...g.from,g.blend,...g.delta],u+6),E[u+15]=g.paint,E.set([g.carve===2?2:g.op,g.shape,g.mask],u+16),T[u+19]=g.tube,T.set(g.rotation,u+20),T.set(g.scale,u+24),T.set(g.point,u+28),T.set(g.normal,u+32)),u*4}function Te({x:h,y:f,z:g,slot:u},C=!1){_.set([h,f,g,C?~u:u],L++*4)}function Le(h){o.commit(h),Re=h.leaves;const f=new Set(h.leaves.map(u=>u.key));for(const[u,C]of k)f.has(u)||(k.delete(u),y.delete(C),M.push(C.globalSlot),D.recycledBlocks++);const g=V.mesh.geometry.boundingBox.makeEmpty();for(const u of h.leaves){const{x:C,y:F,z:S,pitch:v,coarse:B,fine:w}=u;let x=k.get(u.key);if(!x){const W=new se,Y=M.pop()??k.size;x={...u,globalSlot:Y,page:c[Math.floor(Y/G)],slot:Y%G,box:W},k.set(u.key,x),y.add(x)}const A=1<<u.parents.length,N=v*t;x.box.min.set(C*8-A,F*8-A,S*8-A).multiplyScalar(N),x.box.max.set(C*8+8+A,F*8+8+A,S*8+8+A).multiplyScalar(N),g.union(x.box),(x.blended!==u.blended||u.blended&&x.levels!==u.levels||u.changed||u.parents.length!==x.parents.length||u.parents.some((W,Y)=>W!==x.parents[Y])||x.coarse!==B||x.fine!==w)&&y.add(x),x.blended=u.blended,x.levels=u.levels,x.parents=u.parents,x.page.ringInfo.set(u.parents,G*4+x.slot*8),x.coarse=B,x.fine=w,x.page.ringInfo.set([B,w,u.level|Number(u.blended)<<8|u.parents.length<<9,u.owner<<8|u.levels],4*x.slot)}for(const{mesh:u}of c)u.geometry.boundingBox.copy(g),g.getBoundingSphere(u.geometry.boundingSphere),u.geometry.userData.hasFacetedVertices=V.mesh.geometry.userData.hasFacetedVertices;D.displayVoxelSize=R(Math.max(0,h.rings.findLastIndex(u=>u)))*t}let ge=!1,Re=[],ve=0,H=null;const ee=[],me=[],De=Array.from({length:He},(h,f)=>f);function Je(){const{domains:h,nextOwner:f,sequence:g,eye:u,rings:C,interior:F,coarsened:S,paged:v}=o;return{resolveFaces:ge,domains:h,nextOwner:f,sequence:g,eye:u,rings:C,interior:F,coarsened:S,paged:v,leaves:Re,bricks:Array.from(p.entries.values(),B=>({...B})),bounds:b.clone(),faceted:V.mesh.geometry.userData.hasFacetedVertices,pitch:D.authoredVoxelSize}}function ze(h){for(const f of h.slots.values())De.push(f)}function Ze(){ve++}function en(){return!ve||--ve||!H?!1:(ee.push(H),H=null,!0)}function nn(h){const f=new Set(h.flatMap(u=>u.bricks));let g=H?.slots.size??0;for(const u of f)H?.slots.has(u.slot)||g++;if(g>He)return ae("history capacity");if(!H){for(const u of me.splice(0))ze(u);ee.length>=32&&ze(ee.shift()),H={state:Je(),slots:new Map}}for(;De.length<g-H.slots.size;)ze(ee.shift());return!0}function tn(h){if(H.slots.has(h))return;const f=De.pop();H.slots.set(h,f),j.push(g=>g.copyBufferToBuffer(P[2],h*Z,P[13],f*Z,Z))}function rn(h,f){if(ve||!h.length)return!1;j.length&&sn();const g=h.pop(),{bricks:u,bounds:C,faceted:F,pitch:S,...v}=g.state;g.state=Je();const B=U.createCommandEncoder();for(const[w,x]of g.slots){const A=w*Z,N=x*Z;B.copyBufferToBuffer(P[2],A,P[14],0,Z),B.copyBufferToBuffer(P[13],N,P[2],A,Z),B.copyBufferToBuffer(P[14],0,P[13],N,Z)}U.queue.submit([B.finish()]),f.push(g),p.restore(u),b.copy(C),D.authoredVoxelSize=S,V.mesh.geometry.userData.hasFacetedVertices=F,o.clear();for(const[w,x]of v.domains)for(const A of x.roots.keys())o.rootOwners.has(A)||o.rootOwners.set(A,new Set),o.rootOwners.get(A).add(w);ge=v.resolveFaces,Le(v);for(const w of k.values())y.add(w);if(!k.size){$=[];for(const w of c)w.previous=[],w.mesh.visible=!1,U.queue.writeBuffer(w.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function qn(h){const f=!ve;f&&Ze();try{return An(h)}finally{f&&en()}}function An(h){if(!Oe())return ae("unavailable");const f=Xn(h,t);if(!f)return ae("invalid segment");if(f.carve&&!k.size)return!1;if(f.op>=3){if(f.op===3&&!f.mask)return!1;const S=new Map;for(const w of p.entries.values()){const{x,y:A,z:N,level:W,owner:Y}=w,le=8*R(W),ln=[x*le,A*le,N*le];if(!ke(f,ln,ln.map(Fn=>Fn+le),f.radius))continue;const Ne=Y*8+W;S.has(Ne)||S.set(Ne,{owner:Y,level:W,bricks:[]}),S.get(Ne).bricks.push(w)}const v=[...S.values()],B=v.reduce((w,x)=>w+x.bricks.length,0);if(!B)return!1;if(L+B+2*k.size>qe||X+v.length+Math.ceil(k.size/ue)+2*c.length-1>Ae)return ae("command capacity");if(!nn(v))return!1;pe??=he;for(const{owner:w,level:x,bricks:A}of v){const N=L;for(const Y of A)tn(Y.slot),Te(Y);const W=o.domains.get(w).levels&(2<<x)-1;j.push(["brush",Ee(N,x,{...f,owner:w,levels:W}),8,A.length])}if(f.op===7&&j.push(w=>{for(const{bricks:x}of v)for(const{slot:A}of x)w.copyBufferToBuffer(P[14],A*512,P[2],A*Z,512)}),f.op===3&&f.mask&3<<28&&(f.paint>>>28&3)===2)for(const w of c)w.mesh.geometry.userData.hasFacetedVertices=!0;if(f.op===4||f.op===6){const w=R(f.level)*t*1.5;b.expandByScalar(w).intersect(V.mesh.geometry.boundingBox)}for(const w of k.values())y.add(w);return!0}const g=p.plan(f);if(!g)return ae("authored capacity");const u=$e(f,null,g.at(-1)?.bricks);if(!u)return ae("display capacity");for(const S of g)S.level>f.level&&(S.bricks=S.bricks.filter(v=>u.joined.has(v.owner)));if(u.joined.size>1){const S=new Map;for(const v of p.entries.values()){if(!u.joined.has(v.owner))continue;const B=v.level,w=f.levels&~o.domains.get(v.owner).levels&(1<<B)-1;if(!w)continue;const x=B<<8|w;S.has(x)||S.set(x,{level:B,parents:w,bricks:[]}),S.get(x).bricks.push(v)}g.unshift(...[...S.values()].sort((v,B)=>v.level-B.level))}const C=u.leaves.length,F=g.reduce((S,v)=>S+v.bricks.length,0);if(L+F+2*C>qe||X+g.length+Math.ceil(C/ue)+2*c.length-1>Ae)return ae("command capacity");if(!F||!nn(g))return!1;if(!ge&&(f.complex||f.carve)){ge=!0;for(const S of k.values())y.add(S)}if(u.joined.size>1){for(const S of p.entries.values())u.joined.has(S.owner)&&p.setOwner(S,f.owner);for(let S=4;S<X*64;S+=64)u.joined.has(E[S])&&(E[S]=f.owner);Q=0}pe??=he;for(const{level:S,bricks:v,parents:B}of g){if(!v.length)continue;const w=L;for(const A of v){const N=A.slot===void 0;N&&(p.insert(A),p.setOwner(A,f.owner)),tn(A.slot),Te(A,N)}const x=B?{...f,carve:2,levels:B}:f;j.push(["brush",Ee(w,S,x),8,v.length])}return D.authoredVoxelSize=R(f.level)*t,(f.paint>>>28&3)===2&&(V.mesh.geometry.userData.hasFacetedVertices=!0),Le(u),k.size?f.carve?b.intersect(V.mesh.geometry.boundingBox):(q.makeEmpty().expandByPoint(I.fromArray(f.from)).expandByPoint(I.fromArray(f.to)).expandByScalar(f.radius+1.5*R(f.level)),q.min.multiplyScalar(t),q.max.multiplyScalar(t),b.union(q)):b.makeEmpty(),!0}function In(h,f){s.updateWorldMatrix(!0,!0,!0),D.visibilityFallback=null;const g=h?.cameras?.[0]??h;if(d.equals(s.matrixWorld)?z&&z--:(d.copy(s.matrixWorld),z=12),!f&&!z&&g?.matrixWorld&&i==null){h.cameras?.length||g.updateWorldMatrix?.(!0,!1),m.setFromMatrixPosition(g.matrixWorld);const B=h.cameras?.[1]?.matrixWorld;if(B&&m.lerp(l.setFromMatrixPosition(B),.5),s.worldToLocal(m).divideScalar(t),Number.isFinite(m.lengthSq())&&s.matrixWorld.determinant()!==0){const w=$e(null,{pos:m.toArray()});w&&L+2*w.leaves.length<=qe&&X+Math.ceil(w.leaves.length/ue)+2*c.length-1<=Ae&&Le(w)}}const u=[...k.values()];if(!h)return u;function C(B){return D.visibilityFallback=B,u}const F=h.isArrayCamera||h.cameras?.length>0,S=F?h.cameras:[h];if(!S?.length)return C("waiting for eyes");for(let B=0;B<S.length;B++){const w=S[B];F||w.updateWorldMatrix?.(!0,!1);const x=w?.projectionMatrix,A=w?.matrixWorldInverse,N=w?.coordinateSystem??h.coordinateSystem??un;if(!x?.isMatrix4||!A?.isMatrix4||x.equals(ot)||N!==un&&N!==Pn)return C("invalid eye");Se.multiplyMatrices(x,A).multiply(s.matrixWorld);const W=Se.determinant();if(!Number.isFinite(W)||W===0)return C("invalid transform");const Y=ie[B]??=new On;if(Y.setFromProjectionMatrix(Se,N,w.reversedDepth??h.reversedDepth),Y.planes.some(le=>!Number.isFinite(le.constant+le.normal.lengthSq())))return C("invalid frustum")}const v=u.filter(B=>S.some((w,x)=>ie[x].intersectsBox(B.box)));return F&&!v.length?C("stereo all-miss"):v}function Cn(h,f,g,u,C,{buffers:F,groups:S}=V){const v=ne[f];let B=S.get(v);B||S.set(v,B=new Map),B.has(g)||B.set(g,U.createBindGroup({layout:v.getBindGroupLayout(0),entries:Mn[f].map(w=>({binding:w,resource:w===0?{buffer:F[0],offset:g,size:kn}:{buffer:F[w]}}))})),h.setPipeline(v),h.setBindGroup(0,B.get(g)),h.dispatchWorkgroups(u,C,1)}function sn(h,{strokeActive:f=!1}={}){if(he++,!k.size&&!j.length||!Oe())return!1;const g=performance.now(),u=In(h,f);if(!j.length&&!y.size&&$.length===u.length&&u.every((v,B)=>$[B]===v))return!1;D.lastBrushBricks=L,D.lastDisplayBlocks=y.size;const C=U.queue;for(const v of c)v.shown=[],v.pending=[];for(const v of u)v.page.shown.push(v);for(const v of y)v.page.pending.push(v);for(const v of c){const B=v.shown;let w=L;for(const x of v.pending)Te(x);if(!(w===L&&B.length===v.previous.length&&B.every((x,A)=>x===v.previous[A]))){for(w<L&&C.writeBuffer(v.buffers[12],0,v.ringInfo);w<L;w+=ue){const x=Ee(w),A=Math.min(ue,L-w);let N=13;for(let W=w;W<w+A;W++)v.ringInfo[_[W*4+3]*4]&&(N=17);j.push(["resample",x,Math.ceil(N**3/64),A,v],["dual",x,16,A,v],["edges",x,12,A,v])}if(C.writeBuffer(v.buffers[10],0,new Uint32Array([0,1,0,0,0])),B.length){const x=Ee(L);for(const A of B)Te(A);j.push(["compact",x,B.length,1,v])}v.previous=B,v.mesh.visible=B.length>0}}Q!==p.revision&&(C.writeBuffer(P[1],0,p.table),Q=p.revision),X&&C.writeBuffer(P[0],0,E,0,X*64),L&&C.writeBuffer(P[3],0,_,0,L*4);const F=U.createCommandEncoder();let S;for(const v of j)if(typeof v=="function"){if(!F.copyBufferToBuffer)continue;S?.end(),S=null,v(F)}else S??=F.beginComputePass(),Cn(S,...v);return S?.end(),C.submit([F.finish()]),pe!==null&&(D.triggerToSubmitFrames=he-pe),pe=null,$=u,y.clear(),L=X=j.length=0,D.lastComputeCpuMs=performance.now()-g,!0}function on(){for(const h of[...ee,...me])ze(h);H&&ze(H),H=null,ge=!1,Re=[],ee.length=me.length=ve=0,b.makeEmpty(),p.clear(),k.clear(),M.length=0,o.clear(),y.clear(),Q=L=X=j.length=0,pe=null,$=[],D.visibilityFallback=null;for(const h of c){h.previous=h.pending=h.shown=[];const{mesh:f}=h;f.visible=!1,f.geometry.boundingBox.makeEmpty(),f.geometry.boundingSphere.makeEmpty(),f.geometry.userData.hasFacetedVertices=!1}}function En(){if(oe||(oe=!0,on(),s.removeFromParent(),!V))return;const h=U.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const f of c.splice(0)){f.mesh.removeFromParent(),h.then(f.release,f.release);for(const g of f.owned)O.retire(g,h);f.groups.clear()}P.length=0,V=null}function an(){const h=O?.getStats(),f=t*R(Math.max(0,p.levels.findLastIndex(u=>u))),g=t*R(Math.max(0,p.levels.findIndex(u=>u)));return{...D,canUndo:!!ee.length,canRedo:!!me.length,historyDepth:ee.length,tableRevision:p.revision,displayPages:c.length,displayCapacity:c.length*G,...p.getStats(),voxelSize:g,minVoxelSize:f,chunks:p.entries.size,meshChunks:k.size,triangles:k.size?null:0,meshBackend:"gpu",activeBricks:p.entries.size,displayBlocks:k.size,interiorBlocks:o.interior,coarsenedRequests:o.coarsened,pagedBlocks:o.paged,displayRings:o.rings.slice(),ringBias:0,visibleBlocks:$.length,gpuPeakBytes:h?.peakBytes??0,gpuLiveBytes:h?.liveBytes??0,gpuRetiredBytes:h?.retiredBytes??0,ready:!!V&&!oe}}function Tn(h=new se){return h.copy(b)}return{beginStroke:Ze,endStroke:en,undo:()=>rn(ee,me),redo:()=>rn(me,ee),applyStrokeSegment:qn,flushCompute:sn,getBounds:Tn,getMeshGroup:()=>s,clear:on,dispose:En,getStats:an,getTelemetry:an}}function kt(n,e){const r=new se,t=new hn;t.boundingBox=new se;const i={visible:!0,geometry:t},a=new Map,o=new Map([["v2",i]]);function c(l=new se){return Vn(n,l),e.v2Engine?l.union(e.v2Engine.getBounds(r)):l}function m(){const l=n.getStats(),s=e.v2Engine?.getStats();if(!s)return l;const d={canUndo:s.canUndo,canRedo:s.canRedo};return s.meshChunks?{...l,...d,chunks:l.chunks+s.chunks,meshChunks:l.meshChunks+s.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:l.chunks?Math.max(l.voxelSize,s.voxelSize):s.voxelSize,minVoxelSize:l.chunks?Math.min(l.minVoxelSize,s.minVoxelSize):s.minVoxelSize}:{...l,...d}}return new Proxy(n,{set:(l,s,d)=>Reflect.set(l,s,d),get(l,s){if(s==="getStats")return m;if(s==="getBounds")return c;if((s==="meshBackend"||s==="chunkMeshes"||s==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(r).isEmpty())return s==="meshBackend"?"v2":s==="hasInstalledSurface"?!0:(l.meshBackend==="cpu"?t.boundingBox.copy(r):c(t.boundingBox),l.chunkMeshes.size?new Map(l.chunkMeshes).set("v2",i):o);const d=l[s];return typeof d!="function"?d:(a.has(d)||a.set(d,d.bind(l)),a.get(d))}})}export{it as APPEARANCE_BYTES,ft as ARENA_BYTES,Hn as AuthoredPool,fn as LIMIT_BYTES,G as PAGE_BLOCKS,ct as PAGE_BYTES,Xe as SLOT_QUADS,Ye as SLOT_VERTICES,Gn as V2Allocator,st as VERTEX_BYTES,Un as brushLevel,xt as createClayV2Engine,kt as createV2LayerView,Sn as isWebGPUReady,wt as prewarmClayV2Pipelines};
