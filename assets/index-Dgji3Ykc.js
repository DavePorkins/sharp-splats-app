import{G as Hn,e as nn,g as pe,B as jn,V as Ue,W as xn,d_ as Yn,dt as Xn,a3 as kn,a as Kn,e4 as Jn,a4 as Le,a1 as Qn,d as $n}from"./OrbitControls-B3DnL_jJ.js";import{v as Zn}from"./main-s3MKDIgV.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-DhC0MoAi.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const Mn=224*1024*1024,en=new WeakMap;function et(n){return en.has(n)||en.set(n,new nt(n)),en.get(n)}class nt{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:i}=e,t=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||t>Mn)return null;let r;try{r=this.device.createBuffer(e)}catch{return null}return r?(this.#t.set(r,i),this.#e+=i,this.#i=Math.max(t,this.#i),r):null}retire(e,i){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const r=()=>{e.destroy(),this.#n-=t};if(!i)r();else return i.then(r,r)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:Mn}}}const qe=8192,le=656*4,Ye=qe*2,Se=4,Ae=7,tt=127/32,V=n=>16/(1<<n);function it(n,e,i=0){const t=n>=96*e?-4:n>=48*e?-3:n>=24*e?-2:n>=12*e?-1:3;return Math.max(-Se,Math.min(i,t)||0)}function ge(n,e,i,t=0){return n+32768+65536*(e+32768+65536*(i+32768+65536*t))}const Re=n=>Math.max(0,Math.min(1,n)),je=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function rt(n){const e=n.color??[123,196,247],i=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(i[0],i[1],i[2])<=1&&typeof e!="number"?255:1,r=l=>Math.round(Re(i[l]*t/255)*255);return(r(0)|r(1)<<8|r(2)<<16|Math.round(3*Re(n.roughness??.65))<<24|Math.round(3*Re(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function st(n,e){if(!n)return null;const i=je(n.from??n.to).map(M=>M/e),t=je(n.to??n.from).map(M=>M/e),r=n.radius/e,l=n.detailLevel??0;if(!Number.isInteger(l)||l<-Se||l>3)return null;const s=Se+it(n.radius,e,l),d=Re(n.strength??1),m=Re(n.blend??0)*r;if(![...i,...t,r,d,m].every(Number.isFinite)||!(r>0&&d>0)||!Number.isInteger(s)||s<0||s>Ae)return null;const g=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),a=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),v=je(n.shapeScale??[1,1,1]),z=n.torusTubeRatio??.35,q=n.quaternion??[0,0,0,1],I=[...je(q),q.w??q[3]],S=Math.hypot(...I),h=je(n.plane?.point??(g===6?null:[0,0,0])).map(M=>M/e),k=je(n.plane?.normal??(g===6?null:[0,1,0])),y=Math.hypot(...k);if(g<0||g===2||a<0||!v.every(M=>Number.isFinite(M)&&M>0)||!Number.isFinite(z)||z<=.05||z>.95||![S,y,...h].every(Number.isFinite)||!S||!y)return null;const C=n.channels??{},_=["color","roughness","metallic","flatness","glass"].reduce((M,N,R)=>C[N]??R!==4?M|[16777215,3<<24,3<<26,3<<28,1<<30][R]:M,0),O=r*Math.max(1,...v)*(a===1?Math.sqrt(3):a===2||a===3?Math.SQRT2:1),j=t.map((M,N)=>M-i[N]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:g,shape:a,scale:v,tube:z,mask:_,point:h,normal:k.map(M=>M/y),rotation:I.map(M=>M/S),complex:a!==0||v.some(M=>M!==1),from:i,to:t,delta:j,radius:O,brushRadius:r,level:s,strength:d,blend:m,carve:n.op==="carve",paint:rt(n)}}function be({from:n,delta:e},i,t,r){const l=[0,1];for(let s=0;s<3;s++){if(!e[s])continue;const d=(i[s]-n[s])/e[s],m=(t[s]-n[s])/e[s];d>0&&d<1&&l.push(d),m>0&&m<1&&l.push(m)}l.length>2&&l.sort((s,d)=>s-d);for(let s=1;s<l.length;s++){const d=(l[s-1]+l[s])/2;let m=0,g=0,a=0;for(let z=0;z<3;z++){const q=n[z]+d*e[z];if(q>=i[z]&&q<=t[z])continue;const I=n[z]-(q<i[z]?i[z]:t[z]);m+=e[z]**2,g+=e[z]*I,a+=I*I}const v=m?Math.max(l[s-1],Math.min(l[s],-g/m)):0;if((m*v+2*g)*v+a<=r*r)return!0}return!1}function Xe(n,e,i,t=0,r=0){const l=n.radius+r,s=[],d=[];let m=1;for(let a=0;a<3;a++)if(s[a]=Math.floor((Math.min(n.from[a],n.to[a])-l-t)/e),d[a]=Math.floor((Math.max(n.from[a],n.to[a])+l+t)/e),m*=d[a]-s[a]+1,s[a]<-32768||d[a]>32767||m>qe*8)return null;const g=[];for(let a=s[2];a<=d[2];a++)for(let v=s[1];v<=d[1];v++)for(let z=s[0];z<=d[0];z++){const q=[z*e-t,v*e-t,a*e-t],I=[q[0]+e+2*t,q[1]+e+2*t,q[2]+e+2*t];be(n,q,I,l)&&g.push({x:z,y:v,z:a,level:i,key:ge(z,v,a,i)})}return g}class ot{table=new Int32Array(Ye*4);entries=new Map;levels=new Uint32Array(Ae+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const i=new Set;for(const t of e){i.add(t.slot);const r={...t};this.insert(r),this.setOwner(r,t.owner)}for(let t=qe-1;t>=0;t--)i.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const i=[];let t=0;for(let r=e.level;r<=Ae;r++){if(r>e.level&&!this.levels[r])continue;const l=8*V(r),s=tt*V(e.level)+e.blend,d=e.delta.reduce((a,v)=>a*(1+(Math.abs(v)+2*(e.radius+s))/l),1);let m;if(r>e.level&&d>this.entries.size){m=[];for(const a of this.entries.values()){if(a.level!==r)continue;const v=[a.x*l,a.y*l,a.z*l];be(e,v,v.map(z=>z+l),e.radius+s)&&m.push(a)}}else if(m=Xe(e,l,r,0,s),!m)return null;const g=[];for(const a of m){const v=this.entries.get(a.key);v?g.push(v):r===e.level&&(g.push(a),t++)}g.length&&i.push({level:r,bricks:g})}return this.entries.size+t<=qe?i:null}insert(e){const{x:i,y:t,z:r,level:l}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[l]++;let s=(Math.imul(i,73856093)^Math.imul(t,19349663)^Math.imul(r,83492791)^Math.imul(l,2654435761))&Ye-1;for(;this.table[s*4+3];)s=s+1&Ye-1;e.hash=s*4,this.markHash(e.hash),this.table.set([i,t,r,l<<28|e.slot+1],e.hash)}setOwner(e,i){this.revision++,e.owner=i,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|i<<14|e.slot+1}}const te=Object.freeze({solid:!0}),qn=Object.freeze({}),we=n=>8*V(n),De=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1});function Ie(n,e,i=0){const t=V(n.level),r=we(e.level),l=i+(n.carve||n.blend?t:t/32),s=[e.x*r-l,e.y*r-l,e.z*r-l];return be(n,s,s.map(d=>d+r+2*l),n.radius+.5*n.blend+(n.blend||n.carve?.5*t:0))}function Sn(n,e){if(n.complex)return!1;const i=V(n.level),t=we(e.level),r=n.radius-i/32,l=n.carve?r-Math.sqrt(3)*i:Math.sqrt(Math.max(0,r*r-.75*i*i));if(l<=t/2)return!1;const[s,d,m]=n.delta,g=s*s+d*d+m*m||1;for(let a=0;a<8;a++){const v=(e.x+(a&1))*t-n.from[0],z=(e.y+(a>>1&1))*t-n.from[1],q=(e.z+(a>>2))*t-n.from[2],I=Math.max(0,Math.min(1,(v*s+z*d+q*m)/g));if((v-I*s)**2+(z-I*d)**2+(q-I*m)**2>=l*l)return!1}return!0}function An(n){if(n===te)return 1;if(!n?.children)return 0;let e=0;for(const i of n.children)e+=An(i);return e}function _e(n,e,i){if(n?.children)return n.children[i];if(!n?.add)return n;if(Ie(n.add,e))return Sn(n.add,e)?te:n}function In(n,e){if(e.complex||!e.carve||n.level!==e.level)return!1;const i=e.radius-n.radius-(n.blend?.5*V(n.level):0);return i<0?!1:n.from.every((t,r)=>t===e.from[r]&&n.to[r]===e.to[r])?!0:i>.001&&be(e,n.from,n.from,i-.001)&&be(e,n.to,n.to,i-.001)}function _n(n,e,i,t){if(!n&&i.carve||n===te&&!i.carve||!Ie(i,e))return n;if(Sn(i,e))return i.carve?void 0:te;const r=n?.add;if(!(r&&In(r,i))){if(e.level<t||n?.children){const l=[];for(let s=0;s<8;s++){const d=De(e,s);l.push(_n(_e(n,d,s),d,i,t))}return l.every(s=>!s)?void 0:l.every(s=>s===te)?te:{children:l}}return n?qn:{add:i}}}function Bn(n,e){const{x:i,y:t,z:r,level:l}=n,s=we(l),d=Math.max(0,Math.abs(e[0]-(i+.5)*s)-.5*s),m=Math.max(0,Math.abs(e[1]-(t+.5)*s)-.5*s),g=Math.max(0,Math.abs(e[2]-(r+.5)*s)-.5*s),a=Math.sqrt(d*d+m*m+g*g);let v=n.residentTarget;for(;v>0&&a>800*V(v);)v--;for(;v<n.authoredLevel&&a<500*V(v+1);)v++;return v}function tn(n,{x:e,y:i,z:t,level:r}){let l=n.get(ge(e>>r,i>>r,t>>r))?.node;for(let s=1;s<=r&&l;s++){const d={x:e>>r-s,y:i>>r-s,z:t>>r-s,level:s};l=_e(l,d,d.x&1|(d.y&1)<<1|(d.z&1)<<2)}return l}function at(n,e,i,t){let r=0;const l=new Set;function s(q,I,S,h){const k=ge(q,I,S,h);if(l.has(k))return;const y=tn(i,{x:q,y:I,z:S,level:h});!y||y===te||(l.add(k),r=Math.max(r,h+1))}for(const{x:q,y:I,z:S,level:h,residentTarget:k}of n.values())for(let y=k-1;y>=0;y--){const C=h-y;s(q>>C,I>>C,S>>C,y)}const d=(q,I,S,h)=>l.has(ge(q,I,S,h));function m(q,I,S,h,k,y,C){const _={x:h,y:k,z:y,level:C},O=tn(i,_);if(!O||O===te)return!1;for(let j=0;j<8;j++){if(h!==q&&(j&1)!==+(h<q)||k!==I&&(j>>1&1)!==+(k<I)||y!==S&&j>>2!==+(y<S))continue;const M=De(_,j);if(_e(O,M,j))return!0}return!1}const g=t&&t.splits.size===l.size&&[...l].every(q=>t.splits.has(q)),a=new Map,v=new Map;function z({x:q,y:I,z:S,level:h}){const k=ge(q,I,S,h);if(g&&h===r&&t.finest.has(k)){const j=t.finest.get(k);return a.set(k,j),j}let y=0,C=0;if(e==null){let j=1;for(let M=S-1;M<=S+1;M++)for(let N=I-1;N<=I+1;N++)for(let R=q-1;R<=q+1;R++,j<<=1)h&&!d(R>>1,N>>1,M>>1,h-1)?y|=j:d(R,N,M,h)&&m(q,I,S,R,N,M,h)&&(C|=j)}const _=[];if(y)for(let j=1;j<=h;j++){const M=ge(q>>j,I>>j,S>>j,h-j);if(v.has(M)){_.push(v.get(M));continue}let N=0,R=1;for(let $=-1;$<=1;$++)for(let de=-1;de<=1;de++)for(let Y=-1;Y<=1;Y++,R<<=1)d((q>>j)+Y,(I>>j)+de,(S>>j)+$,h-j)||(N|=R);v.set(M,N),_.push(N)}for(;_.length;){const j=(1<<_.length)-1;let M=8192;for(const[N,R]of[[q,1],[I,3],[S,9]])(N&j)===0&&(M|=M>>R),(N&j)===j&&(M|=M<<R);if(_.at(-1)&M)break;_.pop()}const O={coarse:y,fine:C,parents:_};return h===r&&a.set(k,O),O}return{split:d,masks:z,splits:l,finest:a}}function Cn(n,e){const i=n.delta,t=e.delta,r=n.from.map((S,h)=>S-e.from[h]),l=(S,h)=>S[0]*h[0]+S[1]*h[1]+S[2]*h[2],s=l(i,i),d=l(t,t),m=l(i,t),g=l(i,r),a=l(t,r),v=s*d-m*m,z=n.radius+e.radius+.5*Math.max(n.blend,e.blend),q=(S,h)=>(r[0]+S*i[0]-h*t[0])**2+(r[1]+S*i[1]-h*t[1])**2+(r[2]+S*i[2]-h*t[2])**2<=z*z,I=S=>Math.max(0,Math.min(1,S));if(v>0){const S=(m*a-d*g)/v,h=(s*a-m*g)/v;if(S>=0&&S<=1&&h>=0&&h<=1&&q(S,h))return!0}return q(0,I(a/(d||1)))||q(1,I((a+m)/(d||1)))||q(I(-g/(s||1)),0)||q(I((m-g)/(s||1)),1)}function En(n,e,i){return!n||n===e?e:e?n===te||e===te?te:!n.children&&!e.children?qn:{children:Array.from({length:8},(r,l)=>{const s=De(i,l);return En(_e(n,s,l),_e(e,s,l),s)})}:n}function Tn(n,e,i){return!n||!Ie(i,e)?!1:n.add?Cn(n.add,i):!n.children||n.children.some((t,r)=>Tn(t,De(e,r),i))}function lt(n,e,i){if(n.singleAdd&&In(n.singleAdd,e))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const t=e.level,r=V(t),l=i??0,s=i??Math.min(Ae,t+1),d=Xe(e,we(l),l,r,e.blend+.5*r);if(!d)return!1;for(const m of d){const g=_n(n.roots.get(m.key)?.node,m,e,s);g?n.roots.set(m.key,{b:m,node:g}):n.roots.delete(m.key)}if(i==null&&t){const m=Xe(e,we(t),t,r,e.blend+.5*r);if(!m)return!1;for(const g of m)Ie(e,g)&&n.requests.set(g.key,{...g,authoredLevel:t,residentTarget:t,stamp:e.sequence})}if(n.requests.size){const m=new Set(d.map(g=>g.key));for(const[g,a]of n.requests){if(!m.has(ge(a.x>>a.level,a.y>>a.level,a.z>>a.level)))continue;const v=tn(n.roots,a);(!v||v===te)&&n.requests.delete(g)}}return n.levels|=1<<t,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function ct(n,e){const i=we(n.level);return((n.x+.5)*i-e[0])**2+((n.y+.5)*i-e[1])**2+((n.z+.5)*i-e[2])**2}class ut{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,i){this.capacity=e,this.fixed=i==null?null:i+Se,this.clear()}needsUpdate(e){for(const i of this.domains.values())for(const t of i.requests.values())if(Bn(t,e)!==t.residentTarget)return!0;return!1}plan(e,i,t){const r=i?.pos??this.eye;if(!e){if(this.fixed!=null||!r||this.eye&&Math.abs(r[0]-this.eye[0])<40&&Math.abs(r[1]-this.eye[1])<40&&Math.abs(r[2]-this.eye[2])<40)return;if(!this.paged&&!this.needsUpdate(r)){this.eye=r;return}}const l=new Map(this.domains),s=new Set;let d=this.nextOwner;if(e){for(const _ of t??[])_.owner&&s.add(_.owner);const h=Xe(e,we(0),0,V(e.level),e.blend+.5*V(e.level));if(!h)return null;if(this.fixed!=null)for(const _ of l.keys())s.add(_);else for(const _ of h)for(const O of this.rootOwners.get(_.key)??[]){if(s.has(O))continue;const j=l.get(O);(j.singleAdd?Cn(j.singleAdd,e):Tn(j.roots.get(_.key).node,_,e))&&s.add(O)}const k=s.size?Math.min(...s):d++,y=l.get(k),C={owner:k,levels:y?.levels??0,roots:new Map(y?.roots),requests:new Map(y?.requests),fresh:!y,singleAdd:s.size===1?y.singleAdd:null};for(const _ of s){if(_===k)continue;const O=l.get(_);C.levels|=O.levels;for(const[j,{b:M,node:N}]of O.roots)C.roots.set(j,{b:M,node:En(C.roots.get(j)?.node,N,M)});for(const[j,M]of O.requests)(C.requests.get(j)?.residentTarget??-1)<M.residentTarget&&C.requests.set(j,M);l.delete(_)}if(e.sequence=this.sequence+1,e.owner=k,!lt(C,e,this.fixed))return null;e.levels=C.levels,l.set(k,C)}else for(const[h,k]of l){let y;for(const[C,_]of k.requests){const O=Bn(_,r);O!==_.residentTarget&&(y??=new Map(k.requests),y.set(C,{..._,residentTarget:O}))}y&&l.set(h,{...k,requests:y})}const m=[...l.values()],g=e?.to??r;let a,v,z=0,q=0;const I=this.capacity;for(;;){a=[],v=0;for(const{owner:y,levels:C,requests:_,roots:O}of m){const j=l.get(y),M=!z&&this.cuts.get(j);if(M){v+=M.interior;for(const X of M.leaves)a.push(X);continue}const N=a.length,R=v,{split:$,masks:de,splits:Y,finest:G}=at(_,this.fixed,O,this.cuts.get(this.domains.get(y))),Ce=(X,D)=>{if(!D)return;const{x:H,y:se,z:Ee,level:K}=X;if($(H,se,Ee,K))for(let ie=0;ie<8;ie++){const U=De(X,ie);Ce(U,_e(D,U,ie))}else if(D===te)v++;else{D.children&&(v+=An(D));const ie=V(K),U=de(X),oe=(2<<U.parents.length)*ie;a.push({...X,key:y+"/"+ge(H,se,Ee,K),pitch:ie,owner:y,levels:C,...U,changed:!!(e&&y===e.owner&&Ie(e,X,oe+V(e.level)))})}};for(const{b:X,node:D}of O.values())Ce(X,D);!z&&a.length<=I&&this.cuts.set(j,{splits:Y,finest:G,interior:v-R,leaves:a.slice(N).map(X=>X.changed?{...X,changed:!1}:X)})}if(this.fixed!=null){if(a.length>this.capacity)return null;break}if(a.length<=I)break;if(!z)for(const[y,C]of m.entries())m[y]={...C,requests:new Map(C.requests)},l.set(C.owner,m[y]);const h=[];for(const{requests:y}of m)for(const C of y.values())!C.residentTarget||e&&(C.stamp===e.sequence||Ie(e,C))||h.push({requests:y,b:C,dist:ct(C,g)});if(!h.length)return null;h.sort((y,C)=>C.dist-y.dist);const k=Math.min(h.length,Math.max(Math.ceil(h.length/8),a.length-I));for(let y=0;y<k;y++){const{requests:C,b:_}=h[y];C.set(_.key,{..._,residentTarget:_.residentTarget-1})}z+=k}const S=Array(Ae+1).fill(0);for(const h of a)S[h.level]++;return{domains:l,joined:s,edited:e?.owner,nextOwner:d,sequence:e?.sequence??this.sequence,leaves:a,eye:e&&!this.coarsened&&!z?null:r,rings:S,interior:v,coarsened:this.coarsened+z,paged:q}}commit({leaves:e,joined:i,edited:t,...r}){if(t&&this.fixed==null){for(const l of i)for(const s of this.domains.get(l).roots.keys()){const d=this.rootOwners.get(s);d.delete(l),d.size||this.rootOwners.delete(s)}for(const l of r.domains.get(t).roots.keys())this.rootOwners.has(l)||this.rootOwners.set(l,new Set),this.rootOwners.get(l).add(t)}Object.assign(this,r)}}const ft=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,W=512,Fe=48,me=16,pt=10**3,rn=512,sn=512,Pe=24576,Oe=512,Ln=256,gt=24,vt=28,mt=new nn,ye=new WeakMap,he=4,ue=8,yt=16,zn=32,bt=64,ee=128,wt=256,on=3500,an=[["params",Oe*Ln,bt|ue],["table",Ye*16,ee|ue],["pool",qe*le,ee|he|ue],["jobs",Pe*16,ee|ue],["scratch",me*17**3*8,ee],["vertices",W*rn*gt,ee|zn|he|ue],["appearance",W*rn*vt,ee|zn|he|ue],["quads",W*sn*8,ee],["draws",W*8,ee|he],["indices",W*sn*6*4,ee|yt|he],["merged",20,ee|wt|ue|he],["cellIds",me*pt*4,ee],["rings",W*48,ee|ue],["history",on*le,ee|he|ue],["filtered",qe*512,ee|he|ue]],Fn=new Set([5,6,7,8,9,10,12]),xt=an.reduce((n,[,e],i)=>n+(Fn.has(i)?e:0),0),kt=an.reduce((n,[,e])=>n+e,0),Ke={brush:[0,1,2,3,13,14],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])Ke[n+"_interior"]=Ke[n];const Mt=[2197,2926,3269,3485,3701,3917,4133,4349];function Pn(n){const e=n?.backend,i=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function On(n){const e=r=>n.createShaderModule({code:ft+`
`+r}),i=e(dt),t=e(`const vertexLimit = ${rn}u;
const quadLimit = ${sn}u;
`+ht);return Object.keys(Ke).map(r=>({label:"Clay V2 "+r,layout:"auto",compute:{module:r==="brush"?i:t,entryPoint:r}}))}const He=new WeakMap;function Ct(n){if(!Pn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(ye.has(e))return Promise.resolve(!0);if(!He.has(e)){const i=Promise.resolve().then(async()=>{if(ye.has(e))return!0;if(!e.createComputePipelineAsync)Rn(e);else{const t=await Promise.all(On(e).map(async r=>[r.compute.entryPoint,await e.createComputePipelineAsync(r)]));ye.has(e)||ye.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>He.delete(e));He.set(e,i)}return He.get(e)}function Rn(n){if(ye.has(n))return ye.get(n);const e=Object.fromEntries(On(n).map(i=>[i.compute.entryPoint,n.createComputePipeline(i)]));return ye.set(n,e),e}function Bt(n,e,i){const t=new jn,r=new kn(new Float32Array(18),6),l=new kn(new Float32Array(21),7),s=new Kn(new Uint32Array(3),1),d=new Jn(new Uint32Array(5),1),m=[[r,5],[l,6],[s,9],[d,10]];for(const[a,v]of m)n.get(a).buffer=e[v];t.setAttribute("position",new Le(r,3,0)),t.setAttribute("normal",new Le(r,3,3)),t.setAttribute("color",new Le(l,3,0)),t.setAttribute("aRoughMetal",new Le(l,2,3)),t.setAttribute("aFlatness",new Le(l,2,5)),t.setIndex(s),t.setIndirect(d,0),t.boundingBox=new pe,t.boundingSphere=new Qn,t.userData.hasFacetedVertices=!1;const g=new $n(t,i);return g.name="Clay V2 WebGPU surface",g.visible=g.frustumCulled=!1,g.raycast=()=>{},{mesh:g,release(){for(const[a]of m)n.get(a).buffer={destroy(){}};t.dispose();for(const[a]of m)n.delete?.(a)}}}function Et({renderer:n,material:e,group:i,baseVoxelSize:t=.006,displayLevel:r,maxPages:l=1/0}={}){if(l!==1/0&&(!Number.isSafeInteger(l)||l<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||r!=null&&(!Number.isInteger(r)||r<-Se||r>Ae-Se))throw new RangeError("Invalid Clay V2 grid");const s=new ut(W,r),d=[],m=new Ue,g=new Ue,a=new Hn,v=new nn,z=new pe,q=new pe,I=new Ue;let S=0;a.name="Clay V2",i?.add(a);const h=new ot,k=new Map,y=new Set,C=[],_=[],O=new Set,j=new Set,M=new Ue;let N=!1;const R=new Uint32Array(Oe*64),$=new Float32Array(R.buffer),de=new Int32Array(Pe*4),Y=[],G=[],Ce=[],X=new nn,D={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(r??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let H,se,Ee,K,ie=!1,U=0,oe=0,Ne=0,xe=[],Je=0,ke=null;function ve(u){return D.lastRefusal=u,D.refusals++,!1}function Ve(){if(ie||!e||!Pn(n))return!1;if(K)return H===n.backend.device;H=n.backend.device,se=et(H);const u=se.getStats();if(u.liveBytes+u.retiredBytes+kt>u.limitBytes)return!1;try{return Ee=Rn(H),ln()?(K=d[0],!0):!1}catch(c){for(const p of G.splice(0))se.retire(p);return D.initializationError=c.message,!1}}function ln(){const u=d.length,c=G.slice(),p=[];try{for(const[w,[E,x,A]]of an.entries()){if(u&&!Fn.has(w))continue;const T="Clay V2 "+E+(u?"/"+u:""),B=se.allocate({label:T,size:x,usage:A});if(!B)throw new Error("Allocation refused");p.push(B),c[w]=B}const b={...Bt(n.backend,c,e),buffers:c,owned:p,groups:new Map,previous:[],ringInfo:new Uint32Array(W*12)};return u||G.push(...c),a.add(b.mesh),d.push(b),!0}catch(b){for(const w of p)se.retire(w);return D.initializationError=b.message,!1}}function cn(...u){const{liveBytes:c,retiredBytes:p,limitBytes:b}=se.getStats(),w=Math.floor((b-c-p)/xt);s.capacity=W*Math.min(l,d.length+w);const E=s.plan(...u);for(;E&&E.leaves.length>d.length*W;)if(!ln())return s.capacity=d.length*W,s.plan(...u);return E}Ve();function Ge(u,c=0,p){const b=oe++*64;return R.set([u,h.entries.size,c,p?.levels??0,p?.owner??0],b),$[b+5]=t,R[b+17]=Number(Me&&r==null),p&&($.set([p.brushRadius,p.strength,...p.from,p.blend,...p.delta],b+6),$[b+35]=127/32*V(p.level),R[b+15]=p.paint,R.set([p.carve===2?2:p.op,p.shape,p.mask],b+16),$[b+19]=p.tube,$.set(p.rotation,b+20),$.set(p.scale,b+24),$.set(p.point,b+28),$.set(p.normal,b+32)),b*4}function We({x:u,y:c,z:p,slot:b},w=!1,E=0){const x=b|E<<16;de.set([u,c,p,w?~x:x],U++*4)}function Qe(u){s.commit(u),$e=u.leaves;const c=u.edited&&!u.coarsened&&u.joined?.size<=1,p=new Set;for(const w of u.leaves)(!c||w.owner===u.edited)&&p.add(w.key);for(const[w,E]of k)c&&E.owner!==u.edited||p.has(w)||(k.delete(w),y.delete(E),C.push(E.globalSlot),D.recycledBlocks++);const b=K.mesh.geometry.boundingBox.makeEmpty();for(const w of u.leaves){const{x:E,y:x,z:A,pitch:T,coarse:B,fine:o}=w;let f=k.get(w.key);if(!f){const ae=new pe,re=C.pop()??k.size;f={...w,globalSlot:re,page:d[Math.floor(re/W)],slot:re%W,meshed:!1,box:ae},k.set(w.key,f),y.add(f)}if(f.parents===w.parents&&!w.changed&&!y.has(f)&&f.levels===w.levels){b.union(f.box);continue}const F=1<<w.parents.length,L=T*t;f.box.min.set(E*8-F,x*8-F,A*8-F).multiplyScalar(L),f.box.max.set(E*8+8+F,x*8+8+F,A*8+8+F).multiplyScalar(L),b.union(f.box),(w.changed||f.coarse!==B||f.fine!==o||w.parents.length!==f.parents.length||w.parents.some((ae,re)=>ae!==f.parents[re]))&&y.add(f),f.levels=w.levels,f.parents=w.parents;const{ringInfo:P}=f.page,J=W*4+f.slot*8;w.parents.some((ae,re)=>P[J+re]!==ae>>>0)&&(P.set(w.parents,J),f.page.parentLo=Math.min(f.page.parentLo??W,f.slot),f.page.parentHi=Math.max(f.page.parentHi??0,f.slot+1)),f.coarse=B,f.fine=o;const Q=w.level|w.parents.length<<9,fe=w.owner<<8|w.levels,Z=4*f.slot;(P[Z]!==B||P[Z+1]!==o||P[Z+2]!==Q||P[Z+3]!==fe)&&(P.set([B,o,Q,fe],Z),f.page.ringLo=Math.min(f.page.ringLo??W,f.slot),f.page.ringHi=Math.max(f.page.ringHi??0,f.slot+1))}for(const{mesh:w}of d)w.geometry.boundingBox.copy(b),b.getBoundingSphere(w.geometry.boundingSphere),w.geometry.userData.hasFacetedVertices=K.mesh.geometry.userData.hasFacetedVertices;D.displayVoxelSize=V(Math.max(0,u.rings.findLastIndex(w=>w)))*t}let Me=!1,$e=[],Be=0,ne=null;const ce=[],ze=[],Ze=Array.from({length:on},(u,c)=>c);function un(){const{domains:u,nextOwner:c,sequence:p,eye:b,rings:w,interior:E,coarsened:x,paged:A}=s;return{resolveFaces:Me,domains:u,nextOwner:c,sequence:p,eye:b,rings:w,interior:E,coarsened:x,paged:A,leaves:$e,bricks:Array.from(h.entries.values(),T=>({...T})),bounds:z.clone(),faceted:K.mesh.geometry.userData.hasFacetedVertices,pitch:D.authoredVoxelSize}}function Te(u){for(const c of u.slots.values())Ze.push(c)}function fn(){Be++}function dn(){return!Be||--Be||!ne?!1:(ce.push(ne),ne=null,!0)}function hn(u){const c=new Set(u.flatMap(b=>b.bricks));let p=ne?.slots.size??0;for(const b of c)ne?.slots.has(b.slot)||p++;if(p>on)return ve("history capacity");if(!ne){for(const b of ze.splice(0))Te(b);ce.length>=32&&Te(ce.shift()),ne={state:un(),slots:new Map}}for(;Ze.length<p-ne.slots.size;)Te(ce.shift());return!0}function pn(u){const c=O.has(u);if(O.add(u),ne.slots.has(u))return 0;const p=Ze.pop();return ne.slots.set(u,p),c||j.has(p)?(j.add(p),p+1):(_.push(u,p),0)}function gn(u,c){if(Be||!u.length)return!1;(Y.length||y.size)&&yn();const p=u.pop(),{bricks:b,bounds:w,faceted:E,pitch:x,...A}=p.state;p.state=un();const T=H.createCommandEncoder();for(const[B,o]of p.slots){const f=B*le,F=o*le;T.copyBufferToBuffer(G[2],f,G[14],0,le),T.copyBufferToBuffer(G[13],F,G[2],f,le),T.copyBufferToBuffer(G[14],0,G[13],F,le)}H.queue.submit([T.finish()]),c.push(p),h.restore(b),z.copy(w),D.authoredVoxelSize=x,K.mesh.geometry.userData.hasFacetedVertices=E,s.clear();for(const[B,o]of A.domains)for(const f of o.roots.keys())s.rootOwners.has(f)||s.rootOwners.set(f,new Set),s.rootOwners.get(f).add(B);Me=A.resolveFaces,Qe(A);for(const B of k.values())y.add(B);if(!k.size){xe=[];for(const B of d)B.previous=[],B.mesh.visible=!1,H.queue.writeBuffer(B.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function Dn(u){const c=!Be;c&&fn();try{return Nn(u)}finally{c&&dn()}}function vn(u){ke??=Je,M.fromArray(u.from).addScaledVector(I.fromArray(u.delta),.5)}function Nn(u){if(!Ve())return ve("unavailable");const c=st(u,t);if(!c)return ve("invalid segment");if(c.carve&&!k.size)return!1;if(c.op>=3){if(c.op===3&&!c.mask)return!1;const x=new Map;for(const o of h.entries.values()){const{x:f,y:F,z:L,level:P,owner:J}=o,Q=8*V(P),fe=[f*Q,F*Q,L*Q];if(!be(c,fe,fe.map(ae=>ae+Q),c.radius))continue;const Z=J*8+P;x.has(Z)||x.set(Z,{owner:J,level:P,bricks:[]}),x.get(Z).bricks.push(o)}const A=[...x.values()],T=A.reduce((o,f)=>o+f.bricks.length,0);if(!T)return!1;if(U+T+2*k.size>Pe||oe+A.length+Math.ceil(k.size/me)+3*d.length-1>Oe)return ve("command capacity");if(!hn(A))return!1;vn(c);for(const{owner:o,level:f,bricks:F}of A){const L=U;for(const J of F)We(J,!1,pn(J.slot));const P=s.domains.get(o).levels&(2<<f)-1;Y.push(["brush",Ge(L,f,{...c,owner:o,levels:P}),8,F.length])}if(c.op===7&&Y.push(o=>{for(const{bricks:f}of A)for(const{slot:F}of f)o.copyBufferToBuffer(G[14],F*512,G[2],F*le,512)}),c.op===3&&c.mask&3<<28&&(c.paint>>>28&3)===2)for(const o of d)o.mesh.geometry.userData.hasFacetedVertices=!0;if(c.op===4||c.op===6){const o=V(c.level)*t*1.5;z.expandByScalar(o).intersect(K.mesh.geometry.boundingBox)}const B=new Map;for(const{owner:o,level:f}of A)B.set(o,Math.max(B.get(o)??0,V(f)));for(const o of k.values()){const f=B.get(o.owner);if(!f)continue;const F=8*o.pitch,L=(2<<o.parents.length)*o.pitch+f,P=[o.x*F-L,o.y*F-L,o.z*F-L];be(c,P,P.map(J=>J+F+2*L),c.radius)&&y.add(o)}return!0}const p=h.plan(c);if(!p)return ve("authored capacity");const b=cn(c,null,p[0]?.bricks);if(!b)return ve("display capacity");for(const x of p)x.level>c.level&&(x.bricks=x.bricks.filter(A=>b.joined.has(A.owner)));if(b.joined.size>1){const x=new Map;for(const A of h.entries.values()){if(!b.joined.has(A.owner))continue;const T=A.level,B=c.levels&~s.domains.get(A.owner).levels&(1<<T)-1;if(!B)continue;const o=T<<8|B;x.has(o)||x.set(o,{level:T,parents:B,bricks:[]}),x.get(o).bricks.push(A)}p.unshift(...[...x.values()].sort((A,T)=>A.level-T.level))}const w=b.leaves.length,E=p.reduce((x,A)=>x+A.bricks.length,0);if(U+E+2*w>Pe||oe+p.length+Math.ceil(w/me)+3*d.length-1>Oe)return ve("command capacity");if(!E||!hn(p))return!1;if(!Me&&(c.complex||c.carve)){Me=!0;for(const x of k.values())y.add(x)}if(b.joined.size>1){for(const x of h.entries.values())b.joined.has(x.owner)&&h.setOwner(x,c.owner);for(let x=4;x<oe*64;x+=64)b.joined.has(R[x])&&(R[x]=c.owner);Ne=0}vn(c);for(const{level:x,bricks:A,parents:T}of p){if(!A.length)continue;const B=U;for(const f of A){const F=f.slot===void 0;F&&(h.insert(f),h.setOwner(f,c.owner)),We(f,F,pn(f.slot))}const o=T?{...c,carve:2,levels:T}:c;Y.push(["brush",Ge(B,x,o),8,A.length])}return D.authoredVoxelSize=V(c.level)*t,(c.paint>>>28&3)===2&&(K.mesh.geometry.userData.hasFacetedVertices=!0),Qe(b),k.size?c.carve?z.intersect(K.mesh.geometry.boundingBox):(q.makeEmpty().expandByPoint(I.fromArray(c.from)).expandByPoint(I.fromArray(c.to)).expandByScalar(c.radius+1.5*V(c.level)),q.min.multiplyScalar(t),q.max.multiplyScalar(t),z.union(q)):z.makeEmpty(),!0}function Vn(u,c){a.updateWorldMatrix(!0,!0,!0),D.visibilityFallback=null;const p=u?.cameras?.[0]??u;v.equals(a.matrixWorld)?S&&S--:(v.copy(a.matrixWorld),S=12);const b=!c&&!S&&r==null;if(p?.matrixWorld&&(b||y.size>Fe)){u.cameras?.length||p.updateWorldMatrix?.(!0,!1),m.setFromMatrixPosition(p.matrixWorld);const B=u.cameras?.[1]?.matrixWorld;if(B&&m.lerp(g.setFromMatrixPosition(B),.5),a.worldToLocal(m).divideScalar(t),b&&Number.isFinite(m.lengthSq())&&a.matrixWorld.determinant()!==0){const o=cn(null,{pos:m.toArray()});o&&U+2*o.leaves.length<=Pe&&oe+Math.ceil(o.leaves.length/me)+3*d.length-1<=Oe&&Qe(o)}}const w=[...k.values()];if(!u)return w;function E(B){return D.visibilityFallback=B,w}const x=u.isArrayCamera||u.cameras?.length>0,A=x?u.cameras:[u];if(!A?.length)return E("waiting for eyes");for(let B=0;B<A.length;B++){const o=A[B];x||o.updateWorldMatrix?.(!0,!1);const f=o?.projectionMatrix,F=o?.matrixWorldInverse,L=o?.coordinateSystem??u.coordinateSystem??xn;if(!f?.isMatrix4||!F?.isMatrix4||f.equals(mt)||L!==xn&&L!==Yn)return E("invalid eye");X.multiplyMatrices(f,F).multiply(a.matrixWorld);const P=X.determinant();if(!Number.isFinite(P)||P===0)return E("invalid transform");const J=Ce[B]??=new Xn;if(J.setFromProjectionMatrix(X,L,o.reversedDepth??u.reversedDepth),J.planes.some(Q=>!Number.isFinite(Q.constant+Q.normal.lengthSq())))return E("invalid frustum")}const T=w.filter(B=>A.some((o,f)=>Ce[f].intersectsBox(B.box)));return x&&!T.length?E("stereo all-miss"):T}function mn(u,c,p,b,w,{buffers:E,groups:x}=K){const A=Ee[c];let T=x.get(A);T||x.set(A,T=new Map),T.has(p)||T.set(p,H.createBindGroup({layout:A.getBindGroupLayout(0),entries:Ke[c].map(B=>({binding:B,resource:B===0?{buffer:E[0],offset:p,size:Ln}:{buffer:E[B]}}))})),u.setPipeline(A),u.setBindGroup(0,T.get(p)),b&&u.dispatchWorkgroups(b,w,1)}function Gn(){if(!Ve())return!1;if(N)return!0;const u=H.createCommandEncoder(),c=u.beginComputePass();H.queue.writeBuffer(G[0],0,new Uint32Array(2)),k.size||H.queue.writeBuffer(G[10],0,new Uint32Array([0,1,0,0,0]));for(const p of["brush","resample_interior","dual_interior","edges_interior","compact"])mn(c,p,0,p==="brush"?1:0,1);return c.end(),H.queue.submit([u.finish()]),N=!0,!0}function yn(u,{strokeActive:c=!1}={}){if(Je++,!k.size&&!Y.length||!Ve())return!1;const p=performance.now(),b=Vn(u,c);if(!Y.length&&!y.size&&xe.length===b.length&&b.every((o,f)=>xe[f]===o))return!1;D.lastBrushBricks=U;const w=u!=null&&y.size>Fe;let E=y;if(w){const o=ke!==null||c?M:m;E=[];for(const f of y){const F=8*f.pitch,L=((f.x+.5)*F-o.x)**2+((f.y+.5)*F-o.y)**2+((f.z+.5)*F-o.z)**2;if(E.length===Fe&&L>=E[Fe-1].distance)continue;f.distance=L;let P=E.length;for(;P&&E[P-1].distance>L;)P--;E.splice(P,0,f),E.length>Fe&&E.pop()}}D.lastDisplayBlocks=w?E.length:y.size;const x=H.queue;for(const o of d)o.shown=[],o.pending=[];for(const o of E)o.page.pending.push(o),y.delete(o),o.meshed=!0,o.meshedCoarse=o.coarse;const A=w?b.filter(o=>o.meshed&&o.meshedCoarse===o.coarse):b;for(const o of A)o.page.shown.push(o);for(const o of d){const f=o.shown;if(!o.pending.length&&f.length===o.previous.length&&f.every((L,P)=>L===o.previous[P]))continue;const F=[[],[]];for(const L of o.pending)F[+!!o.ringInfo[L.slot*4]].push(L);if(o.ringHi){const L=o.ringLo*4;x.writeBuffer(o.buffers[12],L*4,o.ringInfo,L,o.ringHi*4-L),o.ringLo=W,o.ringHi=0}if(o.parentHi){const L=W*4+o.parentLo*8;x.writeBuffer(o.buffers[12],L*4,o.ringInfo,L,(o.parentHi-o.parentLo)*8),o.parentLo=W,o.parentHi=0}for(const[L,P]of F.entries()){const J=L?"":"_interior";for(let Q=0;Q<P.length;Q+=me){const fe=Ge(U),Z=Math.min(me,P.length-Q);let ae=0;for(let re=Q;re<Q+Z;re++)We(P[re]),L&&(ae=Math.max(ae,o.ringInfo[P[re].slot*4+2]>>>9));Y.push(["resample"+J,fe,Math.ceil(Mt[ae]/64),Z,o],["dual"+J,fe,16,Z,o],["edges"+J,fe,12,Z,o])}}if(x.writeBuffer(o.buffers[10],0,new Uint32Array([0,1,0,0,0])),f.length){const L=Ge(U);for(const P of f)We(P);Y.push(["compact",L,f.length,1,o])}o.previous=f,o.mesh.visible=f.length>0}if(Ne!==h.revision){const{dirtyMin:o,dirtyMax:f}=h;f>o&&x.writeBuffer(G[1],o*4,h.table,o,f-o),h.dirtyMin=h.table.length,h.dirtyMax=0,Ne=h.revision}oe&&x.writeBuffer(G[0],0,R,0,oe*64),U&&x.writeBuffer(G[3],0,de,0,U*4);const T=H.createCommandEncoder();if(T.copyBufferToBuffer)for(let o=0;o<_.length;o+=2)T.copyBufferToBuffer(G[2],_[o]*le,G[13],_[o+1]*le,le);let B;for(const o of Y)if(typeof o=="function"){if(!T.copyBufferToBuffer)continue;B?.end(),B=null,o(T)}else B??=T.beginComputePass(),mn(B,...o);return B?.end(),x.submit([T.finish()]),ke!==null&&(D.triggerToSubmitFrames=Je-ke),ke=null,xe=A,O.clear(),j.clear(),U=oe=_.length=Y.length=0,D.lastComputeCpuMs=performance.now()-p,!0}function bn(){for(const u of[...ce,...ze])Te(u);ne&&Te(ne),ne=null,Me=!1,$e=[],ce.length=ze.length=Be=0,z.makeEmpty(),h.clear(),k.clear(),C.length=0,s.clear(),y.clear(),O.clear(),j.clear(),Ne=U=oe=_.length=Y.length=0,ke=null,xe=[],D.visibilityFallback=null;for(const u of d){u.previous=u.pending=u.shown=[];const{mesh:c}=u;c.visible=!1,c.geometry.boundingBox.makeEmpty(),c.geometry.boundingSphere.makeEmpty(),c.geometry.userData.hasFacetedVertices=!1}}function Wn(){if(ie||(ie=!0,bn(),a.removeFromParent(),!K))return;const u=H.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const c of d.splice(0)){c.mesh.removeFromParent(),u.then(c.release,c.release);for(const p of c.owned)se.retire(p,u);c.groups.clear()}G.length=0,K=null}function wn(){const u=se?.getStats(),c=t*V(Math.max(0,h.levels.findLastIndex(b=>b))),p=t*V(Math.max(0,h.levels.findIndex(b=>b)));return{...D,canUndo:!!ce.length,canRedo:!!ze.length,historyDepth:ce.length,tableRevision:h.revision,displayPages:d.length,displayCapacity:d.length*W,...h.getStats(),voxelSize:p,minVoxelSize:c,chunks:h.entries.size,meshChunks:k.size,triangles:k.size?null:0,meshBackend:"gpu",activeBricks:h.entries.size,displayBlocks:k.size,interiorBlocks:s.interior,coarsenedRequests:s.coarsened,pagedBlocks:s.paged,displayRings:s.rings.slice(),ringBias:0,pendingDisplayBlocks:y.size,visibleBlocks:xe.length,gpuPeakBytes:u?.peakBytes??0,gpuLiveBytes:u?.liveBytes??0,gpuRetiredBytes:u?.retiredBytes??0,ready:!!K&&!ie}}function Un(u=new pe){return u.copy(z)}return{beginStroke:fn,endStroke:dn,undo:()=>gn(ce,ze),redo:()=>gn(ze,ce),applyStrokeSegment:Dn,warmupGpu:Gn,flushCompute:yn,getBounds:Un,getMeshGroup:()=>a,clear:bn,dispose:Wn,getStats:wn,getTelemetry:wn}}function Tt(n,e){const i=new pe,t=new jn;t.boundingBox=new pe;const r={visible:!0,geometry:t},l=new Map,s=new Map([["v2",r]]);function d(g=new pe){return Zn(n,g),e.v2Engine?g.union(e.v2Engine.getBounds(i)):g}function m(){const g=n.getStats(),a=e.v2Engine?.getStats();if(!a)return g;const v={canUndo:a.canUndo,canRedo:a.canRedo};return a.meshChunks?{...g,...v,chunks:g.chunks+a.chunks,meshChunks:g.meshChunks+a.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:g.chunks?Math.max(g.voxelSize,a.voxelSize):a.voxelSize,minVoxelSize:g.chunks?Math.min(g.minVoxelSize,a.minVoxelSize):a.minVoxelSize}:{...g,...v}}return new Proxy(n,{set:(g,a,v)=>Reflect.set(g,a,v),get(g,a){if(a==="getStats")return m;if(a==="getBounds")return d;if((a==="meshBackend"||a==="chunkMeshes"||a==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(i).isEmpty())return a==="meshBackend"?"v2":a==="hasInstalledSurface"?!0:(g.meshBackend==="cpu"?t.boundingBox.copy(i):d(t.boundingBox),g.chunkMeshes.size?new Map(g.chunkMeshes).set("v2",r):s);const v=g[a];return typeof v!="function"?v:(l.has(v)||l.set(v,v.bind(g)),l.get(v))}})}export{vt as APPEARANCE_BYTES,kt as ARENA_BYTES,ot as AuthoredPool,Mn as LIMIT_BYTES,W as PAGE_BLOCKS,xt as PAGE_BYTES,sn as SLOT_QUADS,rn as SLOT_VERTICES,nt as V2Allocator,gt as VERTEX_BYTES,it as brushLevel,Et as createClayV2Engine,Tt as createV2LayerView,Pn as isWebGPUReady,Ct as prewarmClayV2Pipelines};
