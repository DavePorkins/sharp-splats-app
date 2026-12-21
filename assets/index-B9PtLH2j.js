import{G as Qn,e as nn,g as ve,B as Sn,V as Qe,W as wn,d_ as $n,dt as Zn,a3 as kn,a as et,e4 as nt,a4 as Te,a1 as tt,d as it}from"./OrbitControls-D6f_Si5i.js";import{v as rt}from"./main-DtgD-ufl.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-BXA7TvuQ.js";import"./i18n-tpaz98V8.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";const Mn=224*1024*1024,$e=new WeakMap;function st(n){return $e.has(n)||$e.set(n,new ot(n)),$e.get(n)}class ot{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:i}=e,t=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||t>Mn)return null;let r;try{r=this.device.createBuffer(e)}catch{return null}return r?(this.#t.set(r,i),this.#e+=i,this.#i=Math.max(t,this.#i),r):null}retire(e,i){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const r=()=>{e.destroy(),this.#n-=t};if(!i)r();else return i.then(r,r)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:Mn}}}const qe=8192,le=656*4,He=qe*2,ge=4,Ae=7,at=127/32,V=n=>16/(1<<n);function lt(n,e,i=0,t=1){const r=Number.isFinite(t)&&t>1?Math.min(4,t):1,a=n/r;let s=a>=96*e?-4:a>=48*e?-3:a>=24*e?-2:a>=12*e?-1:3;if(r>1)for(;s>-ge&&e*V(s+ge)<n/26;)s--;return Math.max(-ge,Math.min(i,s)||0)}function ue(n,e,i,t=0){return n+32768+65536*(e+32768+65536*(i+32768+65536*t))}const Pe=n=>Math.max(0,Math.min(1,n)),Se=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function ut(n){const e=n.color??[123,196,247],i=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(i[0],i[1],i[2])<=1&&typeof e!="number"?255:1,r=a=>Math.round(Pe(i[a]*t/255)*255);return(r(0)|r(1)<<8|r(2)<<16|Math.round(3*Pe(n.roughness??.65))<<24|Math.round(3*Pe(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function ct(n,e){if(!n)return null;const i=Se(n.from??n.to).map(_=>_/e),t=Se(n.to??n.from).map(_=>_/e),r=n.radius/e,a=n.detailLevel??0;if(!Number.isInteger(a)||a<-ge||a>3)return null;const s=ge+lt(n.radius,e,a,n.detailDensity),d=Pe(n.strength??1),b=Pe(n.blend??0)*r;if(![...i,...t,r,d,b].every(Number.isFinite)||!(r>0&&d>0)||!Number.isInteger(s)||s<0||s>Ae)return null;const v=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),o=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),h=Se(n.shapeScale??[1,1,1]),w=n.torusTubeRatio??.35,L=n.quaternion??[0,0,0,1],W=[...Se(L),L.w??L[3]],k=Math.hypot(...W),f=Se(n.plane?.point??(v===6?null:[0,0,0])).map(_=>_/e),y=Se(n.plane?.normal??(v===6?null:[0,1,0])),m=Math.hypot(...y);if(v<0||v===2||o<0||!h.every(_=>Number.isFinite(_)&&_>0)||!Number.isFinite(w)||w<=.05||w>.95||![k,m,...f].every(Number.isFinite)||!k||!m)return null;const S=n.channels??{},B=["color","roughness","metallic","flatness","glass"].reduce((_,R,J)=>S[R]??J!==4?_|[16777215,3<<24,3<<26,3<<28,1<<30][J]:_,0),F=r*Math.max(1,...h)*(o===1?Math.sqrt(3):o===2||o===3?Math.SQRT2:1),E=t.map((_,R)=>_-i[R]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:v,shape:o,scale:h,tube:w,mask:B,point:f,normal:y.map(_=>_/m),rotation:W.map(_=>_/k),complex:o!==0||h.some(_=>_!==1),from:i,to:t,delta:E,radius:F,brushRadius:r,level:s,strength:d,blend:b,carve:n.op==="carve",paint:ut(n)}}function me({from:n,delta:e},i,t,r){const a=[0,1];for(let s=0;s<3;s++){if(!e[s])continue;const d=(i[s]-n[s])/e[s],b=(t[s]-n[s])/e[s];d>0&&d<1&&a.push(d),b>0&&b<1&&a.push(b)}a.length>2&&a.sort((s,d)=>s-d);for(let s=1;s<a.length;s++){const d=(a[s-1]+a[s])/2;let b=0,v=0,o=0;for(let w=0;w<3;w++){const L=n[w]+d*e[w];if(L>=i[w]&&L<=t[w])continue;const W=n[w]-(L<i[w]?i[w]:t[w]);b+=e[w]**2,v+=e[w]*W,o+=W*W}const h=b?Math.max(a[s-1],Math.min(a[s],-v/b)):0;if((b*h+2*v)*h+o<=r*r)return!0}return!1}function Ye(n,e,i,t=0,r=0){const a=n.radius+r,s=[],d=[];let b=1;for(let o=0;o<3;o++)if(s[o]=Math.floor((Math.min(n.from[o],n.to[o])-a-t)/e),d[o]=Math.floor((Math.max(n.from[o],n.to[o])+a+t)/e),b*=d[o]-s[o]+1,s[o]<-32768||d[o]>32767||b>qe*8)return null;const v=[];for(let o=s[2];o<=d[2];o++)for(let h=s[1];h<=d[1];h++)for(let w=s[0];w<=d[0];w++){const L=[w*e-t,h*e-t,o*e-t],W=[L[0]+e+2*t,L[1]+e+2*t,L[2]+e+2*t];me(n,L,W,a)&&v.push({x:w,y:h,z:o,level:i,key:ue(w,h,o,i)})}return v}function qn(n,e,i=0){if(n.complex)return!1;const t=V(n.level),r=8*V(e.level),a=n.radius-t/32,s=n.carve?a-Math.sqrt(3)*t:Math.sqrt(Math.max(0,a*a-.75*t*t));return _n(n,e,r,s-i)}function An(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||_n(n,e,8*V(e.level),n.radius))}function _n(n,e,i,t){if(t<=i/2)return!1;const[r,a,s]=n.delta,d=r*r+a*a+s*s||1;for(let b=0;b<8;b++){const v=(e.x+(b&1))*i-n.from[0],o=(e.y+(b>>1&1))*i-n.from[1],h=(e.z+(b>>2))*i-n.from[2],w=Math.max(0,Math.min(1,(v*r+o*a+h*s)/d));if((v-w*r)**2+(o-w*a)**2+(h-w*s)**2>=t*t)return!1}return!0}class ft{table=new Int32Array(He*4);entries=new Map;levels=new Uint32Array(Ae+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const i=new Set;for(const t of e){i.add(t.slot);const r={...t};this.insert(r),this.setOwner(r,t.owner)}for(let t=qe-1;t>=0;t--)i.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const i=[];let t=0;for(let r=e.level;r<=Ae;r++){if(r>e.level&&!this.levels[r])continue;const a=8*V(r),s=at*V(r)+e.blend,d=e.delta.reduce((o,h)=>o*(1+(Math.abs(h)+2*(e.radius+s))/a),1);let b;if(r>e.level&&d>this.entries.size){b=[];for(const o of this.entries.values()){if(o.level!==r||o.buried)continue;const h=[o.x*a,o.y*a,o.z*a];me(e,h,h.map(w=>w+a),e.radius+s)&&b.push(o)}}else if(b=Ye(e,a,r,0,s),!b)return null;const v=[];for(const o of b){const h=this.entries.get(o.key);h?.buried&&r>e.level||(h?v.push(h):r===e.level&&(v.push(o),t++))}v.length&&i.push({level:r,bricks:v})}return this.entries.size+t<=qe?i:null}insert(e){const{x:i,y:t,z:r,level:a}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[a]++;let s=(Math.imul(i,73856093)^Math.imul(t,19349663)^Math.imul(r,83492791)^Math.imul(a,2654435761))&He-1;for(;this.table[s*4+3];)s=s+1&He-1;e.hash=s*4,this.markHash(e.hash),this.table.set([i,t,r,a<<28|e.slot+1],e.hash)}setOwner(e,i){this.revision++,e.owner=i,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|i<<14|e.slot+1}}const ne=Object.freeze({solid:!0}),an=Object.freeze({}),_e=n=>8*V(n),De=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),tn=[1,3,9].map(n=>{let e=0;for(let i=0;i<27;i++)Math.floor(i/n)%3===0&&(e|=1<<i);return e});tn.push(...tn.map((n,e)=>n<<[2,6,18][e]));function Ie(n,e,i=0,t){const r=V(n.level),a=_e(e.level),s=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,d=i+(!s&&(n.carve||n.blend)?r:r/32),b=s?n.blend:.5*n.blend+(n.blend||n.carve?.5*r:0);if(!n.delta[1]&&!n.delta[2]){const[o,h,w]=n.from,L=o+n.delta[0],W=Math.max(0,e.x*a-d-(t?.[0]??0)-Math.max(o,L),Math.min(o,L)-((e.x+1)*a+d+(t?.[3]??0))),k=Math.max(0,e.y*a-d-(t?.[1]??0)-h,h-((e.y+1)*a+d+(t?.[4]??0))),f=Math.max(0,e.z*a-d-(t?.[2]??0)-w,w-((e.z+1)*a+d+(t?.[5]??0)));return W*W+k*k+f*f<=(n.radius+b)**2}if(t){const o=[e.x,e.y,e.z];return me(n,o.map((h,w)=>h*a-d-t[w]),o.map((h,w)=>(h+1)*a+d+t[w+3]),n.radius+b)}const v=[e.x*a-d,e.y*a-d,e.z*a-d];return me(n,v,v.map(o=>o+a+2*d),n.radius+b)}function In(n){if(n===ne)return 1;if(!n?.children)return 0;let e=0;for(const i of n.children)e+=In(i);return e}function jn(n){const{node:e}=n;if(e===ne||e===an)return 255;let i=0;for(let t=0;t<8;t++)(e.children?e.children[t]:we(e,De(n,t),t))&&(i|=1<<t);return i}function we(n,e,i){if(n?.children)return n.children[i];if(!n?.add)return n;if(Ie(n.add,e))return qn(n.add,e)?ne:n}function Dn(n,e){if(e.complex)return!1;const i=e.radius-n.radius-(n.blend?.5*V(n.level):0);return i<0?!1:n.from.every((t,r)=>t===e.from[r]&&n.to[r]===e.to[r])?!0:i>.001&&me(e,n.from,n.from,i-.001)&&me(e,n.to,n.to,i-.001)}function Cn(n,e){return e.carve&&n.level===e.level&&Dn(n,e)}function En(n,e,i,t){if(!n&&i.carve||n===ne&&!i.carve||!Ie(i,e))return n;if(qn(i,e))return i.carve?void 0:ne;const r=n?.add;if(!(r&&Cn(r,i))){if(e.level<t||n?.children){const a=[];for(let s=0;s<8;s++){const d=De(e,s);a.push(En(we(n,d,s),d,i,t))}return a.every(s=>!s)?void 0:a.every(s=>s===ne)?ne:{children:a}}return n?an:{add:i}}}function zn(n,e){const{x:i,y:t,z:r,level:a}=n,s=_e(a),d=Math.max(0,Math.abs(e[0]-(i+.5)*s)-.5*s),b=Math.max(0,Math.abs(e[1]-(t+.5)*s)-.5*s),v=Math.max(0,Math.abs(e[2]-(r+.5)*s)-.5*s),o=Math.sqrt(d*d+b*b+v*v);let h=n.residentTarget;for(;h>0&&o>800*V(h);)h--;for(;h<n.authoredLevel&&o<500*V(h+1);)h++;return h}function Tn(n,{x:e,y:i,z:t,level:r}){let a=n.get(ue(e>>r,i>>r,t>>r))?.node;for(let s=1;s<=r&&a;s++){const d={x:e>>r-s,y:i>>r-s,z:t>>r-s,level:s};a=we(a,d,d.x&1|(d.y&1)<<1|(d.z&1)<<2)}return a}function dt(n,e,i,t){const r=new Map;function a(k,f,y,m){const S=ue(k,f,y,m);if(r.has(S))return;const B=Tn(i,{x:k,y:f,z:y,level:m});!B||B===ne||r.set(S,{x:k,y:f,z:y,level:m,node:B})}for(const{x:k,y:f,z:y,level:m,residentTarget:S}of n.values())for(let B=S-1;B>=0;B--){const F=m-B;a(k>>F,f>>F,y>>F,B)}const s=(k,f,y,m)=>r.has(ue(k,f,y,m));function d(k,f,y,m,S,B,F){const E=r.get(ue(m,S,B,F)),{node:_}=E;if(!_||_===ne)return!1;for(let R=0;R<8;R++)if(!(m!==k&&(R&1)!==+(m<k)||S!==f&&(R>>1&1)!==+(S<f)||B!==y&&R>>2!==+(B<y))&&(_.children?_.children[R]:we(_,De(E,R),R)))return!0;return!1}const b=new Set,v=new Set;function o({x:k,y:f,z:y,level:m},S){const B=ue(k,f,y,m);for(let F=-1;F<=1;F++)for(let E=-1;E<=1;E++)for(let _=-1;_<=1;_++)S.add(B+_+65536*E+4294967296*F)}if(t){for(const[k,f]of r){const y=t.nodes.get(k);y?y.node!==f.node&&jn(y)!==jn(f)&&o(f,v):o(f,b)}for(const[k,f]of t.nodes)r.has(k)||o(f,b)}function h(k,f,y,m,S){if(!t?.maskCache.has(k)||v.has(k))return!1;if(b.size){for(let B=0;B<=S;B++)if(b.has(ue(f>>B,y>>B,m>>B,S-B)))return!1}return!0}const w=new Map,L=new Map;function W({x:k,y:f,z:y,level:m}){const S=ue(k,f,y,m);if(h(S,k,f,y,m)){const P=t.maskCache.get(S);return w.set(S,P),P}let B=0,F=0;if(e==null){let P=1;for(let D=y-1;D<=y+1;D++)for(let A=f-1;A<=f+1;A++)for(let K=k-1;K<=k+1;K++,P<<=1)m&&!s(K>>1,A>>1,D>>1,m-1)?B|=P:s(K,A,D,m)&&d(k,f,y,K,A,D,m)&&(F|=P)}const E=[];if(B)for(let P=1;P<=m;P++){const D=ue(k>>P,f>>P,y>>P,m-P);if(L.has(D)){E.push(L.get(D));continue}let A=0,K=1;for(let Z=-1;Z<=1;Z++)for(let T=-1;T<=1;T++)for(let G=-1;G<=1;G++,K<<=1)s((k>>P)+G,(f>>P)+T,(y>>P)+Z,m-P)||(A|=K);L.set(D,A),E.push(A)}for(;E.length;){const P=(1<<E.length)-1;let D=8192;for(const[A,K]of[[k,1],[f,3],[y,9]])(A&P)===0&&(D|=D>>K),(A&P)===P&&(D|=D<<K);if(E.at(-1)&D)break;E.pop()}const _=V(m),R=Array(6).fill(2*_);for(let P=1;P<=E.length;P++){const D=(1<<P)-1;let A=8192;k&D?(k&D)===D&&(A|=A<<1):A|=A>>1,f&D?(f&D)===D&&(A|=A<<3):A|=A>>3,y&D?(y&D)===D&&(A|=A<<9):A|=A>>9,A&=E[P-1];const K=(2<<P)*_;for(let Z=0;Z<6;Z++)A&tn[Z]&&(R[Z]=K)}const J={coarse:B,fine:F,parents:E,pads:R};return w.set(S,J),J}return{split:s,masks:W,nodes:r,maskCache:w}}function Fn(n,e){const i=n.delta,t=e.delta,r=n.from.map((k,f)=>k-e.from[f]),a=(k,f)=>k[0]*f[0]+k[1]*f[1]+k[2]*f[2],s=a(i,i),d=a(t,t),b=a(i,t),v=a(i,r),o=a(t,r),h=s*d-b*b,w=n.radius+e.radius+.5*Math.max(n.blend,e.blend),L=(k,f)=>(r[0]+k*i[0]-f*t[0])**2+(r[1]+k*i[1]-f*t[1])**2+(r[2]+k*i[2]-f*t[2])**2<=w*w,W=k=>Math.max(0,Math.min(1,k));if(h>0){const k=(b*o-d*v)/h,f=(s*o-b*v)/h;if(k>=0&&k<=1&&f>=0&&f<=1&&L(k,f))return!0}return L(0,W(o/(d||1)))||L(1,W((o+b)/(d||1)))||L(W(-v/(s||1)),0)||L(W((b-v)/(s||1)),1)}function Ln(n,e,i){return!n||n===e?e:e?n===ne||e===ne?ne:!n.children&&!e.children?an:{children:Array.from({length:8},(r,a)=>{const s=De(i,a);return Ln(we(n,s,a),we(e,s,a),s)})}:n}function Pn(n,e,i){return!n||!Ie(i,e)?!1:n.add?Fn(n.add,i):!n.children||n.children.some((t,r)=>Pn(t,De(e,r),i))}function pt(n,e,i){const t=n.singleAdd;if(e.coversFineStroke=!!(t&&t.level>e.level&&!t.complex&&Dn(t,e)),e.coversFineStroke&&n.requests.clear(),t&&e.carve&&(e.coversFineStroke||Cn(t,e)))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const r=e.level,a=V(r),s=i??0,d=i??Math.min(Ae,r+1),b=Ye(e,_e(s),s,a,e.blend+.5*a);if(!b)return!1;for(const v of b){const o=En(n.roots.get(v.key)?.node,v,e,d);o?n.roots.set(v.key,{b:v,node:o}):n.roots.delete(v.key)}if(i==null&&r){const v=Ye(e,_e(r),r,a,e.blend+.5*a);if(!v)return!1;for(const o of v)Ie(e,o)&&n.requests.set(o.key,{...o,authoredLevel:r,residentTarget:r,stamp:e.sequence})}if(n.requests.size){const v=new Set(b.map(o=>o.key));for(const[o,h]of n.requests){if(!v.has(ue(h.x>>h.level,h.y>>h.level,h.z>>h.level)))continue;const w=Tn(n.roots,h);(!w||w===ne||An(e,h))&&n.requests.delete(o)}}return n.levels|=1<<r,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function ht(n,e){const i=_e(n.level);return((n.x+.5)*i-e[0])**2+((n.y+.5)*i-e[1])**2+((n.z+.5)*i-e[2])**2}class vt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,i){this.capacity=e,this.fixed=i==null?null:i+ge,this.clear()}needsUpdate(e){for(const i of this.domains.values())for(const t of i.requests.values())if(zn(t,e)!==t.residentTarget)return!0;return!1}plan(e,i,t){const r=i?.pos??this.eye;if(!e){if(this.fixed!=null||!r||this.eye&&Math.abs(r[0]-this.eye[0])<40&&Math.abs(r[1]-this.eye[1])<40&&Math.abs(r[2]-this.eye[2])<40)return;if(!this.paged&&!this.needsUpdate(r)){this.eye=r;return}}const a=new Map(this.domains),s=new Set;let d=this.nextOwner;if(e){for(const B of t??[])B.owner&&s.add(B.owner);const f=Ye(e,_e(0),0,V(e.level),e.blend+.5*V(e.level));if(!f)return null;if(this.fixed!=null)for(const B of a.keys())s.add(B);else for(const B of f)for(const F of this.rootOwners.get(B.key)??[]){if(s.has(F))continue;const E=a.get(F);(E.singleAdd?Fn(E.singleAdd,e):Pn(E.roots.get(B.key).node,B,e))&&s.add(F)}const y=s.size?Math.min(...s):d++,m=a.get(y),S={owner:y,levels:m?.levels??0,roots:new Map(m?.roots),requests:new Map(m?.requests),fresh:!m,singleAdd:s.size===1?m.singleAdd:null};for(const B of s){if(B===y)continue;const F=a.get(B);S.levels|=F.levels;for(const[E,{b:_,node:R}]of F.roots)S.roots.set(E,{b:_,node:Ln(S.roots.get(E)?.node,R,_)});for(const[E,_]of F.requests)(S.requests.get(E)?.residentTarget??-1)<_.residentTarget&&S.requests.set(E,_);a.delete(B)}if(e.sequence=this.sequence+1,e.owner=y,!pt(S,e,this.fixed))return null;e.levels=S.levels,a.set(y,S)}else for(const[f,y]of a){let m;for(const[S,B]of y.requests){const F=zn(B,r);F!==B.residentTarget&&(m??=new Map(y.requests),m.set(S,{...B,residentTarget:F}))}m&&a.set(f,{...y,requests:m})}const b=[...a.values()],v=e?.to??r;let o,h,w=0,L=0;const W=this.capacity;for(;;){o=[],h=0;for(const{owner:m,levels:S,requests:B,roots:F}of b){const E=a.get(m),_=!w&&this.cuts.get(E);if(_){h+=_.interior;for(const T of _.leaves)o.push(T);continue}const R=o.length,J=h,{split:P,masks:D,nodes:A,maskCache:K}=dt(B,this.fixed,F,this.cuts.get(this.domains.get(m))),Z=(T,G)=>{if(!G)return;const{x:oe,y:Ce,z:Q,level:pe}=T;if(P(oe,Ce,Q,pe))for(let H=0;H<8;H++){const ee=De(T,H);Z(ee,we(G,ee,H))}else if(G===ne)h++;else{G.children&&(h+=In(G));const H=V(pe),ee=D(T);o.push({...T,key:m+"/"+ue(oe,Ce,Q,pe),pitch:H,owner:m,levels:S,...ee,changed:!!(e&&m===e.owner&&Ie(e,T,V(e.level),ee.pads))})}};for(const{b:T,node:G}of F.values())Z(T,G);!w&&o.length<=W&&this.cuts.set(E,{nodes:A,maskCache:K,interior:h-J,leaves:o.slice(R).map(T=>T.changed?{...T,changed:!1}:T)})}if(this.fixed!=null){if(o.length>this.capacity)return null;break}if(o.length<=W)break;if(!w)for(const[m,S]of b.entries())b[m]={...S,requests:new Map(S.requests)},a.set(S.owner,b[m]);const f=[];for(const{requests:m}of b)for(const S of m.values())!S.residentTarget||e&&(S.stamp===e.sequence||Ie(e,S))||f.push({requests:m,b:S,dist:ht(S,v)});if(!f.length)return null;f.sort((m,S)=>S.dist-m.dist);const y=Math.min(f.length,Math.max(Math.ceil(f.length/8),o.length-W));for(let m=0;m<y;m++){const{requests:S,b:B}=f[m];S.set(B.key,{...B,residentTarget:B.residentTarget-1})}w+=y}const k=Array(Ae+1).fill(0);for(const f of o)k[f.level]++;return{domains:a,joined:s,edited:e?.owner,nextOwner:d,sequence:e?.sequence??this.sequence,leaves:o,eye:e&&!this.coarsened&&!w?null:r,rings:k,interior:h,coarsened:this.coarsened+w,paged:L}}commit({leaves:e,joined:i,edited:t,...r}){if(t&&this.fixed==null){for(const a of i)for(const s of this.domains.get(a).roots.keys()){const d=this.rootOwners.get(s);d.delete(a),d.size||this.rootOwners.delete(s)}for(const a of r.domains.get(t).roots.keys())this.rootOwners.has(a)||this.rootOwners.set(a,new Set),this.rootOwners.get(a).add(t)}Object.assign(this,r)}}const gt=`// Distances and positions are in base voxel units. Only coverage bits make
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
    let f = fract(p);
    let lattice = all(f == vec3f(0));
    let single = lattice || all((base & vec3i(7)) < vec3i(7));
    var weight = 0.0;
    var cached = vec3i(0x7fffffff);
    var slot = 0xffffffffu;
    if (single) {
      slot = lookup(base >> vec3u(3), u32(l), owner);
      if (slot >= cfg.limit) { continue; }
      if (lattice) {
        let local = vec3u(base) & vec3u(7);
        let i = local.x + 8u * local.y + 64u * local.z;
        if ((pool[slot].coverage[i / 32u] & (1u << (i % 32u))) == 0u) { continue; }
        result.d += remaining * distanceAt(slot, i, scale);
        let color = pool[slot].paint[i];
        if (remaining > best && color != 0u) { result.paint = color; }
        return result;
      }
    }
    for (var j = 0u; j < 8u; j++) {
      let corner = xyz(j, 2u);
      let factors = mix(vec3f(1) - f, f, vec3f(corner));
      let w = factors.x * factors.y * factors.z;
      if (w == 0.0) { continue; }
      let q = base + corner;
      let b = q >> vec3u(3);
      if (!single && any(b != cached)) {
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
`,mt=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
@group(0) @binding(4) var<storage, read_write> filtered: array<u32>;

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
`,bt=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
    if (d > (info.z >> 9u) || rings[512 + job.w*2 + i32((d-1u)/4u)][(d-1u)%4u] == 0u) { return; }
  }
  sampleGrid(id, job, info, d, u32(sideAt(d)));
}

@compute @workgroup_size(64)
fn resample_interior(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= 1728u) { return; }
  let job = jobs[cfg.first + id.y];
  sampleGrid(id, job, rings[job.w], 0u, 12u);
}

