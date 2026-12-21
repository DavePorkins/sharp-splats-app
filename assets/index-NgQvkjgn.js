import{G as Hn,e as Ze,g as de,B as Mn,V as Qe,W as bn,d_ as Yn,dt as Xn,a3 as yn,a as Kn,e4 as Jn,a4 as Fe,a1 as Qn,d as $n}from"./OrbitControls-D6f_Si5i.js";import{v as Zn}from"./main-BDVy5uTM.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-BXA7TvuQ.js";import"./i18n-tpaz98V8.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";const wn=224*1024*1024,$e=new WeakMap;function et(n){return $e.has(n)||$e.set(n,new nt(n)),$e.get(n)}class nt{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:r}=e,t=this.#e+this.#n+r;if(!Number.isSafeInteger(r)||r<=0||r%4||t>wn)return null;let i;try{i=this.device.createBuffer(e)}catch{return null}return i?(this.#t.set(i,r),this.#e+=r,this.#i=Math.max(t,this.#i),i):null}retire(e,r){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const i=()=>{e.destroy(),this.#n-=t};if(!r)i();else return r.then(i,i)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:wn}}}const Se=8192,ie=656*4,Ue=Se*2,pe=4,qe=7,tt=127/32,V=n=>16/(1<<n);function it(n,e,r=0,t=1){const i=Number.isFinite(t)&&t>1?Math.min(4,t):1,a=n/i;let s=a>=96*e?-4:a>=48*e?-3:a>=24*e?-2:a>=12*e?-1:3;if(i>1)for(;s>-pe&&e*V(s+pe)<n/26;)s--;return Math.max(-pe,Math.min(r,s)||0)}function he(n,e,r,t=0){return n+32768+65536*(e+32768+65536*(r+32768+65536*t))}const Pe=n=>Math.max(0,Math.min(1,n)),je=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function rt(n){const e=n.color??[123,196,247],r=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(r[0],r[1],r[2])<=1&&typeof e!="number"?255:1,i=a=>Math.round(Pe(r[a]*t/255)*255);return(i(0)|i(1)<<8|i(2)<<16|Math.round(3*Pe(n.roughness??.65))<<24|Math.round(3*Pe(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function st(n,e){if(!n)return null;const r=je(n.from??n.to).map(j=>j/e),t=je(n.to??n.from).map(j=>j/e),i=n.radius/e,a=n.detailLevel??0;if(!Number.isInteger(a)||a<-pe||a>3)return null;const s=pe+it(n.radius,e,a,n.detailDensity),d=Pe(n.strength??1),b=Pe(n.blend??0)*i;if(![...r,...t,i,d,b].every(Number.isFinite)||!(i>0&&d>0)||!Number.isInteger(s)||s<0||s>qe)return null;const v=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),o=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),g=je(n.shapeScale??[1,1,1]),k=n.torusTubeRatio??.35,q=n.quaternion??[0,0,0,1],E=[...je(q),q.w??q[3]],A=Math.hypot(...E),h=je(n.plane?.point??(v===6?null:[0,0,0])).map(j=>j/e),z=je(n.plane?.normal??(v===6?null:[0,1,0])),y=Math.hypot(...z);if(v<0||v===2||o<0||!g.every(j=>Number.isFinite(j)&&j>0)||!Number.isFinite(k)||k<=.05||k>.95||![A,y,...h].every(Number.isFinite)||!A||!y)return null;const C=n.channels??{},I=["color","roughness","metallic","flatness","glass"].reduce((j,P,D)=>C[P]??D!==4?j|[16777215,3<<24,3<<26,3<<28,1<<30][D]:j,0),R=i*Math.max(1,...g)*(o===1?Math.sqrt(3):o===2||o===3?Math.SQRT2:1),S=t.map((j,P)=>j-r[P]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:v,shape:o,scale:g,tube:k,mask:I,point:h,normal:z.map(j=>j/y),rotation:E.map(j=>j/A),complex:o!==0||g.some(j=>j!==1),from:r,to:t,delta:S,radius:R,brushRadius:i,level:s,strength:d,blend:b,carve:n.op==="carve",paint:rt(n)}}function be({from:n,delta:e},r,t,i){const a=[0,1];for(let s=0;s<3;s++){if(!e[s])continue;const d=(r[s]-n[s])/e[s],b=(t[s]-n[s])/e[s];d>0&&d<1&&a.push(d),b>0&&b<1&&a.push(b)}a.length>2&&a.sort((s,d)=>s-d);for(let s=1;s<a.length;s++){const d=(a[s-1]+a[s])/2;let b=0,v=0,o=0;for(let k=0;k<3;k++){const q=n[k]+d*e[k];if(q>=r[k]&&q<=t[k])continue;const E=n[k]-(q<r[k]?r[k]:t[k]);b+=e[k]**2,v+=e[k]*E,o+=E*E}const g=b?Math.max(a[s-1],Math.min(a[s],-v/b)):0;if((b*g+2*v)*g+o<=i*i)return!0}return!1}function He(n,e,r,t=0,i=0){const a=n.radius+i,s=[],d=[];let b=1;for(let o=0;o<3;o++)if(s[o]=Math.floor((Math.min(n.from[o],n.to[o])-a-t)/e),d[o]=Math.floor((Math.max(n.from[o],n.to[o])+a+t)/e),b*=d[o]-s[o]+1,s[o]<-32768||d[o]>32767||b>Se*8)return null;const v=[];for(let o=s[2];o<=d[2];o++)for(let g=s[1];g<=d[1];g++)for(let k=s[0];k<=d[0];k++){const q=[k*e-t,g*e-t,o*e-t],E=[q[0]+e+2*t,q[1]+e+2*t,q[2]+e+2*t];be(n,q,E,a)&&v.push({x:k,y:g,z:o,level:r,key:he(k,g,o,r)})}return v}function Bn(n,e,r=0){if(n.complex)return!1;const t=V(n.level),i=8*V(e.level),a=n.radius-t/32,s=n.carve?a-Math.sqrt(3)*t:Math.sqrt(Math.max(0,a*a-.75*t*t));return jn(n,e,i,s-r)}function zn(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||jn(n,e,8*V(e.level),n.radius))}function jn(n,e,r,t){if(t<=r/2)return!1;const[i,a,s]=n.delta,d=i*i+a*a+s*s||1;for(let b=0;b<8;b++){const v=(e.x+(b&1))*r-n.from[0],o=(e.y+(b>>1&1))*r-n.from[1],g=(e.z+(b>>2))*r-n.from[2],k=Math.max(0,Math.min(1,(v*i+o*a+g*s)/d));if((v-k*i)**2+(o-k*a)**2+(g-k*s)**2>=t*t)return!1}return!0}class ot{table=new Int32Array(Ue*4);entries=new Map;levels=new Uint32Array(qe+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const r=new Set;for(const t of e){r.add(t.slot);const i={...t};this.insert(i),this.setOwner(i,t.owner)}for(let t=Se-1;t>=0;t--)r.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const r=[];let t=0;for(let i=e.level;i<=qe;i++){if(i>e.level&&!this.levels[i])continue;const a=8*V(i),s=tt*V(i)+e.blend,d=e.delta.reduce((o,g)=>o*(1+(Math.abs(g)+2*(e.radius+s))/a),1);let b;if(i>e.level&&d>this.entries.size){b=[];for(const o of this.entries.values()){if(o.level!==i||o.buried)continue;const g=[o.x*a,o.y*a,o.z*a];be(e,g,g.map(k=>k+a),e.radius+s)&&b.push(o)}}else if(b=He(e,a,i,0,s),!b)return null;const v=[];for(const o of b){const g=this.entries.get(o.key);g?.buried&&i>e.level||(g?v.push(g):i===e.level&&(v.push(o),t++))}v.length&&r.push({level:i,bricks:v})}return this.entries.size+t<=Se?r:null}insert(e){const{x:r,y:t,z:i,level:a}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[a]++;let s=(Math.imul(r,73856093)^Math.imul(t,19349663)^Math.imul(i,83492791)^Math.imul(a,2654435761))&Ue-1;for(;this.table[s*4+3];)s=s+1&Ue-1;e.hash=s*4,this.markHash(e.hash),this.table.set([r,t,i,a<<28|e.slot+1],e.hash)}setOwner(e,r){this.revision++,e.owner=r,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|r<<14|e.slot+1}}const ee=Object.freeze({solid:!0}),Sn=Object.freeze({}),Ae=n=>8*V(n),Oe=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1});function Ie(n,e,r=0){const t=V(n.level),i=Ae(e.level),a=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,s=r+(!a&&(n.carve||n.blend)?t:t/32),d=a?n.blend:.5*n.blend+(n.blend||n.carve?.5*t:0),b=[e.x*i-s,e.y*i-s,e.z*i-s];return be(n,b,b.map(v=>v+i+2*s),n.radius+d)}function qn(n){if(n===ee)return 1;if(!n?.children)return 0;let e=0;for(const r of n.children)e+=qn(r);return e}function _e(n,e,r){if(n?.children)return n.children[r];if(!n?.add)return n;if(Ie(n.add,e))return Bn(n.add,e)?ee:n}function An(n,e){if(e.complex)return!1;const r=e.radius-n.radius-(n.blend?.5*V(n.level):0);return r<0?!1:n.from.every((t,i)=>t===e.from[i]&&n.to[i]===e.to[i])?!0:r>.001&&be(e,n.from,n.from,r-.001)&&be(e,n.to,n.to,r-.001)}function In(n,e){return e.carve&&n.level===e.level&&An(n,e)}function _n(n,e,r,t){if(!n&&r.carve||n===ee&&!r.carve||!Ie(r,e))return n;if(Bn(r,e))return r.carve?void 0:ee;const i=n?.add;if(!(i&&In(i,r))){if(e.level<t||n?.children){const a=[];for(let s=0;s<8;s++){const d=Oe(e,s);a.push(_n(_e(n,d,s),d,r,t))}return a.every(s=>!s)?void 0:a.every(s=>s===ee)?ee:{children:a}}return n?Sn:{add:r}}}function xn(n,e){const{x:r,y:t,z:i,level:a}=n,s=Ae(a),d=Math.max(0,Math.abs(e[0]-(r+.5)*s)-.5*s),b=Math.max(0,Math.abs(e[1]-(t+.5)*s)-.5*s),v=Math.max(0,Math.abs(e[2]-(i+.5)*s)-.5*s),o=Math.sqrt(d*d+b*b+v*v);let g=n.residentTarget;for(;g>0&&o>800*V(g);)g--;for(;g<n.authoredLevel&&o<500*V(g+1);)g++;return g}function en(n,{x:e,y:r,z:t,level:i}){let a=n.get(he(e>>i,r>>i,t>>i))?.node;for(let s=1;s<=i&&a;s++){const d={x:e>>i-s,y:r>>i-s,z:t>>i-s,level:s};a=_e(a,d,d.x&1|(d.y&1)<<1|(d.z&1)<<2)}return a}function at(n,e,r,t){let i=0;const a=new Set;function s(q,E,A,h){const z=he(q,E,A,h);if(a.has(z))return;const y=en(r,{x:q,y:E,z:A,level:h});!y||y===ee||(a.add(z),i=Math.max(i,h+1))}for(const{x:q,y:E,z:A,level:h,residentTarget:z}of n.values())for(let y=z-1;y>=0;y--){const C=h-y;s(q>>C,E>>C,A>>C,y)}const d=(q,E,A,h)=>a.has(he(q,E,A,h));function b(q,E,A,h,z,y,C){const I={x:h,y:z,z:y,level:C},R=en(r,I);if(!R||R===ee)return!1;for(let S=0;S<8;S++){if(h!==q&&(S&1)!==+(h<q)||z!==E&&(S>>1&1)!==+(z<E)||y!==A&&S>>2!==+(y<A))continue;const j=Oe(I,S);if(_e(R,j,S))return!0}return!1}const v=t&&t.splits.size===a.size&&[...a].every(q=>t.splits.has(q)),o=new Map,g=new Map;function k({x:q,y:E,z:A,level:h}){const z=he(q,E,A,h);if(v&&h===i&&t.finest.has(z)){const S=t.finest.get(z);return o.set(z,S),S}let y=0,C=0;if(e==null){let S=1;for(let j=A-1;j<=A+1;j++)for(let P=E-1;P<=E+1;P++)for(let D=q-1;D<=q+1;D++,S<<=1)h&&!d(D>>1,P>>1,j>>1,h-1)?y|=S:d(D,P,j,h)&&b(q,E,A,D,P,j,h)&&(C|=S)}const I=[];if(y)for(let S=1;S<=h;S++){const j=he(q>>S,E>>S,A>>S,h-S);if(g.has(j)){I.push(g.get(j));continue}let P=0,D=1;for(let le=-1;le<=1;le++)for(let X=-1;X<=1;X++)for(let N=-1;N<=1;N++,D<<=1)d((q>>S)+N,(E>>S)+X,(A>>S)+le,h-S)||(P|=D);g.set(j,P),I.push(P)}for(;I.length;){const S=(1<<I.length)-1;let j=8192;for(const[P,D]of[[q,1],[E,3],[A,9]])(P&S)===0&&(j|=j>>D),(P&S)===S&&(j|=j<<D);if(I.at(-1)&j)break;I.pop()}const R={coarse:y,fine:C,parents:I};return h===i&&o.set(z,R),R}return{split:d,masks:k,splits:a,finest:o}}function Cn(n,e){const r=n.delta,t=e.delta,i=n.from.map((A,h)=>A-e.from[h]),a=(A,h)=>A[0]*h[0]+A[1]*h[1]+A[2]*h[2],s=a(r,r),d=a(t,t),b=a(r,t),v=a(r,i),o=a(t,i),g=s*d-b*b,k=n.radius+e.radius+.5*Math.max(n.blend,e.blend),q=(A,h)=>(i[0]+A*r[0]-h*t[0])**2+(i[1]+A*r[1]-h*t[1])**2+(i[2]+A*r[2]-h*t[2])**2<=k*k,E=A=>Math.max(0,Math.min(1,A));if(g>0){const A=(b*o-d*v)/g,h=(s*o-b*v)/g;if(A>=0&&A<=1&&h>=0&&h<=1&&q(A,h))return!0}return q(0,E(o/(d||1)))||q(1,E((o+b)/(d||1)))||q(E(-v/(s||1)),0)||q(E((b-v)/(s||1)),1)}function En(n,e,r){return!n||n===e?e:e?n===ee||e===ee?ee:!n.children&&!e.children?Sn:{children:Array.from({length:8},(i,a)=>{const s=Oe(r,a);return En(_e(n,s,a),_e(e,s,a),s)})}:n}function Fn(n,e,r){return!n||!Ie(r,e)?!1:n.add?Cn(n.add,r):!n.children||n.children.some((t,i)=>Fn(t,Oe(e,i),r))}function lt(n,e,r){const t=n.singleAdd;if(e.coversFineStroke=!!(t&&t.level>e.level&&!t.complex&&An(t,e)),e.coversFineStroke&&n.requests.clear(),t&&e.carve&&(e.coversFineStroke||In(t,e)))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const i=e.level,a=V(i),s=r??0,d=r??Math.min(qe,i+1),b=He(e,Ae(s),s,a,e.blend+.5*a);if(!b)return!1;for(const v of b){const o=_n(n.roots.get(v.key)?.node,v,e,d);o?n.roots.set(v.key,{b:v,node:o}):n.roots.delete(v.key)}if(r==null&&i){const v=He(e,Ae(i),i,a,e.blend+.5*a);if(!v)return!1;for(const o of v)Ie(e,o)&&n.requests.set(o.key,{...o,authoredLevel:i,residentTarget:i,stamp:e.sequence})}if(n.requests.size){const v=new Set(b.map(o=>o.key));for(const[o,g]of n.requests){if(!v.has(he(g.x>>g.level,g.y>>g.level,g.z>>g.level)))continue;const k=en(n.roots,g);(!k||k===ee||zn(e,g))&&n.requests.delete(o)}}return n.levels|=1<<i,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function ct(n,e){const r=Ae(n.level);return((n.x+.5)*r-e[0])**2+((n.y+.5)*r-e[1])**2+((n.z+.5)*r-e[2])**2}class ut{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,r){this.capacity=e,this.fixed=r==null?null:r+pe,this.clear()}needsUpdate(e){for(const r of this.domains.values())for(const t of r.requests.values())if(xn(t,e)!==t.residentTarget)return!0;return!1}plan(e,r,t){const i=r?.pos??this.eye;if(!e){if(this.fixed!=null||!i||this.eye&&Math.abs(i[0]-this.eye[0])<40&&Math.abs(i[1]-this.eye[1])<40&&Math.abs(i[2]-this.eye[2])<40)return;if(!this.paged&&!this.needsUpdate(i)){this.eye=i;return}}const a=new Map(this.domains),s=new Set;let d=this.nextOwner;if(e){for(const I of t??[])I.owner&&s.add(I.owner);const h=He(e,Ae(0),0,V(e.level),e.blend+.5*V(e.level));if(!h)return null;if(this.fixed!=null)for(const I of a.keys())s.add(I);else for(const I of h)for(const R of this.rootOwners.get(I.key)??[]){if(s.has(R))continue;const S=a.get(R);(S.singleAdd?Cn(S.singleAdd,e):Fn(S.roots.get(I.key).node,I,e))&&s.add(R)}const z=s.size?Math.min(...s):d++,y=a.get(z),C={owner:z,levels:y?.levels??0,roots:new Map(y?.roots),requests:new Map(y?.requests),fresh:!y,singleAdd:s.size===1?y.singleAdd:null};for(const I of s){if(I===z)continue;const R=a.get(I);C.levels|=R.levels;for(const[S,{b:j,node:P}]of R.roots)C.roots.set(S,{b:j,node:En(C.roots.get(S)?.node,P,j)});for(const[S,j]of R.requests)(C.requests.get(S)?.residentTarget??-1)<j.residentTarget&&C.requests.set(S,j);a.delete(I)}if(e.sequence=this.sequence+1,e.owner=z,!lt(C,e,this.fixed))return null;e.levels=C.levels,a.set(z,C)}else for(const[h,z]of a){let y;for(const[C,I]of z.requests){const R=xn(I,i);R!==I.residentTarget&&(y??=new Map(z.requests),y.set(C,{...I,residentTarget:R}))}y&&a.set(h,{...z,requests:y})}const b=[...a.values()],v=e?.to??i;let o,g,k=0,q=0;const E=this.capacity;for(;;){o=[],g=0;for(const{owner:y,levels:C,requests:I,roots:R}of b){const S=a.get(y),j=!k&&this.cuts.get(S);if(j){g+=j.interior;for(const T of j.leaves)o.push(T);continue}const P=o.length,D=g,{split:le,masks:X,splits:N,finest:Re}=at(I,this.fixed,R,this.cuts.get(this.domains.get(y))),ye=(T,G)=>{if(!G)return;const{x:te,y:Ce,z:J,level:ce}=T;if(le(te,Ce,J,ce))for(let U=0;U<8;U++){const Q=Oe(T,U);ye(Q,_e(G,Q,U))}else if(G===ee)g++;else{G.children&&(g+=qn(G));const U=V(ce),Q=X(T),we=(2<<Q.parents.length)*U;o.push({...T,key:y+"/"+he(te,Ce,J,ce),pitch:U,owner:y,levels:C,...Q,changed:!!(e&&y===e.owner&&Ie(e,T,we+V(e.level)))})}};for(const{b:T,node:G}of R.values())ye(T,G);!k&&o.length<=E&&this.cuts.set(S,{splits:N,finest:Re,interior:g-D,leaves:o.slice(P).map(T=>T.changed?{...T,changed:!1}:T)})}if(this.fixed!=null){if(o.length>this.capacity)return null;break}if(o.length<=E)break;if(!k)for(const[y,C]of b.entries())b[y]={...C,requests:new Map(C.requests)},a.set(C.owner,b[y]);const h=[];for(const{requests:y}of b)for(const C of y.values())!C.residentTarget||e&&(C.stamp===e.sequence||Ie(e,C))||h.push({requests:y,b:C,dist:ct(C,v)});if(!h.length)return null;h.sort((y,C)=>C.dist-y.dist);const z=Math.min(h.length,Math.max(Math.ceil(h.length/8),o.length-E));for(let y=0;y<z;y++){const{requests:C,b:I}=h[y];C.set(I.key,{...I,residentTarget:I.residentTarget-1})}k+=z}const A=Array(qe+1).fill(0);for(const h of o)A[h.level]++;return{domains:a,joined:s,edited:e?.owner,nextOwner:d,sequence:e?.sequence??this.sequence,leaves:o,eye:e&&!this.coarsened&&!k?null:i,rings:A,interior:g,coarsened:this.coarsened+k,paged:q}}commit({leaves:e,joined:r,edited:t,...i}){if(t&&this.fixed==null){for(const a of r)for(const s of this.domains.get(a).roots.keys()){const d=this.rootOwners.get(s);d.delete(a),d.size||this.rootOwners.delete(s)}for(const a of i.domains.get(t).roots.keys())this.rootOwners.has(a)||this.rootOwners.set(a,new Set),this.rootOwners.get(a).add(t)}Object.assign(this,i)}}const ft=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,dt=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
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
  let finer = cfg.refExtent > 127.0 / (32.0 * scale);
  if (fresh && finer) {
    // The same two lanes captured these words above. Inherited samples
    // need no distance or paint writes until a later direct edit.
    if (lane < 2u) { pool[slot].coverage[g.x * 2u + lane] = 0u; }
    return;
  }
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
`,ht=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
const bias = 0.5 / 128.0;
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
  // At a hanging node, interpolation can turn air into a sliver of solid
  // and create a checkerboard face. Break near-zero ties toward the
  // original air sample. Aligned coarse corners already equal their raw value.
  if (result.d < 0.0 && result.d >= -bias && raw(batch,p,start).d >= 0.0) {
    result.d = 0.0;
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
  // Keep the isovalue fixed across seams and edits, even when a distant
  // stroke introduces a new authored level in the same domain.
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
`,H=512,ge=16,pt=10**3,nn=512,tn=512,Te=24576,Le=512,Tn=256,vt=24,gt=28,mt=new Ze,me=new WeakMap,fe=4,se=8,bt=16,kn=32,yt=64,$=128,wt=256,rn=3500,sn=[["params",Le*Tn,yt|se],["table",Ue*16,$|se],["pool",Se*ie,$|fe|se],["jobs",Te*16,$|se],["scratch",ge*17**3*8,$],["vertices",H*nn*vt,$|kn|fe|se],["appearance",H*nn*gt,$|kn|fe|se],["quads",H*tn*8,$],["draws",H*8,$|fe],["indices",H*tn*6*4,$|bt|fe],["merged",20,$|wt|se|fe],["cellIds",ge*pt*4,$],["rings",H*48,$|se],["history",rn*ie,$|fe|se],["filtered",Se*512,$|fe|se]],Ln=new Set([5,6,7,8,9,10,12]),xt=sn.reduce((n,[,e],r)=>n+(Ln.has(r)?e:0),0),kt=sn.reduce((n,[,e])=>n+e,0),Ye={brush:[0,1,2,3,13,14],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])Ye[n+"_interior"]=Ye[n];const Mt=[2197,2926,3269,3485,3701,3917,4133,4349];function Pn(n){const e=n?.backend,r=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&r?.createBuffer&&r.createShaderModule&&r.createComputePipeline&&r.createBindGroup&&r.createCommandEncoder&&r.queue?.writeBuffer&&r.queue.submit)}function On(n){const e=i=>n.createShaderModule({code:ft+`
`+i}),r=e(dt),t=e(`const vertexLimit = ${nn}u;
const quadLimit = ${tn}u;
`+ht);return Object.keys(Ye).map(i=>({label:"Clay V2 "+i,layout:"auto",compute:{module:i==="brush"?r:t,entryPoint:i}}))}const We=new WeakMap;function Ct(n){if(!Pn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(me.has(e))return Promise.resolve(!0);if(!We.has(e)){const r=Promise.resolve().then(async()=>{if(me.has(e))return!0;if(!e.createComputePipelineAsync)Rn(e);else{const t=await Promise.all(On(e).map(async i=>[i.compute.entryPoint,await e.createComputePipelineAsync(i)]));me.has(e)||me.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>We.delete(e));We.set(e,r)}return We.get(e)}function Rn(n){if(me.has(n))return me.get(n);const e=Object.fromEntries(On(n).map(r=>[r.compute.entryPoint,n.createComputePipeline(r)]));return me.set(n,e),e}function Bt(n,e,r){const t=new Mn,i=new yn(new Float32Array(18),6),a=new yn(new Float32Array(21),7),s=new Kn(new Uint32Array(3),1),d=new Jn(new Uint32Array(5),1),b=[[i,5],[a,6],[s,9],[d,10]];for(const[o,g]of b)n.get(o).buffer=e[g];t.setAttribute("position",new Fe(i,3,0)),t.setAttribute("normal",new Fe(i,3,3)),t.setAttribute("color",new Fe(a,3,0)),t.setAttribute("aRoughMetal",new Fe(a,2,3)),t.setAttribute("aFlatness",new Fe(a,2,5)),t.setIndex(s),t.setIndirect(d,0),t.boundingBox=new de,t.boundingSphere=new Qn,t.userData.hasFacetedVertices=!1;const v=new $n(t,r);return v.name="Clay V2 WebGPU surface",v.visible=v.frustumCulled=!1,v.raycast=()=>{},{mesh:v,release(){for(const[o]of b)n.get(o).buffer={destroy(){}};t.dispose();for(const[o]of b)n.delete?.(o)}}}function Et({renderer:n,material:e,group:r,baseVoxelSize:t=.006,displayLevel:i,maxPages:a=1/0}={}){if(a!==1/0&&(!Number.isSafeInteger(a)||a<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||i!=null&&(!Number.isInteger(i)||i<-pe||i>qe-pe))throw new RangeError("Invalid Clay V2 grid");const s=new ut(H,i),d=[],b=new Qe,v=new Qe,o=new Hn,g=new Ze,k=new de,q=new de,E=new Qe;let A=0;o.name="Clay V2",r?.add(o);const h=new ot,z=new Map,y=new Set,C=[],I=[],R=new Set,S=new Set;let j=!1;const P=new Uint32Array(Le*64),D=new Float32Array(P.buffer),le=new Int32Array(Te*4),X=[],N=[],Re=[],ye=new Ze,T={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(i??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let G,te,Ce,J,ce=!1,U=0,Q=0,we=0,xe=[],De=0,ke=null;function ve(f){return T.lastRefusal=f,T.refusals++,!1}function Ne(){if(ce||!e||!Pn(n))return!1;if(J)return G===n.backend.device;G=n.backend.device,te=et(G);const f=te.getStats();if(f.liveBytes+f.retiredBytes+kt>f.limitBytes)return!1;try{return Ce=Rn(G),on()?(J=d[0],!0):!1}catch(u){for(const p of N.splice(0))te.retire(p);return T.initializationError=u.message,!1}}function on(){const f=d.length,u=N.slice(),p=[];try{for(const[m,[F,O,l]]of sn.entries()){if(f&&!Ln.has(m))continue;const x="Clay V2 "+F+(f?"/"+f:""),B=te.allocate({label:x,size:O,usage:l});if(!B)throw new Error("Allocation refused");p.push(B),u[m]=B}const w={...Bt(n.backend,u,e),buffers:u,owned:p,groups:new Map,previous:[],ringInfo:new Uint32Array(H*12)};return f||N.push(...u),o.add(w.mesh),d.push(w),!0}catch(w){for(const m of p)te.retire(m);return T.initializationError=w.message,!1}}function an(...f){const{liveBytes:u,retiredBytes:p,limitBytes:w}=te.getStats(),m=Math.floor((w-u-p)/xt);s.capacity=H*Math.min(a,d.length+m);const F=s.plan(...f);for(;F&&F.leaves.length>d.length*H;)if(!on())return s.capacity=d.length*H,s.plan(...f);return F}Ne();function Ve(f,u=0,p){const w=Q++*64;return P.set([f,h.entries.size,u,p?.levels??0,p?.owner??0],w),D[w+5]=t,P[w+17]=Number(Me&&i==null),p&&(D.set([p.brushRadius,p.strength,...p.from,p.blend,...p.delta],w+6),D[w+35]=127/32*V(p.level),P[w+15]=p.paint,P.set([p.carve===2?2:p.op,p.shape,p.mask],w+16),D[w+19]=p.tube,D.set(p.rotation,w+20),D.set(p.scale,w+24),D.set(p.point,w+28),D.set(p.normal,w+32)),w*4}function Ge({x:f,y:u,z:p,slot:w},m=!1,F=0){const O=w|F<<16;le.set([f,u,p,m?~O:O],U++*4)}function Xe(f){s.commit(f),Ke=f.leaves;const u=f.edited&&!f.coarsened&&f.joined?.size<=1,p=new Set;for(const m of f.leaves)(!u||m.owner===f.edited)&&p.add(m.key);for(const[m,F]of z)u&&F.owner!==f.edited||p.has(m)||(z.delete(m),y.delete(F),C.push(F.globalSlot),T.recycledBlocks++);const w=J.mesh.geometry.boundingBox.makeEmpty();for(const m of f.leaves){const{x:F,y:O,z:l,pitch:x,coarse:B,fine:M}=m;let c=z.get(m.key);if(!c){const oe=new de,ae=C.pop()??z.size;c={...m,globalSlot:ae,page:d[Math.floor(ae/H)],slot:ae%H,box:oe},z.set(m.key,c),y.add(c)}if(c.parents===m.parents&&!m.changed&&!y.has(c)&&c.levels===m.levels){w.union(c.box);continue}const _=1<<m.parents.length,L=x*t;c.box.min.set(F*8-_,O*8-_,l*8-_).multiplyScalar(L),c.box.max.set(F*8+8+_,O*8+8+_,l*8+8+_).multiplyScalar(L),w.union(c.box),(m.changed||c.coarse!==B||c.fine!==M||m.parents.length!==c.parents.length||m.parents.some((oe,ae)=>oe!==c.parents[ae]))&&y.add(c),c.levels=m.levels,c.parents=m.parents;const{ringInfo:W}=c.page,Y=H*4+c.slot*8;m.parents.some((oe,ae)=>W[Y+ae]!==oe>>>0)&&(W.set(m.parents,Y),c.page.parentLo=Math.min(c.page.parentLo??H,c.slot),c.page.parentHi=Math.max(c.page.parentHi??0,c.slot+1)),c.coarse=B,c.fine=M;const K=m.level|m.parents.length<<9,ne=m.owner<<8|m.levels,ue=4*c.slot;(W[ue]!==B||W[ue+1]!==M||W[ue+2]!==K||W[ue+3]!==ne)&&(W.set([B,M,K,ne],ue),c.page.ringLo=Math.min(c.page.ringLo??H,c.slot),c.page.ringHi=Math.max(c.page.ringHi??0,c.slot+1))}for(const{mesh:m}of d)m.geometry.boundingBox.copy(w),w.getBoundingSphere(m.geometry.boundingSphere),m.geometry.userData.hasFacetedVertices=J.mesh.geometry.userData.hasFacetedVertices;T.displayVoxelSize=V(Math.max(0,f.rings.findLastIndex(m=>m)))*t}let Me=!1,Ke=[],Be=0,Z=null;const re=[],ze=[],Je=Array.from({length:rn},(f,u)=>u);function ln(){const{domains:f,nextOwner:u,sequence:p,eye:w,rings:m,interior:F,coarsened:O,paged:l}=s;return{resolveFaces:Me,domains:f,nextOwner:u,sequence:p,eye:w,rings:m,interior:F,coarsened:O,paged:l,leaves:Ke,bricks:Array.from(h.entries.values(),x=>({...x})),bounds:k.clone(),faceted:J.mesh.geometry.userData.hasFacetedVertices,pitch:T.authoredVoxelSize}}function Ee(f){for(const u of f.slots.values())Je.push(u)}function cn(){Be++}function un(){return!Be||--Be||!Z?!1:(re.push(Z),Z=null,!0)}function fn(f){const u=new Set(f.flatMap(w=>w.bricks));let p=Z?.slots.size??0;for(const w of u)Z?.slots.has(w.slot)||p++;if(p>rn)return ve("history capacity");if(!Z){for(const w of ze.splice(0))Ee(w);re.length>=32&&Ee(re.shift()),Z={state:ln(),slots:new Map}}for(;Je.length<p-Z.slots.size;)Ee(re.shift());return!0}function dn(f){const u=R.has(f);if(R.add(f),Z.slots.has(f))return 0;const p=Je.pop();return Z.slots.set(f,p),u||S.has(p)?(S.add(p),p+1):(I.push(f,p),0)}function hn(f,u){if(Be||!f.length)return!1;(X.length||y.size)&&vn();const p=f.pop(),{bricks:w,bounds:m,faceted:F,pitch:O,...l}=p.state;p.state=ln();const x=G.createCommandEncoder();for(const[B,M]of p.slots){const c=B*ie,_=M*ie;x.copyBufferToBuffer(N[2],c,N[14],0,ie),x.copyBufferToBuffer(N[13],_,N[2],c,ie),x.copyBufferToBuffer(N[14],0,N[13],_,ie)}G.queue.submit([x.finish()]),u.push(p),h.restore(w),k.copy(m),T.authoredVoxelSize=O,J.mesh.geometry.userData.hasFacetedVertices=F,s.clear();for(const[B,M]of l.domains)for(const c of M.roots.keys())s.rootOwners.has(c)||s.rootOwners.set(c,new Set),s.rootOwners.get(c).add(B);Me=l.resolveFaces,Xe(l);for(const B of z.values())y.add(B);if(!z.size){xe=[];for(const B of d)B.previous=[],B.mesh.visible=!1,G.queue.writeBuffer(B.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function Dn(f){const u=!Be;u&&cn();try{return Nn(f)}finally{u&&un()}}function Nn(f){if(!Ne())return ve("unavailable");const u=st(f,t);if(!u)return ve("invalid segment");if(u.carve&&!z.size)return!1;if(u.op>=3){if(u.op===3&&!u.mask)return!1;const l=new Map;for(const c of h.entries.values()){if(c.buried)continue;const{x:_,y:L,z:W,level:Y,owner:K}=c,ne=8*V(Y),ue=[_*ne,L*ne,W*ne];if(!be(u,ue,ue.map(ae=>ae+ne),u.radius))continue;const oe=K*8+Y;l.has(oe)||l.set(oe,{owner:K,level:Y,bricks:[]}),l.get(oe).bricks.push(c)}const x=[...l.values()],B=x.reduce((c,_)=>c+_.bricks.length,0);if(!B)return!1;if(U+B+2*z.size>Te||Q+x.length+Math.ceil(z.size/ge)+3*d.length-1>Le)return ve("command capacity");if(!fn(x))return!1;ke??=De;for(const{owner:c,level:_,bricks:L}of x){const W=U;for(const K of L)Ge(K,!1,dn(K.slot));const Y=s.domains.get(c).levels&(2<<_)-1;X.push(["brush",Ve(W,_,{...u,owner:c,levels:Y}),8,L.length])}if(u.op===7&&X.push(c=>{for(const{bricks:_}of x)for(const{slot:L}of _)c.copyBufferToBuffer(N[14],L*512,N[2],L*ie,512)}),u.op===3&&u.mask&3<<28&&(u.paint>>>28&3)===2)for(const c of d)c.mesh.geometry.userData.hasFacetedVertices=!0;if(u.op===4||u.op===6){const c=V(u.level)*t*1.5;k.expandByScalar(c).intersect(J.mesh.geometry.boundingBox)}const M=new Map;for(const{owner:c,level:_}of x)M.set(c,Math.max(M.get(c)??0,V(_)));if(u.op!==3){const c=new Map(s.domains);for(const _ of M.keys()){const L=c.get(_);L.singleAdd&&c.set(_,{...L,singleAdd:null})}s.domains=c}for(const c of z.values()){const _=M.get(c.owner);if(!_)continue;const L=8*c.pitch,W=(2<<c.parents.length)*c.pitch+_,Y=[c.x*L-W,c.y*L-W,c.z*L-W];be(u,Y,Y.map(K=>K+L+2*W),u.radius)&&y.add(c)}return!0}const p=h.plan(u);if(!p)return ve("authored capacity");const w=an(u,null,p[0]?.bricks);if(!w)return ve("display capacity");const m=new Set;for(const l of p)l.level>u.level&&(l.bricks=l.bricks.filter(x=>w.joined.has(x.owner)?(zn(u,x)&&m.add(x),!0):!1));if(w.joined.size>1){const l=new Map;for(const x of h.entries.values()){if(x.buried||m.has(x)||!w.joined.has(x.owner))continue;const B=x.level,M=u.levels&~s.domains.get(x.owner).levels&(1<<B)-1;if(!M)continue;const c=B<<8|M;l.has(c)||l.set(c,{level:B,parents:M,bricks:[]}),l.get(c).bricks.push(x)}p.unshift(...[...l.values()].sort((x,B)=>x.level-B.level))}const F=w.leaves.length,O=p.reduce((l,x)=>l+x.bricks.length,0);if(U+O+2*F>Te||Q+p.length+Math.ceil(F/ge)+3*d.length-1>Le)return ve("command capacity");if(!O||!fn(p))return!1;if(!Me&&(u.complex||u.carve)){Me=!0;for(const l of z.values())y.add(l)}if(w.joined.size>1){for(const l of h.entries.values())w.joined.has(l.owner)&&h.setOwner(l,u.owner);for(let l=4;l<Q*64;l+=64)w.joined.has(P[l])&&(P[l]=u.owner);we=0}ke??=De;for(const{level:l,bricks:x,parents:B}of p){if(!x.length)continue;const M=U;for(const _ of x){const L=_.slot===void 0;L&&(h.insert(_),h.setOwner(_,u.owner)),_.buried=m.has(_),Ge(_,L||_.buried,dn(_.slot))}const c=B?{...u,carve:2,levels:B}:u;X.push(["brush",Ve(M,l,c),8,x.length])}return T.authoredVoxelSize=V(u.level)*t,(u.paint>>>28&3)===2&&(J.mesh.geometry.userData.hasFacetedVertices=!0),Xe(w),z.size?u.carve?k.intersect(J.mesh.geometry.boundingBox):(q.makeEmpty().expandByPoint(E.fromArray(u.from)).expandByPoint(E.fromArray(u.to)).expandByScalar(u.radius+1.5*V(u.level)),q.min.multiplyScalar(t),q.max.multiplyScalar(t),k.union(q)):k.makeEmpty(),!0}function Vn(f,u){o.updateWorldMatrix(!0,!0,!0),T.visibilityFallback=null;const p=f?.cameras?.[0]??f;g.equals(o.matrixWorld)?A&&A--:(g.copy(o.matrixWorld),A=12);const w=!u&&!A&&i==null;if(p?.matrixWorld&&w){f.cameras?.length||p.updateWorldMatrix?.(!0,!1),b.setFromMatrixPosition(p.matrixWorld);const B=f.cameras?.[1]?.matrixWorld;if(B&&b.lerp(v.setFromMatrixPosition(B),.5),o.worldToLocal(b).divideScalar(t),Number.isFinite(b.lengthSq())&&o.matrixWorld.determinant()!==0){const M=an(null,{pos:b.toArray()});M&&U+2*M.leaves.length<=Te&&Q+Math.ceil(M.leaves.length/ge)+3*d.length-1<=Le&&Xe(M)}}const m=[...z.values()];if(!f)return m;function F(B){return T.visibilityFallback=B,m}const O=f.isArrayCamera||f.cameras?.length>0,l=O?f.cameras:[f];if(!l?.length)return F("waiting for eyes");for(let B=0;B<l.length;B++){const M=l[B];O||M.updateWorldMatrix?.(!0,!1);const c=M?.projectionMatrix,_=M?.matrixWorldInverse,L=M?.coordinateSystem??f.coordinateSystem??bn;if(!c?.isMatrix4||!_?.isMatrix4||c.equals(mt)||L!==bn&&L!==Yn)return F("invalid eye");ye.multiplyMatrices(c,_).multiply(o.matrixWorld);const W=ye.determinant();if(!Number.isFinite(W)||W===0)return F("invalid transform");const Y=Re[B]??=new Xn;if(Y.setFromProjectionMatrix(ye,L,M.reversedDepth??f.reversedDepth),Y.planes.some(K=>!Number.isFinite(K.constant+K.normal.lengthSq())))return F("invalid frustum")}const x=m.filter(B=>l.some((M,c)=>Re[c].intersectsBox(B.box)));if(u&&O&&x.length&&x.length<m.length){const B=new Set(x.map(M=>M.owner));return m.filter(M=>B.has(M.owner))}return O&&!x.length?F("stereo all-miss"):x}function pn(f,u,p,w,m,{buffers:F,groups:O}=J){const l=Ce[u];let x=O.get(l);x||O.set(l,x=new Map),x.has(p)||x.set(p,G.createBindGroup({layout:l.getBindGroupLayout(0),entries:Ye[u].map(B=>({binding:B,resource:B===0?{buffer:F[0],offset:p,size:Tn}:{buffer:F[B]}}))})),f.setPipeline(l),f.setBindGroup(0,x.get(p)),w&&f.dispatchWorkgroups(w,m,1)}function Gn(){if(!Ne())return!1;if(j)return!0;const f=G.createCommandEncoder(),u=f.beginComputePass();G.queue.writeBuffer(N[0],0,new Uint32Array(2)),z.size||G.queue.writeBuffer(N[10],0,new Uint32Array([0,1,0,0,0]));for(const p of["brush","resample_interior","dual_interior","edges_interior","compact"])pn(u,p,0,p==="brush"?1:0,1);return u.end(),G.queue.submit([f.finish()]),j=!0,!0}function vn(f,{strokeActive:u=!1}={}){if(De++,!z.size&&!X.length||!Ne())return!1;const p=performance.now(),w=Vn(f,u);if(!X.length&&!y.size&&xe.length===w.length&&w.every((l,x)=>xe[x]===l))return!1;T.lastBrushBricks=U,T.lastDisplayBlocks=y.size;const m=G.queue;for(const l of d)l.shown=[],l.pending=[];for(const l of y)l.page.pending.push(l);y.clear();for(const l of w)l.page.shown.push(l);for(const l of d){const x=l.shown;if(!l.pending.length&&x.length===l.previous.length&&x.every((M,c)=>M===l.previous[c]))continue;const B=[[],[]];for(const M of l.pending)B[+!!l.ringInfo[M.slot*4]].push(M);if(l.ringHi){const M=l.ringLo*4;m.writeBuffer(l.buffers[12],M*4,l.ringInfo,M,l.ringHi*4-M),l.ringLo=H,l.ringHi=0}if(l.parentHi){const M=H*4+l.parentLo*8;m.writeBuffer(l.buffers[12],M*4,l.ringInfo,M,(l.parentHi-l.parentLo)*8),l.parentLo=H,l.parentHi=0}for(const[M,c]of B.entries()){const _=M?"":"_interior";for(let L=0;L<c.length;L+=ge){const W=Ve(U),Y=Math.min(ge,c.length-L);let K=0;for(let ne=L;ne<L+Y;ne++)Ge(c[ne]),M&&(K=Math.max(K,l.ringInfo[c[ne].slot*4+2]>>>9));X.push(["resample"+_,W,Math.ceil(Mt[K]/64),Y,l],["dual"+_,W,16,Y,l],["edges"+_,W,12,Y,l])}}if(m.writeBuffer(l.buffers[10],0,new Uint32Array([0,1,0,0,0])),x.length){const M=Ve(U);for(const c of x)Ge(c);X.push(["compact",M,x.length,1,l])}l.previous=x,l.mesh.visible=x.length>0}if(we!==h.revision){const{dirtyMin:l,dirtyMax:x}=h;x>l&&m.writeBuffer(N[1],l*4,h.table,l,x-l),h.dirtyMin=h.table.length,h.dirtyMax=0,we=h.revision}Q&&m.writeBuffer(N[0],0,P,0,Q*64),U&&m.writeBuffer(N[3],0,le,0,U*4);const F=G.createCommandEncoder();if(F.copyBufferToBuffer)for(let l=0;l<I.length;l+=2)F.copyBufferToBuffer(N[2],I[l]*ie,N[13],I[l+1]*ie,ie);let O;for(const l of X)if(typeof l=="function"){if(!F.copyBufferToBuffer)continue;O?.end(),O=null,l(F)}else O??=F.beginComputePass(),pn(O,...l);return O?.end(),m.submit([F.finish()]),ke!==null&&(T.triggerToSubmitFrames=De-ke),ke=null,xe=w,R.clear(),S.clear(),U=Q=I.length=X.length=0,T.lastComputeCpuMs=performance.now()-p,!0}function gn(){for(const f of[...re,...ze])Ee(f);Z&&Ee(Z),Z=null,Me=!1,Ke=[],re.length=ze.length=Be=0,k.makeEmpty(),h.clear(),z.clear(),C.length=0,s.clear(),y.clear(),R.clear(),S.clear(),we=U=Q=I.length=X.length=0,ke=null,xe=[],T.visibilityFallback=null;for(const f of d){f.previous=f.pending=f.shown=[];const{mesh:u}=f;u.visible=!1,u.geometry.boundingBox.makeEmpty(),u.geometry.boundingSphere.makeEmpty(),u.geometry.userData.hasFacetedVertices=!1}}function Wn(){if(ce||(ce=!0,gn(),o.removeFromParent(),!J))return;const f=G.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const u of d.splice(0)){u.mesh.removeFromParent(),f.then(u.release,u.release);for(const p of u.owned)te.retire(p,f);u.groups.clear()}N.length=0,J=null}function mn(){const f=te?.getStats(),u=t*V(Math.max(0,h.levels.findLastIndex(w=>w))),p=t*V(Math.max(0,h.levels.findIndex(w=>w)));return{...T,canUndo:!!re.length,canRedo:!!ze.length,historyDepth:re.length,tableRevision:h.revision,displayPages:d.length,displayCapacity:d.length*H,...h.getStats(),voxelSize:p,minVoxelSize:u,chunks:h.entries.size,meshChunks:z.size,triangles:z.size?null:0,meshBackend:"gpu",activeBricks:h.entries.size,displayBlocks:z.size,interiorBlocks:s.interior,coarsenedRequests:s.coarsened,pagedBlocks:s.paged,displayRings:s.rings.slice(),ringBias:0,pendingDisplayBlocks:y.size,visibleBlocks:xe.length,gpuPeakBytes:f?.peakBytes??0,gpuLiveBytes:f?.liveBytes??0,gpuRetiredBytes:f?.retiredBytes??0,ready:!!J&&!ce}}function Un(f=new de){return f.copy(k)}return{beginStroke:cn,endStroke:un,undo:()=>hn(re,ze),redo:()=>hn(ze,re),applyStrokeSegment:Dn,warmupGpu:Gn,flushCompute:vn,getBounds:Un,getMeshGroup:()=>o,clear:gn,dispose:Wn,getStats:mn,getTelemetry:mn}}function Ft(n,e){const r=new de,t=new Mn;t.boundingBox=new de;const i={visible:!0,geometry:t},a=new Map,s=new Map([["v2",i]]);function d(v=new de){return Zn(n,v),e.v2Engine?v.union(e.v2Engine.getBounds(r)):v}function b(){const v=n.getStats(),o=e.v2Engine?.getStats();if(!o)return v;const g={canUndo:o.canUndo,canRedo:o.canRedo};return o.meshChunks?{...v,...g,chunks:v.chunks+o.chunks,meshChunks:v.meshChunks+o.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:v.chunks?Math.max(v.voxelSize,o.voxelSize):o.voxelSize,minVoxelSize:v.chunks?Math.min(v.minVoxelSize,o.minVoxelSize):o.minVoxelSize}:{...v,...g}}return new Proxy(n,{set:(v,o,g)=>Reflect.set(v,o,g),get(v,o){if(o==="getStats")return b;if(o==="getBounds")return d;if((o==="meshBackend"||o==="chunkMeshes"||o==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(r).isEmpty())return o==="meshBackend"?"v2":o==="hasInstalledSurface"?!0:(v.meshBackend==="cpu"?t.boundingBox.copy(r):d(t.boundingBox),v.chunkMeshes.size?new Map(v.chunkMeshes).set("v2",i):s);const g=v[o];return typeof g!="function"?g:(a.has(g)||a.set(g,g.bind(v)),a.get(g))}})}export{gt as APPEARANCE_BYTES,kt as ARENA_BYTES,ot as AuthoredPool,wn as LIMIT_BYTES,H as PAGE_BLOCKS,xt as PAGE_BYTES,tn as SLOT_QUADS,nn as SLOT_VERTICES,nt as V2Allocator,vt as VERTEX_BYTES,it as brushLevel,Et as createClayV2Engine,Ft as createV2LayerView,Pn as isWebGPUReady,Ct as prewarmClayV2Pipelines};
