import{G as Vt,e as Rn,g as Le,B as ft,V as Ln,a3 as st,a as Ft,e4 as Ot,a4 as en,a1 as Rt,d as Gt,W as rt,d_ as Nt,dt as Wt}from"./OrbitControls-D6f_Si5i.js";import{v as Ut}from"./main-D2Ak3fw6.js";import{ak as Ht}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const ot=224*1024*1024,Pn=new WeakMap;function Qt(n){return Pn.has(n)||Pn.set(n,new Yt(n)),Pn.get(n)}class Yt{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:s}=e,i=this.#e+this.#n+s;if(!Number.isSafeInteger(s)||s<=0||s%4||i>ot)return null;let a;try{a=this.device.createBuffer(e)}catch{return null}return a?(this.#t.set(a,s),this.#e+=s,this.#i=Math.max(i,this.#i),a):null}retire(e,s){const i=this.#t.get(e);if(!i)return;this.#t.delete(e),this.#e-=i,this.#n+=i;const a=()=>{e.destroy(),this.#n-=i};if(!s)a();else return s.then(a,a)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:ot}}}const tn=16e3,ke=656*4,kn=32768,Ge=4,rn=7,Jt=127/32,X=n=>16/(1<<n);function Kt(n,e,s=0,i=1,a=!1){const u=Number.isFinite(i)&&i>1?Math.min(4,i):1,r=n/u;let c=a?3:r>=96*e?-4:r>=48*e?-3:r>=24*e?-2:r>=12*e?-1:3;if(u>1||a)for(;c>-Ge&&e*X(c+Ge)<n/26;)c--;return Math.max(-Ge,Math.min(s,c)||0)}function xe(n,e,s,i=0){return n+32768+65536*(e+32768+65536*(s+32768+65536*i))}const nn=n=>Math.max(0,Math.min(1,n)),Ze=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function Xt(n){const e=n.color??[123,196,247],s=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,i=Math.max(s[0],s[1],s[2])<=1&&typeof e!="number"?255:1,a=c=>Math.round(nn(s[c]*i/255)*255),u=nn(n.translucency??(n.glass===!0?1:0)),r=u>0?Math.max(1,Math.round(3*u)):0;return(a(0)|a(1)<<8|a(2)<<16|Math.round(3*nn(n.roughness??.65))<<24|Math.round(3*nn(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|r<<30)>>>0||1}function $t(n,e){if(!n)return null;const s=Ze(n.from??n.to).map(R=>R/e),i=Ze(n.to??n.from).map(R=>R/e),a=n.radius/e,u=n.detailLevel??0;if(!Number.isInteger(u)||u<-Ge||u>3)return null;const r=Ge+Kt(n.radius,e,u,n.detailDensity,!!n.fixedDetail),c=nn(n.strength??1),y=nn(n.blend??0)*a;if(![...s,...i,a,c,y].every(Number.isFinite)||!(a>0&&c>0)||!Number.isInteger(r)||r<0||r>rn)return null;const m=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),f=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),b=Ze(n.shapeScale??[1,1,1]),x=n.torusTubeRatio??.35,k=n.quaternion??[0,0,0,1],M=[...Ze(k),k.w??k[3]],j=Math.hypot(...M),D=Ze(n.plane?.point??(m===6?null:[0,0,0])).map(R=>R/e),Y=Ze(n.plane?.normal??(m===6?null:[0,1,0])),$=Math.hypot(...Y);if(m<0||m===2||f<0||!b.every(R=>Number.isFinite(R)&&R>0)||!Number.isFinite(x)||x<=.05||x>.95||![j,$,...D].every(Number.isFinite)||!j||!$)return null;const U=n.channels??{},E=["color","roughness","metallic","flatness","glass"].reduce((R,fe,Q)=>U[fe]??Q!==4?R|[16777215,3<<24,3<<26,3<<28,3<<30][Q]:R,0),V=a*Math.max(1,...b)*(f===1?Math.sqrt(3):f===2||f===3?Math.SQRT2:1),O=i.map((R,fe)=>R-s[fe]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:m,shape:f,scale:b,tube:x,mask:E,point:D,normal:Y.map(R=>R/$),rotation:M.map(R=>R/j),complex:f!==0||b.some(R=>R!==1),from:s,to:i,delta:O,radius:V,brushRadius:a,level:r,strength:c,blend:y,carve:n.op==="carve",paint:Xt(n)}}function qe({from:n,delta:e},s,i,a){const u=[0,1];for(let r=0;r<3;r++){if(!e[r])continue;const c=(s[r]-n[r])/e[r],y=(i[r]-n[r])/e[r];c>0&&c<1&&u.push(c),y>0&&y<1&&u.push(y)}u.length>2&&u.sort((r,c)=>r-c);for(let r=1;r<u.length;r++){const c=(u[r-1]+u[r])/2;let y=0,m=0,f=0;for(let x=0;x<3;x++){const k=n[x]+c*e[x];if(k>=s[x]&&k<=i[x])continue;const M=n[x]-(k<s[x]?s[x]:i[x]);y+=e[x]**2,m+=e[x]*M,f+=M*M}const b=y?Math.max(u[r-1],Math.min(u[r],-m/y)):0;if((y*b+2*m)*b+f<=a*a)return!0}return!1}function jn(n,e,s,i=0,a=0){const u=n.radius+a,r=[],c=[];let y=1;for(let f=0;f<3;f++)if(r[f]=Math.floor((Math.min(n.from[f],n.to[f])-u-i)/e),c[f]=Math.floor((Math.max(n.from[f],n.to[f])+u+i)/e),y*=c[f]-r[f]+1,r[f]<-32768||c[f]>32767||y>tn*8)return null;const m=[];for(let f=r[2];f<=c[2];f++)for(let b=r[1];b<=c[1];b++)for(let x=r[0];x<=c[0];x++){const k=[x*e-i,b*e-i,f*e-i],M=[k[0]+e+2*i,k[1]+e+2*i,k[2]+e+2*i];qe(n,k,M,u)&&m.push({x,y:b,z:f,level:s,key:xe(x,b,f,s)})}return m}function dt(n,e,s=0){if(n.complex)return!1;const i=X(n.level),a=8*X(e.level),u=n.radius-i/32,r=n.carve?u-Math.sqrt(3)*i:Math.sqrt(Math.max(0,u*u-.75*i*i));return pt(n,e,a,r-s)}function ht(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||pt(n,e,8*X(e.level),n.radius))}function pt(n,e,s,i){if(i<=s/2)return!1;const[a,u,r]=n.delta,c=a*a+u*u+r*r||1;for(let y=0;y<8;y++){const m=(e.x+(y&1))*s-n.from[0],f=(e.y+(y>>1&1))*s-n.from[1],b=(e.z+(y>>2))*s-n.from[2],x=Math.max(0,Math.min(1,(m*a+f*u+b*r)/c));if((m-x*a)**2+(f-x*u)**2+(b-x*r)**2>=i*i)return!1}return!0}class Zt{table=new Int32Array(kn*4);entries=new Map;owners=new Map;levels=new Uint32Array(rn+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];slotLimit=0;reclaim(e){const s=[];for(const a of this.entries.values())a.buriedAt<=e||s.push(a);const i=this.entries.size-s.length;return i&&this.restore(s),i}restore(e){this.clear();const s=new Set;for(const i of e){s.add(i.slot);const a={...i};this.insert(a),this.setOwner(a,i.owner)}for(let i=tn-1;i>=0;i--)s.has(i)||this.free.push(i)}clear(){this.revision++,this.free.length=this.slotLimit=0,this.entries.clear(),this.owners.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e,s){const i=[];let a=0;for(let u=e.level;u<=rn;u++){if(u>e.level&&!this.levels[u])continue;const r=8*X(u),c=Jt*X(u)+e.blend,y=e.delta.reduce((b,x)=>b*(1+(Math.abs(x)+2*(e.radius+c))/r),1);let m;if(u>e.level&&y>this.entries.size){m=[];for(const b of this.entries.values()){if(b.level!==u||b.buried)continue;const x=[b.x*r,b.y*r,b.z*r];qe(e,x,x.map(k=>k+r),e.radius+c)&&m.push(b)}}else if(m=jn(e,r,u,0,c),!m)return null;const f=[];for(const b of m){if(e.carve&&s&&!s(b))continue;const x=this.entries.get(b.key);if(!(x?.buried&&u>e.level)){if(x)f.push(x);else if(u===e.level){if(e.carve&&this.entries.size===tn)continue;f.push(b),a++}}}f.length&&i.push({level:u,bricks:f})}return this.entries.size+a<=tn?i:null}insert(e){const{x:s,y:i,z:a,level:u}=e;e.slot??=this.free.pop()??this.slotLimit,this.slotLimit=Math.max(this.slotLimit,e.slot+1),this.revision++,this.entries.set(e.key,e),this.levels[u]++;let r=(Math.imul(s,73856093)^Math.imul(i,19349663)^Math.imul(a,83492791)^Math.imul(u,2654435761))&kn-1;for(;this.table[r*4+3];)r=r+1&kn-1;e.hash=r*4,this.markHash(e.hash),this.table.set([s,i,a,u<<28|e.slot+1],e.hash)}setOwner(e,s){this.revision++,e.owner!==s&&this.owners.get(e.owner)?.delete(e),this.owners.has(s)||this.owners.set(s,new Set),this.owners.get(s).add(e),e.owner=s,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|s<<14|e.slot+1}}const le=Object.freeze({solid:!0}),Un=Object.freeze({}),on=n=>8*X(n),ln=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),Bn=[1,3,9].map(n=>{let e=0;for(let s=0;s<27;s++)Math.floor(s/n)%3===0&&(e|=1<<s);return e});Bn.push(...Bn.map((n,e)=>n<<[2,6,18][e]));function Pe(n,e,s=0,i){const a=X(n.level),u=on(e.level),r=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,c=s+(!r&&(n.carve||n.blend)?a:a/32),y=r?n.blend:.5*n.blend+(n.blend||n.carve?.5*a:0);if(!n.delta[1]&&!n.delta[2]){const[f,b,x]=n.from,k=f+n.delta[0],M=Math.max(0,e.x*u-c-(i?.[0]??0)-Math.max(f,k),Math.min(f,k)-((e.x+1)*u+c+(i?.[3]??0))),j=Math.max(0,e.y*u-c-(i?.[1]??0)-b,b-((e.y+1)*u+c+(i?.[4]??0))),D=Math.max(0,e.z*u-c-(i?.[2]??0)-x,x-((e.z+1)*u+c+(i?.[5]??0)));return M*M+j*j+D*D<=(n.radius+y)**2}if(i){const f=[e.x,e.y,e.z];return qe(n,f.map((b,x)=>b*u-c-i[x]),f.map((b,x)=>(b+1)*u+c+i[x+3]),n.radius+y)}const m=[e.x*u-c,e.y*u-c,e.z*u-c];return qe(n,m,m.map(f=>f+u+2*c),n.radius+y)}function Sn(n){if(n===le)return 1;if(!n?.children)return 0;let e=0;for(const s of n.children)e+=Sn(s);return e}function at(n){const{node:e}=n;if(e===le||e===Un)return 255;let s=0;for(let i=0;i<8;i++)(e.children?e.children[i]:Qe(e,ln(n,i),i))&&(s|=1<<i);return s}function Qe(n,e,s){if(n?.children)return n.children[s];if(!n?.add)return n;if(Pe(n.add,e))return dt(n.add,e)?le:n}function gt(n,e){if(e.complex)return!1;const s=e.radius-n.radius-(n.blend?.5*X(n.level):0);return s<0?!1:n.from.every((i,a)=>i===e.from[a]&&n.to[a]===e.to[a])?!0:s>.001&&qe(e,n.from,n.from,s-.001)&&qe(e,n.to,n.to,s-.001)}function vt(n,e){return e.carve&&n.level===e.level&&gt(n,e)}function mt(n,e,s,i){if(!n&&s.carve||n===le&&!s.carve||!Pe(s,e))return n;if(dt(s,e))return s.carve?void 0:le;const a=n?.add;if(!(a&&vt(a,s))){if(e.level<i||n?.children){const u=[];for(let r=0;r<8;r++){const c=ln(e,r);u.push(mt(Qe(n,c,r),c,s,i))}return n?.children&&u.every((r,c)=>r===n.children[c])?n:u.every(r=>!r)?void 0:u.every(r=>r===le)?le:{children:u}}return n?Un:{add:s}}}function En(n,e,s=380,i=!1){if(n.fixedDetail)return n.residentTarget;const{x:a,y:u,z:r,level:c}=n,y=on(c),m=Math.max(0,Math.abs(e[0]-(a+.5)*y)-.5*y),f=Math.max(0,Math.abs(e[1]-(u+.5)*y)-.5*y),b=Math.max(0,Math.abs(e[2]-(r+.5)*y)-.5*y),x=Math.sqrt(m*m+f*f+b*b);let k=n.residentTarget;for(;k>0&&x>s*X(k);)k--;for(;k<n.authoredLevel;){const M=n.pressureLimit!=null&&k>=n.pressureLimit;if(M&&!i||x>=(M?120:240)*X(k+1))break;k++}return k}function qn(n,{x:e,y:s,z:i,level:a}){let u=n.get(xe(e>>a,s>>a,i>>a))?.node;for(let r=1;r<=a&&u;r++){const c={x:e>>a-r,y:s>>a-r,z:i>>a-r,level:r};u=Qe(u,c,c.x&1|(c.y&1)<<1|(c.z&1)<<2)}return u}function ei(n,e,s,i){const a=(1<<i)-1,u=1<<i-1;let r=8192,c=1;for(const y of[n,e,s]){const m=y&a;m*8<=u&&(r|=r>>c),(a-m)*8<=u&&(r|=r<<c),c*=3}return r}function ni(n,e,{bounds:s,cmd:i}){const a=Bn.indexOf(e.coarse);if(a<0||e.owner!==i.owner||e.levels!==1<<e.level)return!1;const u=a%3,r=[e.x,e.y,e.z],c=e.pitch,y=(r[u]*8+(a<3?0:8))*c;if(a<3?s[u]<=y+c:s[u+3]>=y-c)return!1;const m=1<<Math.max(n.parents.length,e.parents.length),f=r.map(x=>Math.floor((x*8-1)/m)*m*c),b=r.map(x=>Math.ceil((x*8+9)/m)*m*c);return a<3?b[u]=y+c:f[u]=y-c,!qe(i,f,b,i.radius+c/32)}function Mn(n,e,s){return n.coarse!==e.coarse||n.fine!==e.fine?!0:n.dependencies.length===e.dependencies.length&&n.dependencies.every((i,a)=>i===e.dependencies[a])?!1:!s||!ni(n,e,s)}function ti(n,e,s,i){const a=new Map;function u(M,j,D,Y){const $=xe(M,j,D,Y);if(a.has($))return;const U=qn(s,{x:M,y:j,z:D,level:Y});!U||U===le||a.set($,{x:M,y:j,z:D,level:Y,node:U})}for(const{x:M,y:j,z:D,level:Y,residentTarget:$}of n.values())for(let U=$-1;U>=0;U--){const E=Y-U;u(M>>E,j>>E,D>>E,U)}const r=(M,j,D,Y)=>a.has(xe(M,j,D,Y));function c(M,j,D,Y,$,U,E){const V=a.get(xe(Y,$,U,E)),{node:O}=V;if(!O||O===le)return!1;for(let R=0;R<8;R++)if(!(Y!==M&&(R&1)!==+(Y<M)||$!==j&&(R>>1&1)!==+($<j)||U!==D&&R>>2!==+(U<D))&&(O.children?O.children[R]:Qe(O,ln(V,R),R)))return!0;return!1}const y=new Set,m=new Set;function f({x:M,y:j,z:D,level:Y},$){const U=xe(M,j,D,Y);for(let E=-1;E<=1;E++)for(let V=-1;V<=1;V++)for(let O=-1;O<=1;O++)$.add(U+O+65536*V+4294967296*E)}if(i){for(const[M,j]of a){const D=i.nodes.get(M);D?D.node!==j.node&&at(D)!==at(j)&&f(j,m):f(j,y)}for(const[M,j]of i.nodes)a.has(M)||f(j,y)}const b=new Map,x=new Map;function k({x:M,y:j,z:D,level:Y},$,U){if(!U&&!m.has($)&&i?.maskCache.has($)){const W=i.maskCache.get($);return b.set($,W),W}let E=0,V=0;if(e==null){let W=1;for(let H=D-1;H<=D+1;H++)for(let L=j-1;L<=j+1;L++)for(let ie=M-1;ie<=M+1;ie++,W<<=1)Y&&!r(ie>>1,L>>1,H>>1,Y-1)?E|=W:r(ie,L,H,Y)&&c(M,j,D,ie,L,H,Y)&&(V|=W)}const O=[];if(E)for(let W=1;W<=Y;W++){const H=xe(M>>W,j>>W,D>>W,Y-W);if(x.has(H)){O.push(x.get(H));continue}let L=0,ie=1;for(let Z=-1;Z<=1;Z++)for(let J=-1;J<=1;J++)for(let je=-1;je<=1;je++,ie<<=1)r((M>>W)+je,(j>>W)+J,(D>>W)+Z,Y-W)||(L|=ie);x.set(H,L),O.push(L)}for(;O.length;){const W=(1<<O.length)-1;let H=8192;for(const[L,ie]of[[M,1],[j,3],[D,9]])(L&W)===0&&(H|=H>>ie),(L&W)===W&&(H|=H<<ie);if(O.at(-1)&H)break;O.pop()}const R=X(Y),fe=Array(6).fill(2*R),Q=[];for(let W=1;W<=O.length;W++){const H=(1<<W)-1;let L=8192;M&H?(M&H)===H&&(L|=L<<1):L|=L>>1,j&H?(j&H)===H&&(L|=L<<3):L|=L>>3,D&H?(D&H)===H&&(L|=L<<9):L|=L>>9,L&=O[W-1],Q.push(W<4?L:O[W-1]&ei(M,j,D,W));const ie=(2<<W)*R;for(let Z=0;Z<6;Z++)L&Bn[Z]&&(fe[Z]=ie)}const de={coarse:E,fine:V,parents:O,dependencies:Q,pads:fe};return b.set($,de),de}return{masks:k,nodes:a,maskCache:b,ancestors:y}}function zn(n,e){const s=n.delta,i=e.delta,a=n.from.map((j,D)=>j-e.from[D]),u=(j,D)=>j[0]*D[0]+j[1]*D[1]+j[2]*D[2],r=u(s,s),c=u(i,i),y=u(s,i),m=u(s,a),f=u(i,a),b=r*c-y*y,x=n.radius+e.radius+.5*Math.max(n.blend,e.blend),k=(j,D)=>(a[0]+j*s[0]-D*i[0])**2+(a[1]+j*s[1]-D*i[1])**2+(a[2]+j*s[2]-D*i[2])**2<=x*x,M=j=>Math.max(0,Math.min(1,j));if(b>0){const j=(y*f-c*m)/b,D=(r*f-y*m)/b;if(j>=0&&j<=1&&D>=0&&D<=1&&k(j,D))return!0}return k(0,M(f/(c||1)))||k(1,M((f+y)/(c||1)))||k(M(-m/(r||1)),0)||k(M((y-m)/(r||1)),1)}function yt(n,e,s){return!n||n===e?e:e?n===le||e===le?le:!n.children&&!e.children?Un:{children:Array.from({length:8},(a,u)=>{const r=ln(s,u);return yt(Qe(n,r,u),Qe(e,r,u),r)})}:n}function xt(n,e,s){return!n||!Pe(s,e)?!1:n.add?zn(n.add,s):!n.children||n.children.some((i,a)=>xt(i,ln(e,a),s))}function bt(n,e,s){if(n===e)return!0;if(!n||!e||n===le||e===le)return!1;if(!s)return Sn(n)===Sn(e);if(!n.children||!e.children)return!1;for(let i=0;i<8;i++)if(!bt(n.children[i],e.children[i],s-1))return!1;return!0}function ii(n,e,s,i){const a=n.singleAdd;function u(){return n.requests===i.shared&&(n.requests=new Map(n.requests)),n.requests}if(e.coversFineStroke=!!(a&&a.level>e.level&&!a.complex&&gt(a,e)),e.coversFineStroke&&(u().clear(),i.ok=!1),a&&e.carve&&(e.coversFineStroke||vt(a,e)))return i.ok=!1,n.roots.clear(),u().clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const r=e.level,c=X(r),y=s??0,m=s??Math.min(rn,r+1),f=jn(e,on(y),y,c,e.blend+.5*c);if(!f)return!1;for(const b of f){const x=n.roots.get(b.key)?.node,k=mt(x,b,e,m);i.ok&&!bt(x,k,i.depth)&&(i.ok=!1),k?n.roots.set(b.key,{b,node:k}):n.roots.delete(b.key)}if(s==null&&r){const b=jn(e,on(r),r,c,e.blend+.5*c);if(!b)return!1;for(const x of b){if(!Pe(e,x))continue;const k=n.requests.get(x.key);if(k?.residentTarget===r){e.fixedDetail&&!k.fixedDetail&&u().set(x.key,{...k,fixedDetail:!0});continue}if(i.ok){const M=qn(n.roots,x);if(!M||M===le)continue;i.cut.nodes.has(xe(x.x>>1,x.y>>1,x.z>>1,r-1))||(i.ok=!1)}u().set(x.key,{...x,authoredLevel:r,residentTarget:r,fixedDetail:e.fixedDetail,stamp:e.sequence})}}if(n.requests.size&&(!i.ok||r<i.depth)){const b=new Set(f.map(x=>x.key));for(const[x,k]of n.requests){if(!b.has(xe(k.x>>k.level,k.y>>k.level,k.z>>k.level)))continue;const M=qn(n.roots,k);(!M||M===le||ht(e,k))&&(i.ok=!1,u().delete(x))}}return n.levels|=1<<r,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function Vn(n,e){const s=on(n.level);return((n.x+.5)*s-e[0])**2+((n.y+.5)*s-e[1])**2+((n.z+.5)*s-e[2])**2}class si{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.pressure=!1,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[],this.leaves=[]}constructor(e,s){this.capacity=e,this.fixed=s==null?null:s+Ge,this.clear()}needsUpdate(e,s,i,a){for(const u of this.domains.values())if(!u.fixedOnly)for(const r of u.requests.values()){const c=En(r,e,s,a);if(c<r.residentTarget||i&&c>r.residentTarget)return!0}return!1}occupied(e,s){const{x:i,y:a,z:u,level:r}=e;if(this.fixed!=null){const y=this.fixed-r;for(const m of this.domains.values())if(!(m.singleAdd&&!zn(m.singleAdd,s))){if(y<=0){if(m.roots.has(xe(i>>-y,a>>-y,u>>-y,this.fixed)))return!0}else for(const{b:f}of m.roots.values())if(f.x>>y===i&&f.y>>y===a&&f.z>>y===u)return!0}return!1}const c=this.rootOwners.get(xe(i>>r,a>>r,u>>r));if(c)for(const y of c){const m=this.domains.get(y);if(!(m.singleAdd&&!zn(m.singleAdd,s))&&qn(m.roots,e))return!0}return!1}plan(e,s,i){const a=s?.pos??this.eye,u=s?.farPitch,r=this.rings.reduce((P,N)=>P+N,0),c=s?.softTarget&&(!e||e.fixedDetail)&&[...this.domains.values()].every(P=>P.fixedOnly),y=c?Math.floor(this.capacity*.9):s?.softTarget??1/0,m=c?Math.floor(this.capacity*.8):s?.lowTarget??y,f=r>(this.pressure?m:y),b=!f&&r<m&&s?.refine!==!1,x=b&&s?.refine===!0;if(!e){if(this.fixed!=null||!a||this.eye&&Math.abs(a[0]-this.eye[0])<24&&Math.abs(a[1]-this.eye[1])<24&&Math.abs(a[2]-this.eye[2])<24)return;if(!this.paged&&!f&&!this.needsUpdate(a,u,b,x)){this.eye=a;return}}const k=new Map(this.domains),M=new Set,j={ok:!1,depth:this.rings.findLastIndex(Boolean)};let D=this.nextOwner,Y;if(e){for(const w of i??[])w.owner&&M.add(w.owner);const P=jn(e,on(0),0,X(e.level),e.blend+.5*X(e.level));if(!P)return null;if(this.fixed!=null)for(const w of k.keys())M.add(w);else for(const w of P)for(const _ of this.rootOwners.get(w.key)??[]){if(M.has(_))continue;const C=k.get(_);(C.singleAdd?zn(C.singleAdd,e):xt(C.roots.get(w.key).node,w,e))&&M.add(_)}let N=M.size?Math.min(...M):D++;const he=w=>this.cuts.get(k.get(w))?.leaves.length??0;for(const w of M)he(w)>he(N)&&(N=w);const K=k.get(N);j.shared=M.size===1?K.requests:null;const q={owner:N,fixedOnly:!!(e.fixedDetail&&(!K||K.fixedOnly)),levels:K?.levels??0,roots:new Map(K?.roots),requests:j.shared??new Map(K?.requests),fresh:!K,singleAdd:M.size===1?K.singleAdd:null};for(const w of M){if(w===N)continue;const _=k.get(w);q.levels|=_.levels,q.fixedOnly&&=_.fixedOnly;for(const[C,{b:F,node:te}]of _.roots)q.roots.set(C,{b:F,node:yt(q.roots.get(C)?.node,te,F)});for(const[C,F]of _.requests)(q.requests.get(C)?.residentTarget??-1)<F.residentTarget&&q.requests.set(C,F);k.delete(w)}if(e.sequence=this.sequence+1,e.owner=N,j.cut=this.cuts.get(K),j.ok=this.fixed==null&&M.size===1&&j.cut&&this.leaves.length<=this.capacity&&(K.levels&1<<e.level)!==0&&e.level>=31-Math.clz32(K.levels),!ii(q,e,this.fixed,j))return null;if(!e.complex&&!e.blend&&!e.carve&&q.levels===1<<e.level){const w=e.radius+X(e.level)/32,_=[...e.from.map((C,F)=>Math.min(C,e.to[F])-w),...e.from.map((C,F)=>Math.max(C,e.to[F])+w)];q.bounds=_;for(const C of M){const F=this.domains.get(C).bounds;if(!F){q.bounds=null;break}M.size===1&&(Y={bounds:F,cmd:e});for(let te=0;te<3;te++)_[te]=Math.min(_[te],F[te]),_[te+3]=Math.max(_[te+3],F[te+3])}}e.levels=q.levels,k.set(N,q)}let $=!1,U=!1,E=s?.lodRequests??1/0,V=e&&s?.pos&&this.fixed==null?this.strokeView:null;const O=e&&s?.pos&&this.fixed==null&&(!V||a.some((P,N)=>Math.abs(P-V.eye[N])>=24)||e.to.some((P,N)=>Math.abs(P-V.to[N])>=24));if((O||e&&s?.softTarget&&this.fixed==null)&&(V={eye:a,to:e.to}),!e||O&&!s.softTarget)for(const[P,N]of k){let he;for(const[K,q]of N.requests){let w=En(q,a,u,x);if(!(!e&&w>q.residentTarget&&!b)&&!(e&&(w>=q.residentTarget||q.stamp===e.sequence||Pe(e,q)||(w=Math.max(w,En(q,e.to)),w>=q.residentTarget)))&&w!==q.residentTarget){if(!e&&Number.isFinite(E)){if(!E){U=!0;break}E--}!e&&w<q.residentTarget-2&&(w=q.residentTarget-2,U=!0),$=!0,he??=new Map(N.requests),he.set(K,{...q,residentTarget:w})}}he&&k.set(P,{...N,requests:he})}if(j.ok&&!$){const P=j.cut,N=[],he=X(e.level);if(!P.runs){P.runs=[];for(let _=0;_<P.leaves.length;_+=32){const C=[1/0,1/0,1/0],F=[-1/0,-1/0,-1/0],te=Math.min(_+32,P.leaves.length);for(let ue=_;ue<te;ue++){const se=P.leaves[ue],Ae=8*se.pitch,pe=[se.x,se.y,se.z];for(let ge=0;ge<3;ge++)C[ge]=Math.min(C[ge],pe[ge]*Ae-se.pads[ge]),F[ge]=Math.max(F[ge],(pe[ge]+1)*Ae+se.pads[ge+3])}P.runs.push({lo:C,hi:F,i:_,end:te})}}const K=e.radius+e.blend+3*he,q=e.from.map((_,C)=>Math.min(_,e.to[C])-K),w=e.from.map((_,C)=>Math.max(_,e.to[C])+K);for(const{lo:_,hi:C,i:F,end:te}of P.runs)if(!(C[0]<q[0]||C[1]<q[1]||C[2]<q[2]||_[0]>w[0]||_[1]>w[1]||_[2]>w[2]))for(let ue=F;ue<te;ue++){const se=P.leaves[ue];Pe(e,se,he,se.pads)&&N.push(se)}return this.cuts.set(k.get(e.owner),P),{domains:k,joined:M,edited:e.owner,nextOwner:D,sequence:e.sequence,leaves:this.leaves,changed:N,local:!0,strokeView:V,eye:null,rings:this.rings,interior:this.interior,coarsened:this.coarsened,paged:this.paged}}const R=[...k.values()],fe=e?.to??a;let Q,de,W=0,H=0;const L=this.capacity,ie=e&&s?.activeBudget,Z=e&&s?.activeBudget!=null,J=f&&(!e||ie);let je,Ee=J?Math.min(m,L):L;for(let P=0;;P++){Q=[],de=0;for(const{owner:q,levels:w,requests:_,roots:C}of R){const F=k.get(q),te=!P&&this.cuts.get(F);if(te){de+=te.interior;for(const ce of te.leaves)Q.push(ce);continue}const ue=Q.length,se=de,{masks:Ae,nodes:pe,maskCache:ge,ancestors:Ye}=ti(_,this.fixed,C,this.cuts.get(this.domains.get(q))),Je=(ce,Be,_e=!1)=>{if(!Be)return;const{x:Ke,y:un,z:Ne,level:cn}=ce,Xe=xe(Ke,un,Ne,cn);if(_e||=Ye.has(Xe),pe.has(Xe))for(let oe=0;oe<8;oe++){const ae=ln(ce,oe);Je(ae,Qe(Be,ae,oe),_e)}else if(Be===le)de++;else{Be.children&&(de+=Sn(Be));const oe=Ae(ce,Xe,_e);let ae=oe.leaf;(!ae||ae.levels!==w)&&(ae={...ce,key:q+"/"+Xe,pitch:X(cn),owner:q,levels:w,coarse:oe.coarse,fine:oe.fine,parents:oe.parents,dependencies:oe.dependencies,pads:oe.pads,changed:!1},oe.leaf=ae),Q.push(e&&q===e.owner&&Pe(e,ce,X(e.level),oe.pads)?{...ae,changed:!0}:ae)}};for(const{b:ce,node:Be}of C.values())Je(ce,Be);Q.length<=L&&this.cuts.set(F,{nodes:pe,maskCache:ge,interior:de-se,leaves:Q.slice(ue).map(ce=>ce.changed?{...ce,changed:!1}:ce)})}if(this.fixed!=null){if(Q.length>this.capacity)return null;break}if(ie&&P){let q=0;for(const w of Q){if(w.changed)continue;const _=je.get(w.key);(!_||Mn(_,w,Y))&&q++}if(q>ie)return je.size>L?null:this.plan(e,{...s,activeBudget:0},i)}if(!e&&b&&Q.length>y){this.eye=a;return}if(Q.length<=Ee)break;if(Z&&!ie)return null;if(ie&&!P&&(je=new Map(Q.map(q=>[q.key,q]))),J&&P&&Q.length<=L){U=!0;break}if(P>=2&&Q.length<=L)break;if(P===3){if(Q.length>L)return null;break}if(J||(Ee=Math.floor(L*.8)),!W)for(const[q,w]of R.entries())R[q]={...w,requests:new Map(w.requests)},k.set(w.owner,R[q]);const N=[];for(const{requests:q}of R)for(const w of q.values()){if(w.fixedDetail&&!c&&Q.length<=L||!w.residentTarget||e&&(w.stamp===e.sequence||Pe(e,w)))continue;let _=Vn(w,fe);if(J&&Q.length<=L){if(e?_=Math.min(_,Vn(w,a)):this.strokeView&&(_=Math.min(_,Vn(w,this.strokeView.to))),_<24**2)continue;_/=X(w.residentTarget)**2}N.push({requests:q,b:w,dist:_})}if(!N.length){if(Q.length<=L)break;return null}if(ie){const q=N.reduce((C,F)=>C.dist>=F.dist?C:F),w=C=>{const F=C.level-C.residentTarget+1;return xe(C.x>>F,C.y>>F,C.z>>F,C.residentTarget-1)},_=w(q.b);for(const{requests:C,b:F}of N)C!==q.requests||w(F)!==_||(C.set(F.key,{...F,residentTarget:F.residentTarget-1,pressureLimit:F.residentTarget-1}),W++);continue}N.sort((q,w)=>w.dist-q.dist);const he=Math.max(Math.ceil(N.length/4),Math.ceil((Q.length-Ee)*1.5)),K=J&&Q.length<=L?Math.min(N.length,s.lodRequests??1/0,256,Math.max(8,2*(Q.length-Ee))):P===2?N.length:Math.min(N.length,he);for(let q=0;q<K;q++){const{requests:w,b:_}=N[q],C=P===2?0:_.residentTarget-1;w.set(_.key,{..._,residentTarget:C,pressureLimit:C})}W+=K}const ne=Array(rn+1).fill(0);for(const P of Q)ne[P.level]++;return{domains:k,joined:M,air:Y,edited:e?.owner,nextOwner:D,sequence:e?.sequence??this.sequence,leaves:Q,strokeView:e?V:this.strokeView,local:e&&!W&&!$&&M.size<=1,eye:U||e?null:a,pressure:Q.length>(f?m:y),rings:ne,interior:de,coarsened:this.coarsened+W,paged:H}}commit({leaves:e,joined:s,air:i,edited:a,local:u,changed:r,...c}){if(a&&!r&&this.fixed==null){for(const y of s)for(const m of this.domains.get(y).roots.keys()){const f=this.rootOwners.get(m);f.delete(y),f.size||this.rootOwners.delete(m)}for(const y of c.domains.get(a).roots.keys())this.rootOwners.has(y)||this.rootOwners.set(y,new Set),this.rootOwners.get(y).add(a)}this.leaves=e,Object.assign(this,c)}}const ri=`// Distances and positions are in base voxel units. Only coverage bits make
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
  retired: array<vec4u,4>,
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
`,oi=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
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
        color = max(1u, (color & ~cfg.channels) | (cfg.paint & cfg.channels));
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
      if (cfg.carve == 0u && (d <= 0.0 || old.paint == 0u || (cfg.blend > 0.0 && d <= cfg.blend))) {
        color = cfg.paint;
      }
      covered = true;
    }
    // Reconcile the positive override band just as on a domain join.
    if (finer && cfg.carve == 0u && a >= 0.0 &&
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
`,ai=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
  // One nibble per subdividing depth (1..7), storing corner + 1.
  // Children align at that width, so subdivisions strictly increase.
  // Replay only the ancestors of a nested face, preserving DFS order
  // and the original left-to-right f32 weight products.
  var path = 0u;
  var result = Sample(0.0,0u);
  var q = p;
  var w = 1.0;
  var d = max(start,depth(job,p,true));
  var first = 0u;
  loop {
    let width = 1 << d;
    let rem = (job.xyz*8 + q) & vec3i(width-1);
    if (all(rem == vec3i(0))) {
      let s = raw(batch,q,d);
      result.d += w*s.d;
      if (s.paint != 0u) { result.paint = s.paint; }
    } else {
      let f = vec3f(rem)/f32(width);
      var descend = false;
      for (var c = first; c < 8u; c++) {
        let corner = xyz(c,2u);
        let factors = mix(vec3f(1)-f,f,vec3f(corner));
        let weight = factors.x*factors.y*factors.z;
        if (weight == 0.0) { continue; }
        let child = q-rem+corner*width;
        let childDepth = max(d,depth(job,child,true));
        let cw = w*weight;
        if (all(((job.xyz*8 + child) & vec3i((1 << childDepth)-1)) == vec3i(0))) {
          let s = raw(batch,child,childDepth);
          result.d += cw*s.d;
          if (s.paint != 0u) { result.paint = s.paint; }
          continue;
        }
        path |= (c+1u) << (4u*d);
        q = child;
        d = childDepth;
        w = cw;
        first = 0u;
        descend = true;
        break;
      }
      if (descend) { continue; }
    }
    if (path == 0u) { break; }
    d = firstLeadingBit(path) / 4u;
    first = path >> (4u*d);
    path &= (1u << (4u*d))-1u;
    q = p;
    w = 1.0;
    var ancestors = path;
    while (ancestors != 0u) {
      let shift = firstTrailingBit(ancestors) & ~3u;
      let side = 1 << (shift/4u);
      let offset = (job.xyz*8 + q) & vec3i(side-1);
      let corner = xyz(((ancestors >> shift) & 15u)-1u,2u);
      let f = vec3f(offset)/f32(side);
      let factors = mix(vec3f(1)-f,f,vec3f(corner));
      w *= factors.x*factors.y*factors.z;
      q = q-offset+corner*side;
      ancestors &= ~(15u << shift);
    }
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

// Keep the common case slot-local. Reuse tails of five physical slots
// for a dense block. Release claims before dual/edges, never during allocation.
// All lanes for a slot probe in the same order and accept the same owner.
const baseVertices = vertexLimit - 48u;
const baseQuads = quadLimit - 32u;
// A block has at most 10^3 dual cells and 3*8*9^2 owned edges.
// Eleven extensions cover even the edge bound. Page storage stays fixed.
const maxVertices = 1000u;
const maxQuads = 1944u;
const ownerStart = 12u * 512u;
fn extension(slot:u32, part:u32) -> u32 {
  let mapping = 512u + slot + part*512u;
  let cached = atomicLoad(&counts[mapping].vertices);
  if (cached != 0u) { return cached; }
  for (var j=0u; j<102u; j++) {
    let i = (mapping+j)%102u;
    let claim = atomicCompareExchangeWeak(&counts[ownerStart+i].vertices,0u,mapping);
    if (claim.exchanged || claim.old_value == mapping) {
      atomicStore(&counts[mapping].vertices,i+1u);
      return i+1u;
    }
    if (claim.old_value == 0u) { j--; }
  }
  return 0u;
}
fn vertexAddress(i:u32, ext:u32) -> u32 {
  return ((ext-1u)*5u+(i%240u)/48u)*vertexLimit+baseVertices+i%48u;
}
fn vertexIndex(slot:u32, local:u32) -> u32 {
  if (local < baseVertices) { return slot*vertexLimit+local; }
  let i = local-baseVertices;
  let ext = extension(slot,i/240u);
  if (ext == 0u) { return 0xffffffffu; }
  return vertexAddress(i,ext);
}
fn mappedVertex(slot:u32, id:u32) -> u32 {
  if (id < baseVertices || id >= maxVertices) { return slot*vertexLimit+id; }
  let i = id-baseVertices;
  return vertexAddress(i,atomicLoad(&counts[512u+slot+(i/240u)*512u].vertices));
}
fn vertexPair(slot:u32, ids:vec2u) -> vec2u {
  if (all(ids<vec2u(baseVertices))) { return vec2u(slot*vertexLimit)+ids; }
  return vec2u(mappedVertex(slot,ids.x),mappedVertex(slot,ids.y));
}
fn quadAddress(slot:u32, q:u32, allocate:bool) -> u32 {
  if (q < baseQuads) { return slot*quadLimit+q; }
  let i = q-baseQuads;
  var ext = atomicLoad(&counts[512u+slot+(i/160u)*512u].vertices);
  if (allocate && ext == 0u) { ext = extension(slot,i/160u); }
  if (ext == 0u) { return 0xffffffffu; }
  return ((ext-1u)*5u+(i%160u)/32u)*quadLimit+baseQuads+i%32u;
}
fn storedQuads(slot:u32) -> u32 {
  let n = min(atomicLoad(&counts[slot].quads),maxQuads);
  for (var q=baseQuads; q<n; q+=160u) {
    if (quadAddress(slot,q,false)==0xffffffffu) { return q; }
  }
  return n;
}

fn sampleGrid(id: vec3u, job: vec4i, info: vec4u, d: u32, side: u32) {
  let local = xyz(id.x-offsets[d],side) - vec3i(2);
  let p = ((job.xyz*8) >> vec3u(d)) + local;
  let pitch = 16.0 / f32(1u << ((info.z & 255u)-d));
  let sample = authoredField(vec3f(p) * pitch, info.w & 255u, info.w >> 8u);
  let index = id.y * 4913u + id.x;
  // Keep raw distances when resolve follows in workgroup memory; otherwise
  // apply the fixed isovalue bias and saturation clamp immediately.
  let dist = select(sample.d, min(sample.d + bias, pitch * 127.0 / 32.0), cfg.shape == 0u);
  scratch[index] = Sample(dist, sample.paint);
  if (id.x == 0u) { resetSlot(u32(job.w)); }
}

// Dual contouring shares one vertex per cell. Resolve checkerboard faces
// directly in workgroup memory over the already-sampled scratch grid to
// avoid redundant hash-table lookups and private-array register spills.
var<workgroup> gridD: array<f32, 2197>;

fn axisDelta(i: u32, s: i32, s2: i32) -> i32 {
  let sign = select(-1, 1, (i & 1u) != 0u);
  if (i < 2u) { return sign; }
  if (i < 4u) { return sign * s; }
  return sign * s2;
}

@compute @workgroup_size(64)
fn resolve(@builtin(workgroup_id) g: vec3u, @builtin(local_invocation_index) lane: u32) {
  let job = jobs[cfg.first + g.y];
  let info = rings[job.w];
  var d = 0u;
  var side = 12u;
  var valid = true;
  if (info.x != 0u) {
    if (g.x == 0u) {
      side = 13u;
    } else {
      // cfg.shape == 2u marks single-depth flat transition batches.
      d = select(g.x, info.z >> 9u, cfg.shape == 2u);
      if (d == 0u || d > (info.z >> 9u) || rings[512 + job.w*2 + i32((d-1u)/4u)][(d-1u)%4u] == 0u) {
        valid = false;
      } else {
        side = u32(sideAt(d));
      }
    }
  } else if (g.x != 0u) {
    valid = false;
  }
  let base = g.y * 4913u + offsets[d];
  let count = select(0u, side * side * side, valid);
  for (var i = lane; i < count; i += 64u) {
    gridD[i] = scratch[base + i].d;
  }
  workgroupBarrier();
  if (count == 0u) { return; }
  let pitch = 16.0 / f32(1u << ((info.z & 255u) - d));
  let maxD = pitch * 127.0 / 32.0;
  let s = i32(side);
  let s2 = s * s;
  for (var i = lane; i < count; i += 64u) {
    var d0 = gridD[i];
    if (d0 < 0.0 && d0 >= -pitch) {
      let c = xyz(i, side);
      if (all(c > vec3i(0)) && all(c < vec3i(s - 1))) {
        let idx = i32(i);
        var airMask = 0u;
        var trim = false;
        for (var a = 0u; a < 6u; a++) {
          let da = axisDelta(a, s, s2);
          if (gridD[u32(idx + da)] < 0.0) { continue; }
          var m = airMask;
          while (m != 0u) {
            let b = firstTrailingBit(m);
            m &= m - 1u;
            if ((b >> 1u) == (a >> 1u)) { continue; }
            let db = axisDelta(b, s, s2);
            let opp = gridD[u32(idx + da + db)];
            if (opp < d0 || (opp == d0 && (a & 1u) != 0u)) {
              d0 = pitch / 64.0;
              trim = true;
              break;
            }
          }
          if (trim) { break; }
          airMask |= 1u << a;
        }
      }
    }
    scratch[base + i].d = min(d0 + bias, maxD);
  }
}

fn resetSlot(slot:u32) {
  let oldVertices = atomicLoad(&counts[slot].vertices);
  let oldQuads = atomicLoad(&counts[slot].quads);
  for (var part=0u; part<11u; part++) {
    if (oldVertices <= baseVertices+part*240u && oldQuads <= baseQuads+part*160u) { break; }
    let ext = atomicExchange(&counts[(part+1u)*512u+slot].vertices, 0u);
    if (ext != 0u) { atomicStore(&counts[ownerStart+ext-1u].vertices, 0u); }
  }
  atomicStore(&counts[slot].vertices, 0u);
  atomicStore(&counts[slot].quads, 0u);
}

@compute @workgroup_size(64)
fn reclaim(@builtin(global_invocation_id) id: vec3u) {
  let slot = id.x;
  let mask = cfg.retired[slot/128u][(slot/32u)%4u];
  if ((mask & (1u << (slot%32u))) != 0u) { resetSlot(slot); }
}

fn writePaint(index: u32, paint: u32, translucency: f32) {
  let rgb = unpack4x8unorm(paint).xyz;
  let c = select(pow((rgb + .055) / 1.055, vec3f(2.4)), rgb / 12.92, rgb <= vec3f(.04045));
  let base = index * 8u;
  appearance[base] = c.x;
  appearance[base+1u] = c.y;
  appearance[base+2u] = c.z;
  appearance[base+3u] = f32((paint >> 24u) & 3u) / 3.0;
  appearance[base+4u] = f32((paint >> 26u) & 3u) / 3.0;
  let mode = (paint >> 28u) & 3u;
  appearance[base+5u] = f32(mode == 1u);
  appearance[base+6u] = f32(mode == 2u);
  appearance[base+7u] = translucency;
}

fn emitDual(id: vec3u, job: vec4i, cell: u32, dep: u32, origin: vec3i, width: i32,
            pitch: f32, d: mat2x4f, paint: u32, translucency: f32) {
  let local = atomicAdd(&counts[job.w].vertices, 1u);
  if (local >= maxVertices) { return; }
  let index = vertexIndex(u32(job.w), local);
  if (index >= arrayLength(&vertices)) { return; }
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
  vertices[index] = Vertex(array(position.x, position.y, position.z), array(n.x, n.y, n.z));
  writePaint(index, paint, translucency);
}

fn emitEdge(slot: u32, negative: bool, a: u32, b: u32, c: u32, d: u32) {
  var ids = select(vec4u(a,d,c,b), vec4u(a,b,c,d), negative);
  if (any(ids >= vec4u(maxVertices))) { return; }
  if (ids.x == ids.y || ids.y == ids.z) {
    ids = vec4u(ids.x, ids.z, ids.w, 32768u);
  } else if (ids.z == ids.w || ids.w == ids.x) {
    ids.w = 32768u;
  }
  let q = atomicAdd(&counts[slot].quads, 1u);
  if (q < maxQuads) {
    let dst = quadAddress(slot,q,true);
    if (dst < arrayLength(&quads)) { quads[dst] = ids.xz | (ids.yw << vec2u(16u)); }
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
  cellIds[cell] = maxVertices;
  if (info.x == 0u && any(p == vec3i(8))) { return; }
  let width = 1 << dep;
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let pitch = 16.0 / f32(1u << (info.z & 255u));
  var d: mat2x4f;
  let interior = dep == 0u && all(p >= vec3i(1)) && all(p <= vec3i(6));
  var inside = 0u;
  var glass = 0u;
  var paint = 0u;
  var nearest = 1e9;
  var solidPaint = 0u;
  var nearestSolid = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let corner = origin + xyz(c, 2u) * width;
    var s: Sample;
    if (interior) { s = raw(id.y, corner, 0u); }
    else { s = at(id.y, corner, info.x, dep); }
    d[c >> 2u][c & 3u] = s.d;
    if (s.d < 0.0) {
      inside++;
      let g = s.paint >> 30u;
      if (g != 0u) { glass += 3u + g; }
    }
    if (s.paint != 0u && s.d < 0.0 && -s.d < nearestSolid) {
      nearestSolid = -s.d;
      solidPaint = s.paint;
    }
    if (s.paint != 0u && abs(s.d) < nearest) {
      nearest = abs(s.d);
      paint = s.paint;
    }
  }
  if (solidPaint != 0u) { paint = solidPaint; }
  if (inside == 0u || inside == 8u) { return; }
  emitDual(id, job, cell, dep, origin, width, pitch, d, paint, f32(glass) / f32(3u * inside));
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
  cellIds[cell] = maxVertices;
  if (info.x == 0u && any(p == vec3i(8))) { return; }
  let width = 1 << dep;
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let pitch = 16.0 / f32(1u << (info.z & 255u));
  var d: mat2x4f;
  let interior = dep == 0u && all(p >= vec3i(1)) && all(p <= vec3i(6));
  var inside = 0u;
  var glass = 0u;
  var paint = 0u;
  var nearest = 1e9;
  var solidPaint = 0u;
  var nearestSolid = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let corner = origin + xyz(c, 2u) * width;
    var s: Sample;
    if (interior) { s = raw(id.y, corner, 0u); }
    else { s = at_flat(id.y, job, corner, info.x, dep, D, dMask); }
    d[c >> 2u][c & 3u] = s.d;
    if (s.d < 0.0) {
      inside++;
      let g = s.paint >> 30u;
      if (g != 0u) { glass += 3u + g; }
    }
    if (s.paint != 0u && s.d < 0.0 && -s.d < nearestSolid) {
      nearestSolid = -s.d;
      solidPaint = s.paint;
    }
    if (s.paint != 0u && abs(s.d) < nearest) {
      nearest = abs(s.d);
      paint = s.paint;
    }
  }
  if (solidPaint != 0u) { paint = solidPaint; }
  if (inside == 0u || inside == 8u) { return; }
  emitDual(id, job, cell, dep, origin, width, pitch, d, paint, f32(glass) / f32(3u * inside));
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
  cellIds[cell] = maxVertices;
  let width = 1 << dep;
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let pitch = 16.0 / f32(1u << (info.z & 255u));
  var d: mat2x4f;
  var inside = 0u;
  var glass = 0u;
  var paint = 0u;
  var nearest = 1e9;
  var solidPaint = 0u;
  var nearestSolid = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let s = direct(id.y, origin + xyz(c, 2u));
    d[c>>2u][c&3u] = s.d;
    if (s.d < 0.0) {
      inside++;
      let g = s.paint >> 30u;
      if (g != 0u) { glass += 3u + g; }
    }
    if (s.paint != 0u && s.d < 0.0 && -s.d < nearestSolid) {
      nearestSolid = -s.d;
      solidPaint = s.paint;
    }
    if (s.paint != 0u && abs(s.d) < nearest) {
      nearest = abs(s.d);
      paint = s.paint;
    }
  }
  if (solidPaint != 0u) { paint = solidPaint; }
  if (inside == 0u || inside == 8u) { return; }
  let local = atomicAdd(&counts[job.w].vertices, 1u);
  if (local >= maxVertices) { return; }
  let index = vertexIndex(u32(job.w), local);
  if (index >= arrayLength(&vertices)) { return; }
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
  vertices[index] = Vertex(array(position.x, position.y, position.z), array(n.x, n.y, n.z));
  writePaint(index, paint, f32(glass) / f32(3u * inside));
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
    if (any(ids >= vec4u(maxVertices))) { continue; }
    let q = atomicAdd(&counts[slot].quads, 1u);
    if (q < maxQuads) {
      let dst = quadAddress(slot,q,true);
      if (dst < arrayLength(&quads)) { quads[dst] = ids.xz | (ids.yw << vec2u(16u)); }
    }
  }
}