fn sampleGrid(id: vec3u, job: vec4i, info: vec4u, d: u32, side: u32) {
  let local = xyz(id.x-offsets[d],side) - vec3i(2);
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

fn emitDual(id: vec3u, job: vec4i, cell: u32, dep: u32, origin: vec3i, width: i32,
            pitch: f32, d: mat2x4f, paint: u32) {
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
      let b = d[(c + bit) >> 2u][(c + bit) & 3u];
      if ((d[c >> 2u][c & 3u] < 0.0) != (b < 0.0)) {
        var q = vec3f(xyz(c, 2u));
        q[a] = d[c >> 2u][c & 3u] / (d[c >> 2u][c & 3u] - b);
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

fn emitEdge(slot: u32, negative: bool, a: u32, b: u32, c: u32, d: u32) {
  var ids = select(vec4u(a,d,c,b), vec4u(a,b,c,d), negative);
  if (any(ids >= vec4u(vertexLimit))) { return; }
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

@compute @workgroup_size(64)
fn dual(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= cells) { return; }
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  let p = xyz(id.x, 10u) - vec3i(1);
  let dep = cellDepth(job,p,info.x);
  let cell = id.y * cells + id.x;
  if (dep != 0u && cellIndex(id.y, p, info.x) != cell) { return; }
  cellIds[cell] = vertexLimit;
  if (info.x == 0u && any(p == vec3i(8))) { return; }
  let width = 1 << dep;
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let pitch = 16.0 / f32(1u << (info.z & 255u));
  var d: mat2x4f;
  let interior = dep == 0u && all(p >= vec3i(1)) && all(p <= vec3i(6));
  var inside = 0u;
  var paint = 0u;
  var nearest = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let corner = origin + xyz(c, 2u) * width;
    var s: Sample;
    if (interior) { s = raw(id.y, corner, 0u); }
    else { s = at(id.y, corner, info.x, dep); }
    d[c >> 2u][c & 3u] = s.d;
    inside += u32(s.d < 0.0);
    if (s.paint != 0u && abs(s.d) < nearest) {
      nearest = abs(s.d);
      paint = s.paint;
    }
  }
  if (inside == 0u || inside == 8u) { return; }
  emitDual(id, job, cell, dep, origin, width, pitch, d, paint);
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
    emitEdge(slot, negative, a, b, c, d);
  }
}


// Only one coarser pitch exists. Its aligned corners cannot hang again.
fn depth_flat(job: vec4i, p: vec3i, point: bool, D: u32, dMask: u32) -> u32 {
  let q = job.xyz*8 + p;
  let r = (q >> vec3u(D+3u)) - (job.xyz >> vec3u(D));
  var bits = 1u << linear(r + vec3i(1),3);
  if (point) {
    let rem = q & vec3i((8 << D)-1);
    if (rem.x == 0) { bits |= bits >> 1u; }
    if (rem.y == 0) { bits |= bits >> 3u; }
    if (rem.z == 0) { bits |= bits >> 9u; }
  }
  return select(0u, D, (bits & dMask) != 0u);
}

fn at_flat(batch: u32, job: vec4i, p: vec3i, mask: u32, start: u32, D: u32, dMask: u32) -> Sample {
  if (start == 0u && all((p & vec3i(7)) != vec3i(0))) { return raw(batch,p,0u); }
  let d = max(start, depth_flat(job,p,true,D,dMask));
  if (d == 0u) { return raw(batch,p,0u); }
  let width = 1 << D;
  let rem = (job.xyz*8+p) & vec3i(width-1);
  if (all(rem == vec3i(0))) { return raw(batch,p,D); }
  let f = vec3f(rem)/f32(width);
  var result = Sample(0.0,0u);
  for (var c = 0u; c < 8u; c++) {
    let corner = xyz(c,2u);
    let factors = mix(vec3f(1)-f,f,vec3f(corner));
    let weight = factors.x*factors.y*factors.z;
    if (weight == 0.0) { continue; }
    let s = raw(batch,p-rem+corner*width,D);
    result.d += weight*s.d;
    if (s.paint != 0u) { result.paint = s.paint; }
  }
  if (result.d < 0.0 && result.d >= -bias && raw(batch,p,start).d >= 0.0) {
    result.d = 0.0;
  }
  return result;
}

fn cellDepth_flat(job: vec4i, p: vec3i, mask: u32, D: u32, dMask: u32) -> u32 {
  if ((mask & (1u << region(p))) == 0u) { return 0u; }
  return depth_flat(job,p,false,D,dMask);
}

fn cellIndex_flat(batch: u32, job: vec4i, p: vec3i, mask: u32, D: u32, dMask: u32) -> u32 {
  let width = 1 << cellDepth_flat(job,p,mask,D,dMask);
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  return batch * cells + linear(max(origin,vec3i(-1)) + vec3i(1), 10);
}

@compute @workgroup_size(64)
fn resample_flat(@builtin(global_invocation_id) id: vec3u) {
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  if (id.x < 2197u) {
    sampleGrid(id, job, info, 0u, 13u);
    return;
  }
  let D = info.z >> 9u;
  let side = u32(sideAt(D));
  let local = id.x - 2197u;
  if (local >= side*side*side) { return; }
  sampleGrid(vec3u(offsets[D]+local,id.yz), job, info, D, side);
}

@compute @workgroup_size(64)
fn dual_flat(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= cells) { return; }
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  let D = info.z >> 9u;
  let dMask = rings[512 + job.w*2 + i32((D-1u)/4u)][(D-1u)%4u];
  let p = xyz(id.x, 10u) - vec3i(1);
  let dep = cellDepth_flat(job,p,info.x,D,dMask);
  let cell = id.y * cells + id.x;
  if (dep != 0u && cellIndex_flat(id.y, job, p, info.x, D, dMask) != cell) { return; }
  cellIds[cell] = vertexLimit;
  if (info.x == 0u && any(p == vec3i(8))) { return; }
  let width = 1 << dep;
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let pitch = 16.0 / f32(1u << (info.z & 255u));
  var d: mat2x4f;
  let interior = dep == 0u && all(p >= vec3i(1)) && all(p <= vec3i(6));
  var inside = 0u;
  var paint = 0u;
  var nearest = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let corner = origin + xyz(c, 2u) * width;
    var s: Sample;
    if (interior) { s = raw(id.y, corner, 0u); }
    else { s = at_flat(id.y, job, corner, info.x, dep, D, dMask); }
    d[c >> 2u][c & 3u] = s.d;
    inside += u32(s.d < 0.0);
    if (s.paint != 0u && abs(s.d) < nearest) {
      nearest = abs(s.d);
      paint = s.paint;
    }
  }
  if (inside == 0u || inside == 8u) { return; }
  emitDual(id, job, cell, dep, origin, width, pitch, d, paint);
}

