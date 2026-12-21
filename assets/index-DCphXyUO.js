import{G as $n,e as on,g as pe,B as Cn,V as Xe,W as Sn,d_ as Zn,dt as et,a3 as jn,a as nt,e4 as tt,a4 as Fe,a1 as st,d as it}from"./OrbitControls-B3DnL_jJ.js";import{v as rt}from"./main-FeARZDK_.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-DhC0MoAi.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const qn=224*1024*1024,rn=new WeakMap;function ot(n){return rn.has(n)||rn.set(n,new at(n)),rn.get(n)}class at{#t=new Map;#e=0;#n=0;#s=0;constructor(e){this.device=e}allocate(e){const{size:s}=e,t=this.#e+this.#n+s;if(!Number.isSafeInteger(s)||s<=0||s%4||t>qn)return null;let i;try{i=this.device.createBuffer(e)}catch{return null}return i?(this.#t.set(i,s),this.#e+=s,this.#s=Math.max(t,this.#s),i):null}retire(e,s){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const i=()=>{e.destroy(),this.#n-=t};if(!s)i();else return s.then(i,i)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#s,limitBytes:qn}}}const qe=8192,ce=656*4,Je=qe*2,Ae=4,Ie=7,lt=127/32,G=n=>16/(1<<n);function ct(n,e,s=0){const t=n>=48*e?-4:n>=24*e?-3:n>=12*e?-2:n>=6*e?-1:3;return Math.max(-Ae,Math.min(s,t)||0)}function ge(n,e,s,t=0){return n+32768+65536*(e+32768+65536*(s+32768+65536*t))}const De=n=>Math.max(0,Math.min(1,n)),Se=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function ut(n){const e=n.color??[123,196,247],s=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(s[0],s[1],s[2])<=1&&typeof e!="number"?255:1,i=l=>Math.round(De(s[l]*t/255)*255);return(i(0)|i(1)<<8|i(2)<<16|Math.round(3*De(n.roughness??.65))<<24|Math.round(3*De(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function ft(n,e){if(!n)return null;const s=Se(n.from??n.to).map(S=>S/e),t=Se(n.to??n.from).map(S=>S/e),i=n.radius/e,l=n.detailLevel??0;if(!Number.isInteger(l)||l<-Ae||l>3)return null;const r=Ae+ct(n.radius,e,l),d=De(n.strength??1),y=De(n.blend??0)*i;if(![...s,...t,i,d,y].every(Number.isFinite)||!(i>0&&d>0)||!Number.isInteger(r)||r<0||r>Ie)return null;const v=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),o=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),m=Se(n.shapeScale??[1,1,1]),j=n.torusTubeRatio??.35,A=n.quaternion??[0,0,0,1],E=[...Se(A),A.w??A[3]],I=Math.hypot(...E),p=Se(n.plane?.point??(v===6?null:[0,0,0])).map(S=>S/e),B=Se(n.plane?.normal??(v===6?null:[0,1,0])),w=Math.hypot(...B);if(v<0||v===2||o<0||!m.every(S=>Number.isFinite(S)&&S>0)||!Number.isFinite(j)||j<=.05||j>.95||![I,w,...p].every(Number.isFinite)||!I||!w)return null;const _=n.channels??{},T=["color","roughness","metallic","flatness","glass"].reduce((S,V,R)=>_[V]??R!==4?S|[16777215,3<<24,3<<26,3<<28,1<<30][R]:S,0),O=i*Math.max(1,...m)*(o===1?Math.sqrt(3):o===2||o===3?Math.SQRT2:1),z=t.map((S,V)=>S-s[V]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:v,shape:o,scale:m,tube:j,mask:T,point:p,normal:B.map(S=>S/w),rotation:E.map(S=>S/I),complex:o!==0||m.some(S=>S!==1),from:s,to:t,delta:z,radius:O,brushRadius:i,level:r,strength:d,blend:y,carve:n.op==="carve",paint:ut(n)}}function we({from:n,delta:e},s,t,i){const l=[0,1];for(let r=0;r<3;r++){if(!e[r])continue;const d=(s[r]-n[r])/e[r],y=(t[r]-n[r])/e[r];d>0&&d<1&&l.push(d),y>0&&y<1&&l.push(y)}l.length>2&&l.sort((r,d)=>r-d);for(let r=1;r<l.length;r++){const d=(l[r-1]+l[r])/2;let y=0,v=0,o=0;for(let j=0;j<3;j++){const A=n[j]+d*e[j];if(A>=s[j]&&A<=t[j])continue;const E=n[j]-(A<s[j]?s[j]:t[j]);y+=e[j]**2,v+=e[j]*E,o+=E*E}const m=y?Math.max(l[r-1],Math.min(l[r],-v/y)):0;if((y*m+2*v)*m+o<=i*i)return!0}return!1}function Qe(n,e,s,t=0,i=0){const l=n.radius+i,r=[],d=[];let y=1;for(let o=0;o<3;o++)if(r[o]=Math.floor((Math.min(n.from[o],n.to[o])-l-t)/e),d[o]=Math.floor((Math.max(n.from[o],n.to[o])+l+t)/e),y*=d[o]-r[o]+1,r[o]<-32768||d[o]>32767||y>qe*8)return null;const v=[];for(let o=r[2];o<=d[2];o++)for(let m=r[1];m<=d[1];m++)for(let j=r[0];j<=d[0];j++){const A=[j*e-t,m*e-t,o*e-t],E=[A[0]+e+2*t,A[1]+e+2*t,A[2]+e+2*t];we(n,A,E,l)&&v.push({x:j,y:m,z:o,level:s,key:ge(j,m,o,s)})}return v}class dt{table=new Int32Array(Je*4);entries=new Map;levels=new Uint32Array(Ie+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const s=new Set;for(const t of e){s.add(t.slot);const i={...t};this.insert(i),this.setOwner(i,t.owner)}for(let t=qe-1;t>=0;t--)s.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const s=[];let t=0;for(let i=e.level;i<=Ie;i++){if(i>e.level&&!this.levels[i])continue;const l=8*G(i),r=lt*G(e.level)+e.blend,d=e.delta.reduce((o,m)=>o*(1+(Math.abs(m)+2*(e.radius+r))/l),1);let y;if(i>e.level&&d>this.entries.size){y=[];for(const o of this.entries.values()){if(o.level!==i)continue;const m=[o.x*l,o.y*l,o.z*l];we(e,m,m.map(j=>j+l),e.radius+r)&&y.push(o)}}else if(y=Qe(e,l,i,0,r),!y)return null;const v=[];for(const o of y){const m=this.entries.get(o.key);m?v.push(m):i===e.level&&(v.push(o),t++)}v.length&&s.push({level:i,bricks:v})}return this.entries.size+t<=qe?s:null}insert(e){const{x:s,y:t,z:i,level:l}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[l]++;let r=(Math.imul(s,73856093)^Math.imul(t,19349663)^Math.imul(i,83492791)^Math.imul(l,2654435761))&Je-1;for(;this.table[r*4+3];)r=r+1&Je-1;e.hash=r*4,this.markHash(e.hash),this.table.set([s,t,i,l<<28|e.slot+1],e.hash)}setOwner(e,s){this.revision++,e.owner=s,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|s<<14|e.slot+1}}const re=Object.freeze({solid:!0}),_n=Object.freeze({}),xe=n=>8*G(n),Ne=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1});function Ce(n,e,s=0){const t=G(n.level),i=xe(e.level),l=s+(n.carve||n.blend?t:t/32),r=[e.x*i-l,e.y*i-l,e.z*i-l];return we(n,r,r.map(d=>d+i+2*l),n.radius+.5*n.blend+(n.blend||n.carve?.5*t:0))}function En(n,e){if(n.complex)return!1;const s=G(n.level),t=xe(e.level),i=n.radius-s/32,l=n.carve?i-Math.sqrt(3)*s:Math.sqrt(Math.max(0,i*i-.75*s*s));if(l<=t/2)return!1;const[r,d,y]=n.delta,v=r*r+d*d+y*y||1;for(let o=0;o<8;o++){const m=(e.x+(o&1))*t-n.from[0],j=(e.y+(o>>1&1))*t-n.from[1],A=(e.z+(o>>2))*t-n.from[2],E=Math.max(0,Math.min(1,(m*r+j*d+A*y)/v));if((m-E*r)**2+(j-E*d)**2+(A-E*y)**2>=l*l)return!1}return!0}function Tn(n){if(n===re)return 1;if(!n?.children)return 0;let e=0;for(const s of n.children)e+=Tn(s);return e}function _e(n,e,s){if(n?.children)return n.children[s];if(!n?.add)return n;if(Ce(n.add,e))return En(n.add,e)?re:n}function Ln(n,e){if(e.complex||!e.carve||n.level!==e.level)return!1;const s=e.radius-n.radius-(n.blend?.5*G(n.level):0);return s<0?!1:n.from.every((t,i)=>t===e.from[i]&&n.to[i]===e.to[i])?!0:s>.001&&we(e,n.from,n.from,s-.001)&&we(e,n.to,n.to,s-.001)}function Fn(n,e,s,t){if(!n&&s.carve||n===re&&!s.carve||!Ce(s,e))return n;if(En(s,e))return s.carve?void 0:re;const i=n?.add;if(!(i&&Ln(i,s))){if(e.level<t||n?.children){const l=[];for(let r=0;r<8;r++){const d=Ne(e,r);l.push(Fn(_e(n,d,r),d,s,t))}return l.every(r=>!r)?void 0:l.every(r=>r===re)?re:{children:l}}return n?_n:{add:s}}}function An(n,e){const{x:s,y:t,z:i,level:l}=n,r=xe(l),d=Math.max(0,Math.abs(e[0]-(s+.5)*r)-.5*r),y=Math.max(0,Math.abs(e[1]-(t+.5)*r)-.5*r),v=Math.max(0,Math.abs(e[2]-(i+.5)*r)-.5*r),o=Math.sqrt(d*d+y*y+v*v);let m=n.residentTarget;for(;m>0&&o>800*G(m);)m--;for(;m<n.authoredLevel&&o<500*G(m+1);)m++;return m}function an(n,{x:e,y:s,z:t,level:i}){let l=n.get(ge(e>>i,s>>i,t>>i))?.node;for(let r=1;r<=i&&l;r++){const d={x:e>>i-r,y:s>>i-r,z:t>>i-r,level:r};l=_e(l,d,d.x&1|(d.y&1)<<1|(d.z&1)<<2)}return l}function ht(n,e,s,t){let i=0;const l=new Set;function r(A,E,I,p){const B=ge(A,E,I,p);if(l.has(B))return;const w=an(s,{x:A,y:E,z:I,level:p});!w||w===re||(l.add(B),i=Math.max(i,p+1))}for(const{x:A,y:E,z:I,level:p,residentTarget:B}of n.values())for(let w=B-1;w>=0;w--){const _=p-w;r(A>>_,E>>_,I>>_,w)}const d=(A,E,I,p)=>l.has(ge(A,E,I,p));function y(A,E,I,p,B,w,_){const T={x:p,y:B,z:w,level:_},O=an(s,T);if(!O||O===re)return!1;for(let z=0;z<8;z++){if(p!==A&&(z&1)!==+(p<A)||B!==E&&(z>>1&1)!==+(B<E)||w!==I&&z>>2!==+(w<I))continue;const S=Ne(T,z);if(_e(O,S,z))return!0}return!1}const v=t&&t.splits.size===l.size&&[...l].every(A=>t.splits.has(A)),o=new Map,m=new Map;function j({x:A,y:E,z:I,level:p}){const B=ge(A,E,I,p);if(v&&p===i&&t.finest.has(B)){const z=t.finest.get(B);return o.set(B,z),z}let w=0,_=0;if(e==null){let z=1;for(let S=I-1;S<=I+1;S++)for(let V=E-1;V<=E+1;V++)for(let R=A-1;R<=A+1;R++,z<<=1)p&&!d(R>>1,V>>1,S>>1,p-1)?w|=z:d(R,V,S,p)&&y(A,E,I,R,V,S,p)&&(_|=z)}const T=[];if(w)for(let z=1;z<=p;z++){const S=ge(A>>z,E>>z,I>>z,p-z);if(m.has(S)){T.push(m.get(S));continue}let V=0,R=1;for(let Z=-1;Z<=1;Z++)for(let he=-1;he<=1;he++)for(let K=-1;K<=1;K++,R<<=1)d((A>>z)+K,(E>>z)+he,(I>>z)+Z,p-z)||(V|=R);m.set(S,V),T.push(V)}for(;T.length;){const z=(1<<T.length)-1;let S=8192;for(const[V,R]of[[A,1],[E,3],[I,9]])(V&z)===0&&(S|=S>>R),(V&z)===z&&(S|=S<<R);if(T.at(-1)&S)break;T.pop()}const O={coarse:w,fine:_,parents:T};return p===i&&o.set(B,O),O}return{split:d,masks:j,splits:l,finest:o}}function Pn(n,e){const s=n.delta,t=e.delta,i=n.from.map((I,p)=>I-e.from[p]),l=(I,p)=>I[0]*p[0]+I[1]*p[1]+I[2]*p[2],r=l(s,s),d=l(t,t),y=l(s,t),v=l(s,i),o=l(t,i),m=r*d-y*y,j=n.radius+e.radius+.5*Math.max(n.blend,e.blend),A=(I,p)=>(i[0]+I*s[0]-p*t[0])**2+(i[1]+I*s[1]-p*t[1])**2+(i[2]+I*s[2]-p*t[2])**2<=j*j,E=I=>Math.max(0,Math.min(1,I));if(m>0){const I=(y*o-d*v)/m,p=(r*o-y*v)/m;if(I>=0&&I<=1&&p>=0&&p<=1&&A(I,p))return!0}return A(0,E(o/(d||1)))||A(1,E((o+y)/(d||1)))||A(E(-v/(r||1)),0)||A(E((y-v)/(r||1)),1)}function On(n,e,s){return!n||n===e?e:e?n===re||e===re?re:!n.children&&!e.children?_n:{children:Array.from({length:8},(i,l)=>{const r=Ne(s,l);return On(_e(n,r,l),_e(e,r,l),r)})}:n}function Rn(n,e,s){return!n||!Ce(s,e)?!1:n.add?Pn(n.add,s):!n.children||n.children.some((t,i)=>Rn(t,Ne(e,i),s))}function pt(n,e,s){if(n.singleAdd&&Ln(n.singleAdd,e))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const t=e.level,i=G(t),l=s??0,r=s??Math.min(Ie,t+1),d=Qe(e,xe(l),l,i,e.blend+.5*i);if(!d)return!1;for(const y of d){const v=Fn(n.roots.get(y.key)?.node,y,e,r);v?n.roots.set(y.key,{b:y,node:v}):n.roots.delete(y.key)}if(s==null&&t){const y=Qe(e,xe(t),t,i,e.blend+.5*i);if(!y)return!1;for(const v of y)Ce(e,v)&&n.requests.set(v.key,{...v,authoredLevel:t,residentTarget:t,stamp:e.sequence})}if(n.requests.size){const y=new Set(d.map(v=>v.key));for(const[v,o]of n.requests){if(!y.has(ge(o.x>>o.level,o.y>>o.level,o.z>>o.level)))continue;const m=an(n.roots,o);(!m||m===re)&&n.requests.delete(v)}}return n.levels|=1<<t,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function gt(n,e){const s=xe(n.level);return((n.x+.5)*s-e[0])**2+((n.y+.5)*s-e[1])**2+((n.z+.5)*s-e[2])**2}class vt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,s){this.capacity=e,this.fixed=s==null?null:s+Ae,this.clear()}needsUpdate(e){for(const s of this.domains.values())for(const t of s.requests.values())if(An(t,e)!==t.residentTarget)return!0;return!1}plan(e,s,t){const i=s?.pos??this.eye;if(!e){if(this.fixed!=null||!i||this.eye&&Math.abs(i[0]-this.eye[0])<40&&Math.abs(i[1]-this.eye[1])<40&&Math.abs(i[2]-this.eye[2])<40)return;if(!this.paged&&!this.needsUpdate(i)){this.eye=i;return}}const l=new Map(this.domains),r=new Set;let d=this.nextOwner;if(e){for(const T of t??[])T.owner&&r.add(T.owner);const p=Qe(e,xe(0),0,G(e.level),e.blend+.5*G(e.level));if(!p)return null;if(this.fixed!=null)for(const T of l.keys())r.add(T);else for(const T of p)for(const O of this.rootOwners.get(T.key)??[]){if(r.has(O))continue;const z=l.get(O);(z.singleAdd?Pn(z.singleAdd,e):Rn(z.roots.get(T.key).node,T,e))&&r.add(O)}const B=r.size?Math.min(...r):d++,w=l.get(B),_={owner:B,levels:w?.levels??0,roots:new Map(w?.roots),requests:new Map(w?.requests),blended:w?.blended??!1,fresh:!w,singleAdd:r.size===1?w.singleAdd:null};for(const T of r){if(T===B)continue;const O=l.get(T);_.levels|=O.levels,_.blended||=O.blended;for(const[z,{b:S,node:V}]of O.roots)_.roots.set(z,{b:S,node:On(_.roots.get(z)?.node,V,S)});for(const[z,S]of O.requests)(_.requests.get(z)?.residentTarget??-1)<S.residentTarget&&_.requests.set(z,S);l.delete(T)}if(e.sequence=this.sequence+1,e.owner=B,!pt(_,e,this.fixed))return null;_.blended||=!!(e.blend&&_.levels>>e.level+1),e.levels=_.levels,l.set(B,_)}else for(const[p,B]of l){let w;for(const[_,T]of B.requests){const O=An(T,i);O!==T.residentTarget&&(w??=new Map(B.requests),w.set(_,{...T,residentTarget:O}))}w&&l.set(p,{...B,requests:w})}const y=[...l.values()],v=e?.to??i;let o,m,j=0,A=0;const E=this.capacity;for(;;){o=[],m=0;for(const{owner:w,levels:_,requests:T,roots:O}of y){const z=l.get(w),S=!j&&this.cuts.get(z);if(S){m+=S.interior;for(const J of S.leaves)o.push(J);continue}const V=o.length,R=m,{split:Z,masks:he,splits:K,finest:U}=ht(T,this.fixed,O,this.cuts.get(this.domains.get(w))),Ee=(J,D)=>{if(!D)return;const{x:Y,y:ee,z:Te,level:Q}=J;if(Z(Y,ee,Te,Q))for(let oe=0;oe<8;oe++){const X=Ne(J,oe);Ee(X,_e(D,X,oe))}else if(D===re)m++;else{D.children&&(m+=Tn(D));const oe=G(Q),X=he(J),ae=(2<<X.parents.length)*oe;o.push({...J,key:w+"/"+ge(Y,ee,Te,Q),pitch:oe,owner:w,levels:_,blended:z.blended,...X,changed:!!(e&&w===e.owner&&Ce(e,J,ae+G(e.level)))})}};for(const{b:J,node:D}of O.values())Ee(J,D);!j&&o.length<=E&&this.cuts.set(z,{splits:K,finest:U,interior:m-R,leaves:o.slice(V).map(J=>J.changed?{...J,changed:!1}:J)})}if(this.fixed!=null){if(o.length>this.capacity)return null;break}if(o.length<=E)break;if(!j)for(const[w,_]of y.entries())y[w]={..._,requests:new Map(_.requests)},l.set(_.owner,y[w]);const p=[];for(const{requests:w}of y)for(const _ of w.values())!_.residentTarget||e&&(_.stamp===e.sequence||Ce(e,_))||p.push({requests:w,b:_,dist:gt(_,v)});if(!p.length)return null;p.sort((w,_)=>_.dist-w.dist);const B=Math.min(p.length,Math.max(Math.ceil(p.length/8),o.length-E));for(let w=0;w<B;w++){const{requests:_,b:T}=p[w];_.set(T.key,{...T,residentTarget:T.residentTarget-1})}j+=B}const I=Array(Ie+1).fill(0);for(const p of o)I[p.level]++;return{domains:l,joined:r,edited:e?.owner,nextOwner:d,sequence:e?.sequence??this.sequence,leaves:o,eye:e&&!this.coarsened&&!j?null:i,rings:I,interior:m,coarsened:this.coarsened+j,paged:A}}commit({leaves:e,joined:s,edited:t,...i}){if(t&&this.fixed==null){for(const l of s)for(const r of this.domains.get(l).roots.keys()){const d=this.rootOwners.get(r);d.delete(l),d.size||this.rootOwners.delete(r)}for(const l of i.domains.get(t).roots.keys())this.rootOwners.has(l)||this.rootOwners.set(l,new Set),this.rootOwners.get(l).add(t)}Object.assign(this,i)}}const mt=`// Distances and positions are in base voxel units. Only coverage bits make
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
  refExtent: f32,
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
`,bt=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
@group(0) @binding(14) var<storage, read_write> filtered: array<u32>;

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
  if (cfg.limit == 0u) { return; } // Empty engine warmup.
  let job = jobs[cfg.first + g.y];
  let fresh = job.w < 0;
  let packedJob = select(u32(job.w), u32(~job.w), fresh);
  let slot = packedJob & 65535u;
  let i = g.x * 64u + lane;
  // A second transaction can touch an earlier dispatch's output in this
  // submission. Each lane saves its own bytes before the writes below.
  let saved = packedJob >> 16u;
  if (saved != 0u) {
    history[saved-1u].paint[i] = pool[slot].paint[i];
    if (lane < 16u) {
      let j = g.x * 16u + lane;
      history[saved-1u].sdf[j] = pool[slot].sdf[j];
    }
    if (lane < 2u) {
      let j = g.x * 2u + lane;
      history[saved-1u].coverage[j] = pool[slot].coverage[j];
    }
  }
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
  // A coarse edit must not fill the uncovered part of a fine brick.
  // Those samples inherit the newly updated parent, including its blend.
  let finer = cfg.refExtent > 127.0 / (32.0 * scale);
  if (covered) {
    old = Sample(distanceAt(slot, i, scale), pool[slot].paint[i]);
  } else if (cfg.carve < 2u && !finer) {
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
  } else if ((covered || !finer) &&
             d <= 127.0 / (32.0 * scale) + cfg.blend) {
    let sign = select(1.0, -1.0, cfg.carve != 0u);
    let a = old.d * sign;
    let extent = 127.0 / (32.0 * scale);
    let saturated = a >= extent * 0.99;
    let fade = clamp((extent - a) / max(extent * 0.25, 1e-5), 0.0, 1.0);
    let k = select(cfg.blend * fade, 0.0, saturated);
    let h = max(k - abs(a - d), 0.0);
    let united = min(a, d) - h * h / max(4.0 * k, 1e-20);
    if (united < a) {
      value = sign * united;
      color = cfg.paint;
      covered = true;
    }
    // Reconcile the positive override band just as on a domain join.
    if (finer && cfg.carve == 0u && a >= 0.0 && d <= cfg.blend &&
        authoredField(p, cfg.levels & ((1u << cfg.level) - 1u), cfg.owner).d <= value) {
      covered = false;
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
`,yt=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
  // Keep one continuation per depth. Each child is aligned at its
  // parent's width, so only a strictly coarser face can subdivide it.
  var frames: array<vec4i, 8>;
  var weights: array<f32, 8>;
  frames[0] = vec4i(p,i32(start)*16);
  weights[0] = 1.0;
  var top = 0i;
  var result = Sample(0.0,0u);
  while (top >= 0) {
    let q = frames[top].xyz;
    let w = weights[top];
    let d = max(u32(frames[top].w)/16u, depth(job,q,true));
    let width = 1 << d;
    let rem = (job.xyz*8 + q) & vec3i(width-1);
    if (all(rem == vec3i(0))) {
      let s = raw(batch,q,d);
      result.d += w*s.d;
      if (s.paint != 0u) { result.paint = s.paint; }
      top--;
      continue;
    }
    let f = vec3f(rem)/f32(width);
    var child = false;
    for (var c = frames[top].w % 16; c < 8; c++) {
      let corner = xyz(u32(c),2u);
      let factors = mix(vec3f(1)-f,f,vec3f(corner));
      let weight = factors.x*factors.y*factors.z;
      if (weight == 0.0) { continue; }
      frames[top].w = i32(d)*16+c+1;
      top++;
      frames[top] = vec4i(q-rem+corner*width,i32(d)*16);
      weights[top] = w*weight;
      child = true;
      break;
    }
    if (!child) { top--; }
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
  sampleGrid(id, job, info, d);
}

