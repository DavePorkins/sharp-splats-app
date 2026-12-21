import{G as Gn,e as Ze,g as de,B as Bn,V as Qe,W as yn,d_ as Wn,dt as Un,a3 as wn,a as Hn,e4 as Yn,a4 as Te,a1 as Xn,d as Kn}from"./OrbitControls-B3DnL_jJ.js";import{v as Jn}from"./main-D-X4lQn0.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-DhC0MoAi.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const xn=224*1024*1024,$e=new WeakMap;function Qn(n){return $e.has(n)||$e.set(n,new $n(n)),$e.get(n)}class $n{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:i}=e,t=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||t>xn)return null;let r;try{r=this.device.createBuffer(e)}catch{return null}return r?(this.#t.set(r,i),this.#e+=i,this.#i=Math.max(t,this.#i),r):null}retire(e,i){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const r=()=>{e.destroy(),this.#n-=t};if(!i)r();else return i.then(r,r)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:xn}}}const je=8192,ie=656*4,Ue=je*2,qe=4,Se=7,Zn=127/32,V=n=>16/(1<<n);function et(n,e,i=0){const t=n>=96*e?-4:n>=48*e?-3:n>=24*e?-2:n>=12*e?-1:3;return Math.max(-qe,Math.min(i,t)||0)}function he(n,e,i,t=0){return n+32768+65536*(e+32768+65536*(i+32768+65536*t))}const Pe=n=>Math.max(0,Math.min(1,n)),ze=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function nt(n){const e=n.color??[123,196,247],i=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(i[0],i[1],i[2])<=1&&typeof e!="number"?255:1,r=a=>Math.round(Pe(i[a]*t/255)*255);return(r(0)|r(1)<<8|r(2)<<16|Math.round(3*Pe(n.roughness??.65))<<24|Math.round(3*Pe(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function tt(n,e){if(!n)return null;const i=ze(n.from??n.to).map(z=>z/e),t=ze(n.to??n.from).map(z=>z/e),r=n.radius/e,a=n.detailLevel??0;if(!Number.isInteger(a)||a<-qe||a>3)return null;const s=qe+et(n.radius,e,a),d=Pe(n.strength??1),m=Pe(n.blend??0)*r;if(![...i,...t,r,d,m].every(Number.isFinite)||!(r>0&&d>0)||!Number.isInteger(s)||s<0||s>Se)return null;const g=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),o=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),v=ze(n.shapeScale??[1,1,1]),j=n.torusTubeRatio??.35,A=n.quaternion??[0,0,0,1],_=[...ze(A),A.w??A[3]],q=Math.hypot(..._),h=ze(n.plane?.point??(g===6?null:[0,0,0])).map(z=>z/e),B=ze(n.plane?.normal??(g===6?null:[0,1,0])),y=Math.hypot(...B);if(g<0||g===2||o<0||!v.every(z=>Number.isFinite(z)&&z>0)||!Number.isFinite(j)||j<=.05||j>.95||![q,y,...h].every(Number.isFinite)||!q||!y)return null;const C=n.channels??{},I=["color","roughness","metallic","flatness","glass"].reduce((z,F,D)=>C[F]??D!==4?z|[16777215,3<<24,3<<26,3<<28,1<<30][D]:z,0),R=r*Math.max(1,...v)*(o===1?Math.sqrt(3):o===2||o===3?Math.SQRT2:1),S=t.map((z,F)=>z-i[F]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:g,shape:o,scale:v,tube:j,mask:I,point:h,normal:B.map(z=>z/y),rotation:_.map(z=>z/q),complex:o!==0||v.some(z=>z!==1),from:i,to:t,delta:S,radius:R,brushRadius:r,level:s,strength:d,blend:m,carve:n.op==="carve",paint:nt(n)}}function me({from:n,delta:e},i,t,r){const a=[0,1];for(let s=0;s<3;s++){if(!e[s])continue;const d=(i[s]-n[s])/e[s],m=(t[s]-n[s])/e[s];d>0&&d<1&&a.push(d),m>0&&m<1&&a.push(m)}a.length>2&&a.sort((s,d)=>s-d);for(let s=1;s<a.length;s++){const d=(a[s-1]+a[s])/2;let m=0,g=0,o=0;for(let j=0;j<3;j++){const A=n[j]+d*e[j];if(A>=i[j]&&A<=t[j])continue;const _=n[j]-(A<i[j]?i[j]:t[j]);m+=e[j]**2,g+=e[j]*_,o+=_*_}const v=m?Math.max(a[s-1],Math.min(a[s],-g/m)):0;if((m*v+2*g)*v+o<=r*r)return!0}return!1}function He(n,e,i,t=0,r=0){const a=n.radius+r,s=[],d=[];let m=1;for(let o=0;o<3;o++)if(s[o]=Math.floor((Math.min(n.from[o],n.to[o])-a-t)/e),d[o]=Math.floor((Math.max(n.from[o],n.to[o])+a+t)/e),m*=d[o]-s[o]+1,s[o]<-32768||d[o]>32767||m>je*8)return null;const g=[];for(let o=s[2];o<=d[2];o++)for(let v=s[1];v<=d[1];v++)for(let j=s[0];j<=d[0];j++){const A=[j*e-t,v*e-t,o*e-t],_=[A[0]+e+2*t,A[1]+e+2*t,A[2]+e+2*t];me(n,A,_,a)&&g.push({x:j,y:v,z:o,level:i,key:he(j,v,o,i)})}return g}function sn(n,e,i=0){if(n.complex)return!1;const t=V(n.level),r=8*V(e.level),a=n.radius-t/32,s=n.carve?a-Math.sqrt(3)*t:Math.sqrt(Math.max(0,a*a-.75*t*t));if(s<=r/2+i)return!1;const[d,m,g]=n.delta,o=d*d+m*m+g*g||1;for(let v=0;v<8;v++){const j=(e.x+(v&1))*r-n.from[0],A=(e.y+(v>>1&1))*r-n.from[1],_=(e.z+(v>>2))*r-n.from[2],q=Math.max(0,Math.min(1,(j*d+A*m+_*g)/o));if((j-q*d)**2+(A-q*m)**2+(_-q*g)**2>=(s-i)**2)return!1}return!0}class it{table=new Int32Array(Ue*4);entries=new Map;levels=new Uint32Array(Se+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const i=new Set;for(const t of e){i.add(t.slot);const r={...t};this.insert(r),this.setOwner(r,t.owner)}for(let t=je-1;t>=0;t--)i.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const i=[];let t=0;for(let r=e.level;r<=Se;r++){if(r>e.level&&!this.levels[r])continue;const a=8*V(r),s=Zn*V(r)+e.blend,d=e.delta.reduce((o,v)=>o*(1+(Math.abs(v)+2*(e.radius+s))/a),1);let m;if(r>e.level&&d>this.entries.size){m=[];for(const o of this.entries.values()){if(o.level!==r||o.buried)continue;const v=[o.x*a,o.y*a,o.z*a];me(e,v,v.map(j=>j+a),e.radius+s)&&m.push(o)}}else if(m=He(e,a,r,0,s),!m)return null;const g=[];for(const o of m){const v=this.entries.get(o.key);v?.buried&&r>e.level||(v?g.push(v):r===e.level&&(g.push(o),t++))}g.length&&i.push({level:r,bricks:g})}return this.entries.size+t<=je?i:null}insert(e){const{x:i,y:t,z:r,level:a}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[a]++;let s=(Math.imul(i,73856093)^Math.imul(t,19349663)^Math.imul(r,83492791)^Math.imul(a,2654435761))&Ue-1;for(;this.table[s*4+3];)s=s+1&Ue-1;e.hash=s*4,this.markHash(e.hash),this.table.set([i,t,r,a<<28|e.slot+1],e.hash)}setOwner(e,i){this.revision++,e.owner=i,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|i<<14|e.slot+1}}const ee=Object.freeze({solid:!0}),zn=Object.freeze({}),Ae=n=>8*V(n),Oe=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1});function Ie(n,e,i=0){const t=V(n.level),r=Ae(e.level),a=i+(n.carve||n.blend?t:t/32),s=[e.x*r-a,e.y*r-a,e.z*r-a];return me(n,s,s.map(d=>d+r+2*a),n.radius+.5*n.blend+(n.blend||n.carve?.5*t:0))}function jn(n){if(n===ee)return 1;if(!n?.children)return 0;let e=0;for(const i of n.children)e+=jn(i);return e}function _e(n,e,i){if(n?.children)return n.children[i];if(!n?.add)return n;if(Ie(n.add,e))return sn(n.add,e)?ee:n}function qn(n,e){if(e.complex||!e.carve||n.level!==e.level)return!1;const i=e.radius-n.radius-(n.blend?.5*V(n.level):0);return i<0?!1:n.from.every((t,r)=>t===e.from[r]&&n.to[r]===e.to[r])?!0:i>.001&&me(e,n.from,n.from,i-.001)&&me(e,n.to,n.to,i-.001)}function Sn(n,e,i,t){if(!n&&i.carve||n===ee&&!i.carve||!Ie(i,e))return n;if(sn(i,e))return i.carve?void 0:ee;const r=n?.add;if(!(r&&qn(r,i))){if(e.level<t||n?.children){const a=[];for(let s=0;s<8;s++){const d=Oe(e,s);a.push(Sn(_e(n,d,s),d,i,t))}return a.every(s=>!s)?void 0:a.every(s=>s===ee)?ee:{children:a}}return n?zn:{add:i}}}function kn(n,e){const{x:i,y:t,z:r,level:a}=n,s=Ae(a),d=Math.max(0,Math.abs(e[0]-(i+.5)*s)-.5*s),m=Math.max(0,Math.abs(e[1]-(t+.5)*s)-.5*s),g=Math.max(0,Math.abs(e[2]-(r+.5)*s)-.5*s),o=Math.sqrt(d*d+m*m+g*g);let v=n.residentTarget;for(;v>0&&o>800*V(v);)v--;for(;v<n.authoredLevel&&o<500*V(v+1);)v++;return v}function en(n,{x:e,y:i,z:t,level:r}){let a=n.get(he(e>>r,i>>r,t>>r))?.node;for(let s=1;s<=r&&a;s++){const d={x:e>>r-s,y:i>>r-s,z:t>>r-s,level:s};a=_e(a,d,d.x&1|(d.y&1)<<1|(d.z&1)<<2)}return a}function rt(n,e,i,t){let r=0;const a=new Set;function s(A,_,q,h){const B=he(A,_,q,h);if(a.has(B))return;const y=en(i,{x:A,y:_,z:q,level:h});!y||y===ee||(a.add(B),r=Math.max(r,h+1))}for(const{x:A,y:_,z:q,level:h,residentTarget:B}of n.values())for(let y=B-1;y>=0;y--){const C=h-y;s(A>>C,_>>C,q>>C,y)}const d=(A,_,q,h)=>a.has(he(A,_,q,h));function m(A,_,q,h,B,y,C){const I={x:h,y:B,z:y,level:C},R=en(i,I);if(!R||R===ee)return!1;for(let S=0;S<8;S++){if(h!==A&&(S&1)!==+(h<A)||B!==_&&(S>>1&1)!==+(B<_)||y!==q&&S>>2!==+(y<q))continue;const z=Oe(I,S);if(_e(R,z,S))return!0}return!1}const g=t&&t.splits.size===a.size&&[...a].every(A=>t.splits.has(A)),o=new Map,v=new Map;function j({x:A,y:_,z:q,level:h}){const B=he(A,_,q,h);if(g&&h===r&&t.finest.has(B)){const S=t.finest.get(B);return o.set(B,S),S}let y=0,C=0;if(e==null){let S=1;for(let z=q-1;z<=q+1;z++)for(let F=_-1;F<=_+1;F++)for(let D=A-1;D<=A+1;D++,S<<=1)h&&!d(D>>1,F>>1,z>>1,h-1)?y|=S:d(D,F,z,h)&&m(A,_,q,D,F,z,h)&&(C|=S)}const I=[];if(y)for(let S=1;S<=h;S++){const z=he(A>>S,_>>S,q>>S,h-S);if(v.has(z)){I.push(v.get(z));continue}let F=0,D=1;for(let le=-1;le<=1;le++)for(let X=-1;X<=1;X++)for(let N=-1;N<=1;N++,D<<=1)d((A>>S)+N,(_>>S)+X,(q>>S)+le,h-S)||(F|=D);v.set(z,F),I.push(F)}for(;I.length;){const S=(1<<I.length)-1;let z=8192;for(const[F,D]of[[A,1],[_,3],[q,9]])(F&S)===0&&(z|=z>>D),(F&S)===S&&(z|=z<<D);if(I.at(-1)&z)break;I.pop()}const R={coarse:y,fine:C,parents:I};return h===r&&o.set(B,R),R}return{split:d,masks:j,splits:a,finest:o}}function An(n,e){const i=n.delta,t=e.delta,r=n.from.map((q,h)=>q-e.from[h]),a=(q,h)=>q[0]*h[0]+q[1]*h[1]+q[2]*h[2],s=a(i,i),d=a(t,t),m=a(i,t),g=a(i,r),o=a(t,r),v=s*d-m*m,j=n.radius+e.radius+.5*Math.max(n.blend,e.blend),A=(q,h)=>(r[0]+q*i[0]-h*t[0])**2+(r[1]+q*i[1]-h*t[1])**2+(r[2]+q*i[2]-h*t[2])**2<=j*j,_=q=>Math.max(0,Math.min(1,q));if(v>0){const q=(m*o-d*g)/v,h=(s*o-m*g)/v;if(q>=0&&q<=1&&h>=0&&h<=1&&A(q,h))return!0}return A(0,_(o/(d||1)))||A(1,_((o+m)/(d||1)))||A(_(-g/(s||1)),0)||A(_((m-g)/(s||1)),1)}function In(n,e,i){return!n||n===e?e:e?n===ee||e===ee?ee:!n.children&&!e.children?zn:{children:Array.from({length:8},(r,a)=>{const s=Oe(i,a);return In(_e(n,s,a),_e(e,s,a),s)})}:n}function _n(n,e,i){return!n||!Ie(i,e)?!1:n.add?An(n.add,i):!n.children||n.children.some((t,r)=>_n(t,Oe(e,r),i))}function st(n,e,i){if(n.singleAdd&&qn(n.singleAdd,e))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const t=e.level,r=V(t),a=i??0,s=i??Math.min(Se,t+1),d=He(e,Ae(a),a,r,e.blend+.5*r);if(!d)return!1;for(const m of d){const g=Sn(n.roots.get(m.key)?.node,m,e,s);g?n.roots.set(m.key,{b:m,node:g}):n.roots.delete(m.key)}if(i==null&&t){const m=He(e,Ae(t),t,r,e.blend+.5*r);if(!m)return!1;for(const g of m)Ie(e,g)&&n.requests.set(g.key,{...g,authoredLevel:t,residentTarget:t,stamp:e.sequence})}if(n.requests.size){const m=new Set(d.map(g=>g.key));for(const[g,o]of n.requests){if(!m.has(he(o.x>>o.level,o.y>>o.level,o.z>>o.level)))continue;const v=en(n.roots,o);(!v||v===ee)&&n.requests.delete(g)}}return n.levels|=1<<t,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function ot(n,e){const i=Ae(n.level);return((n.x+.5)*i-e[0])**2+((n.y+.5)*i-e[1])**2+((n.z+.5)*i-e[2])**2}class at{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,i){this.capacity=e,this.fixed=i==null?null:i+qe,this.clear()}needsUpdate(e){for(const i of this.domains.values())for(const t of i.requests.values())if(kn(t,e)!==t.residentTarget)return!0;return!1}plan(e,i,t){const r=i?.pos??this.eye;if(!e){if(this.fixed!=null||!r||this.eye&&Math.abs(r[0]-this.eye[0])<40&&Math.abs(r[1]-this.eye[1])<40&&Math.abs(r[2]-this.eye[2])<40)return;if(!this.paged&&!this.needsUpdate(r)){this.eye=r;return}}const a=new Map(this.domains),s=new Set;let d=this.nextOwner;if(e){for(const I of t??[])I.owner&&s.add(I.owner);const h=He(e,Ae(0),0,V(e.level),e.blend+.5*V(e.level));if(!h)return null;if(this.fixed!=null)for(const I of a.keys())s.add(I);else for(const I of h)for(const R of this.rootOwners.get(I.key)??[]){if(s.has(R))continue;const S=a.get(R);(S.singleAdd?An(S.singleAdd,e):_n(S.roots.get(I.key).node,I,e))&&s.add(R)}const B=s.size?Math.min(...s):d++,y=a.get(B),C={owner:B,levels:y?.levels??0,roots:new Map(y?.roots),requests:new Map(y?.requests),fresh:!y,singleAdd:s.size===1?y.singleAdd:null};for(const I of s){if(I===B)continue;const R=a.get(I);C.levels|=R.levels;for(const[S,{b:z,node:F}]of R.roots)C.roots.set(S,{b:z,node:In(C.roots.get(S)?.node,F,z)});for(const[S,z]of R.requests)(C.requests.get(S)?.residentTarget??-1)<z.residentTarget&&C.requests.set(S,z);a.delete(I)}if(e.sequence=this.sequence+1,e.owner=B,!st(C,e,this.fixed))return null;e.levels=C.levels,a.set(B,C)}else for(const[h,B]of a){let y;for(const[C,I]of B.requests){const R=kn(I,r);R!==I.residentTarget&&(y??=new Map(B.requests),y.set(C,{...I,residentTarget:R}))}y&&a.set(h,{...B,requests:y})}const m=[...a.values()],g=e?.to??r;let o,v,j=0,A=0;const _=this.capacity;for(;;){o=[],v=0;for(const{owner:y,levels:C,requests:I,roots:R}of m){const S=a.get(y),z=!j&&this.cuts.get(S);if(z){v+=z.interior;for(const L of z.leaves)o.push(L);continue}const F=o.length,D=v,{split:le,masks:X,splits:N,finest:Re}=rt(I,this.fixed,R,this.cuts.get(this.domains.get(y))),be=(L,G)=>{if(!G)return;const{x:te,y:Ce,z:J,level:ce}=L;if(le(te,Ce,J,ce))for(let U=0;U<8;U++){const Q=Oe(L,U);be(Q,_e(G,Q,U))}else if(G===ee)v++;else{G.children&&(v+=jn(G));const U=V(ce),Q=X(L),ye=(2<<Q.parents.length)*U;o.push({...L,key:y+"/"+he(te,Ce,J,ce),pitch:U,owner:y,levels:C,...Q,changed:!!(e&&y===e.owner&&Ie(e,L,ye+V(e.level)))})}};for(const{b:L,node:G}of R.values())be(L,G);!j&&o.length<=_&&this.cuts.set(S,{splits:N,finest:Re,interior:v-D,leaves:o.slice(F).map(L=>L.changed?{...L,changed:!1}:L)})}if(this.fixed!=null){if(o.length>this.capacity)return null;break}if(o.length<=_)break;if(!j)for(const[y,C]of m.entries())m[y]={...C,requests:new Map(C.requests)},a.set(C.owner,m[y]);const h=[];for(const{requests:y}of m)for(const C of y.values())!C.residentTarget||e&&(C.stamp===e.sequence||Ie(e,C))||h.push({requests:y,b:C,dist:ot(C,g)});if(!h.length)return null;h.sort((y,C)=>C.dist-y.dist);const B=Math.min(h.length,Math.max(Math.ceil(h.length/8),o.length-_));for(let y=0;y<B;y++){const{requests:C,b:I}=h[y];C.set(I.key,{...I,residentTarget:I.residentTarget-1})}j+=B}const q=Array(Se+1).fill(0);for(const h of o)q[h.level]++;return{domains:a,joined:s,edited:e?.owner,nextOwner:d,sequence:e?.sequence??this.sequence,leaves:o,eye:e&&!this.coarsened&&!j?null:r,rings:q,interior:v,coarsened:this.coarsened+j,paged:A}}commit({leaves:e,joined:i,edited:t,...r}){if(t&&this.fixed==null){for(const a of i)for(const s of this.domains.get(a).roots.keys()){const d=this.rootOwners.get(s);d.delete(a),d.size||this.rootOwners.delete(s)}for(const a of r.domains.get(t).roots.keys())this.rootOwners.has(a)||this.rootOwners.set(a,new Set),this.rootOwners.get(a).add(t)}Object.assign(this,r)}}const lt=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,ct=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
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
`,ut=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,H=512,ge=16,ft=10**3,nn=512,tn=512,Le=24576,Fe=512,Cn=256,dt=24,ht=28,pt=new Ze,ve=new WeakMap,fe=4,se=8,gt=16,Mn=32,vt=64,$=128,mt=256,rn=3500,on=[["params",Fe*Cn,vt|se],["table",Ue*16,$|se],["pool",je*ie,$|fe|se],["jobs",Le*16,$|se],["scratch",ge*17**3*8,$],["vertices",H*nn*dt,$|Mn|fe|se],["appearance",H*nn*ht,$|Mn|fe|se],["quads",H*tn*8,$],["draws",H*8,$|fe],["indices",H*tn*6*4,$|gt|fe],["merged",20,$|mt|se|fe],["cellIds",ge*ft*4,$],["rings",H*48,$|se],["history",rn*ie,$|fe|se],["filtered",je*512,$|fe|se]],En=new Set([5,6,7,8,9,10,12]),bt=on.reduce((n,[,e],i)=>n+(En.has(i)?e:0),0),yt=on.reduce((n,[,e])=>n+e,0),Ye={brush:[0,1,2,3,13,14],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])Ye[n+"_interior"]=Ye[n];const wt=[2197,2926,3269,3485,3701,3917,4133,4349];function Tn(n){const e=n?.backend,i=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function Ln(n){const e=r=>n.createShaderModule({code:lt+`
`+r}),i=e(ct),t=e(`const vertexLimit = ${nn}u;
const quadLimit = ${tn}u;
`+ut);return Object.keys(Ye).map(r=>({label:"Clay V2 "+r,layout:"auto",compute:{module:r==="brush"?i:t,entryPoint:r}}))}const We=new WeakMap;function At(n){if(!Tn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(ve.has(e))return Promise.resolve(!0);if(!We.has(e)){const i=Promise.resolve().then(async()=>{if(ve.has(e))return!0;if(!e.createComputePipelineAsync)Fn(e);else{const t=await Promise.all(Ln(e).map(async r=>[r.compute.entryPoint,await e.createComputePipelineAsync(r)]));ve.has(e)||ve.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>We.delete(e));We.set(e,i)}return We.get(e)}function Fn(n){if(ve.has(n))return ve.get(n);const e=Object.fromEntries(Ln(n).map(i=>[i.compute.entryPoint,n.createComputePipeline(i)]));return ve.set(n,e),e}function xt(n,e,i){const t=new Bn,r=new wn(new Float32Array(18),6),a=new wn(new Float32Array(21),7),s=new Hn(new Uint32Array(3),1),d=new Yn(new Uint32Array(5),1),m=[[r,5],[a,6],[s,9],[d,10]];for(const[o,v]of m)n.get(o).buffer=e[v];t.setAttribute("position",new Te(r,3,0)),t.setAttribute("normal",new Te(r,3,3)),t.setAttribute("color",new Te(a,3,0)),t.setAttribute("aRoughMetal",new Te(a,2,3)),t.setAttribute("aFlatness",new Te(a,2,5)),t.setIndex(s),t.setIndirect(d,0),t.boundingBox=new de,t.boundingSphere=new Xn,t.userData.hasFacetedVertices=!1;const g=new Kn(t,i);return g.name="Clay V2 WebGPU surface",g.visible=g.frustumCulled=!1,g.raycast=()=>{},{mesh:g,release(){for(const[o]of m)n.get(o).buffer={destroy(){}};t.dispose();for(const[o]of m)n.delete?.(o)}}}function It({renderer:n,material:e,group:i,baseVoxelSize:t=.006,displayLevel:r,maxPages:a=1/0}={}){if(a!==1/0&&(!Number.isSafeInteger(a)||a<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||r!=null&&(!Number.isInteger(r)||r<-qe||r>Se-qe))throw new RangeError("Invalid Clay V2 grid");const s=new at(H,r),d=[],m=new Qe,g=new Qe,o=new Gn,v=new Ze,j=new de,A=new de,_=new Qe;let q=0;o.name="Clay V2",i?.add(o);const h=new it,B=new Map,y=new Set,C=[],I=[],R=new Set,S=new Set;let z=!1;const F=new Uint32Array(Fe*64),D=new Float32Array(F.buffer),le=new Int32Array(Le*4),X=[],N=[],Re=[],be=new Ze,L={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(r??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let G,te,Ce,J,ce=!1,U=0,Q=0,ye=0,we=[],De=0,xe=null;function pe(f){return L.lastRefusal=f,L.refusals++,!1}function Ne(){if(ce||!e||!Tn(n))return!1;if(J)return G===n.backend.device;G=n.backend.device,te=Qn(G);const f=te.getStats();if(f.liveBytes+f.retiredBytes+yt>f.limitBytes)return!1;try{return Ce=Fn(G),an()?(J=d[0],!0):!1}catch(c){for(const p of N.splice(0))te.retire(p);return L.initializationError=c.message,!1}}function an(){const f=d.length,c=N.slice(),p=[];try{for(const[b,[T,P,l]]of on.entries()){if(f&&!En.has(b))continue;const x="Clay V2 "+T+(f?"/"+f:""),k=te.allocate({label:x,size:P,usage:l});if(!k)throw new Error("Allocation refused");p.push(k),c[b]=k}const w={...xt(n.backend,c,e),buffers:c,owned:p,groups:new Map,previous:[],ringInfo:new Uint32Array(H*12)};return f||N.push(...c),o.add(w.mesh),d.push(w),!0}catch(w){for(const b of p)te.retire(b);return L.initializationError=w.message,!1}}function ln(...f){const{liveBytes:c,retiredBytes:p,limitBytes:w}=te.getStats(),b=Math.floor((w-c-p)/bt);s.capacity=H*Math.min(a,d.length+b);const T=s.plan(...f);for(;T&&T.leaves.length>d.length*H;)if(!an())return s.capacity=d.length*H,s.plan(...f);return T}Ne();function Ve(f,c=0,p){const w=Q++*64;return F.set([f,h.entries.size,c,p?.levels??0,p?.owner??0],w),D[w+5]=t,F[w+17]=Number(ke&&r==null),p&&(D.set([p.brushRadius,p.strength,...p.from,p.blend,...p.delta],w+6),D[w+35]=127/32*V(p.level),F[w+15]=p.paint,F.set([p.carve===2?2:p.op,p.shape,p.mask],w+16),D[w+19]=p.tube,D.set(p.rotation,w+20),D.set(p.scale,w+24),D.set(p.point,w+28),D.set(p.normal,w+32)),w*4}function Ge({x:f,y:c,z:p,slot:w},b=!1,T=0){const P=w|T<<16;le.set([f,c,p,b?~P:P],U++*4)}function Xe(f){s.commit(f),Ke=f.leaves;const c=f.edited&&!f.coarsened&&f.joined?.size<=1,p=new Set;for(const b of f.leaves)(!c||b.owner===f.edited)&&p.add(b.key);for(const[b,T]of B)c&&T.owner!==f.edited||p.has(b)||(B.delete(b),y.delete(T),C.push(T.globalSlot),L.recycledBlocks++);const w=J.mesh.geometry.boundingBox.makeEmpty();for(const b of f.leaves){const{x:T,y:P,z:l,pitch:x,coarse:k,fine:M}=b;let u=B.get(b.key);if(!u){const oe=new de,ae=C.pop()??B.size;u={...b,globalSlot:ae,page:d[Math.floor(ae/H)],slot:ae%H,box:oe},B.set(b.key,u),y.add(u)}if(u.parents===b.parents&&!b.changed&&!y.has(u)&&u.levels===b.levels){w.union(u.box);continue}const E=1<<b.parents.length,O=x*t;u.box.min.set(T*8-E,P*8-E,l*8-E).multiplyScalar(O),u.box.max.set(T*8+8+E,P*8+8+E,l*8+8+E).multiplyScalar(O),w.union(u.box),(b.changed||u.coarse!==k||u.fine!==M||b.parents.length!==u.parents.length||b.parents.some((oe,ae)=>oe!==u.parents[ae]))&&y.add(u),u.levels=b.levels,u.parents=b.parents;const{ringInfo:W}=u.page,Y=H*4+u.slot*8;b.parents.some((oe,ae)=>W[Y+ae]!==oe>>>0)&&(W.set(b.parents,Y),u.page.parentLo=Math.min(u.page.parentLo??H,u.slot),u.page.parentHi=Math.max(u.page.parentHi??0,u.slot+1)),u.coarse=k,u.fine=M;const K=b.level|b.parents.length<<9,ne=b.owner<<8|b.levels,ue=4*u.slot;(W[ue]!==k||W[ue+1]!==M||W[ue+2]!==K||W[ue+3]!==ne)&&(W.set([k,M,K,ne],ue),u.page.ringLo=Math.min(u.page.ringLo??H,u.slot),u.page.ringHi=Math.max(u.page.ringHi??0,u.slot+1))}for(const{mesh:b}of d)b.geometry.boundingBox.copy(w),w.getBoundingSphere(b.geometry.boundingSphere),b.geometry.userData.hasFacetedVertices=J.mesh.geometry.userData.hasFacetedVertices;L.displayVoxelSize=V(Math.max(0,f.rings.findLastIndex(b=>b)))*t}let ke=!1,Ke=[],Me=0,Z=null;const re=[],Be=[],Je=Array.from({length:rn},(f,c)=>c);function cn(){const{domains:f,nextOwner:c,sequence:p,eye:w,rings:b,interior:T,coarsened:P,paged:l}=s;return{resolveFaces:ke,domains:f,nextOwner:c,sequence:p,eye:w,rings:b,interior:T,coarsened:P,paged:l,leaves:Ke,bricks:Array.from(h.entries.values(),x=>({...x})),bounds:j.clone(),faceted:J.mesh.geometry.userData.hasFacetedVertices,pitch:L.authoredVoxelSize}}function Ee(f){for(const c of f.slots.values())Je.push(c)}function un(){Me++}function fn(){return!Me||--Me||!Z?!1:(re.push(Z),Z=null,!0)}function dn(f){const c=new Set(f.flatMap(w=>w.bricks));let p=Z?.slots.size??0;for(const w of c)Z?.slots.has(w.slot)||p++;if(p>rn)return pe("history capacity");if(!Z){for(const w of Be.splice(0))Ee(w);re.length>=32&&Ee(re.shift()),Z={state:cn(),slots:new Map}}for(;Je.length<p-Z.slots.size;)Ee(re.shift());return!0}function hn(f){const c=R.has(f);if(R.add(f),Z.slots.has(f))return 0;const p=Je.pop();return Z.slots.set(f,p),c||S.has(p)?(S.add(p),p+1):(I.push(f,p),0)}function pn(f,c){if(Me||!f.length)return!1;(X.length||y.size)&&vn();const p=f.pop(),{bricks:w,bounds:b,faceted:T,pitch:P,...l}=p.state;p.state=cn();const x=G.createCommandEncoder();for(const[k,M]of p.slots){const u=k*ie,E=M*ie;x.copyBufferToBuffer(N[2],u,N[14],0,ie),x.copyBufferToBuffer(N[13],E,N[2],u,ie),x.copyBufferToBuffer(N[14],0,N[13],E,ie)}G.queue.submit([x.finish()]),c.push(p),h.restore(w),j.copy(b),L.authoredVoxelSize=P,J.mesh.geometry.userData.hasFacetedVertices=T,s.clear();for(const[k,M]of l.domains)for(const u of M.roots.keys())s.rootOwners.has(u)||s.rootOwners.set(u,new Set),s.rootOwners.get(u).add(k);ke=l.resolveFaces,Xe(l);for(const k of B.values())y.add(k);if(!B.size){we=[];for(const k of d)k.previous=[],k.mesh.visible=!1,G.queue.writeBuffer(k.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function Pn(f){const c=!Me;c&&un();try{return On(f)}finally{c&&fn()}}function On(f){if(!Ne())return pe("unavailable");const c=tt(f,t);if(!c)return pe("invalid segment");if(c.carve&&!B.size)return!1;if(c.op>=3){if(c.op===3&&!c.mask)return!1;const l=new Map;for(const u of h.entries.values()){if(u.buried)continue;const{x:E,y:O,z:W,level:Y,owner:K}=u,ne=8*V(Y),ue=[E*ne,O*ne,W*ne];if(!me(c,ue,ue.map(ae=>ae+ne),c.radius))continue;const oe=K*8+Y;l.has(oe)||l.set(oe,{owner:K,level:Y,bricks:[]}),l.get(oe).bricks.push(u)}const x=[...l.values()],k=x.reduce((u,E)=>u+E.bricks.length,0);if(!k)return!1;if(U+k+2*B.size>Le||Q+x.length+Math.ceil(B.size/ge)+3*d.length-1>Fe)return pe("command capacity");if(!dn(x))return!1;xe??=De;for(const{owner:u,level:E,bricks:O}of x){const W=U;for(const K of O)Ge(K,!1,hn(K.slot));const Y=s.domains.get(u).levels&(2<<E)-1;X.push(["brush",Ve(W,E,{...c,owner:u,levels:Y}),8,O.length])}if(c.op===7&&X.push(u=>{for(const{bricks:E}of x)for(const{slot:O}of E)u.copyBufferToBuffer(N[14],O*512,N[2],O*ie,512)}),c.op===3&&c.mask&3<<28&&(c.paint>>>28&3)===2)for(const u of d)u.mesh.geometry.userData.hasFacetedVertices=!0;if(c.op===4||c.op===6){const u=V(c.level)*t*1.5;j.expandByScalar(u).intersect(J.mesh.geometry.boundingBox)}const M=new Map;for(const{owner:u,level:E}of x)M.set(u,Math.max(M.get(u)??0,V(E)));for(const u of B.values()){const E=M.get(u.owner);if(!E)continue;const O=8*u.pitch,W=(2<<u.parents.length)*u.pitch+E,Y=[u.x*O-W,u.y*O-W,u.z*O-W];me(c,Y,Y.map(K=>K+O+2*W),c.radius)&&y.add(u)}return!0}const p=h.plan(c);if(!p)return pe("authored capacity");const w=ln(c,null,p[0]?.bricks);if(!w)return pe("display capacity");const b=new Set;for(const l of p)if(l.level>c.level){const x=Math.sqrt(6)*V(c.level)+Math.sqrt(3)*V(l.level);l.bricks=l.bricks.filter(k=>w.joined.has(k.owner)?(c.op===0&&sn(c,k,x)&&b.add(k),!0):!1)}if(w.joined.size>1){const l=new Map;for(const x of h.entries.values()){if(x.buried||b.has(x)||!w.joined.has(x.owner))continue;const k=x.level,M=c.levels&~s.domains.get(x.owner).levels&(1<<k)-1;if(!M)continue;const u=k<<8|M;l.has(u)||l.set(u,{level:k,parents:M,bricks:[]}),l.get(u).bricks.push(x)}p.unshift(...[...l.values()].sort((x,k)=>x.level-k.level))}const T=w.leaves.length,P=p.reduce((l,x)=>l+x.bricks.length,0);if(U+P+2*T>Le||Q+p.length+Math.ceil(T/ge)+3*d.length-1>Fe)return pe("command capacity");if(!P||!dn(p))return!1;if(!ke&&(c.complex||c.carve)){ke=!0;for(const l of B.values())y.add(l)}if(w.joined.size>1){for(const l of h.entries.values())w.joined.has(l.owner)&&h.setOwner(l,c.owner);for(let l=4;l<Q*64;l+=64)w.joined.has(F[l])&&(F[l]=c.owner);ye=0}xe??=De;for(const{level:l,bricks:x,parents:k}of p){if(!x.length)continue;const M=U;for(const E of x){const O=E.slot===void 0;O&&(h.insert(E),h.setOwner(E,c.owner)),E.buried=b.has(E),Ge(E,O||E.buried,hn(E.slot))}const u=k?{...c,carve:2,levels:k}:c;X.push(["brush",Ve(M,l,u),8,x.length])}return L.authoredVoxelSize=V(c.level)*t,(c.paint>>>28&3)===2&&(J.mesh.geometry.userData.hasFacetedVertices=!0),Xe(w),B.size?c.carve?j.intersect(J.mesh.geometry.boundingBox):(A.makeEmpty().expandByPoint(_.fromArray(c.from)).expandByPoint(_.fromArray(c.to)).expandByScalar(c.radius+1.5*V(c.level)),A.min.multiplyScalar(t),A.max.multiplyScalar(t),j.union(A)):j.makeEmpty(),!0}function Rn(f,c){o.updateWorldMatrix(!0,!0,!0),L.visibilityFallback=null;const p=f?.cameras?.[0]??f;v.equals(o.matrixWorld)?q&&q--:(v.copy(o.matrixWorld),q=12);const w=!c&&!q&&r==null;if(p?.matrixWorld&&w){f.cameras?.length||p.updateWorldMatrix?.(!0,!1),m.setFromMatrixPosition(p.matrixWorld);const k=f.cameras?.[1]?.matrixWorld;if(k&&m.lerp(g.setFromMatrixPosition(k),.5),o.worldToLocal(m).divideScalar(t),Number.isFinite(m.lengthSq())&&o.matrixWorld.determinant()!==0){const M=ln(null,{pos:m.toArray()});M&&U+2*M.leaves.length<=Le&&Q+Math.ceil(M.leaves.length/ge)+3*d.length-1<=Fe&&Xe(M)}}const b=[...B.values()];if(!f)return b;function T(k){return L.visibilityFallback=k,b}const P=f.isArrayCamera||f.cameras?.length>0,l=P?f.cameras:[f];if(!l?.length)return T("waiting for eyes");for(let k=0;k<l.length;k++){const M=l[k];P||M.updateWorldMatrix?.(!0,!1);const u=M?.projectionMatrix,E=M?.matrixWorldInverse,O=M?.coordinateSystem??f.coordinateSystem??yn;if(!u?.isMatrix4||!E?.isMatrix4||u.equals(pt)||O!==yn&&O!==Wn)return T("invalid eye");be.multiplyMatrices(u,E).multiply(o.matrixWorld);const W=be.determinant();if(!Number.isFinite(W)||W===0)return T("invalid transform");const Y=Re[k]??=new Un;if(Y.setFromProjectionMatrix(be,O,M.reversedDepth??f.reversedDepth),Y.planes.some(K=>!Number.isFinite(K.constant+K.normal.lengthSq())))return T("invalid frustum")}const x=b.filter(k=>l.some((M,u)=>Re[u].intersectsBox(k.box)));if(c&&P&&x.length&&x.length<b.length){const k=new Set(x.map(M=>M.owner));return b.filter(M=>k.has(M.owner))}return P&&!x.length?T("stereo all-miss"):x}function gn(f,c,p,w,b,{buffers:T,groups:P}=J){const l=Ce[c];let x=P.get(l);x||P.set(l,x=new Map),x.has(p)||x.set(p,G.createBindGroup({layout:l.getBindGroupLayout(0),entries:Ye[c].map(k=>({binding:k,resource:k===0?{buffer:T[0],offset:p,size:Cn}:{buffer:T[k]}}))})),f.setPipeline(l),f.setBindGroup(0,x.get(p)),w&&f.dispatchWorkgroups(w,b,1)}function Dn(){if(!Ne())return!1;if(z)return!0;const f=G.createCommandEncoder(),c=f.beginComputePass();G.queue.writeBuffer(N[0],0,new Uint32Array(2)),B.size||G.queue.writeBuffer(N[10],0,new Uint32Array([0,1,0,0,0]));for(const p of["brush","resample_interior","dual_interior","edges_interior","compact"])gn(c,p,0,p==="brush"?1:0,1);return c.end(),G.queue.submit([f.finish()]),z=!0,!0}function vn(f,{strokeActive:c=!1}={}){if(De++,!B.size&&!X.length||!Ne())return!1;const p=performance.now(),w=Rn(f,c);if(!X.length&&!y.size&&we.length===w.length&&w.every((l,x)=>we[x]===l))return!1;L.lastBrushBricks=U,L.lastDisplayBlocks=y.size;const b=G.queue;for(const l of d)l.shown=[],l.pending=[];for(const l of y)l.page.pending.push(l);y.clear();for(const l of w)l.page.shown.push(l);for(const l of d){const x=l.shown;if(!l.pending.length&&x.length===l.previous.length&&x.every((M,u)=>M===l.previous[u]))continue;const k=[[],[]];for(const M of l.pending)k[+!!l.ringInfo[M.slot*4]].push(M);if(l.ringHi){const M=l.ringLo*4;b.writeBuffer(l.buffers[12],M*4,l.ringInfo,M,l.ringHi*4-M),l.ringLo=H,l.ringHi=0}if(l.parentHi){const M=H*4+l.parentLo*8;b.writeBuffer(l.buffers[12],M*4,l.ringInfo,M,(l.parentHi-l.parentLo)*8),l.parentLo=H,l.parentHi=0}for(const[M,u]of k.entries()){const E=M?"":"_interior";for(let O=0;O<u.length;O+=ge){const W=Ve(U),Y=Math.min(ge,u.length-O);let K=0;for(let ne=O;ne<O+Y;ne++)Ge(u[ne]),M&&(K=Math.max(K,l.ringInfo[u[ne].slot*4+2]>>>9));X.push(["resample"+E,W,Math.ceil(wt[K]/64),Y,l],["dual"+E,W,16,Y,l],["edges"+E,W,12,Y,l])}}if(b.writeBuffer(l.buffers[10],0,new Uint32Array([0,1,0,0,0])),x.length){const M=Ve(U);for(const u of x)Ge(u);X.push(["compact",M,x.length,1,l])}l.previous=x,l.mesh.visible=x.length>0}if(ye!==h.revision){const{dirtyMin:l,dirtyMax:x}=h;x>l&&b.writeBuffer(N[1],l*4,h.table,l,x-l),h.dirtyMin=h.table.length,h.dirtyMax=0,ye=h.revision}Q&&b.writeBuffer(N[0],0,F,0,Q*64),U&&b.writeBuffer(N[3],0,le,0,U*4);const T=G.createCommandEncoder();if(T.copyBufferToBuffer)for(let l=0;l<I.length;l+=2)T.copyBufferToBuffer(N[2],I[l]*ie,N[13],I[l+1]*ie,ie);let P;for(const l of X)if(typeof l=="function"){if(!T.copyBufferToBuffer)continue;P?.end(),P=null,l(T)}else P??=T.beginComputePass(),gn(P,...l);return P?.end(),b.submit([T.finish()]),xe!==null&&(L.triggerToSubmitFrames=De-xe),xe=null,we=w,R.clear(),S.clear(),U=Q=I.length=X.length=0,L.lastComputeCpuMs=performance.now()-p,!0}function mn(){for(const f of[...re,...Be])Ee(f);Z&&Ee(Z),Z=null,ke=!1,Ke=[],re.length=Be.length=Me=0,j.makeEmpty(),h.clear(),B.clear(),C.length=0,s.clear(),y.clear(),R.clear(),S.clear(),ye=U=Q=I.length=X.length=0,xe=null,we=[],L.visibilityFallback=null;for(const f of d){f.previous=f.pending=f.shown=[];const{mesh:c}=f;c.visible=!1,c.geometry.boundingBox.makeEmpty(),c.geometry.boundingSphere.makeEmpty(),c.geometry.userData.hasFacetedVertices=!1}}function Nn(){if(ce||(ce=!0,mn(),o.removeFromParent(),!J))return;const f=G.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const c of d.splice(0)){c.mesh.removeFromParent(),f.then(c.release,c.release);for(const p of c.owned)te.retire(p,f);c.groups.clear()}N.length=0,J=null}function bn(){const f=te?.getStats(),c=t*V(Math.max(0,h.levels.findLastIndex(w=>w))),p=t*V(Math.max(0,h.levels.findIndex(w=>w)));return{...L,canUndo:!!re.length,canRedo:!!Be.length,historyDepth:re.length,tableRevision:h.revision,displayPages:d.length,displayCapacity:d.length*H,...h.getStats(),voxelSize:p,minVoxelSize:c,chunks:h.entries.size,meshChunks:B.size,triangles:B.size?null:0,meshBackend:"gpu",activeBricks:h.entries.size,displayBlocks:B.size,interiorBlocks:s.interior,coarsenedRequests:s.coarsened,pagedBlocks:s.paged,displayRings:s.rings.slice(),ringBias:0,pendingDisplayBlocks:y.size,visibleBlocks:we.length,gpuPeakBytes:f?.peakBytes??0,gpuLiveBytes:f?.liveBytes??0,gpuRetiredBytes:f?.retiredBytes??0,ready:!!J&&!ce}}function Vn(f=new de){return f.copy(j)}return{beginStroke:un,endStroke:fn,undo:()=>pn(re,Be),redo:()=>pn(Be,re),applyStrokeSegment:Pn,warmupGpu:Dn,flushCompute:vn,getBounds:Vn,getMeshGroup:()=>o,clear:mn,dispose:Nn,getStats:bn,getTelemetry:bn}}function _t(n,e){const i=new de,t=new Bn;t.boundingBox=new de;const r={visible:!0,geometry:t},a=new Map,s=new Map([["v2",r]]);function d(g=new de){return Jn(n,g),e.v2Engine?g.union(e.v2Engine.getBounds(i)):g}function m(){const g=n.getStats(),o=e.v2Engine?.getStats();if(!o)return g;const v={canUndo:o.canUndo,canRedo:o.canRedo};return o.meshChunks?{...g,...v,chunks:g.chunks+o.chunks,meshChunks:g.meshChunks+o.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:g.chunks?Math.max(g.voxelSize,o.voxelSize):o.voxelSize,minVoxelSize:g.chunks?Math.min(g.minVoxelSize,o.minVoxelSize):o.minVoxelSize}:{...g,...v}}return new Proxy(n,{set:(g,o,v)=>Reflect.set(g,o,v),get(g,o){if(o==="getStats")return m;if(o==="getBounds")return d;if((o==="meshBackend"||o==="chunkMeshes"||o==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(i).isEmpty())return o==="meshBackend"?"v2":o==="hasInstalledSurface"?!0:(g.meshBackend==="cpu"?t.boundingBox.copy(i):d(t.boundingBox),g.chunkMeshes.size?new Map(g.chunkMeshes).set("v2",r):s);const v=g[o];return typeof v!="function"?v:(a.has(v)||a.set(v,v.bind(g)),a.get(v))}})}export{ht as APPEARANCE_BYTES,yt as ARENA_BYTES,it as AuthoredPool,xn as LIMIT_BYTES,H as PAGE_BLOCKS,bt as PAGE_BYTES,tn as SLOT_QUADS,nn as SLOT_VERTICES,$n as V2Allocator,dt as VERTEX_BYTES,et as brushLevel,It as createClayV2Engine,_t as createV2LayerView,Tn as isWebGPUReady,At as prewarmClayV2Pipelines};