// Minimal-edge traversal. Among incident cells the first finest one
// owns the polygon. Include the positive faces when a coarse neighbor
// cannot own that edge. A repeated coarse vertex turns a quad into a fan
// triangle, encoded with the high bit of the last index.
@compute @workgroup_size(64)
fn edges_flat(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= 729u) { return; }
  let job = jobs[cfg.first + id.y];
  let slot = u32(job.w);
  let info = rings[slot];
  let D = info.z >> 9u;
  let dMask = rings[512 + job.w*2 + i32((D-1u)/4u)][(D-1u)%4u];
  let p = xyz(id.x, 9u);
  if (info.x == 0u && any(p == vec3i(8))) { return; }
  let negative = at_flat(id.y, job, p, info.x, 0u, D, dMask).d < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    if (p[axis] == 8) { continue; }
    var end = p;
    end[axis]++;
    if (negative == (at_flat(id.y, job, end, info.x, 0u, D, dMask).d < 0.0)) { continue; }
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
    let a = cellIds[cellIndex_flat(id.y, job, p, info.x, D, dMask)];
    let b = cellIds[cellIndex_flat(id.y, job, p-u, info.x, D, dMask)];
    let c = cellIds[cellIndex_flat(id.y, job, p-u-v, info.x, D, dMask)];
    let d = cellIds[cellIndex_flat(id.y, job, p-v, info.x, D, dMask)];
    emitEdge(slot, negative, a, b, c, d);
  }
}