@compute @workgroup_size(64)
fn resample_interior(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= 2197u) { return; }
  let job = jobs[cfg.first + id.y];
  sampleGrid(id, job, rings[job.w], 0u);
}

fn sampleGrid(id: vec3u, job: vec4i, info: vec4u, d: u32) {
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

fn direct(batch: u32, p: vec3i) -> Sample {
  return scratch[batch * 4913u + linear(p + vec3i(2), 13)];
}

@compute @workgroup_size(64)
fn dual_interior(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= cells) { return; }
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  let p = xyz(id.x, 10u) - vec3i(1);
  let dep = 0u;
  let cell = id.y * cells + id.x;
  cellIds[cell] = vertexLimit;
  if (any(p == vec3i(8))) { return; }
  let width = 1 << dep;
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let pitch = 16.0 / f32(1u << (info.z & 255u));
  var d: mat2x4f;
  var inside = 0u;
  var paint = 0u;
  var nearest = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let s = direct(id.y, origin + xyz(c, 2u));
    d[c>>2u][c&3u] = s.d;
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
      let b = d[(c+bit)>>2u][(c+bit)&3u];
      if ((d[c>>2u][c&3u] < 0.0) != (b < 0.0)) {
        var q = vec3f(xyz(c, 2u));
        q[a] = d[c>>2u][c&3u] / (d[c>>2u][c&3u] - b);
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
      n[axis] += w * (direct(id.y, point + e).d - direct(id.y, point - e).d);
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
fn edges_interior(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= 729u) { return; }
  let slot = u32(jobs[cfg.first + id.y].w);
  let info = rings[slot];
  let p = xyz(id.x, 9u);
  if (any(p == vec3i(8))) { return; }
  let negative = direct(id.y, p).d < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    if (p[axis] == 8) { continue; }
    var end = p;
    end[axis]++;
    if (negative == (direct(id.y, end).d < 0.0)) { continue; }
    var u = vec3i(0);
    var v = vec3i(0);
    u[(axis + 1u) % 3u] = 1;
    v[(axis + 2u) % 3u] = 1;
    let incident = vec4u(region(p), region(p-u), region(p-v), region(p-u-v));
    let bits = vec4u(1u) << incident;
    if (any((bits & vec4u(info.y)) != vec4u(0))) { continue; }
    let a = cellIds[id.y * cells + linear(p + vec3i(1), 10)];
    let b = cellIds[id.y * cells + linear(p-u + vec3i(1), 10)];
    let c = cellIds[id.y * cells + linear(p-u-v + vec3i(1), 10)];
    let d = cellIds[id.y * cells + linear(p-v + vec3i(1), 10)];
    var ids = select(vec4u(a,d,c,b), vec4u(a,b,c,d), negative);
    if (any(ids >= vec4u(vertexLimit))) { continue; }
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
`,W=512,Pe=40,be=16,wt=10**3,ln=512,cn=512,Oe=24576,Re=512,Dn=256,xt=24,kt=28,Mt=new on,ye=new WeakMap,de=4,fe=8,Bt=16,In=32,zt=64,$=128,St=256,un=3500,je=[["params",Re*Dn,zt|fe],["table",Je*16,$|fe],["pool",qe*ce,$|de|fe],["jobs",Oe*16,$|fe],["scratch",be*17**3*8,$],["vertices",W*ln*xt,$|In|de|fe],["appearance",W*ln*kt,$|In|de|fe],["quads",W*cn*8,$],["draws",W*8,$|de],["indices",W*cn*6*4,$|Bt|de],["merged",20,$|St|fe|de],["cellIds",be*wt*4,$],["rings",W*48,$|fe],["history",un*ce,$|de|fe],["filtered",qe*512,$|de|fe]],Nn=new Set([5,6,7,8,9,10,12]),jt=je.reduce((n,[,e],s)=>n+(Nn.has(s)?e:0),0),qt=je.reduce((n,[,e])=>n+e,0),$e={brush:[0,1,2,3,13,14],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])$e[n+"_interior"]=$e[n];const At=[2197,2926,3269,3485,3701,3917,4133,4349];function Vn(n){const e=n?.backend,s=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&s?.createBuffer&&s.createShaderModule&&s.createComputePipeline&&s.createBindGroup&&s.createCommandEncoder&&s.queue?.writeBuffer&&s.queue.submit)}function Wn(n){const e=i=>n.createShaderModule({code:mt+`
`+i}),s=e(bt),t=e(`const vertexLimit = ${ln}u;
const quadLimit = ${cn}u;
`+yt);return Object.keys($e).map(i=>({label:"Clay V2 "+i,layout:"auto",compute:{module:i==="brush"?s:t,entryPoint:i}}))}const Ke=new WeakMap;function Ot(n){if(!Vn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(ye.has(e))return Promise.resolve(!0);if(!Ke.has(e)){const s=Promise.resolve().then(async()=>{if(ye.has(e))return!0;if(!e.createComputePipelineAsync)Gn(e);else{const t=await Promise.all(Wn(e).map(async i=>[i.compute.entryPoint,await e.createComputePipelineAsync(i)]));ye.has(e)||ye.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>Ke.delete(e));Ke.set(e,s)}return Ke.get(e)}function Gn(n){if(ye.has(n))return ye.get(n);const e=Object.fromEntries(Wn(n).map(s=>[s.compute.entryPoint,n.createComputePipeline(s)]));return ye.set(n,e),e}function It(n,e,s){const t=new Cn,i=new jn(new Float32Array(18),6),l=new jn(new Float32Array(21),7),r=new nt(new Uint32Array(3),1),d=new tt(new Uint32Array(5),1),y=[[i,5],[l,6],[r,9],[d,10]];for(const[o,m]of y)n.get(o).buffer=e[m];t.setAttribute("position",new Fe(i,3,0)),t.setAttribute("normal",new Fe(i,3,3)),t.setAttribute("color",new Fe(l,3,0)),t.setAttribute("aRoughMetal",new Fe(l,2,3)),t.setAttribute("aFlatness",new Fe(l,2,5)),t.setIndex(r),t.setIndirect(d,0),t.boundingBox=new pe,t.boundingSphere=new st,t.userData.hasFacetedVertices=!1;const v=new it(t,s);return v.name="Clay V2 WebGPU surface",v.visible=v.frustumCulled=!1,v.raycast=()=>{},{mesh:v,release(){for(const[o]of y)n.get(o).buffer={destroy(){}};t.dispose();for(const[o]of y)n.delete?.(o)}}}function Rt({renderer:n,material:e,group:s,baseVoxelSize:t=.006,displayLevel:i,maxPages:l=1/0}={}){if(l!==1/0&&(!Number.isSafeInteger(l)||l<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||i!=null&&(!Number.isInteger(i)||i<-Ae||i>Ie-Ae))throw new RangeError("Invalid Clay V2 grid");const r=new vt(W,i),d=[],y=new Xe,v=new Xe,o=new $n,m=new on,j=new pe,A=new pe,E=new Xe;let I=0;o.name="Clay V2",s?.add(o);const p=new dt,B=new Map,w=new Set,_=[],T=[],O=new Set,z=new Set,S=new Xe;let V=!1;const R=new Uint32Array(Re*64),Z=new Float32Array(R.buffer),he=new Int32Array(Oe*4),K=[],U=[],Ee=[],J=new on,D={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(i??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let Y,ee,Te,Q,oe=!1,X=0,ae=0,Ve=0,ve=[],Ze=0,ke=null;function me(c){return D.lastRefusal=c,D.refusals++,!1}function We(){if(oe||!e||!Vn(n))return!1;if(Q)return Y===n.backend.device;Y=n.backend.device,ee=ot(Y);const c=ee.getStats();if(c.liveBytes+c.retiredBytes+qt>c.limitBytes)return!1;try{return Te=Gn(Y),fn()?(Q=d[0],!0):!1}catch(u){for(const f of U.splice(0))ee.retire(f);return D.initializationError=u.message,!1}}function fn(){const c=d.length,u=U.slice(),f=[];try{for(const[b,[C,x,q]]of je.entries()){if(c&&!Nn.has(b))continue;const F="Clay V2 "+C+(c?"/"+c:""),M=ee.allocate({label:F,size:x,usage:q});if(!M)throw new Error("Allocation refused");f.push(M),u[b]=M}const h={...It(n.backend,u,e),buffers:u,owned:f,groups:new Map,previous:[],ringInfo:new Uint32Array(W*12)};return c||U.push(...u),o.add(h.mesh),d.push(h),!0}catch(h){for(const b of f)ee.retire(b);return D.initializationError=h.message,!1}}function dn(...c){const{liveBytes:u,retiredBytes:f,limitBytes:h}=ee.getStats(),b=Math.floor((h-u-f)/jt);r.capacity=W*Math.min(l,d.length+b);const C=r.plan(...c);for(;C&&C.leaves.length>d.length*W;)if(!fn())return r.capacity=d.length*W,r.plan(...c);return C}We();function Ge(c,u=0,f){const h=ae++*64;return R.set([c,p.entries.size,u,f?.levels??0,f?.owner??0],h),Z[h+5]=t,R[h+17]=Number(Me&&i==null),f&&(Z.set([f.brushRadius,f.strength,...f.from,f.blend,...f.delta],h+6),Z[h+35]=127/32*G(f.level),R[h+15]=f.paint,R.set([f.carve===2?2:f.op,f.shape,f.mask],h+16),Z[h+19]=f.tube,Z.set(f.rotation,h+20),Z.set(f.scale,h+24),Z.set(f.point,h+28),Z.set(f.normal,h+32)),h*4}function Ue({x:c,y:u,z:f,slot:h},b=!1,C=0){const x=h|C<<16;he.set([c,u,f,b?~x:x],X++*4)}function en(c){r.commit(c),nn=c.leaves;const u=c.edited&&!c.coarsened&&c.joined?.size<=1,f=new Set;for(const b of c.leaves)(!u||b.owner===c.edited)&&f.add(b.key);for(const[b,C]of B)u&&C.owner!==c.edited||f.has(b)||(B.delete(b),w.delete(C),_.push(C.globalSlot),D.recycledBlocks++);const h=Q.mesh.geometry.boundingBox.makeEmpty();for(const b of c.leaves){const{x:C,y:x,z:q,pitch:F,coarse:M,fine:k}=b;let g=B.get(b.key);if(!g){const ie=new pe,le=_.pop()??B.size;g={...b,globalSlot:le,page:d[Math.floor(le/W)],slot:le%W,box:ie},B.set(b.key,g),w.add(g)}if(g.parents===b.parents&&!b.changed&&!w.has(g)&&g.levels===b.levels&&g.blended===b.blended){h.union(g.box);continue}const a=1<<b.parents.length,L=F*t;g.box.min.set(C*8-a,x*8-a,q*8-a).multiplyScalar(L),g.box.max.set(C*8+8+a,x*8+8+a,q*8+8+a).multiplyScalar(L),h.union(g.box),(g.blended!==b.blended||b.blended&&g.levels!==b.levels||b.changed||b.parents.length!==g.parents.length||b.parents.some((ie,le)=>ie!==g.parents[le])||g.coarse!==M||g.fine!==k)&&w.add(g),g.blended=b.blended,g.levels=b.levels,g.parents=b.parents;const{ringInfo:N}=g.page,H=W*4+g.slot*8;b.parents.some((ie,le)=>N[H+le]!==ie>>>0)&&(N.set(b.parents,H),g.page.parentLo=Math.min(g.page.parentLo??W,g.slot),g.page.parentHi=Math.max(g.page.parentHi??0,g.slot+1)),g.coarse=M,g.fine=k;const P=b.level|Number(b.blended)<<8|b.parents.length<<9,ne=b.owner<<8|b.levels,se=4*g.slot;(N[se]!==M||N[se+1]!==k||N[se+2]!==P||N[se+3]!==ne)&&(N.set([M,k,P,ne],se),g.page.ringLo=Math.min(g.page.ringLo??W,g.slot),g.page.ringHi=Math.max(g.page.ringHi??0,g.slot+1))}for(const{mesh:b}of d)b.geometry.boundingBox.copy(h),h.getBoundingSphere(b.geometry.boundingSphere),b.geometry.userData.hasFacetedVertices=Q.mesh.geometry.userData.hasFacetedVertices;D.displayVoxelSize=G(Math.max(0,c.rings.findLastIndex(b=>b)))*t}let Me=!1,nn=[],Be=0,te=null;const ue=[],ze=[],tn=Array.from({length:un},(c,u)=>u);function hn(){const{domains:c,nextOwner:u,sequence:f,eye:h,rings:b,interior:C,coarsened:x,paged:q}=r;return{resolveFaces:Me,domains:c,nextOwner:u,sequence:f,eye:h,rings:b,interior:C,coarsened:x,paged:q,leaves:nn,bricks:Array.from(p.entries.values(),F=>({...F})),bounds:j.clone(),faceted:Q.mesh.geometry.userData.hasFacetedVertices,pitch:D.authoredVoxelSize}}function Le(c){for(const u of c.slots.values())tn.push(u)}function pn(){Be++}function gn(){return!Be||--Be||!te?!1:(ue.push(te),te=null,!0)}function vn(c){const u=new Set(c.flatMap(h=>h.bricks));let f=te?.slots.size??0;for(const h of u)te?.slots.has(h.slot)||f++;if(f>un)return me("history capacity");if(!te){for(const h of ze.splice(0))Le(h);ue.length>=32&&Le(ue.shift()),te={state:hn(),slots:new Map}}for(;tn.length<f-te.slots.size;)Le(ue.shift());return!0}function mn(c){const u=O.has(c);if(O.add(c),te.slots.has(c))return 0;const f=tn.pop();return te.slots.set(c,f),u||z.has(f)?(z.add(f),f+1):(T.push(c,f),0)}function bn(c,u){if(Be||!c.length)return!1;(K.length||w.size)&&Mn();const f=c.pop(),{bricks:h,bounds:b,faceted:C,pitch:x,...q}=f.state;f.state=hn();const F=Y.createCommandEncoder();for(const[M,k]of f.slots){const g=M*ce,a=k*ce;F.copyBufferToBuffer(U[2],g,U[14],0,ce),F.copyBufferToBuffer(U[13],a,U[2],g,ce),F.copyBufferToBuffer(U[14],0,U[13],a,ce)}Y.queue.submit([F.finish()]),u.push(f),p.restore(h),j.copy(b),D.authoredVoxelSize=x,Q.mesh.geometry.userData.hasFacetedVertices=C,r.clear();for(const[M,k]of q.domains)for(const g of k.roots.keys())r.rootOwners.has(g)||r.rootOwners.set(g,new Set),r.rootOwners.get(g).add(M);Me=q.resolveFaces,en(q);for(const M of B.values())w.add(M);if(!B.size){ve=[];for(const M of d)M.previous=[],M.mesh.visible=!1,Y.queue.writeBuffer(M.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function Un(c){const u=!Be;u&&pn();try{return Hn(c)}finally{u&&gn()}}function yn(c){ke??=Ze,S.fromArray(c.from).addScaledVector(E.fromArray(c.delta),.5)}function Hn(c){if(!We())return me("unavailable");const u=ft(c,t);if(!u)return me("invalid segment");if(u.carve&&!B.size)return!1;if(u.op>=3){if(u.op===3&&!u.mask)return!1;const x=new Map;for(const k of p.entries.values()){const{x:g,y:a,z:L,level:N,owner:H}=k,P=8*G(N),ne=[g*P,a*P,L*P];if(!we(u,ne,ne.map(ie=>ie+P),u.radius))continue;const se=H*8+N;x.has(se)||x.set(se,{owner:H,level:N,bricks:[]}),x.get(se).bricks.push(k)}const q=[...x.values()],F=q.reduce((k,g)=>k+g.bricks.length,0);if(!F)return!1;if(X+F+2*B.size>Oe||ae+q.length+Math.ceil(B.size/be)+3*d.length-1>Re)return me("command capacity");if(!vn(q))return!1;yn(u);for(const{owner:k,level:g,bricks:a}of q){const L=X;for(const H of a)Ue(H,!1,mn(H.slot));const N=r.domains.get(k).levels&(2<<g)-1;K.push(["brush",Ge(L,g,{...u,owner:k,levels:N}),8,a.length])}if(u.op===7&&K.push(k=>{for(const{bricks:g}of q)for(const{slot:a}of g)k.copyBufferToBuffer(U[14],a*512,U[2],a*ce,512)}),u.op===3&&u.mask&3<<28&&(u.paint>>>28&3)===2)for(const k of d)k.mesh.geometry.userData.hasFacetedVertices=!0;if(u.op===4||u.op===6){const k=G(u.level)*t*1.5;j.expandByScalar(k).intersect(Q.mesh.geometry.boundingBox)}const M=new Map;for(const{owner:k,level:g}of q)M.set(k,Math.max(M.get(k)??0,G(g)));for(const k of B.values()){const g=M.get(k.owner);if(!g)continue;const a=8*k.pitch,L=(2<<k.parents.length)*k.pitch+g,N=[k.x*a-L,k.y*a-L,k.z*a-L];we(u,N,N.map(H=>H+a+2*L),u.radius)&&w.add(k)}return!0}const f=p.plan(u);if(!f)return me("authored capacity");const h=dn(u,null,f[0]?.bricks);if(!h)return me("display capacity");for(const x of f)x.level>u.level&&(x.bricks=x.bricks.filter(q=>h.joined.has(q.owner)));if(h.joined.size>1){const x=new Map;for(const q of p.entries.values()){if(!h.joined.has(q.owner))continue;const F=q.level,M=u.levels&~r.domains.get(q.owner).levels&(1<<F)-1;if(!M)continue;const k=F<<8|M;x.has(k)||x.set(k,{level:F,parents:M,bricks:[]}),x.get(k).bricks.push(q)}f.unshift(...[...x.values()].sort((q,F)=>q.level-F.level))}const b=h.leaves.length,C=f.reduce((x,q)=>x+q.bricks.length,0);if(X+C+2*b>Oe||ae+f.length+Math.ceil(b/be)+3*d.length-1>Re)return me("command capacity");if(!C||!vn(f))return!1;if(!Me&&(u.complex||u.carve)){Me=!0;for(const x of B.values())w.add(x)}if(h.joined.size>1){for(const x of p.entries.values())h.joined.has(x.owner)&&p.setOwner(x,u.owner);for(let x=4;x<ae*64;x+=64)h.joined.has(R[x])&&(R[x]=u.owner);Ve=0}yn(u);for(const{level:x,bricks:q,parents:F}of f){if(!q.length)continue;const M=X;for(const g of q){const a=g.slot===void 0;a&&(p.insert(g),p.setOwner(g,u.owner)),Ue(g,a,mn(g.slot))}const k=F?{...u,carve:2,levels:F}:u;K.push(["brush",Ge(M,x,k),8,q.length])}return D.authoredVoxelSize=G(u.level)*t,(u.paint>>>28&3)===2&&(Q.mesh.geometry.userData.hasFacetedVertices=!0),en(h),B.size?u.carve?j.intersect(Q.mesh.geometry.boundingBox):(A.makeEmpty().expandByPoint(E.fromArray(u.from)).expandByPoint(E.fromArray(u.to)).expandByScalar(u.radius+1.5*G(u.level)),A.min.multiplyScalar(t),A.max.multiplyScalar(t),j.union(A)):j.makeEmpty(),!0}function Yn(c,u){o.updateWorldMatrix(!0,!0,!0),D.visibilityFallback=null;const f=c?.cameras?.[0]??c;m.equals(o.matrixWorld)?I&&I--:(m.copy(o.matrixWorld),I=12);const h=!u&&!I&&i==null;if(f?.matrixWorld&&(h||w.size>Pe)){c.cameras?.length||f.updateWorldMatrix?.(!0,!1),y.setFromMatrixPosition(f.matrixWorld);const M=c.cameras?.[1]?.matrixWorld;if(M&&y.lerp(v.setFromMatrixPosition(M),.5),o.worldToLocal(y).divideScalar(t),h&&Number.isFinite(y.lengthSq())&&o.matrixWorld.determinant()!==0){const k=dn(null,{pos:y.toArray()});k&&X+2*k.leaves.length<=Oe&&ae+Math.ceil(k.leaves.length/be)+3*d.length-1<=Re&&en(k)}}const b=[...B.values()];if(!c)return b;function C(M){return D.visibilityFallback=M,b}const x=c.isArrayCamera||c.cameras?.length>0,q=x?c.cameras:[c];if(!q?.length)return C("waiting for eyes");for(let M=0;M<q.length;M++){const k=q[M];x||k.updateWorldMatrix?.(!0,!1);const g=k?.projectionMatrix,a=k?.matrixWorldInverse,L=k?.coordinateSystem??c.coordinateSystem??Sn;if(!g?.isMatrix4||!a?.isMatrix4||g.equals(Mt)||L!==Sn&&L!==Zn)return C("invalid eye");J.multiplyMatrices(g,a).multiply(o.matrixWorld);const N=J.determinant();if(!Number.isFinite(N)||N===0)return C("invalid transform");const H=Ee[M]??=new et;if(H.setFromProjectionMatrix(J,L,k.reversedDepth??c.reversedDepth),H.planes.some(P=>!Number.isFinite(P.constant+P.normal.lengthSq())))return C("invalid frustum")}const F=b.filter(M=>q.some((k,g)=>Ee[g].intersectsBox(M.box)));return x&&!F.length?C("stereo all-miss"):F}function wn(c,u,f,h,b,{buffers:C,groups:x}=Q){const q=Te[u];let F=x.get(q);F||x.set(q,F=new Map),F.has(f)||F.set(f,Y.createBindGroup({layout:q.getBindGroupLayout(0),entries:$e[u].map(M=>({binding:M,resource:M===0?{buffer:C[0],offset:f,size:Dn}:{buffer:C[M]}}))})),c.setPipeline(q),c.setBindGroup(0,F.get(f)),h&&c.dispatchWorkgroups(h,b,1)}function Xn(){if(!We())return!1;if(V)return!0;const c=Y.createCommandEncoder(),u=c.beginComputePass();Y.queue.writeBuffer(U[0],0,new Uint32Array(2)),B.size||Y.queue.writeBuffer(U[10],0,new Uint32Array([0,1,0,0,0]));for(const f of["brush","resample_interior","dual_interior","edges_interior","compact"])wn(u,f,0,f==="brush"?1:0,1);return u.end(),Y.queue.submit([c.finish()]),V=!0,!0}function Kn(c){if(c.stage||!c.previous.length)return!0;const u=new Set(c.previous.map(h=>h.slot));if(!c.pending.some(h=>u.has(h.slot)))return!0;const f=c.buffers.slice();for(const h of[5,6])if(f[h]=ee.allocate({label:"Clay V2 staged "+je[h][0],size:je[h][1],usage:$|de}),!f[h])return h===6&&ee.retire(f[5]),!1;return c.stage={buffers:f,groups:new Map,slots:new Set},!0}function xn(c,u){const f=c.stage;if(f){if(u?.copyBufferToBuffer)for(let h=0;h<W;){if(!f.slots.has(h)){h++;continue}const b=h++;for(;f.slots.has(h);)h++;for(const C of[5,6]){const x=je[C][1]/W;u.copyBufferToBuffer(f.buffers[C],b*x,c.buffers[C],b*x,(h-b)*x)}}return c.stage=null,f}}function kn(c){const u=Y.queue.onSubmittedWorkDone?.();for(const f of[5,6])ee.retire(c.buffers[f],u)}function Mn(c,{strokeActive:u=!1}={}){if(Ze++,!B.size&&!K.length||!We())return!1;const f=performance.now(),h=Yn(c,u);if(!K.length&&!w.size&&ve.length===h.length&&h.every((a,L)=>ve[L]===a))return!1;D.lastBrushBricks=X;const b=c!=null&&w.size>Pe;let C=w;if(b){const a=ke!==null||u?S:y;C=[];for(const L of w){const N=8*L.pitch,H=((L.x+.5)*N-a.x)**2+((L.y+.5)*N-a.y)**2+((L.z+.5)*N-a.z)**2;if(C.length===Pe&&H>=C[Pe-1].distance)continue;L.distance=H;let P=C.length;for(;P&&C[P-1].distance>H;)P--;C.splice(P,0,L),C.length>Pe&&C.pop()}}D.lastDisplayBlocks=b?C.length:w.size;const x=Y.queue;for(const a of d)a.shown=[],a.pending=[];for(const a of C)a.page.pending.push(a),w.delete(a),a.meshedCoarse=a.coarse;const q=b&&d.every(a=>!a.pending.length||Kn(a)),F=q?ve:b?h.filter(a=>a.meshedCoarse===a.coarse):h;if(!q)for(const a of F)a.page.shown.push(a);for(const a of d){const L=a.shown;if(q&&!a.pending.length||!a.pending.length&&!a.needsCompact&&L.length===a.previous.length&&L.every((P,ne)=>P===a.previous[ne]))continue;const N=q&&a.stage?a.stage:a,H=[[],[]];for(const P of a.pending)H[+!!a.ringInfo[P.slot*4]].push(P);if(a.ringHi){const P=a.ringLo*4;x.writeBuffer(a.buffers[12],P*4,a.ringInfo,P,a.ringHi*4-P),a.ringLo=W,a.ringHi=0}if(a.parentHi){const P=W*4+a.parentLo*8;x.writeBuffer(a.buffers[12],P*4,a.ringInfo,P,(a.parentHi-a.parentLo)*8),a.parentLo=W,a.parentHi=0}for(const[P,ne]of H.entries()){const se=P?"":"_interior";for(let ie=0;ie<ne.length;ie+=be){const le=Ge(X),He=Math.min(be,ne.length-ie);let sn=0;for(let Ye=ie;Ye<ie+He;Ye++)Ue(ne[Ye]),P&&(sn=Math.max(sn,a.ringInfo[ne[Ye].slot*4+2]>>>9));K.push(["resample"+se,le,Math.ceil(At[sn]/64),He,a],["dual"+se,le,16,He,N],["edges"+se,le,12,He,a])}}if(q){if(a.needsCompact=!0,a.stage)for(const P of a.pending)a.stage.slots.add(P.slot);continue}if(a.needsCompact=!1,x.writeBuffer(a.buffers[10],0,new Uint32Array([0,1,0,0,0])),L.length){const P=Ge(X);for(const ne of L)Ue(ne);K.push(["compact",P,L.length,1,a])}a.previous=L,a.mesh.visible=L.length>0}if(Ve!==p.revision){const{dirtyMin:a,dirtyMax:L}=p;L>a&&x.writeBuffer(U[1],a*4,p.table,a,L-a),p.dirtyMin=p.table.length,p.dirtyMax=0,Ve=p.revision}ae&&x.writeBuffer(U[0],0,R,0,ae*64),X&&x.writeBuffer(U[3],0,he,0,X*4);const M=Y.createCommandEncoder(),k=[];if(!q)for(const a of d)a.stage&&k.push(xn(a,M));if(M.copyBufferToBuffer)for(let a=0;a<T.length;a+=2)M.copyBufferToBuffer(U[2],T[a]*ce,U[13],T[a+1]*ce,ce);let g;for(const a of K)if(typeof a=="function"){if(!M.copyBufferToBuffer)continue;g?.end(),g=null,a(M)}else g??=M.beginComputePass(),wn(g,...a);g?.end(),x.submit([M.finish()]);for(const a of k)kn(a);return ke!==null&&(D.triggerToSubmitFrames=Ze-ke),ke=null,ve=F,O.clear(),z.clear(),X=ae=T.length=K.length=0,D.lastComputeCpuMs=performance.now()-f,!0}function Bn(){for(const c of[...ue,...ze])Le(c);te&&Le(te),te=null,Me=!1,nn=[],ue.length=ze.length=Be=0,j.makeEmpty(),p.clear(),B.clear(),_.length=0,r.clear(),w.clear(),O.clear(),z.clear(),Ve=X=ae=T.length=K.length=0,ke=null,ve=[],D.visibilityFallback=null;for(const c of d){c.stage&&kn(xn(c)),c.needsCompact=!1,c.previous=c.pending=c.shown=[];const{mesh:u}=c;u.visible=!1,u.geometry.boundingBox.makeEmpty(),u.geometry.boundingSphere.makeEmpty(),u.geometry.userData.hasFacetedVertices=!1}}function Jn(){if(oe||(oe=!0,Bn(),o.removeFromParent(),!Q))return;const c=Y.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const u of d.splice(0)){u.mesh.removeFromParent(),c.then(u.release,u.release);for(const f of u.owned)ee.retire(f,c);u.groups.clear()}U.length=0,Q=null}function zn(){const c=ee?.getStats(),u=t*G(Math.max(0,p.levels.findLastIndex(h=>h))),f=t*G(Math.max(0,p.levels.findIndex(h=>h)));return{...D,canUndo:!!ue.length,canRedo:!!ze.length,historyDepth:ue.length,tableRevision:p.revision,displayPages:d.length,displayCapacity:d.length*W,...p.getStats(),voxelSize:f,minVoxelSize:u,chunks:p.entries.size,meshChunks:B.size,triangles:B.size?null:0,meshBackend:"gpu",activeBricks:p.entries.size,displayBlocks:B.size,interiorBlocks:r.interior,coarsenedRequests:r.coarsened,pagedBlocks:r.paged,displayRings:r.rings.slice(),ringBias:0,pendingDisplayBlocks:w.size,visibleBlocks:ve.length,gpuPeakBytes:c?.peakBytes??0,gpuLiveBytes:c?.liveBytes??0,gpuRetiredBytes:c?.retiredBytes??0,ready:!!Q&&!oe}}function Qn(c=new pe){return c.copy(j)}return{beginStroke:pn,endStroke:gn,undo:()=>bn(ue,ze),redo:()=>bn(ze,ue),applyStrokeSegment:Un,warmupGpu:Xn,flushCompute:Mn,getBounds:Qn,getMeshGroup:()=>o,clear:Bn,dispose:Jn,getStats:zn,getTelemetry:zn}}function Dt(n,e){const s=new pe,t=new Cn;t.boundingBox=new pe;const i={visible:!0,geometry:t},l=new Map,r=new Map([["v2",i]]);function d(v=new pe){return rt(n,v),e.v2Engine?v.union(e.v2Engine.getBounds(s)):v}function y(){const v=n.getStats(),o=e.v2Engine?.getStats();if(!o)return v;const m={canUndo:o.canUndo,canRedo:o.canRedo};return o.meshChunks?{...v,...m,chunks:v.chunks+o.chunks,meshChunks:v.meshChunks+o.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:v.chunks?Math.max(v.voxelSize,o.voxelSize):o.voxelSize,minVoxelSize:v.chunks?Math.min(v.minVoxelSize,o.minVoxelSize):o.minVoxelSize}:{...v,...m}}return new Proxy(n,{set:(v,o,m)=>Reflect.set(v,o,m),get(v,o){if(o==="getStats")return y;if(o==="getBounds")return d;if((o==="meshBackend"||o==="chunkMeshes"||o==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(s).isEmpty())return o==="meshBackend"?"v2":o==="hasInstalledSurface"?!0:(v.meshBackend==="cpu"?t.boundingBox.copy(s):d(t.boundingBox),v.chunkMeshes.size?new Map(v.chunkMeshes).set("v2",i):r);const m=v[o];return typeof m!="function"?m:(l.has(m)||l.set(m,m.bind(v)),l.get(m))}})}export{kt as APPEARANCE_BYTES,qt as ARENA_BYTES,dt as AuthoredPool,qn as LIMIT_BYTES,W as PAGE_BLOCKS,jt as PAGE_BYTES,cn as SLOT_QUADS,ln as SLOT_VERTICES,at as V2Allocator,xt as VERTEX_BYTES,ct as brushLevel,Rt as createClayV2Engine,Dt as createV2LayerView,Vn as isWebGPUReady,Ot as prewarmClayV2Pipelines};