var<workgroup> offset: u32;
var<workgroup> triangles: atomic<u32>;
@compute @workgroup_size(64)
fn compact(@builtin(workgroup_id) g: vec3u, @builtin(local_invocation_index) lane: u32) {
  let slot = u32(jobs[cfg.first + g.x].w);
  let count = storedQuads(slot);
  var singles = 0u;
  let transition = rings[slot].x != 0u;
  if (transition) {
    for (var i = lane; i < count; i += 64u) {
      singles += quads[quadAddress(slot,i,false)].y >> 31u;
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
    let packed = quads[quadAddress(slot,i,false)];
    let lo = vertexPair(slot,packed & vec2u(65535u));
    let hi = vertexPair(slot,packed >> vec2u(16u));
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

@group(0) @binding(14) var<storage, read_write> glassIndices: array<u32>;
@group(0) @binding(15) var<storage, read_write> glassMerged: Draw;

fn splitTriangle(a: u32, b: u32, c: u32) {
  if (appearance[a*8u+7u] + appearance[b*8u+7u] + appearance[c*8u+7u] > 0.0) {
    let dst = atomicAdd(&glassMerged.indexCount, 3u);
    glassIndices[dst] = a;
    glassIndices[dst+1u] = b;
    glassIndices[dst+2u] = c;
  } else {
    let dst = atomicAdd(&merged.indexCount, 3u);
    indices[dst] = a;
    indices[dst+1u] = b;
    indices[dst+2u] = c;
  }
}

@compute @workgroup_size(64)
fn compact_glass(@builtin(workgroup_id) g: vec3u, @builtin(local_invocation_index) lane: u32) {
  let slot = u32(jobs[cfg.first + g.x].w);
  let count = storedQuads(slot);
  for (var i = lane; i < count; i += 64u) {
    let packed = quads[quadAddress(slot,i,false)];
    let lo = vertexPair(slot,packed & vec2u(65535u));
    let hi = vertexPair(slot,packed >> vec2u(16u));
    splitTriangle(lo.x, hi.x, lo.y);
    if (packed.y < 0x80000000u) { splitTriangle(lo.x, lo.y, hi.y); }
  }
}
`,ee=512,He=32,li=10**3,wt=16,Fn=wt+2,Gn=304,Nn=224,pn=24576,gn=768,An=256,ui=24,ci=32,fi=new Rn,Re=new WeakMap,Oe=4,ze=8,di=16,lt=32,hi=64,we=128,pi=256,Wn=2800,an=[["params",gn*An,hi|ze],["table",kn*16,we|ze],["pool",tn*ke,we|Oe|ze],["jobs",pn*16,we|ze],["scratch",Math.max(He*17**3*8,tn*512),we|Oe|ze],["vertices",ee*Gn*ui,we|lt|Oe|ze],["appearance",ee*Gn*ci,we|lt|Oe|ze],["quads",ee*Nn*8,we],["draws",(12*ee+102)*8,we|Oe|ze],["indices",ee*Nn*6*4,we|di|Oe],["merged",20,we|pi|ze|Oe],["cellIds",He*li*4,we],["rings",ee*48,we|ze],["history",Wn*ke,we|Oe|ze]],kt=new Set([5,6,7,8,9,10,12]),gi=an.reduce((n,[,e],s)=>n+(kt.has(s)?e:0),0),vi=an.reduce((n,[,e])=>n+e,0),ut=an[9][1]+an[10][1],sn={reclaim:[0,8],resolve:[0,3,4,12],compact_glass:[0,3,6,7,8,9,10,14,15],brush:[0,1,2,3,13,4],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])sn[n+"_interior"]=sn[n+"_flat"]=sn[n];const On=[2197,2926,3269,3485,3701,3917,4133,4349];function Hn(n){const e=n?.backend,s=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&s?.createBuffer&&s.createShaderModule&&s.createComputePipeline&&s.createBindGroup&&s.createCommandEncoder&&s.queue?.writeBuffer&&s.queue.submit)}function zi(n){return Hn(n)&&Re.has(n.backend.device)}function Mt(n){return!!(n.createBindGroupLayout&&n.createPipelineLayout)}function zt(n){const e=u=>n.createShaderModule({code:ri+`
`+u}),s=e(oi),i=e(`const vertexLimit = ${Gn}u;
const quadLimit = ${Nn}u;
`+ai);function a(u){if(!Mt(n))return"auto";const r=sn[u].map(c=>({binding:c,visibility:4,buffer:c===0?{type:"uniform",hasDynamicOffset:!0,minBindingSize:An}:{type:[1,3,12].includes(c)?"read-only-storage":"storage"}}));return n.createPipelineLayout({bindGroupLayouts:[n.createBindGroupLayout({entries:r})]})}return Object.keys(sn).map(u=>({label:"Clay V2 "+u,layout:a(u),compute:{module:u==="brush"?s:i,entryPoint:u}}))}const wn=new WeakMap;function ji(n){if(!Hn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(Re.has(e))return Promise.resolve(!0);if(!wn.has(e)){const s=Promise.resolve().then(async()=>{if(Re.has(e))return!0;if(!e.createComputePipelineAsync)jt(e);else{const i=await Promise.all(zt(e).map(async a=>[a.compute.entryPoint,await e.createComputePipelineAsync(a)]));Re.has(e)||Re.set(e,Object.fromEntries(i))}return!0}).catch(()=>!1).finally(()=>wn.delete(e));wn.set(e,s)}return wn.get(e)}function jt(n){if(Re.has(n))return Re.get(n);const e=Object.fromEntries(zt(n).map(s=>[s.compute.entryPoint,n.createComputePipeline(s)]));return Re.set(n,e),e}function ct(n,e,s){const i=new ft,a=new st(new Float32Array(18),6),u=new st(new Float32Array(24),8),r=new Ft(new Uint32Array(3),1),c=new Ot(new Uint32Array(5),1),y=[[a,5],[u,6],[r,9],[c,10]];for(const[f,b]of y)n.get(f).buffer=e[b];i.setAttribute("position",new en(a,3,0)),i.setAttribute("normal",new en(a,3,3)),i.setAttribute("color",new en(u,3,0)),i.setAttribute("aRoughMetal",new en(u,2,3)),i.setAttribute("aFlatness",new en(u,2,5)),i.setIndex(r),i.setIndirect(c,0),i.boundingBox=new Le,i.boundingSphere=new Rt,i.userData.hasFacetedVertices=!1;const m=new Gt(i,s);return m.name="Clay V2 WebGPU surface",m.visible=m.frustumCulled=!1,m.raycast=()=>{},{mesh:m,release(){for(const[f]of y)n.get(f).buffer={destroy(){}};i.dispose();for(const[f]of y)n.delete?.(f)}}}function Bi({renderer:n,material:e,group:s,baseVoxelSize:i=.006,displayLevel:a,maxPages:u=1/0}={}){if(u!==1/0&&(!Number.isSafeInteger(u)||u<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(i)||i<=0||a!=null&&(!Number.isInteger(a)||a<-Ge||a>rn-Ge))throw new RangeError("Invalid Clay V2 grid");const r=new si(ee,a),c=[],y=new Ln,m=new Ln,f=new Vt,b=new Rn,x=new Le,k=new Le,M=new Ln;let j=null,D=0,Y=0,$=0,U=null;f.name="Clay V2",s?.add(f);const E=new Zt,V=new Map,O=new Set,R=[],fe=[],Q=new Set,de=new Set;let W=!1;const H=new Uint32Array(gn*64),L=new Float32Array(H.buffer),ie=new Int32Array(pn*4),Z=[],J=[],je=[],Ee=new Rn,ne={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,discardedLodBlocks:0,reusedLodBlocks:0,recycledBlocks:0,displayVoxelSize:i/2**(a??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let P,N,he,K,q=!1,w=0,_=0,C=0,F=[],te=0,ue=null;function se(t){return ne.lastRefusal=t,ne.refusals++,!1}function Ae(){if(q||!e||!Hn(n))return!1;if(K)return P===n.backend.device;P=n.backend.device,N=Qt(P);const t=N.getStats();if(t.liveBytes+t.retiredBytes+vi>t.limitBytes)return!1;try{return he=jt(P),Je()?(K=c[0],!0):!1}catch(o){for(const d of J.splice(0))N.retire(d);return ne.initializationError=o.message,!1}}let pe=!1;function ge(t){if(t.glass)return;for(const g of[9,10]){const[p,B,I]=an[g],S="Clay V2 glass"+p[0].toUpperCase()+p.slice(1)+t.suffix,l=N.allocate({label:S,size:B,usage:I});if(!l)throw new Error("Glass allocation refused");t.owned.push(l),t.buffers[g+5]=l}const o=t.buffers.slice();o[9]=o[14],o[10]=o[15],t.glass=ct(n.backend,o,e.getGlassVariant());const{mesh:d}=t.glass;d.geometry.setAttribute("aTranslucency",new en(d.geometry.attributes.color.data,1,7)),d.geometry.boundingBox=t.mesh.geometry.boundingBox,d.geometry.boundingSphere=t.mesh.geometry.boundingSphere,d.geometry.userData=t.mesh.geometry.userData,Ht(d),t.mesh.add(d)}function Ye(t){if(!(pe===t||typeof e?.getGlassVariant!="function")){pe=t;for(const o of c)t&&ge(o),o.glass&&(o.glass.mesh.visible=t)}}function Je(){const t=c.length,o=J.slice(),d=[];try{for(const[p,[B,I,S]]of an.entries()){if(t&&!kt.has(p))continue;const l="Clay V2 "+B+(t?"/"+t:""),v=N.allocate({label:l,size:I,usage:S});if(!v)throw new Error("Allocation refused");d.push(v),o[p]=v}const g={...ct(n.backend,o,e),buffers:o,owned:d,suffix:t?"/"+t:"",groups:new Map,previous:[],ringInfo:new Uint32Array(ee*12)};return t||J.push(...o),pe&&ge(g),f.add(g.mesh),c.push(g),!0}catch(g){for(const p of d)N.retire(p);return ne.initializationError=g.message,!1}}function ce(t){const{liveBytes:o,retiredBytes:d,limitBytes:g}=N.getStats(),p=t?c.filter(B=>!B.glass).length:0;return g-o-d-p*ut}function Be(...t){const o=pe||t[0]?.op===0&&t[0].paint>>>30&&e.getGlassVariant,d=Math.floor(ce(o)/(gi+(o?ut:0)));if(d<0)return null;r.capacity=ee*Math.min(u,c.length+d);const g=r.plan(...t);for(;g&&g.leaves.length>c.length*ee;)if(!Je())return r.capacity=c.length*ee,r.plan(...t);return g}Ae();function _e(t,o=0,d){const g=_++*64;return H.set([t,E.slotLimit,o,d?.levels??0,d?.owner??0],g),L[g+5]=i,H[g+17]=+(a==null),d&&(L.set([d.brushRadius,d.strength,...d.from,d.blend,...d.delta],g+6),L[g+35]=127/32*X(d.level),H[g+15]=d.paint,H.set([d.carve===2?2:d.op,d.shape,d.mask],g+16),L[g+19]=d.tube,L.set(d.rotation,g+20),L.set(d.scale,g+24),L.set(d.point,g+28),L.set(d.normal,g+32)),g*4}function Ke({x:t,y:o,z:d,slot:g},p=!1,B=0){const I=g|B<<16;ie.set([t,o,d,p?~I:I],w++*4)}function un(t){const o=t.page.retired??=new Uint32Array(16);o[t.slot>>5]|=1<<(t.slot&31),R.push(t.globalSlot)}function Ne(t,o){if(r.commit(t),oe=t.leaves,t.changed){for(const p of t.changed)O.add(V.get(p.key));return}if(j=null,o)for(const[p,B]of o){const I=V.get(p);I&&un(I),V.set(p,B)}const d=t.local;D++;for(const p of t.leaves){if(d&&p.owner!==t.edited)continue;const B=V.get(p.key);B&&(B.generation=D)}for(const p of V.values())d&&p.owner!==t.edited||p.generation===D||(V.delete(p.key),O.delete(p),un(p),ne.recycledBlocks++);const g=K.mesh.geometry.boundingBox.makeEmpty();for(const p of t.leaves){let B=V.get(p.key);if(!B){const I=new Le,S=R.pop()??Y++;B={...p,generation:D,globalSlot:S,page:c[Math.floor(S/ee)],slot:S%ee,box:I},V.set(p.key,B),O.add(B)}if(B.parents===p.parents&&!p.changed&&!O.has(B)&&B.levels===p.levels){g.union(B.box);continue}cn(B,p,t.air),g.union(B.box)}for(const{mesh:p}of c)p.geometry.boundingBox.copy(g),g.getBoundingSphere(p.geometry.boundingSphere),p.geometry.userData.hasFacetedVertices=K.mesh.geometry.userData.hasFacetedVertices;ne.displayVoxelSize=X(Math.max(0,t.rings.findLastIndex(p=>p)))*i}function cn(t,o,d){const{x:g,y:p,z:B,pitch:I,coarse:S,fine:l}=o,v=1<<o.parents.length,T=I*i;t.box.min.set(g*8-v,p*8-v,B*8-v).multiplyScalar(T),t.box.max.set(g*8+8+v,p*8+8+v,B*8+8+v).multiplyScalar(T),(o.changed||Mn(t,o,d))&&O.add(t),t.levels=o.levels,t.parents=o.parents,t.dependencies=o.dependencies,t.coarse=S,t.fine=l}function Xe(t){const{coarse:o,fine:d,parents:g,level:p,levels:B,owner:I,page:{ringInfo:S}}=t,l=ee*4+t.slot*8;g.some((h,z)=>S[l+z]!==h>>>0)&&(S.set(g,l),t.page.parentLo=Math.min(t.page.parentLo??ee,t.slot),t.page.parentHi=Math.max(t.page.parentHi??0,t.slot+1));const v=p|g.length<<9,T=I<<8|B,A=4*t.slot;(S[A]!==o||S[A+1]!==d||S[A+2]!==v||S[A+3]!==T)&&(S.set([o,d,v,T],A),t.page.ringLo=Math.min(t.page.ringLo??ee,t.slot),t.page.ringHi=Math.max(t.page.ringHi??0,t.slot+1))}let oe=[],ae=0,re=null;const me=[],We=[],_n=Array.from({length:Wn},(t,o)=>o);function Qn(){const{domains:t,nextOwner:o,sequence:d,eye:g,rings:p,interior:B,coarsened:I,paged:S,pressure:l}=r;return{hasGlass:pe,domains:t,nextOwner:o,sequence:d,eye:g,rings:p,interior:B,coarsened:I,paged:S,pressure:l,leaves:oe,bricks:Array.from(E.entries.values(),v=>({...v})),bounds:x.clone(),faceted:K.mesh.geometry.userData.hasFacetedVertices,pitch:ne.authoredVoxelSize}}let vn=!1;function Yn(){if(!vn||re||We.length||Z.length)return;vn=!1;const t=me[0]?.state.sequence??r.sequence,o=E.reclaim(t);o&&(ne.reclaimedBricks=(ne.reclaimedBricks??0)+o)}function Ue(t){vn=!0;for(const o of t.slots.values())_n.push(o)}let ve=null;function Bt(t=18e3){if(!Number.isSafeInteger(t)||t<1||t>1e5)throw RangeError("event limit");ve={version:1,baseVoxelSize:i,displayLevel:a,limit:t,events:[],needsBaseline:!!(E.entries.size||ae),truncated:!1}}function St(){const t=ve;return ve=null,t}function $e(t,o){if(ve.events.length===ve.limit){ve.truncated=!0;return}ve.events.push({type:t,time:performance.now(),...o})}function Jn(){ve&&$e("begin"),ae++}function Kn(){return ve&&$e("end"),!ae||--ae||!re?!1:(re.overflow||me.push(re),re=null,Yn(),!0)}function Xn(t){if(re?.overflow)return!0;const o=new Set(t.flatMap(g=>g.bricks));let d=re?.slots.size??0;for(const g of o)re?.slots.has(g.slot)||d++;if(!re){for(const g of We.splice(0))Ue(g);me.length>=32&&Ue(me.shift()),re={state:Qn(),slots:new Map}}if(d>Wn){for(const g of me.splice(0))Ue(g);return Ue(re),re.slots.clear(),re.overflow=!0,!0}for(;_n.length<d-re.slots.size;)Ue(me.shift());return!0}function $n(t){const o=Q.has(t);if(Q.add(t),re.overflow||re.slots.has(t))return 0;const d=_n.pop();return re.slots.set(t,d),o||de.has(d)?(de.add(d),d+1):(fe.push(t,d),0)}function Zn(t,o){if(ae||!t.length)return!1;dn(),(Z.length||O.size)&&nt(),ve&&$e(t===me?"undo":"redo");const d=t.pop(),{bricks:g,bounds:p,faceted:B,pitch:I,hasGlass:S,...l}=d.state;d.state=Qn();const v=P.createCommandEncoder();for(const[A,h]of d.slots){const z=A*ke,G=h*ke;v.copyBufferToBuffer(J[2],z,J[4],0,ke),v.copyBufferToBuffer(J[13],G,J[2],z,ke),v.copyBufferToBuffer(J[4],0,J[13],G,ke)}P.queue.submit([v.finish()]),o.push(d),Ye(S);const T=me[0]?.state.sequence??l.sequence;E.restore(g.filter(A=>!(A.buriedAt<=T))),x.copy(p),ne.authoredVoxelSize=I,K.mesh.geometry.userData.hasFacetedVertices=B,r.clear();for(const[A,h]of l.domains)for(const z of h.roots.keys())r.rootOwners.has(z)||r.rootOwners.set(z,new Set),r.rootOwners.get(z).add(A);Ne(l);for(const A of V.values())O.add(A);if(!V.size){F=[];for(const A of c)A.previous=[],A.mesh.visible=!1,P.queue.writeBuffer(A.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function qt(t){const o=!ae;o&&Jn();try{const d=_t(t);if(ve&&!ve.truncated&&d){const g=t.color,p={...t,color:g?.isColor?g.clone().convertLinearToSRGB().toArray():g};p.quaternion?.isQuaternion&&(p.quaternion=p.quaternion.toArray()),$e("segment",{segment:JSON.parse(JSON.stringify(p))})}return d}finally{o&&Kn()}}function At(t,o,d){for(let g=t.level-1;g>=0;--g){if(!(o&1<<g))continue;const p=t.level-g,B=1<<p;for(let I=t.z>>p;I<=Math.floor((t.z+1)/B);I++)for(let S=t.y>>p;S<=Math.floor((t.y+1)/B);S++)for(let l=t.x>>p;l<=Math.floor((t.x+1)/B);l++){const v=E.entries.get(xe(l,S,I,g));if(!v||v.buried||!d.has(v.owner))continue;const T=r.domains.get(v.owner)?.singleAdd;if(T&&!T.complex&&!T.blend&&T.level===g){const A=X(t.level),h=[t.x*8*A,t.y*8*A,t.z*8*A];if(!qe(T,h,h.map(z=>z+8*A),T.radius+4*A+1.8*X(g)))continue}return!0}}return!1}function _t(t){if(!Ae())return se("unavailable");const o=$t(t,i);if(!o)return se("invalid segment");if(o.fixedDetail=!!t.fixedDetail,o.carve&&!V.size)return!1;if(o.op>=3){if(o.op===3&&!o.mask)return!1;const l=new Map;for(const h of E.entries.values()){if(h.buried)continue;const{x:z,y:G,z:ye,level:be,owner:Te}=h,Se=8*X(be),Fe=[z*Se,G*Se,ye*Se];if(!qe(o,Fe,Fe.map(hn=>hn+Se),o.radius))continue;const Ce=Te*8+be;l.has(Ce)||l.set(Ce,{owner:Te,level:be,bricks:[]}),l.get(Ce).bricks.push(h)}const v=[...l.values()],T=v.reduce((h,z)=>h+z.bricks.length,0);if(!T)return!1;if(w+T+2*V.size>pn||_+v.length+Math.ceil(V.size/He)+Fn*c.length-1>gn)return se("command capacity");if(o.op===3&&(o.mask&o.paint)>>>30&&e.getGlassVariant&&ce(!0)<0)return se("display capacity");if(!Xn(v))return!1;ue??=te;for(const{owner:h,level:z,bricks:G}of v){const ye=w;for(const Te of G)Ke(Te,!1,$n(Te.slot));const be=r.domains.get(h).levels&(2<<z)-1;Z.push(["brush",_e(ye,z,{...o,owner:h,levels:be}),8,G.length])}if(o.op===7&&Z.push(h=>{for(const{bricks:z}of v)for(const{slot:G}of z)h.copyBufferToBuffer(J[4],G*512,J[2],G*ke,512)}),o.op===3&&(o.mask&o.paint)>>>30&&Ye(!0),o.op===3&&o.mask&3<<28&&(o.paint>>>28&3)===2)for(const h of c)h.mesh.geometry.userData.hasFacetedVertices=!0;if(o.op===4||o.op===6){const h=X(o.level)*i*1.5;x.expandByScalar(h).intersect(K.mesh.geometry.boundingBox)}const A=new Map;for(const{owner:h,level:z}of v)A.set(h,Math.max(A.get(h)??0,X(z)));if(o.op!==3){const h=new Map(r.domains);for(const z of A.keys()){const G=h.get(z);(G.singleAdd||G.bounds)&&h.set(z,{...G,singleAdd:null,bounds:null})}r.domains=h}Dn(h=>A.has(h.owner));for(const h of V.values()){const z=A.get(h.owner);if(!z)continue;const G=8*h.pitch,ye=(2<<h.parents.length)*h.pitch+z,be=[h.x*G-ye,h.y*G-ye,h.z*G-ye];qe(o,be,be.map(Te=>Te+G+2*ye),o.radius)&&O.add(h)}return!0}const d=E.plan(o,l=>r.occupied(l,o));if(d?.length===0)return!1;if(!d)return se("authored capacity");const g=r.coarsened,p=Be(o,U,d[0]?.bricks);if(!p)return se("display capacity");const B=new Set;for(const l of d)l.level>o.level&&(l.bricks=l.bricks.filter(v=>p.joined.has(v.owner)?(ht(o,v)&&B.add(v),!0):!1));if(p.joined.size>1){const l=new Map;for(const v of p.joined)for(const T of E.owners.get(v)??[]){if(T.buried||B.has(T))continue;const A=T.level,h=o.levels&~r.domains.get(T.owner).levels&(1<<A)-1;if(!h||!At(T,h,p.joined))continue;const z=A<<8|h;l.has(z)||l.set(z,{level:A,parents:h,bricks:[]}),l.get(z).bricks.push(T)}d.unshift(...[...l.values()].sort((v,T)=>v.level-T.level))}const I=p.leaves.length,S=d.reduce((l,v)=>l+v.bricks.length,0);if(w+S+2*I>pn||_+d.length+Math.ceil(I/He)+Fn*c.length-1>gn)return se("command capacity");if(!S||!Xn(d))return!1;if(p.joined.size>1){for(const l of p.joined)if(l!==o.owner){for(const v of E.owners.get(l)??[])E.setOwner(v,o.owner);E.owners.delete(l)}for(let l=4;l<_*64;l+=64)p.joined.has(H[l])&&(H[l]=o.owner);C=0}ue??=te;for(const{level:l,bricks:v,parents:T}of d){if(!v.length)continue;const A=w;for(const z of v){const G=z.slot===void 0;G&&(E.insert(z),E.setOwner(z,o.owner)),z.buried=B.has(z),z.buriedAt=z.buried?o.sequence:void 0,Ke(z,G||z.buried,$n(z.slot))}const h=T?{...o,carve:2,levels:T}:o;Z.push(["brush",_e(A,l,h),8,v.length])}if(o.op===0&&o.paint>>>30&&Ye(!0),ne.authoredVoxelSize=X(o.level)*i,(o.paint>>>28&3)===2&&(K.mesh.geometry.userData.hasFacetedVertices=!0),Dn(l=>p.joined.has(l.owner)&&(p.joined.size>1||Pe(o,l,X(o.level),l.pads)),I),Ne(p),U?.activeBudget&&p.coarsened>g&&(U.activeBudget=0),o.carve&&!p.domains.get(o.owner).roots.size)for(const l of E.owners.get(o.owner)??[])l.buried=!0,l.buriedAt=o.sequence;return V.size?o.carve?x.intersect(K.mesh.geometry.boundingBox):(k.makeEmpty().expandByPoint(M.fromArray(o.from)).expandByPoint(M.fromArray(o.to)).expandByScalar(o.radius+1.5*X(o.level)),k.min.multiplyScalar(i),k.max.multiplyScalar(i),x.union(k)):x.makeEmpty(),!0}const mn=8192;let De=mn,Me=null;const Ve=24,Dt=1700,yn=2100;let Ie=new Map,xn=null,fn=0;function Dn(t,o=0){if(!Me&&!Ie.size)return;Me&&(Ie=Me.ready),Me=null;const d=c.length*ee-o;for(const[g,p]of Ie)Ie.size<=d&&!t(p)||(Ie.delete(g),un(p),ne.discardedLodBlocks++)}function dn(){Dn(()=>!0)}function It(t){const o=U.pos,d=fn>=10;if(!xn||o.some((S,l)=>Math.abs(S-xn[l])>3)?(xn=o,fn=0):fn++,(t||V.size>Ve)&&(U.refine=fn>=10,!d&&U.refine&&(r.eye=null)),!Me){const S=t||V.size>yn,l=S?{...U,lodRequests:De}:U,v=Be(null,l);if(!v){dn();return}if(2*v.leaves.length>pn||Math.ceil(v.leaves.length/He)+Fn*c.length-1>gn)return;if(!S&&v.leaves.length<=yn)return dn(),Ne(v);const T=new Map,A=v.leaves.filter(h=>{const z=V.get(h.key);if(z&&!Mn(z,h))return!1;const G=Ie.get(h.key);return!G||G.levels!==h.levels||Mn(G,h)?!0:(Ie.delete(h.key),T.set(h.key,G),!1)});if(dn(),ne.reusedLodBlocks+=T.size,A.length<=Ve)return De=Math.min(mn,De*2),Ne(v,T);for(;A.length+T.size-Ve>c.length*ee-V.size&&c.length*ee<r.capacity&&Je(););if(A.length+T.size-Ve>c.length*ee-V.size){if(Ie=T,De>1){De=Math.floor(De/2);return}return}Me={plan:v,pending:A,ready:T}}const{plan:g,pending:p,ready:B}=Me;if(p.length<=Ve)return Me=null,De=Math.min(mn,De*2),Ne(g,B);const I=Math.min(Ve,p.length-Ve);for(let S=0;S<I;S++){const l=p.pop(),v=R.pop()??Y++,T={...l,globalSlot:v,page:c[Math.floor(v/ee)],slot:v%ee,box:new Le};cn(T,l),B.set(l.key,T),O.add(T)}}let In,bn,et;const Tn=[];function Tt(t,o){f.updateWorldMatrix(!0,!0,!0),ne.visibilityFallback=null;const d=t?.cameras?.[0]??t;b.equals(f.matrixWorld)?$&&$--:(dn(),b.copy(f.matrixWorld),$=12),U=null;const g=!$&&a==null;if(d?.matrixWorld&&g){t.cameras?.length||d.updateWorldMatrix?.(!0,!1),y.setFromMatrixPosition(d.matrixWorld);const A=t.cameras?.[1]?.matrixWorld;if(A&&y.lerp(m.setFromMatrixPosition(A),.5),f.worldToLocal(y).divideScalar(i),Number.isFinite(y.lengthSq())&&f.matrixWorld.determinant()!==0){U={pos:y.toArray(),softTarget:yn,lowTarget:Dt};const h=t.isArrayCamera||t.cameras?.length>0;h&&(U.activeBudget=Ve),h&&!o&&V.size<=yn&&(U.farPitch=480),!o&&!Z.length&&!O.size&&It(h)}}const p=j??=[...V.values()];if(!t)return p;const B=t.isArrayCamera||t.cameras?.length>0,I=B?t.cameras:[t];!B&&!g&&t.updateWorldMatrix?.(!0,!1);let S=0,l=p===In;function v(A,h=0){l&&!(Tn[S]===A||h&&Math.abs(Tn[S]-A)<=h)&&(l=!1),S++}function T(A){S=0;const h=A?z=>{Tn[S++]=z}:v;h(B),h(o),h(I?.length);for(const z of f.matrixWorld.elements)h(z);for(const z of I??[]){h(z?.coordinateSystem??t.coordinateSystem),h(z?.reversedDepth??t.reversedDepth);for(const G of[z?.projectionMatrix,z?.matrixWorldInverse,z?.matrixWorld])if(h(G?.isMatrix4),G?.isMatrix4)for(const ye of G.elements)h(ye,1e-6)}}return T(!1),l?(ne.visibilityFallback=et,bn):(T(!0),In=p,bn=Ct(p,t,o,B,I),et=ne.visibilityFallback,bn)}function Ct(t,o,d,g,p){function B(S){return ne.visibilityFallback=S,t}if(!p?.length)return B("waiting for eyes");for(let S=0;S<p.length;S++){const l=p[S],v=l?.projectionMatrix,T=l?.matrixWorldInverse,A=l?.coordinateSystem??o.coordinateSystem??rt;if(!v?.isMatrix4||!T?.isMatrix4||v.equals(fi)||A!==rt&&A!==Nt)return B("invalid eye");Ee.multiplyMatrices(v,T).multiply(f.matrixWorld);const h=Ee.determinant();if(!Number.isFinite(h)||h===0)return B("invalid transform");const z=je[S]??=new Wt;if(z.setFromProjectionMatrix(Ee,A,l.reversedDepth??o.reversedDepth),z.planes.some(G=>!Number.isFinite(G.constant+G.normal.lengthSq())))return B("invalid frustum")}if(d&&g&&r.domains.size===1)return t;const I=t.filter(S=>p.some((l,v)=>je[v].intersectsBox(S.box)));if(d&&g&&I.length&&I.length<t.length){const S=new Set(I.map(l=>l.owner));return t.filter(l=>S.has(l.owner))}return g&&!I.length?B("stereo all-miss"):I}function Cn(t,o,d,g,p,{buffers:B,groups:I,suffix:S}=K){const l=he[o];let v=I.get(l);v||I.set(l,v=new Map);const T=Mt(P),A=T?0:d;v.has(A)||v.set(A,P.createBindGroup({label:"Clay V2 "+o+S,layout:l.getBindGroupLayout(0),entries:sn[o].map(h=>({binding:h,resource:h===0?{buffer:B[0],offset:A,size:An}:{buffer:B[h]}}))})),t.setPipeline(l),t.setBindGroup(0,v.get(A),T?[d]:void 0),t.dispatchWorkgroups(g,p,1)}function Lt(){if(!Ae())return!1;if(W)return!0;const t=P.createCommandEncoder(),o=new Uint32Array(128),d=new Float32Array(o.buffer);o.set([0,1,0,1,1]),d.set([i,32,1,64,64,64],5),o[15]=16746496,d[23]=1,d.set([1,1,1],24),d[35]=127/32*16,o.set([1,1],64),d[69]=i,o[81]=1;const g=P.queue;g.writeBuffer(J[0],0,o),g.writeBuffer(J[1],0,new Uint32Array([0,0,0,16385])),g.writeBuffer(J[3],0,new Int32Array([0,0,0,-1,0,0,0,0])),g.writeBuffer(J[12],0,new Uint32Array([0,0,0,257])),g.writeBuffer(J[10],0,new Uint32Array([0,1,0,0,0]));const p=t.beginComputePass();Cn(p,"brush",0,8,1);for(const[B,I]of[["resample_interior",27],["resolve",1],["dual_interior",12],["edges_interior",8],["compact",1]])Cn(p,B,An,I,1);p.end();for(const[B,I]of[[0,512],[1,16],[2,ke],[3,32],[8,8],[10,4],[12,16]])t.clearBuffer?.(J[B],0,I);return P.queue.submit([t.finish()]),W=!0,!0}function nt(t,{strokeActive:o=!1}={}){if(te++,!V.size&&!Z.length||!Ae())return!1;const d=performance.now(),g=Tt(t,o);if(ve&&!ve.truncated){const l=t?.cameras??(t?[t]:[]);$e("frame",{strokeActive:o,world:f.matrixWorld.toArray(),stereo:!!t?.cameras,eyes:l.map(v=>({world:v.matrixWorld.toArray(),projection:v.projectionMatrix?.toArray(),coordinateSystem:v.coordinateSystem,reversedDepth:v.reversedDepth})),brushJobs:w,meshJobs:O.size,blocks:V.size})}if(!Z.length&&!O.size&&F.length===g.length&&(g===F||g.every((l,v)=>F[v]===l)))return F=g,!1;ne.lastBrushBricks=w,ne.lastDisplayBlocks=O.size;const p=P.queue,B=g===F;for(const l of c)l.shown=B?l.previous:[],l.pending=[];for(const l of O)Xe(l),l.page.pending.push(l);if(O.clear(),!B)for(const l of g)l.page.shown.push(l);for(const l of c){if(l.retired){const h=_e(0);H.set(l.retired,h/4+36),Z.push(["reclaim",h,ee/64,1,l]),l.retired=null}const v=l.shown,T=B||v.length===l.previous.length&&v.every((h,z)=>h===l.previous[z]);if(!l.pending.length&&T)continue;const A=Array.from({length:wt},()=>[]);for(const h of l.pending){const z=h.parents.length,G=z&&h.parents.findIndex(Boolean)===z-1;A[h.coarse?(G?8:1)+z:0].push(h)}if(l.ringHi){const h=l.ringLo*4;p.writeBuffer(l.buffers[12],h*4,l.ringInfo,h,l.ringHi*4-h),l.ringLo=ee,l.ringHi=0}if(l.parentHi){const h=ee*4+l.parentLo*8;p.writeBuffer(l.buffers[12],h*4,l.ringInfo,h,(l.parentHi-l.parentLo)*8),l.parentLo=ee,l.parentHi=0}for(const[h,z]of A.entries()){if(!z.length)continue;const G=h>8,ye=G?"_flat":h?"":"_interior",be=h-(G?8:1),Te=h?G?2197+On[be]-On[be-1]:On[be]:1728;for(let Se=0;Se<z.length;Se+=He){const Fe=_e(w),Ce=Math.min(He,z.length-Se);a==null&&G&&(H[Fe/4+17]=2);for(let hn=Se;hn<Se+Ce;hn++)Ke(z[hn]);Z.push(["resample"+ye,Fe,Math.ceil(Te/64),Ce,l]),a==null&&Z.push(["resolve",Fe,G?2:h?be+1:1,Ce,l]),Z.push(["dual"+ye,Fe,h?16:12,Ce,l],["edges"+ye,Fe,h?12:8,Ce,l])}}if(!(Me&&T)){if(p.writeBuffer(l.buffers[10],0,new Uint32Array([0,1,0,0,0])),pe&&p.writeBuffer(l.buffers[15],0,new Uint32Array([0,1,0,0,0])),v.length){const h=_e(w);for(const z of v)Ke(z);Z.push([pe?"compact_glass":"compact",h,v.length,1,l])}l.previous=v,l.mesh.visible=v.length>0,l.glass&&(l.glass.mesh.visible=pe)}}if(C!==E.revision){const{dirtyMin:l,dirtyMax:v}=E;v>l&&p.writeBuffer(J[1],l*4,E.table,l,v-l),E.dirtyMin=E.table.length,E.dirtyMax=0,C=E.revision}_&&p.writeBuffer(J[0],0,H,0,_*64),w&&p.writeBuffer(J[3],0,ie,0,w*4);const I=P.createCommandEncoder();if(I.copyBufferToBuffer)for(let l=0;l<fe.length;l+=2)I.copyBufferToBuffer(J[2],fe[l]*ke,J[13],fe[l+1]*ke,ke);let S;for(const l of Z)if(typeof l=="function"){if(!I.copyBufferToBuffer)continue;S?.end(),S=null,l(I)}else S??=I.beginComputePass(),Cn(S,...l);return S?.end(),p.submit([I.finish()]),W=!0,ue!==null&&(ne.triggerToSubmitFrames=te-ue),ue=null,F=g,Q.clear(),de.clear(),w=_=fe.length=Z.length=0,Yn(),ne.lastComputeCpuMs=performance.now()-d,!0}function tt(){U=null,In=bn=null,$=0,b.identity(),ve&&$e("clear"),Ye(!1);for(const t of[...me,...We])Ue(t);re&&Ue(re),re=null,oe=[],me.length=We.length=ae=0,x.makeEmpty(),vn=!1,E.clear(),j=null,V.clear(),Me=xn=null,Ie=new Map,Y=fn=0,De=mn,R.length=0,r.clear(),O.clear(),Q.clear(),de.clear(),C=w=_=fe.length=Z.length=0,ue=null,F=[],ne.visibilityFallback=null;for(const t of c){t.retired=new Uint32Array(16).fill(4294967295),t.previous=t.pending=t.shown=[];const{mesh:o}=t;o.visible=!1,o.geometry.boundingBox.makeEmpty(),o.geometry.boundingSphere.makeEmpty(),o.geometry.userData.hasFacetedVertices=!1}}function Pt(){if(q||(q=!0,tt(),f.removeFromParent(),!K))return;const t=P.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const o of c.splice(0)){o.mesh.removeFromParent(),o.glass&&t.then(o.glass.release,o.glass.release),t.then(o.release,o.release);for(const d of o.owned)N.retire(d,t);o.groups.clear()}J.length=0,K=null}function it(){const t=N?.getStats(),o=i*X(Math.max(0,E.levels.findLastIndex(g=>g))),d=i*X(Math.max(0,E.levels.findIndex(g=>g)));return{...ne,canUndo:!!me.length,canRedo:!!We.length,historyDepth:me.length,hasGlass:pe,tableRevision:E.revision,displayPages:c.length,displayCapacity:c.length*ee,...E.getStats(),voxelSize:d,minVoxelSize:o,chunks:E.entries.size,meshChunks:V.size,triangles:V.size?null:0,meshBackend:"gpu",activeBricks:E.entries.size,displayBlocks:V.size,interiorBlocks:r.interior,coarsenedRequests:r.coarsened,pagedBlocks:r.paged,displayRings:r.rings.slice(),ringBias:0,pendingLodBlocks:Me?.pending.length??0,lodSettling:r.eye===null||U?.refine===!1,pendingDisplayBlocks:O.size,visibleBlocks:F.length,gpuPeakBytes:t?.peakBytes??0,gpuLiveBytes:t?.liveBytes??0,gpuRetiredBytes:t?.retiredBytes??0,ready:!!K&&!q}}function Et(t=new Le){return t.copy(x)}return{startRecording:Bt,stopRecording:St,beginStroke:Jn,endStroke:Kn,undo:()=>Zn(me,We),redo:()=>Zn(We,me),applyStrokeSegment:qt,warmupGpu:Lt,flushCompute:nt,getBounds:Et,getMeshGroup:()=>f,clear:tt,dispose:Pt,getStats:it,getTelemetry:it}}function Si(n,e){const s=new Le,i=new ft;i.boundingBox=new Le;const a={visible:!0,geometry:i},u=new Map,r=new Map([["v2",a]]);function c(m=new Le){return Ut(n,m),e.v2Engine?m.union(e.v2Engine.getBounds(s)):m}function y(){const m=n.getStats(),f=e.v2Engine?.getStats();if(!f)return m;const b={canUndo:f.canUndo,canRedo:f.canRedo};return f.meshChunks?{...m,...b,chunks:m.chunks+f.chunks,meshChunks:m.meshChunks+f.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:m.chunks?Math.max(m.voxelSize,f.voxelSize):f.voxelSize,minVoxelSize:m.chunks?Math.min(m.minVoxelSize,f.minVoxelSize):f.minVoxelSize}:{...m,...b}}return new Proxy(n,{set:(m,f,b)=>Reflect.set(m,f,b),get(m,f){if(f==="getStats")return y;if(f==="getBounds")return c;if((f==="meshBackend"||f==="chunkMeshes"||f==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(s).isEmpty())return f==="meshBackend"?"v2":f==="hasInstalledSurface"?!0:(m.meshBackend==="cpu"?i.boundingBox.copy(s):c(i.boundingBox),m.chunkMeshes.size?new Map(m.chunkMeshes).set("v2",a):r);const b=m[f];return typeof b!="function"?b:(u.has(b)||u.set(b,b.bind(m)),u.get(b))}})}export{ci as APPEARANCE_BYTES,vi as ARENA_BYTES,Zt as AuthoredPool,ot as LIMIT_BYTES,ee as PAGE_BLOCKS,gi as PAGE_BYTES,Nn as SLOT_QUADS,Gn as SLOT_VERTICES,Yt as V2Allocator,ui as VERTEX_BYTES,zi as areClayV2PipelinesReady,Kt as brushLevel,Bi as createClayV2Engine,Si as createV2LayerView,Hn as isWebGPUReady,ji as prewarmClayV2Pipelines};