fn direct(batch: u32, p: vec3i) -> Sample {
  return scratch[batch * 4913u + linear(p + vec3i(2), 12)];
}

@compute @workgroup_size(64)
fn dual_interior(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= 729u) { return; }
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  let p = xyz(id.x, 9u) - vec3i(1);
  let dep = 0u;
  let cell = id.y * cells + id.x;
  cellIds[cell] = vertexLimit;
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
  if (id.x >= 512u) { return; }
  let slot = u32(jobs[cfg.first + id.y].w);
  let info = rings[slot];
  let p = xyz(id.x, 8u);
  let negative = direct(id.y, p).d < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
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
    let a = cellIds[id.y * cells + linear(p + vec3i(1), 9)];
    let b = cellIds[id.y * cells + linear(p-u + vec3i(1), 9)];
    let c = cellIds[id.y * cells + linear(p-u-v + vec3i(1), 9)];
    let d = cellIds[id.y * cells + linear(p-v + vec3i(1), 9)];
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
`,Y=512,ye=32,yt=10**3,On=16,Ze=On+1,rn=512,sn=512,Fe=24576,Le=512,Rn=256,xt=24,wt=28,kt=new nn,xe=new WeakMap,he=4,fe=8,Mt=16,Bn=32,jt=64,se=128,zt=256,on=3500,ln=[["params",Le*Rn,jt|fe],["table",He*16,se|fe],["pool",qe*le,se|he|fe],["jobs",Fe*16,se|fe],["scratch",Math.max(ye*17**3*8,qe*512),se|he|fe],["vertices",Y*rn*xt,se|Bn|he|fe],["appearance",Y*rn*wt,se|Bn|he|fe],["quads",Y*sn*8,se],["draws",Y*8,se|he],["indices",Y*sn*6*4,se|Mt|he],["merged",20,se|zt|fe|he],["cellIds",ye*yt*4,se],["rings",Y*48,se|fe],["history",on*le,se|he|fe]],Nn=new Set([5,6,7,8,9,10,12]),Bt=ln.reduce((n,[,e],i)=>n+(Nn.has(i)?e:0),0),St=ln.reduce((n,[,e])=>n+e,0),Oe={brush:[0,1,2,3,13,4],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])Oe[n+"_interior"]=Oe[n+"_flat"]=Oe[n];const en=[2197,2926,3269,3485,3701,3917,4133,4349];function Gn(n){const e=n?.backend,i=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function Vn(n){const e=r=>n.createShaderModule({code:gt+`
`+r}),i=e(mt),t=e(`const vertexLimit = ${rn}u;
const quadLimit = ${sn}u;
`+bt);return Object.keys(Oe).map(r=>({label:"Clay V2 "+r,layout:"auto",compute:{module:r==="brush"?i:t,entryPoint:r}}))}const Ue=new WeakMap;function Ft(n){if(!Gn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(xe.has(e))return Promise.resolve(!0);if(!Ue.has(e)){const i=Promise.resolve().then(async()=>{if(xe.has(e))return!0;if(!e.createComputePipelineAsync)Wn(e);else{const t=await Promise.all(Vn(e).map(async r=>[r.compute.entryPoint,await e.createComputePipelineAsync(r)]));xe.has(e)||xe.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>Ue.delete(e));Ue.set(e,i)}return Ue.get(e)}function Wn(n){if(xe.has(n))return xe.get(n);const e=Object.fromEntries(Vn(n).map(i=>[i.compute.entryPoint,n.createComputePipeline(i)]));return xe.set(n,e),e}function qt(n,e,i){const t=new Sn,r=new kn(new Float32Array(18),6),a=new kn(new Float32Array(21),7),s=new et(new Uint32Array(3),1),d=new nt(new Uint32Array(5),1),b=[[r,5],[a,6],[s,9],[d,10]];for(const[o,h]of b)n.get(o).buffer=e[h];t.setAttribute("position",new Te(r,3,0)),t.setAttribute("normal",new Te(r,3,3)),t.setAttribute("color",new Te(a,3,0)),t.setAttribute("aRoughMetal",new Te(a,2,3)),t.setAttribute("aFlatness",new Te(a,2,5)),t.setIndex(s),t.setIndirect(d,0),t.boundingBox=new ve,t.boundingSphere=new tt,t.userData.hasFacetedVertices=!1;const v=new it(t,i);return v.name="Clay V2 WebGPU surface",v.visible=v.frustumCulled=!1,v.raycast=()=>{},{mesh:v,release(){for(const[o]of b)n.get(o).buffer={destroy(){}};t.dispose();for(const[o]of b)n.delete?.(o)}}}function Lt({renderer:n,material:e,group:i,baseVoxelSize:t=.006,displayLevel:r,maxPages:a=1/0}={}){if(a!==1/0&&(!Number.isSafeInteger(a)||a<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||r!=null&&(!Number.isInteger(r)||r<-ge||r>Ae-ge))throw new RangeError("Invalid Clay V2 grid");const s=new vt(Y,r),d=[],b=new Qe,v=new Qe,o=new Qn,h=new nn,w=new ve,L=new ve,W=new Qe;let k=0;o.name="Clay V2",i?.add(o);const f=new ft,y=new Map,m=new Set,S=[],B=[],F=new Set,E=new Set;let _=!1;const R=new Uint32Array(Le*64),J=new Float32Array(R.buffer),P=new Int32Array(Fe*4),D=[],A=[],K=[],Z=new nn,T={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(r??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let G,oe,Ce,Q,pe=!1,H=0,ee=0,Re=0,ke=[],Ne=0,Me=null;function be(p){return T.lastRefusal=p,T.refusals++,!1}function Ge(){if(pe||!e||!Gn(n))return!1;if(Q)return G===n.backend.device;G=n.backend.device,oe=st(G);const p=oe.getStats();if(p.liveBytes+p.retiredBytes+St>p.limitBytes)return!1;try{return Ce=Wn(G),un()?(Q=d[0],!0):!1}catch(c){for(const g of A.splice(0))oe.retire(g);return T.initializationError=c.message,!1}}function un(){const p=d.length,c=A.slice(),g=[];try{for(const[x,[C,N,l]]of ln.entries()){if(p&&!Nn.has(x))continue;const j="Clay V2 "+C+(p?"/"+p:""),q=oe.allocate({label:j,size:N,usage:l});if(!q)throw new Error("Allocation refused");g.push(q),c[x]=q}const M={...qt(n.backend,c,e),buffers:c,owned:g,groups:new Map,previous:[],ringInfo:new Uint32Array(Y*12)};return p||A.push(...c),o.add(M.mesh),d.push(M),!0}catch(M){for(const x of g)oe.retire(x);return T.initializationError=M.message,!1}}function cn(...p){const{liveBytes:c,retiredBytes:g,limitBytes:M}=oe.getStats(),x=Math.floor((M-c-g)/Bt);s.capacity=Y*Math.min(a,d.length+x);const C=s.plan(...p);for(;C&&C.leaves.length>d.length*Y;)if(!un())return s.capacity=d.length*Y,s.plan(...p);return C}Ge();function Ve(p,c=0,g){const M=ee++*64;return R.set([p,f.entries.size,c,g?.levels??0,g?.owner??0],M),J[M+5]=t,R[M+17]=Number(je&&r==null),g&&(J.set([g.brushRadius,g.strength,...g.from,g.blend,...g.delta],M+6),J[M+35]=127/32*V(g.level),R[M+15]=g.paint,R.set([g.carve===2?2:g.op,g.shape,g.mask],M+16),J[M+19]=g.tube,J.set(g.rotation,M+20),J.set(g.scale,M+24),J.set(g.point,M+28),J.set(g.normal,M+32)),M*4}function We({x:p,y:c,z:g,slot:M},x=!1,C=0){const N=M|C<<16;P.set([p,c,g,x?~N:N],H++*4)}function Xe(p){s.commit(p),Ke=p.leaves;const c=p.edited&&!p.coarsened&&p.joined?.size<=1,g=new Set;for(const x of p.leaves)(!c||x.owner===p.edited)&&g.add(x.key);for(const[x,C]of y)c&&C.owner!==p.edited||g.has(x)||(y.delete(x),m.delete(C),S.push(C.globalSlot),T.recycledBlocks++);const M=Q.mesh.geometry.boundingBox.makeEmpty();for(const x of p.leaves){const{x:C,y:N,z:l,pitch:j,coarse:q,fine:z}=x;let u=y.get(x.key);if(!u){const re=new ve,de=S.pop()??y.size;u={...x,globalSlot:de,page:d[Math.floor(de/Y)],slot:de%Y,box:re},y.set(x.key,u),m.add(u)}if(u.parents===x.parents&&!x.changed&&!m.has(u)&&u.levels===x.levels){M.union(u.box);continue}const I=1<<x.parents.length,O=j*t;u.box.min.set(C*8-I,N*8-I,l*8-I).multiplyScalar(O),u.box.max.set(C*8+8+I,N*8+8+I,l*8+8+I).multiplyScalar(O),M.union(u.box),(x.changed||u.coarse!==q||u.fine!==z||x.parents.length!==u.parents.length||x.parents.some((re,de)=>re!==u.parents[de]))&&m.add(u),u.levels=x.levels,u.parents=x.parents;const{ringInfo:U}=u.page,$=Y*4+u.slot*8;x.parents.some((re,de)=>U[$+de]!==re>>>0)&&(U.set(x.parents,$),u.page.parentLo=Math.min(u.page.parentLo??Y,u.slot),u.page.parentHi=Math.max(u.page.parentHi??0,u.slot+1)),u.coarse=q,u.fine=z;const X=x.level|x.parents.length<<9,ae=x.owner<<8|x.levels,ie=4*u.slot;(U[ie]!==q||U[ie+1]!==z||U[ie+2]!==X||U[ie+3]!==ae)&&(U.set([q,z,X,ae],ie),u.page.ringLo=Math.min(u.page.ringLo??Y,u.slot),u.page.ringHi=Math.max(u.page.ringHi??0,u.slot+1))}for(const{mesh:x}of d)x.geometry.boundingBox.copy(M),M.getBoundingSphere(x.geometry.boundingSphere),x.geometry.userData.hasFacetedVertices=Q.mesh.geometry.userData.hasFacetedVertices;T.displayVoxelSize=V(Math.max(0,p.rings.findLastIndex(x=>x)))*t}let je=!1,Ke=[],ze=0,te=null;const ce=[],Be=[],Je=Array.from({length:on},(p,c)=>c);function fn(){const{domains:p,nextOwner:c,sequence:g,eye:M,rings:x,interior:C,coarsened:N,paged:l}=s;return{resolveFaces:je,domains:p,nextOwner:c,sequence:g,eye:M,rings:x,interior:C,coarsened:N,paged:l,leaves:Ke,bricks:Array.from(f.entries.values(),j=>({...j})),bounds:w.clone(),faceted:Q.mesh.geometry.userData.hasFacetedVertices,pitch:T.authoredVoxelSize}}function Ee(p){for(const c of p.slots.values())Je.push(c)}function dn(){ze++}function pn(){return!ze||--ze||!te?!1:(ce.push(te),te=null,!0)}function hn(p){const c=new Set(p.flatMap(M=>M.bricks));let g=te?.slots.size??0;for(const M of c)te?.slots.has(M.slot)||g++;if(g>on)return be("history capacity");if(!te){for(const M of Be.splice(0))Ee(M);ce.length>=32&&Ee(ce.shift()),te={state:fn(),slots:new Map}}for(;Je.length<g-te.slots.size;)Ee(ce.shift());return!0}function vn(p){const c=F.has(p);if(F.add(p),te.slots.has(p))return 0;const g=Je.pop();return te.slots.set(p,g),c||E.has(g)?(E.add(g),g+1):(B.push(p,g),0)}function gn(p,c){if(ze||!p.length)return!1;(D.length||m.size)&&bn();const g=p.pop(),{bricks:M,bounds:x,faceted:C,pitch:N,...l}=g.state;g.state=fn();const j=G.createCommandEncoder();for(const[q,z]of g.slots){const u=q*le,I=z*le;j.copyBufferToBuffer(A[2],u,A[4],0,le),j.copyBufferToBuffer(A[13],I,A[2],u,le),j.copyBufferToBuffer(A[4],0,A[13],I,le)}G.queue.submit([j.finish()]),c.push(g),f.restore(M),w.copy(x),T.authoredVoxelSize=N,Q.mesh.geometry.userData.hasFacetedVertices=C,s.clear();for(const[q,z]of l.domains)for(const u of z.roots.keys())s.rootOwners.has(u)||s.rootOwners.set(u,new Set),s.rootOwners.get(u).add(q);je=l.resolveFaces,Xe(l);for(const q of y.values())m.add(q);if(!y.size){ke=[];for(const q of d)q.previous=[],q.mesh.visible=!1,G.queue.writeBuffer(q.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function Un(p){const c=!ze;c&&dn();try{return Hn(p)}finally{c&&pn()}}function Hn(p){if(!Ge())return be("unavailable");const c=ct(p,t);if(!c)return be("invalid segment");if(c.carve&&!y.size)return!1;if(c.op>=3){if(c.op===3&&!c.mask)return!1;const l=new Map;for(const u of f.entries.values()){if(u.buried)continue;const{x:I,y:O,z:U,level:$,owner:X}=u,ae=8*V($),ie=[I*ae,O*ae,U*ae];if(!me(c,ie,ie.map(de=>de+ae),c.radius))continue;const re=X*8+$;l.has(re)||l.set(re,{owner:X,level:$,bricks:[]}),l.get(re).bricks.push(u)}const j=[...l.values()],q=j.reduce((u,I)=>u+I.bricks.length,0);if(!q)return!1;if(H+q+2*y.size>Fe||ee+j.length+Math.ceil(y.size/ye)+Ze*d.length-1>Le)return be("command capacity");if(!hn(j))return!1;Me??=Ne;for(const{owner:u,level:I,bricks:O}of j){const U=H;for(const X of O)We(X,!1,vn(X.slot));const $=s.domains.get(u).levels&(2<<I)-1;D.push(["brush",Ve(U,I,{...c,owner:u,levels:$}),8,O.length])}if(c.op===7&&D.push(u=>{for(const{bricks:I}of j)for(const{slot:O}of I)u.copyBufferToBuffer(A[4],O*512,A[2],O*le,512)}),c.op===3&&c.mask&3<<28&&(c.paint>>>28&3)===2)for(const u of d)u.mesh.geometry.userData.hasFacetedVertices=!0;if(c.op===4||c.op===6){const u=V(c.level)*t*1.5;w.expandByScalar(u).intersect(Q.mesh.geometry.boundingBox)}const z=new Map;for(const{owner:u,level:I}of j)z.set(u,Math.max(z.get(u)??0,V(I)));if(c.op!==3){const u=new Map(s.domains);for(const I of z.keys()){const O=u.get(I);O.singleAdd&&u.set(I,{...O,singleAdd:null})}s.domains=u}for(const u of y.values()){const I=z.get(u.owner);if(!I)continue;const O=8*u.pitch,U=(2<<u.parents.length)*u.pitch+I,$=[u.x*O-U,u.y*O-U,u.z*O-U];me(c,$,$.map(X=>X+O+2*U),c.radius)&&m.add(u)}return!0}const g=f.plan(c);if(!g)return be("authored capacity");const M=cn(c,null,g[0]?.bricks);if(!M)return be("display capacity");const x=new Set;for(const l of g)l.level>c.level&&(l.bricks=l.bricks.filter(j=>M.joined.has(j.owner)?(An(c,j)&&x.add(j),!0):!1));if(M.joined.size>1){const l=new Map;for(const j of f.entries.values()){if(j.buried||x.has(j)||!M.joined.has(j.owner))continue;const q=j.level,z=c.levels&~s.domains.get(j.owner).levels&(1<<q)-1;if(!z)continue;const u=q<<8|z;l.has(u)||l.set(u,{level:q,parents:z,bricks:[]}),l.get(u).bricks.push(j)}g.unshift(...[...l.values()].sort((j,q)=>j.level-q.level))}const C=M.leaves.length,N=g.reduce((l,j)=>l+j.bricks.length,0);if(H+N+2*C>Fe||ee+g.length+Math.ceil(C/ye)+Ze*d.length-1>Le)return be("command capacity");if(!N||!hn(g))return!1;if(!je&&(c.complex||c.carve)){je=!0;for(const l of y.values())m.add(l)}if(M.joined.size>1){for(const l of f.entries.values())M.joined.has(l.owner)&&f.setOwner(l,c.owner);for(let l=4;l<ee*64;l+=64)M.joined.has(R[l])&&(R[l]=c.owner);Re=0}Me??=Ne;for(const{level:l,bricks:j,parents:q}of g){if(!j.length)continue;const z=H;for(const I of j){const O=I.slot===void 0;O&&(f.insert(I),f.setOwner(I,c.owner)),I.buried=x.has(I),We(I,O||I.buried,vn(I.slot))}const u=q?{...c,carve:2,levels:q}:c;D.push(["brush",Ve(z,l,u),8,j.length])}return T.authoredVoxelSize=V(c.level)*t,(c.paint>>>28&3)===2&&(Q.mesh.geometry.userData.hasFacetedVertices=!0),Xe(M),y.size?c.carve?w.intersect(Q.mesh.geometry.boundingBox):(L.makeEmpty().expandByPoint(W.fromArray(c.from)).expandByPoint(W.fromArray(c.to)).expandByScalar(c.radius+1.5*V(c.level)),L.min.multiplyScalar(t),L.max.multiplyScalar(t),w.union(L)):w.makeEmpty(),!0}function Yn(p,c){o.updateWorldMatrix(!0,!0,!0),T.visibilityFallback=null;const g=p?.cameras?.[0]??p;h.equals(o.matrixWorld)?k&&k--:(h.copy(o.matrixWorld),k=12);const M=!c&&!k&&r==null;if(g?.matrixWorld&&M){p.cameras?.length||g.updateWorldMatrix?.(!0,!1),b.setFromMatrixPosition(g.matrixWorld);const q=p.cameras?.[1]?.matrixWorld;if(q&&b.lerp(v.setFromMatrixPosition(q),.5),o.worldToLocal(b).divideScalar(t),Number.isFinite(b.lengthSq())&&o.matrixWorld.determinant()!==0){const z=cn(null,{pos:b.toArray()});z&&H+2*z.leaves.length<=Fe&&ee+Math.ceil(z.leaves.length/ye)+Ze*d.length-1<=Le&&Xe(z)}}const x=[...y.values()];if(!p)return x;function C(q){return T.visibilityFallback=q,x}const N=p.isArrayCamera||p.cameras?.length>0,l=N?p.cameras:[p];if(!l?.length)return C("waiting for eyes");for(let q=0;q<l.length;q++){const z=l[q];N||z.updateWorldMatrix?.(!0,!1);const u=z?.projectionMatrix,I=z?.matrixWorldInverse,O=z?.coordinateSystem??p.coordinateSystem??wn;if(!u?.isMatrix4||!I?.isMatrix4||u.equals(kt)||O!==wn&&O!==$n)return C("invalid eye");Z.multiplyMatrices(u,I).multiply(o.matrixWorld);const U=Z.determinant();if(!Number.isFinite(U)||U===0)return C("invalid transform");const $=K[q]??=new Zn;if($.setFromProjectionMatrix(Z,O,z.reversedDepth??p.reversedDepth),$.planes.some(X=>!Number.isFinite(X.constant+X.normal.lengthSq())))return C("invalid frustum")}const j=x.filter(q=>l.some((z,u)=>K[u].intersectsBox(q.box)));if(c&&N&&j.length&&j.length<x.length){const q=new Set(j.map(z=>z.owner));return x.filter(z=>q.has(z.owner))}return N&&!j.length?C("stereo all-miss"):j}function mn(p,c,g,M,x,{buffers:C,groups:N}=Q){const l=Ce[c];let j=N.get(l);j||N.set(l,j=new Map),j.has(g)||j.set(g,G.createBindGroup({layout:l.getBindGroupLayout(0),entries:Oe[c].map(q=>({binding:q,resource:q===0?{buffer:C[0],offset:g,size:Rn}:{buffer:C[q]}}))})),p.setPipeline(l),p.setBindGroup(0,j.get(g)),M&&p.dispatchWorkgroups(M,x,1)}function Xn(){if(!Ge())return!1;if(_)return!0;const p=G.createCommandEncoder(),c=p.beginComputePass();G.queue.writeBuffer(A[0],0,new Uint32Array(2)),y.size||G.queue.writeBuffer(A[10],0,new Uint32Array([0,1,0,0,0]));for(const g of["brush","resample_interior","dual_interior","edges_interior","compact"])mn(c,g,0,g==="brush"?1:0,1);return c.end(),G.queue.submit([p.finish()]),_=!0,!0}function bn(p,{strokeActive:c=!1}={}){if(Ne++,!y.size&&!D.length||!Ge())return!1;const g=performance.now(),M=Yn(p,c);if(!D.length&&!m.size&&ke.length===M.length&&M.every((l,j)=>ke[j]===l))return!1;T.lastBrushBricks=H,T.lastDisplayBlocks=m.size;const x=G.queue;for(const l of d)l.shown=[],l.pending=[];for(const l of m)l.page.pending.push(l);m.clear();for(const l of M)l.page.shown.push(l);for(const l of d){const j=l.shown;if(!l.pending.length&&j.length===l.previous.length&&j.every((z,u)=>z===l.previous[u]))continue;const q=Array.from({length:On},()=>[]);for(const z of l.pending){const u=z.parents.length,I=u&&z.parents.findIndex(Boolean)===u-1;q[z.coarse?(I?8:1)+u:0].push(z)}if(l.ringHi){const z=l.ringLo*4;x.writeBuffer(l.buffers[12],z*4,l.ringInfo,z,l.ringHi*4-z),l.ringLo=Y,l.ringHi=0}if(l.parentHi){const z=Y*4+l.parentLo*8;x.writeBuffer(l.buffers[12],z*4,l.ringInfo,z,(l.parentHi-l.parentLo)*8),l.parentLo=Y,l.parentHi=0}for(const[z,u]of q.entries()){if(!u.length)continue;const I=z>8,O=I?"_flat":z?"":"_interior",U=z-(I?8:1),$=z?I?2197+en[U]-en[U-1]:en[U]:1728;for(let X=0;X<u.length;X+=ye){const ae=Ve(H),ie=Math.min(ye,u.length-X);for(let re=X;re<X+ie;re++)We(u[re]);D.push(["resample"+O,ae,Math.ceil($/64),ie,l],["dual"+O,ae,z?16:12,ie,l],["edges"+O,ae,z?12:8,ie,l])}}if(x.writeBuffer(l.buffers[10],0,new Uint32Array([0,1,0,0,0])),j.length){const z=Ve(H);for(const u of j)We(u);D.push(["compact",z,j.length,1,l])}l.previous=j,l.mesh.visible=j.length>0}if(Re!==f.revision){const{dirtyMin:l,dirtyMax:j}=f;j>l&&x.writeBuffer(A[1],l*4,f.table,l,j-l),f.dirtyMin=f.table.length,f.dirtyMax=0,Re=f.revision}ee&&x.writeBuffer(A[0],0,R,0,ee*64),H&&x.writeBuffer(A[3],0,P,0,H*4);const C=G.createCommandEncoder();if(C.copyBufferToBuffer)for(let l=0;l<B.length;l+=2)C.copyBufferToBuffer(A[2],B[l]*le,A[13],B[l+1]*le,le);let N;for(const l of D)if(typeof l=="function"){if(!C.copyBufferToBuffer)continue;N?.end(),N=null,l(C)}else N??=C.beginComputePass(),mn(N,...l);return N?.end(),x.submit([C.finish()]),Me!==null&&(T.triggerToSubmitFrames=Ne-Me),Me=null,ke=M,F.clear(),E.clear(),H=ee=B.length=D.length=0,T.lastComputeCpuMs=performance.now()-g,!0}function yn(){for(const p of[...ce,...Be])Ee(p);te&&Ee(te),te=null,je=!1,Ke=[],ce.length=Be.length=ze=0,w.makeEmpty(),f.clear(),y.clear(),S.length=0,s.clear(),m.clear(),F.clear(),E.clear(),Re=H=ee=B.length=D.length=0,Me=null,ke=[],T.visibilityFallback=null;for(const p of d){p.previous=p.pending=p.shown=[];const{mesh:c}=p;c.visible=!1,c.geometry.boundingBox.makeEmpty(),c.geometry.boundingSphere.makeEmpty(),c.geometry.userData.hasFacetedVertices=!1}}function Kn(){if(pe||(pe=!0,yn(),o.removeFromParent(),!Q))return;const p=G.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const c of d.splice(0)){c.mesh.removeFromParent(),p.then(c.release,c.release);for(const g of c.owned)oe.retire(g,p);c.groups.clear()}A.length=0,Q=null}function xn(){const p=oe?.getStats(),c=t*V(Math.max(0,f.levels.findLastIndex(M=>M))),g=t*V(Math.max(0,f.levels.findIndex(M=>M)));return{...T,canUndo:!!ce.length,canRedo:!!Be.length,historyDepth:ce.length,tableRevision:f.revision,displayPages:d.length,displayCapacity:d.length*Y,...f.getStats(),voxelSize:g,minVoxelSize:c,chunks:f.entries.size,meshChunks:y.size,triangles:y.size?null:0,meshBackend:"gpu",activeBricks:f.entries.size,displayBlocks:y.size,interiorBlocks:s.interior,coarsenedRequests:s.coarsened,pagedBlocks:s.paged,displayRings:s.rings.slice(),ringBias:0,pendingDisplayBlocks:m.size,visibleBlocks:ke.length,gpuPeakBytes:p?.peakBytes??0,gpuLiveBytes:p?.liveBytes??0,gpuRetiredBytes:p?.retiredBytes??0,ready:!!Q&&!pe}}function Jn(p=new ve){return p.copy(w)}return{beginStroke:dn,endStroke:pn,undo:()=>gn(ce,Be),redo:()=>gn(Be,ce),applyStrokeSegment:Un,warmupGpu:Xn,flushCompute:bn,getBounds:Jn,getMeshGroup:()=>o,clear:yn,dispose:Kn,getStats:xn,getTelemetry:xn}}function Pt(n,e){const i=new ve,t=new Sn;t.boundingBox=new ve;const r={visible:!0,geometry:t},a=new Map,s=new Map([["v2",r]]);function d(v=new ve){return rt(n,v),e.v2Engine?v.union(e.v2Engine.getBounds(i)):v}function b(){const v=n.getStats(),o=e.v2Engine?.getStats();if(!o)return v;const h={canUndo:o.canUndo,canRedo:o.canRedo};return o.meshChunks?{...v,...h,chunks:v.chunks+o.chunks,meshChunks:v.meshChunks+o.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:v.chunks?Math.max(v.voxelSize,o.voxelSize):o.voxelSize,minVoxelSize:v.chunks?Math.min(v.minVoxelSize,o.minVoxelSize):o.minVoxelSize}:{...v,...h}}return new Proxy(n,{set:(v,o,h)=>Reflect.set(v,o,h),get(v,o){if(o==="getStats")return b;if(o==="getBounds")return d;if((o==="meshBackend"||o==="chunkMeshes"||o==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(i).isEmpty())return o==="meshBackend"?"v2":o==="hasInstalledSurface"?!0:(v.meshBackend==="cpu"?t.boundingBox.copy(i):d(t.boundingBox),v.chunkMeshes.size?new Map(v.chunkMeshes).set("v2",r):s);const h=v[o];return typeof h!="function"?h:(a.has(h)||a.set(h,h.bind(v)),a.get(h))}})}export{wt as APPEARANCE_BYTES,St as ARENA_BYTES,ft as AuthoredPool,Mn as LIMIT_BYTES,Y as PAGE_BLOCKS,Bt as PAGE_BYTES,sn as SLOT_QUADS,rn as SLOT_VERTICES,ot as V2Allocator,xt as VERTEX_BYTES,lt as brushLevel,Lt as createClayV2Engine,Pt as createV2LayerView,Gn as isWebGPUReady,Ft as prewarmClayV2Pipelines};
