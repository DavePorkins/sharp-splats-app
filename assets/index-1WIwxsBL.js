import{G as ot,e as fn,g as ke,B as Ln,V as on,W as In,d_ as at,dt as lt,a3 as Dn,a as ut,e4 as ct,a4 as Pe,a1 as ft,d as dt}from"./OrbitControls-D6f_Si5i.js";import{v as ht}from"./main-DK081lZd.js";import{ak as pt}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const Cn=224*1024*1024,an=new WeakMap;function gt(n){return an.has(n)||an.set(n,new vt(n)),an.get(n)}class vt{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:s}=e,t=this.#e+this.#n+s;if(!Number.isSafeInteger(s)||s<=0||s%4||t>Cn)return null;let r;try{r=this.device.createBuffer(e)}catch{return null}return r?(this.#t.set(r,s),this.#e+=s,this.#i=Math.max(t,this.#i),r):null}retire(e,s){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const r=()=>{e.destroy(),this.#n-=t};if(!s)r();else return s.then(r,r)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:Cn}}}const Ve=16e3,be=656*4,Je=32768,je=4,Le=7,bt=127/32,H=n=>16/(1<<n);function mt(n,e,s=0,t=1){const r=Number.isFinite(t)&&t>1?Math.min(4,t):1,o=n/r;let i=o>=96*e?-4:o>=48*e?-3:o>=24*e?-2:o>=12*e?-1:3;if(r>1)for(;i>-je&&e*H(i+je)<n/26;)i--;return Math.max(-je,Math.min(s,i)||0)}function ge(n,e,s,t=0){return n+32768+65536*(e+32768+65536*(s+32768+65536*t))}const Te=n=>Math.max(0,Math.min(1,n)),Ee=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function xt(n){const e=n.color??[123,196,247],s=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(s[0],s[1],s[2])<=1&&typeof e!="number"?255:1,r=u=>Math.round(Te(s[u]*t/255)*255),o=Te(n.translucency??(n.glass===!0?1:0)),i=o>0?Math.max(1,Math.round(3*o)):0;return(r(0)|r(1)<<8|r(2)<<16|Math.round(3*Te(n.roughness??.65))<<24|Math.round(3*Te(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|i<<30)>>>0||1}function yt(n,e){if(!n)return null;const s=Ee(n.from??n.to).map(j=>j/e),t=Ee(n.to??n.from).map(j=>j/e),r=n.radius/e,o=n.detailLevel??0;if(!Number.isInteger(o)||o<-je||o>3)return null;const i=je+mt(n.radius,e,o,n.detailDensity),u=Te(n.strength??1),w=Te(n.blend??0)*r;if(![...s,...t,r,u,w].every(Number.isFinite)||!(r>0&&u>0)||!Number.isInteger(i)||i<0||i>Le)return null;const g=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),f=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),p=Ee(n.shapeScale??[1,1,1]),b=n.torusTubeRatio??.35,A=n.quaternion??[0,0,0,1],I=[...Ee(A),A.w??A[3]],k=Math.hypot(...I),z=Ee(n.plane?.point??(g===6?null:[0,0,0])).map(j=>j/e),T=Ee(n.plane?.normal??(g===6?null:[0,1,0])),U=Math.hypot(...T);if(g<0||g===2||f<0||!p.every(j=>Number.isFinite(j)&&j>0)||!Number.isFinite(b)||b<=.05||b>.95||![k,U,...z].every(Number.isFinite)||!k||!U)return null;const D=n.channels??{},E=["color","roughness","metallic","flatness","glass"].reduce((j,R,W)=>D[R]??W!==4?j|[16777215,3<<24,3<<26,3<<28,3<<30][W]:j,0),N=r*Math.max(1,...p)*(f===1?Math.sqrt(3):f===2||f===3?Math.SQRT2:1),S=t.map((j,R)=>j-s[R]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:g,shape:f,scale:p,tube:b,mask:E,point:z,normal:T.map(j=>j/U),rotation:I.map(j=>j/k),complex:f!==0||p.some(j=>j!==1),from:s,to:t,delta:S,radius:N,brushRadius:r,level:i,strength:u,blend:w,carve:n.op==="carve",paint:xt(n)}}function ze({from:n,delta:e},s,t,r){const o=[0,1];for(let i=0;i<3;i++){if(!e[i])continue;const u=(s[i]-n[i])/e[i],w=(t[i]-n[i])/e[i];u>0&&u<1&&o.push(u),w>0&&w<1&&o.push(w)}o.length>2&&o.sort((i,u)=>i-u);for(let i=1;i<o.length;i++){const u=(o[i-1]+o[i])/2;let w=0,g=0,f=0;for(let b=0;b<3;b++){const A=n[b]+u*e[b];if(A>=s[b]&&A<=t[b])continue;const I=n[b]-(A<s[b]?s[b]:t[b]);w+=e[b]**2,g+=e[b]*I,f+=I*I}const p=w?Math.max(o[i-1],Math.min(o[i],-g/w)):0;if((w*p+2*g)*p+f<=r*r)return!0}return!1}function Ze(n,e,s,t=0,r=0){const o=n.radius+r,i=[],u=[];let w=1;for(let f=0;f<3;f++)if(i[f]=Math.floor((Math.min(n.from[f],n.to[f])-o-t)/e),u[f]=Math.floor((Math.max(n.from[f],n.to[f])+o+t)/e),w*=u[f]-i[f]+1,i[f]<-32768||u[f]>32767||w>Ve*8)return null;const g=[];for(let f=i[2];f<=u[2];f++)for(let p=i[1];p<=u[1];p++)for(let b=i[0];b<=u[0];b++){const A=[b*e-t,p*e-t,f*e-t],I=[A[0]+e+2*t,A[1]+e+2*t,A[2]+e+2*t];ze(n,A,I,o)&&g.push({x:b,y:p,z:f,level:s,key:ge(b,p,f,s)})}return g}function Fn(n,e,s=0){if(n.complex)return!1;const t=H(n.level),r=8*H(e.level),o=n.radius-t/32,i=n.carve?o-Math.sqrt(3)*t:Math.sqrt(Math.max(0,o*o-.75*t*t));return Rn(n,e,r,i-s)}function On(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||Rn(n,e,8*H(e.level),n.radius))}function Rn(n,e,s,t){if(t<=s/2)return!1;const[r,o,i]=n.delta,u=r*r+o*o+i*i||1;for(let w=0;w<8;w++){const g=(e.x+(w&1))*s-n.from[0],f=(e.y+(w>>1&1))*s-n.from[1],p=(e.z+(w>>2))*s-n.from[2],b=Math.max(0,Math.min(1,(g*r+f*o+p*i)/u));if((g-b*r)**2+(f-b*o)**2+(p-b*i)**2>=t*t)return!1}return!0}class wt{table=new Int32Array(Je*4);entries=new Map;levels=new Uint32Array(Le+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const s=new Set;for(const t of e){s.add(t.slot);const r={...t};this.insert(r),this.setOwner(r,t.owner)}for(let t=Ve-1;t>=0;t--)s.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e,s){const t=[];let r=0;for(let o=e.level;o<=Le;o++){if(o>e.level&&!this.levels[o])continue;const i=8*H(o),u=bt*H(o)+e.blend,w=e.delta.reduce((p,b)=>p*(1+(Math.abs(b)+2*(e.radius+u))/i),1);let g;if(o>e.level&&w>this.entries.size){g=[];for(const p of this.entries.values()){if(p.level!==o||p.buried)continue;const b=[p.x*i,p.y*i,p.z*i];ze(e,b,b.map(A=>A+i),e.radius+u)&&g.push(p)}}else if(g=Ze(e,i,o,0,u),!g)return null;const f=[];for(const p of g){if(e.carve&&s&&!s(p))continue;const b=this.entries.get(p.key);if(!(b?.buried&&o>e.level)){if(b)f.push(b);else if(o===e.level){if(e.carve&&this.entries.size===Ve)continue;f.push(p),r++}}}f.length&&t.push({level:o,bricks:f})}return this.entries.size+r<=Ve?t:null}insert(e){const{x:s,y:t,z:r,level:o}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[o]++;let i=(Math.imul(s,73856093)^Math.imul(t,19349663)^Math.imul(r,83492791)^Math.imul(o,2654435761))&Je-1;for(;this.table[i*4+3];)i=i+1&Je-1;e.hash=i*4,this.markHash(e.hash),this.table.set([s,t,r,o<<28|e.slot+1],e.hash)}setOwner(e,s){this.revision++,e.owner=s,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|s<<14|e.slot+1}}const re=Object.freeze({solid:!0}),vn=Object.freeze({}),Fe=n=>8*H(n),Re=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),dn=[1,3,9].map(n=>{let e=0;for(let s=0;s<27;s++)Math.floor(s/n)%3===0&&(e|=1<<s);return e});dn.push(...dn.map((n,e)=>n<<[2,6,18][e]));function Me(n,e,s=0,t){const r=H(n.level),o=Fe(e.level),i=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,u=s+(!i&&(n.carve||n.blend)?r:r/32),w=i?n.blend:.5*n.blend+(n.blend||n.carve?.5*r:0);if(!n.delta[1]&&!n.delta[2]){const[f,p,b]=n.from,A=f+n.delta[0],I=Math.max(0,e.x*o-u-(t?.[0]??0)-Math.max(f,A),Math.min(f,A)-((e.x+1)*o+u+(t?.[3]??0))),k=Math.max(0,e.y*o-u-(t?.[1]??0)-p,p-((e.y+1)*o+u+(t?.[4]??0))),z=Math.max(0,e.z*o-u-(t?.[2]??0)-b,b-((e.z+1)*o+u+(t?.[5]??0)));return I*I+k*k+z*z<=(n.radius+w)**2}if(t){const f=[e.x,e.y,e.z];return ze(n,f.map((p,b)=>p*o-u-t[b]),f.map((p,b)=>(p+1)*o+u+t[b+3]),n.radius+w)}const g=[e.x*o-u,e.y*o-u,e.z*o-u];return ze(n,g,g.map(f=>f+o+2*u),n.radius+w)}function en(n){if(n===re)return 1;if(!n?.children)return 0;let e=0;for(const s of n.children)e+=en(s);return e}function En(n){const{node:e}=n;if(e===re||e===vn)return 255;let s=0;for(let t=0;t<8;t++)(e.children?e.children[t]:Ae(e,Re(n,t),t))&&(s|=1<<t);return s}function Ae(n,e,s){if(n?.children)return n.children[s];if(!n?.add)return n;if(Me(n.add,e))return Fn(n.add,e)?re:n}function Gn(n,e){if(e.complex)return!1;const s=e.radius-n.radius-(n.blend?.5*H(n.level):0);return s<0?!1:n.from.every((t,r)=>t===e.from[r]&&n.to[r]===e.to[r])?!0:s>.001&&ze(e,n.from,n.from,s-.001)&&ze(e,n.to,n.to,s-.001)}function Nn(n,e){return e.carve&&n.level===e.level&&Gn(n,e)}function Un(n,e,s,t){if(!n&&s.carve||n===re&&!s.carve||!Me(s,e))return n;if(Fn(s,e))return s.carve?void 0:re;const r=n?.add;if(!(r&&Nn(r,s))){if(e.level<t||n?.children){const o=[];for(let i=0;i<8;i++){const u=Re(e,i);o.push(Un(Ae(n,u,i),u,s,t))}return n?.children&&o.every((i,u)=>i===n.children[u])?n:o.every(i=>!i)?void 0:o.every(i=>i===re)?re:{children:o}}return n?vn:{add:s}}}function ln(n,e){const{x:s,y:t,z:r,level:o}=n,i=Fe(o),u=Math.max(0,Math.abs(e[0]-(s+.5)*i)-.5*i),w=Math.max(0,Math.abs(e[1]-(t+.5)*i)-.5*i),g=Math.max(0,Math.abs(e[2]-(r+.5)*i)-.5*i),f=Math.sqrt(u*u+w*w+g*g);let p=n.residentTarget;for(;p>0&&f>380*H(p);)p--;for(;p<n.authoredLevel&&f<240*H(p+1);)p++;return p}function nn(n,{x:e,y:s,z:t,level:r}){let o=n.get(ge(e>>r,s>>r,t>>r))?.node;for(let i=1;i<=r&&o;i++){const u={x:e>>r-i,y:s>>r-i,z:t>>r-i,level:i};o=Ae(o,u,u.x&1|(u.y&1)<<1|(u.z&1)<<2)}return o}function kt(n,e,s,t){const r=new Map;function o(I,k,z,T){const U=ge(I,k,z,T);if(r.has(U))return;const D=nn(s,{x:I,y:k,z,level:T});!D||D===re||r.set(U,{x:I,y:k,z,level:T,node:D})}for(const{x:I,y:k,z,level:T,residentTarget:U}of n.values())for(let D=U-1;D>=0;D--){const E=T-D;o(I>>E,k>>E,z>>E,D)}const i=(I,k,z,T)=>r.has(ge(I,k,z,T));function u(I,k,z,T,U,D,E){const N=r.get(ge(T,U,D,E)),{node:S}=N;if(!S||S===re)return!1;for(let j=0;j<8;j++)if(!(T!==I&&(j&1)!==+(T<I)||U!==k&&(j>>1&1)!==+(U<k)||D!==z&&j>>2!==+(D<z))&&(S.children?S.children[j]:Ae(S,Re(N,j),j)))return!0;return!1}const w=new Set,g=new Set;function f({x:I,y:k,z,level:T},U){const D=ge(I,k,z,T);for(let E=-1;E<=1;E++)for(let N=-1;N<=1;N++)for(let S=-1;S<=1;S++)U.add(D+S+65536*N+4294967296*E)}if(t){for(const[I,k]of r){const z=t.nodes.get(I);z?z.node!==k.node&&En(z)!==En(k)&&f(k,g):f(k,w)}for(const[I,k]of t.nodes)r.has(I)||f(k,w)}const p=new Map,b=new Map;function A({x:I,y:k,z,level:T},U,D){if(!D&&!g.has(U)&&t?.maskCache.has(U)){const m=t.maskCache.get(U);return p.set(U,m),m}let E=0,N=0;if(e==null){let m=1;for(let y=z-1;y<=z+1;y++)for(let M=k-1;M<=k+1;M++)for(let V=I-1;V<=I+1;V++,m<<=1)T&&!i(V>>1,M>>1,y>>1,T-1)?E|=m:i(V,M,y,T)&&u(I,k,z,V,M,y,T)&&(N|=m)}const S=[];if(E)for(let m=1;m<=T;m++){const y=ge(I>>m,k>>m,z>>m,T-m);if(b.has(y)){S.push(b.get(y));continue}let M=0,V=1;for(let L=-1;L<=1;L++)for(let F=-1;F<=1;F++)for(let oe=-1;oe<=1;oe++,V<<=1)i((I>>m)+oe,(k>>m)+F,(z>>m)+L,T-m)||(M|=V);b.set(y,M),S.push(M)}for(;S.length;){const m=(1<<S.length)-1;let y=8192;for(const[M,V]of[[I,1],[k,3],[z,9]])(M&m)===0&&(y|=y>>V),(M&m)===m&&(y|=y<<V);if(S.at(-1)&y)break;S.pop()}const j=H(T),R=Array(6).fill(2*j);for(let m=1;m<=S.length;m++){const y=(1<<m)-1;let M=8192;I&y?(I&y)===y&&(M|=M<<1):M|=M>>1,k&y?(k&y)===y&&(M|=M<<3):M|=M>>3,z&y?(z&y)===y&&(M|=M<<9):M|=M>>9,M&=S[m-1];const V=(2<<m)*j;for(let L=0;L<6;L++)M&dn[L]&&(R[L]=V)}const W={coarse:E,fine:N,parents:S,pads:R};return p.set(U,W),W}return{masks:A,nodes:r,maskCache:p,ancestors:w}}function $e(n,e){const s=n.delta,t=e.delta,r=n.from.map((k,z)=>k-e.from[z]),o=(k,z)=>k[0]*z[0]+k[1]*z[1]+k[2]*z[2],i=o(s,s),u=o(t,t),w=o(s,t),g=o(s,r),f=o(t,r),p=i*u-w*w,b=n.radius+e.radius+.5*Math.max(n.blend,e.blend),A=(k,z)=>(r[0]+k*s[0]-z*t[0])**2+(r[1]+k*s[1]-z*t[1])**2+(r[2]+k*s[2]-z*t[2])**2<=b*b,I=k=>Math.max(0,Math.min(1,k));if(p>0){const k=(w*f-u*g)/p,z=(i*f-w*g)/p;if(k>=0&&k<=1&&z>=0&&z<=1&&A(k,z))return!0}return A(0,I(f/(u||1)))||A(1,I((f+w)/(u||1)))||A(I(-g/(i||1)),0)||A(I((w-g)/(i||1)),1)}function Wn(n,e,s){return!n||n===e?e:e?n===re||e===re?re:!n.children&&!e.children?vn:{children:Array.from({length:8},(r,o)=>{const i=Re(s,o);return Wn(Ae(n,i,o),Ae(e,i,o),i)})}:n}function Hn(n,e,s){return!n||!Me(s,e)?!1:n.add?$e(n.add,s):!n.children||n.children.some((t,r)=>Hn(t,Re(e,r),s))}function Qn(n,e,s){if(n===e)return!0;if(!n||!e||n===re||e===re)return!1;if(!s)return en(n)===en(e);if(!n.children||!e.children)return!1;for(let t=0;t<8;t++)if(!Qn(n.children[t],e.children[t],s-1))return!1;return!0}function Mt(n,e,s,t){const r=n.singleAdd;function o(){return n.requests===t.shared&&(n.requests=new Map(n.requests)),n.requests}if(e.coversFineStroke=!!(r&&r.level>e.level&&!r.complex&&Gn(r,e)),e.coversFineStroke&&(o().clear(),t.ok=!1),r&&e.carve&&(e.coversFineStroke||Nn(r,e)))return t.ok=!1,n.roots.clear(),o().clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const i=e.level,u=H(i),w=s??0,g=s??Math.min(Le,i+1),f=Ze(e,Fe(w),w,u,e.blend+.5*u);if(!f)return!1;for(const p of f){const b=n.roots.get(p.key)?.node,A=Un(b,p,e,g);t.ok&&!Qn(b,A,t.depth)&&(t.ok=!1),A?n.roots.set(p.key,{b:p,node:A}):n.roots.delete(p.key)}if(s==null&&i){const p=Ze(e,Fe(i),i,u,e.blend+.5*u);if(!p)return!1;for(const b of p)if(Me(e,b)&&n.requests.get(b.key)?.residentTarget!==i){if(t.ok){const A=nn(n.roots,b);if(!A||A===re)continue;t.cut.nodes.has(ge(b.x>>1,b.y>>1,b.z>>1,i-1))||(t.ok=!1)}o().set(b.key,{...b,authoredLevel:i,residentTarget:i,stamp:e.sequence})}}if(n.requests.size&&(!t.ok||i<t.depth)){const p=new Set(f.map(b=>b.key));for(const[b,A]of n.requests){if(!p.has(ge(A.x>>A.level,A.y>>A.level,A.z>>A.level)))continue;const I=nn(n.roots,A);(!I||I===re||On(e,A))&&(t.ok=!1,o().delete(b))}}return n.levels|=1<<i,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function jt(n,e){const s=Fe(n.level);return((n.x+.5)*s-e[0])**2+((n.y+.5)*s-e[1])**2+((n.z+.5)*s-e[2])**2}class zt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,s){this.capacity=e,this.fixed=s==null?null:s+je,this.clear()}needsUpdate(e){for(const s of this.domains.values())for(const t of s.requests.values())if(ln(t,e)!==t.residentTarget)return!0;return!1}occupied(e,s){const{x:t,y:r,z:o,level:i}=e;if(this.fixed!=null){const w=this.fixed-i;for(const g of this.domains.values())if(!(g.singleAdd&&!$e(g.singleAdd,s))){if(w<=0){if(g.roots.has(ge(t>>-w,r>>-w,o>>-w,this.fixed)))return!0}else for(const{b:f}of g.roots.values())if(f.x>>w===t&&f.y>>w===r&&f.z>>w===o)return!0}return!1}const u=this.rootOwners.get(ge(t>>i,r>>i,o>>i));if(u)for(const w of u){const g=this.domains.get(w);if(!(g.singleAdd&&!$e(g.singleAdd,s))&&nn(g.roots,e))return!0}return!1}plan(e,s,t){const r=s?.pos??this.eye;if(!e){if(this.fixed!=null||!r||this.eye&&Math.abs(r[0]-this.eye[0])<24&&Math.abs(r[1]-this.eye[1])<24&&Math.abs(r[2]-this.eye[2])<24)return;if(!this.paged&&!this.needsUpdate(r)){this.eye=r;return}}const o=new Map(this.domains),i=new Set,u={ok:!1,depth:this.rings.findLastIndex(Boolean)};let w=this.nextOwner;if(e){for(const m of t??[])m.owner&&i.add(m.owner);const S=Ze(e,Fe(0),0,H(e.level),e.blend+.5*H(e.level));if(!S)return null;if(this.fixed!=null)for(const m of o.keys())i.add(m);else for(const m of S)for(const y of this.rootOwners.get(m.key)??[]){if(i.has(y))continue;const M=o.get(y);(M.singleAdd?$e(M.singleAdd,e):Hn(M.roots.get(m.key).node,m,e))&&i.add(y)}const j=i.size?Math.min(...i):w++,R=o.get(j);u.shared=i.size===1?R.requests:null;const W={owner:j,levels:R?.levels??0,roots:new Map(R?.roots),requests:u.shared??new Map(R?.requests),fresh:!R,singleAdd:i.size===1?R.singleAdd:null};for(const m of i){if(m===j)continue;const y=o.get(m);W.levels|=y.levels;for(const[M,{b:V,node:L}]of y.roots)W.roots.set(M,{b:V,node:Wn(W.roots.get(M)?.node,L,V)});for(const[M,V]of y.requests)(W.requests.get(M)?.residentTarget??-1)<V.residentTarget&&W.requests.set(M,V);o.delete(m)}if(e.sequence=this.sequence+1,e.owner=j,u.cut=this.cuts.get(R),u.ok=this.fixed==null&&o.size===1&&i.size===1&&u.cut&&u.cut.leaves.length<=this.capacity&&!this.coarsened&&(R.levels&1<<e.level)!==0&&e.level>=31-Math.clz32(R.levels),!Mt(W,e,this.fixed,u))return null;e.levels=W.levels,o.set(j,W)}let g=!1,f=!1,p=e&&s?.pos&&this.fixed==null?this.strokeView:null;const b=e&&s?.pos&&this.fixed==null&&(!p||r.some((S,j)=>Math.abs(S-p.eye[j])>=24)||e.to.some((S,j)=>Math.abs(S-p.to[j])>=24));if(b&&(p={eye:r,to:e.to}),!e||b)for(const[S,j]of o){let R;for(const[W,m]of j.requests){let y=ln(m,r);e&&(y>=m.residentTarget||m.stamp===e.sequence||Me(e,m)||(y=Math.max(y,ln(m,e.to)),y>=m.residentTarget))||y!==m.residentTarget&&(!e&&y<m.residentTarget-2&&(y=m.residentTarget-2,f=!0),g=!0,R??=new Map(j.requests),R.set(W,{...m,residentTarget:y}))}R&&o.set(S,{...j,requests:R})}if(u.ok&&!g){const S=u.cut,j=[],R=H(e.level);if(!S.runs){S.runs=[];for(let M=0;M<S.leaves.length;M+=32){const V=[1/0,1/0,1/0],L=[-1/0,-1/0,-1/0],F=Math.min(M+32,S.leaves.length);for(let oe=M;oe<F;oe++){const ae=S.leaves[oe],Q=8*ae.pitch,X=[ae.x,ae.y,ae.z];for(let Y=0;Y<3;Y++)V[Y]=Math.min(V[Y],X[Y]*Q-ae.pads[Y]),L[Y]=Math.max(L[Y],(X[Y]+1)*Q+ae.pads[Y+3])}S.runs.push({lo:V,hi:L,i:M,end:F})}}const W=e.radius+e.blend+3*R,m=e.from.map((M,V)=>Math.min(M,e.to[V])-W),y=e.from.map((M,V)=>Math.max(M,e.to[V])+W);for(const{lo:M,hi:V,i:L,end:F}of S.runs)if(!(V[0]<m[0]||V[1]<m[1]||V[2]<m[2]||M[0]>y[0]||M[1]>y[1]||M[2]>y[2]))for(let oe=L;oe<F;oe++){const ae=S.leaves[oe];Me(e,ae,R,ae.pads)&&j.push(ae)}return this.cuts.set(o.get(e.owner),S),{domains:o,joined:i,edited:e.owner,nextOwner:w,sequence:e.sequence,leaves:S.leaves,changed:j,local:!0,strokeView:p,eye:null,rings:this.rings,interior:this.interior,coarsened:0,paged:0}}const A=[...o.values()],I=e?.to??r;let k,z,T=0,U=0;const D=this.capacity;let E=D;for(let S=0;;S++){k=[],z=0;for(const{owner:m,levels:y,requests:M,roots:V}of A){const L=o.get(m),F=!T&&this.cuts.get(L);if(F){z+=F.interior;for(const ne of F.leaves)k.push(ne);continue}const oe=k.length,ae=z,{masks:Q,nodes:X,maskCache:Y,ancestors:Qe}=kt(M,this.fixed,V,this.cuts.get(this.domains.get(m))),le=(ne,K,de=!1)=>{if(!K)return;const{x:_e,y:xe,z:Ie,level:ye}=ne,pe=ge(_e,xe,Ie,ye);if(de||=Qe.has(pe),X.has(pe))for(let ie=0;ie<8;ie++){const $=Re(ne,ie);le($,Ae(K,$,ie),de)}else if(K===re)z++;else{K.children&&(z+=en(K));const ie=Q(ne,pe,de);let $=ie.leaf;(!$||$.levels!==y)&&($={...ne,key:m+"/"+pe,pitch:H(ye),owner:m,levels:y,coarse:ie.coarse,fine:ie.fine,parents:ie.parents,pads:ie.pads,changed:!1},ie.leaf=$),k.push(e&&m===e.owner&&Me(e,ne,H(e.level),ie.pads)?{...$,changed:!0}:$)}};for(const{b:ne,node:K}of V.values())le(ne,K);!T&&k.length<=D&&this.cuts.set(L,{nodes:X,maskCache:Y,interior:z-ae,leaves:k.slice(oe).map(ne=>ne.changed?{...ne,changed:!1}:ne)})}if(this.fixed!=null){if(k.length>this.capacity)return null;break}if(k.length<=E||S>=2&&k.length<=D)break;if(S===3){if(k.length>D)return null;break}if(E=Math.floor(D*.8),!T)for(const[m,y]of A.entries())A[m]={...y,requests:new Map(y.requests)},o.set(y.owner,A[m]);const j=[];for(const{requests:m}of A)for(const y of m.values())!y.residentTarget||e&&(y.stamp===e.sequence||Me(e,y))||j.push({requests:m,b:y,dist:jt(y,I)});if(!j.length){if(k.length<=D)break;return null}j.sort((m,y)=>y.dist-m.dist);const R=Math.max(Math.ceil(j.length/4),Math.ceil((k.length-E)*1.5)),W=S===2?j.length:Math.min(j.length,R);for(let m=0;m<W;m++){const{requests:y,b:M}=j[m];y.set(M.key,{...M,residentTarget:S===2?0:M.residentTarget-1})}T+=W}const N=Array(Le+1).fill(0);for(const S of k)N[S.level]++;return{domains:o,joined:i,edited:e?.owner,nextOwner:w,sequence:e?.sequence??this.sequence,leaves:k,strokeView:p,local:e&&!T&&!g&&i.size<=1,eye:f?null:T||!e?r:this.coarsened?this.eye:null,rings:N,interior:z,coarsened:this.coarsened+T,paged:U}}commit({leaves:e,joined:s,edited:t,local:r,changed:o,...i}){if(t&&!o&&this.fixed==null){for(const u of s)for(const w of this.domains.get(u).roots.keys()){const g=this.rootOwners.get(w);g.delete(u),g.size||this.rootOwners.delete(w)}for(const u of i.domains.get(t).roots.keys())this.rootOwners.has(u)||this.rootOwners.set(u,new Set),this.rootOwners.get(u).add(t)}Object.assign(this,i)}}const Bt=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,St=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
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
`,qt=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,J=512,Se=32,At=10**3,Yn=16,un=Yn+2,hn=304,pn=224,Ue=24576,We=768,Xn=256,_t=24,It=32,Dt=new fn,qe=new WeakMap,we=4,me=8,Ct=16,Pn=32,Et=64,he=128,Pt=256,gn=2800,Oe=[["params",We*Xn,Et|me],["table",Je*16,he|me],["pool",Ve*be,he|we|me],["jobs",Ue*16,he|me],["scratch",Math.max(Se*17**3*8,Ve*512),he|we|me],["vertices",J*hn*_t,he|Pn|we|me],["appearance",J*hn*It,he|Pn|we|me],["quads",J*pn*8,he],["draws",(12*J+102)*8,he|we],["indices",J*pn*6*4,he|Ct|we],["merged",20,he|Pt|me|we],["cellIds",Se*At*4,he],["rings",J*48,he|me],["history",gn*be,he|we|me]],Kn=new Set([5,6,7,8,9,10,12]),Tt=Oe.reduce((n,[,e],s)=>n+(Kn.has(s)?e:0),0),Vt=Oe.reduce((n,[,e])=>n+e,0),Tn=Oe[9][1]+Oe[10][1],He={reclaim:[0,8],resolve:[0,3,4,12],compact_glass:[0,3,6,7,8,9,10,14,15],brush:[0,1,2,3,13,4],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])He[n+"_interior"]=He[n+"_flat"]=He[n];const cn=[2197,2926,3269,3485,3701,3917,4133,4349];function Jn(n){const e=n?.backend,s=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&s?.createBuffer&&s.createShaderModule&&s.createComputePipeline&&s.createBindGroup&&s.createCommandEncoder&&s.queue?.writeBuffer&&s.queue.submit)}function $n(n){const e=r=>n.createShaderModule({code:Bt+`
`+r}),s=e(St),t=e(`const vertexLimit = ${hn}u;
const quadLimit = ${pn}u;
`+qt);return Object.keys(He).map(r=>({label:"Clay V2 "+r,layout:"auto",compute:{module:r==="brush"?s:t,entryPoint:r}}))}const Ke=new WeakMap;function Wt(n){if(!Jn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(qe.has(e))return Promise.resolve(!0);if(!Ke.has(e)){const s=Promise.resolve().then(async()=>{if(qe.has(e))return!0;if(!e.createComputePipelineAsync)Zn(e);else{const t=await Promise.all($n(e).map(async r=>[r.compute.entryPoint,await e.createComputePipelineAsync(r)]));qe.has(e)||qe.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>Ke.delete(e));Ke.set(e,s)}return Ke.get(e)}function Zn(n){if(qe.has(n))return qe.get(n);const e=Object.fromEntries($n(n).map(s=>[s.compute.entryPoint,n.createComputePipeline(s)]));return qe.set(n,e),e}function Vn(n,e,s){const t=new Ln,r=new Dn(new Float32Array(18),6),o=new Dn(new Float32Array(24),8),i=new ut(new Uint32Array(3),1),u=new ct(new Uint32Array(5),1),w=[[r,5],[o,6],[i,9],[u,10]];for(const[f,p]of w)n.get(f).buffer=e[p];t.setAttribute("position",new Pe(r,3,0)),t.setAttribute("normal",new Pe(r,3,3)),t.setAttribute("color",new Pe(o,3,0)),t.setAttribute("aRoughMetal",new Pe(o,2,3)),t.setAttribute("aFlatness",new Pe(o,2,5)),t.setIndex(i),t.setIndirect(u,0),t.boundingBox=new ke,t.boundingSphere=new ft,t.userData.hasFacetedVertices=!1;const g=new dt(t,s);return g.name="Clay V2 WebGPU surface",g.visible=g.frustumCulled=!1,g.raycast=()=>{},{mesh:g,release(){for(const[f]of w)n.get(f).buffer={destroy(){}};t.dispose();for(const[f]of w)n.delete?.(f)}}}function Ht({renderer:n,material:e,group:s,baseVoxelSize:t=.006,displayLevel:r,maxPages:o=1/0}={}){if(o!==1/0&&(!Number.isSafeInteger(o)||o<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||r!=null&&(!Number.isInteger(r)||r<-je||r>Le-je))throw new RangeError("Invalid Clay V2 grid");const i=new zt(J,r),u=[],w=new on,g=new on,f=new ot,p=new fn,b=new ke,A=new ke,I=new on;let k=null,z=0,T=0,U=null;f.name="Clay V2",s?.add(f);const D=new wt,E=new Map,N=new Set,S=[],j=[],R=new Set,W=new Set;let m=!1;const y=new Uint32Array(We*64),M=new Float32Array(y.buffer),V=new Int32Array(Ue*4),L=[],F=[],oe=[],ae=new fn,Q={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(r??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let X,Y,Qe,le,ne=!1,K=0,de=0,_e=0,xe=[],Ie=0,ye=null;function pe(c){return Q.lastRefusal=c,Q.refusals++,!1}function ie(){if(ne||!e||!Jn(n))return!1;if(le)return X===n.backend.device;X=n.backend.device,Y=gt(X);const c=Y.getStats();if(c.liveBytes+c.retiredBytes+Vt>c.limitBytes)return!1;try{return Qe=Zn(X),mn()?(le=u[0],!0):!1}catch(a){for(const h of F.splice(0))Y.retire(h);return Q.initializationError=a.message,!1}}let $=!1;function bn(c){if(c.glass)return;for(const d of[9,10]){const[C,G,O]=Oe[d],q="Clay V2 glass"+C[0].toUpperCase()+C.slice(1)+c.suffix,l=Y.allocate({label:q,size:G,usage:O});if(!l)throw new Error("Glass allocation refused");c.owned.push(l),c.buffers[d+5]=l}const a=c.buffers.slice();a[9]=a[14],a[10]=a[15],c.glass=Vn(n.backend,a,e.getGlassVariant());const{mesh:h}=c.glass;h.geometry.setAttribute("aTranslucency",new Pe(h.geometry.attributes.color.data,1,7)),h.geometry.boundingBox=c.mesh.geometry.boundingBox,h.geometry.boundingSphere=c.mesh.geometry.boundingSphere,h.geometry.userData=c.mesh.geometry.userData,pt(h),c.mesh.add(h)}function Ye(c){if(!($===c||typeof e?.getGlassVariant!="function")){$=c;for(const a of u)c&&bn(a),a.glass&&(a.glass.mesh.visible=c)}}function mn(){const c=u.length,a=F.slice(),h=[];try{for(const[C,[G,O,q]]of Oe.entries()){if(c&&!Kn.has(C))continue;const l="Clay V2 "+G+(c?"/"+c:""),B=Y.allocate({label:l,size:O,usage:q});if(!B)throw new Error("Allocation refused");h.push(B),a[C]=B}const d={...Vn(n.backend,a,e),buffers:a,owned:h,suffix:c?"/"+c:"",groups:new Map,previous:[],ringInfo:new Uint32Array(J*12)};return c||F.push(...a),$&&bn(d),f.add(d.mesh),u.push(d),!0}catch(d){for(const C of h)Y.retire(C);return Q.initializationError=d.message,!1}}function xn(c){const{liveBytes:a,retiredBytes:h,limitBytes:d}=Y.getStats(),C=c?u.filter(G=>!G.glass).length:0;return d-a-h-C*Tn}function yn(...c){const a=$||c[0]?.op===0&&c[0].paint>>>30&&e.getGlassVariant,h=Math.floor(xn(a)/(Tt+(a?Tn:0)));if(h<0)return null;i.capacity=J*Math.min(o,u.length+h);const d=i.plan(...c);for(;d&&d.leaves.length>u.length*J;)if(!mn())return i.capacity=u.length*J,i.plan(...c);return d}ie();function Ge(c,a=0,h){const d=de++*64;return y.set([c,D.entries.size,a,h?.levels??0,h?.owner??0],d),M[d+5]=t,y[d+17]=+(r==null),h&&(M.set([h.brushRadius,h.strength,...h.from,h.blend,...h.delta],d+6),M[d+35]=127/32*H(h.level),y[d+15]=h.paint,y.set([h.carve===2?2:h.op,h.shape,h.mask],d+16),M[d+19]=h.tube,M.set(h.rotation,d+20),M.set(h.scale,d+24),M.set(h.point,d+28),M.set(h.normal,d+32)),d*4}function Xe({x:c,y:a,z:h,slot:d},C=!1,G=0){const O=d|G<<16;V.set([c,a,h,C?~O:O],K++*4)}function tn(c){if(i.commit(c),sn=c.leaves,c.changed){for(const d of c.changed)N.add(E.get(d.key));return}k=null;const a=c.local;z++;for(const d of c.leaves){if(a&&d.owner!==c.edited)continue;const C=E.get(d.key);C&&(C.generation=z)}for(const d of E.values()){if(a&&d.owner!==c.edited||d.generation===z)continue;E.delete(d.key),N.delete(d);const C=d.page.retired??=new Uint32Array(16);C[d.slot>>5]|=1<<(d.slot&31),S.push(d.globalSlot),Q.recycledBlocks++}const h=le.mesh.geometry.boundingBox.makeEmpty();for(const d of c.leaves){const{x:C,y:G,z:O,pitch:q,coarse:l,fine:B}=d;let x=E.get(d.key);if(!x){const fe=new ke,se=S.pop()??E.size;x={...d,generation:z,globalSlot:se,page:u[Math.floor(se/J)],slot:se%J,box:fe},E.set(d.key,x),N.add(x)}if(x.parents===d.parents&&!d.changed&&!N.has(x)&&x.levels===d.levels){h.union(x.box);continue}const v=1<<d.parents.length,_=q*t;x.box.min.set(C*8-v,G*8-v,O*8-v).multiplyScalar(_),x.box.max.set(C*8+8+v,G*8+8+v,O*8+8+v).multiplyScalar(_),h.union(x.box),(d.changed||x.coarse!==l||x.fine!==B||d.parents.length!==x.parents.length||d.parents.some((fe,se)=>fe!==x.parents[se]))&&N.add(x),x.levels=d.levels,x.parents=d.parents;const{ringInfo:P}=x.page,te=J*4+x.slot*8;d.parents.some((fe,se)=>P[te+se]!==fe>>>0)&&(P.set(d.parents,te),x.page.parentLo=Math.min(x.page.parentLo??J,x.slot),x.page.parentHi=Math.max(x.page.parentHi??0,x.slot+1)),x.coarse=l,x.fine=B;const ee=d.level|d.parents.length<<9,ce=d.owner<<8|d.levels,ue=4*x.slot;(P[ue]!==l||P[ue+1]!==B||P[ue+2]!==ee||P[ue+3]!==ce)&&(P.set([l,B,ee,ce],ue),x.page.ringLo=Math.min(x.page.ringLo??J,x.slot),x.page.ringHi=Math.max(x.page.ringHi??0,x.slot+1))}for(const{mesh:d}of u)d.geometry.boundingBox.copy(h),h.getBoundingSphere(d.geometry.boundingSphere),d.geometry.userData.hasFacetedVertices=le.mesh.geometry.userData.hasFacetedVertices;Q.displayVoxelSize=H(Math.max(0,c.rings.findLastIndex(d=>d)))*t}let sn=[],De=0,Z=null;const ve=[],Ce=[],rn=Array.from({length:gn},(c,a)=>a);function wn(){const{domains:c,nextOwner:a,sequence:h,eye:d,rings:C,interior:G,coarsened:O,paged:q}=i;return{hasGlass:$,domains:c,nextOwner:a,sequence:h,eye:d,rings:C,interior:G,coarsened:O,paged:q,leaves:sn,bricks:Array.from(D.entries.values(),l=>({...l})),bounds:b.clone(),faceted:le.mesh.geometry.userData.hasFacetedVertices,pitch:Q.authoredVoxelSize}}function Be(c){for(const a of c.slots.values())rn.push(a)}function kn(){De++}function Mn(){return!De||--De||!Z?!1:(Z.overflow||ve.push(Z),Z=null,!0)}function jn(c){if(Z?.overflow)return!0;const a=new Set(c.flatMap(d=>d.bricks));let h=Z?.slots.size??0;for(const d of a)Z?.slots.has(d.slot)||h++;if(!Z){for(const d of Ce.splice(0))Be(d);ve.length>=32&&Be(ve.shift()),Z={state:wn(),slots:new Map}}if(h>gn){for(const d of ve.splice(0))Be(d);return Be(Z),Z.slots.clear(),Z.overflow=!0,!0}for(;rn.length<h-Z.slots.size;)Be(ve.shift());return!0}function zn(c){const a=R.has(c);if(R.add(c),Z.overflow||Z.slots.has(c))return 0;const h=rn.pop();return Z.slots.set(c,h),a||W.has(h)?(W.add(h),h+1):(j.push(c,h),0)}function Bn(c,a){if(De||!c.length)return!1;(L.length||N.size)&&qn();const h=c.pop(),{bricks:d,bounds:C,faceted:G,pitch:O,hasGlass:q,...l}=h.state;h.state=wn();const B=X.createCommandEncoder();for(const[x,v]of h.slots){const _=x*be,P=v*be;B.copyBufferToBuffer(F[2],_,F[4],0,be),B.copyBufferToBuffer(F[13],P,F[2],_,be),B.copyBufferToBuffer(F[4],0,F[13],P,be)}X.queue.submit([B.finish()]),a.push(h),Ye(q),D.restore(d),b.copy(C),Q.authoredVoxelSize=O,le.mesh.geometry.userData.hasFacetedVertices=G,i.clear();for(const[x,v]of l.domains)for(const _ of v.roots.keys())i.rootOwners.has(_)||i.rootOwners.set(_,new Set),i.rootOwners.get(_).add(x);tn(l);for(const x of E.values())N.add(x);if(!E.size){xe=[];for(const x of u)x.previous=[],x.mesh.visible=!1,X.queue.writeBuffer(x.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function et(c){const a=!De;a&&kn();try{return nt(c)}finally{a&&Mn()}}function nt(c){if(!ie())return pe("unavailable");const a=yt(c,t);if(!a)return pe("invalid segment");if(a.carve&&!E.size)return!1;if(a.op>=3){if(a.op===3&&!a.mask)return!1;const q=new Map;for(const v of D.entries.values()){if(v.buried)continue;const{x:_,y:P,z:te,level:ee,owner:ce}=v,ue=8*H(ee),fe=[_*ue,P*ue,te*ue];if(!ze(a,fe,fe.map(Ne=>Ne+ue),a.radius))continue;const se=ce*8+ee;q.has(se)||q.set(se,{owner:ce,level:ee,bricks:[]}),q.get(se).bricks.push(v)}const l=[...q.values()],B=l.reduce((v,_)=>v+_.bricks.length,0);if(!B)return!1;if(K+B+2*E.size>Ue||de+l.length+Math.ceil(E.size/Se)+un*u.length-1>We)return pe("command capacity");if(a.op===3&&(a.mask&a.paint)>>>30&&e.getGlassVariant&&xn(!0)<0)return pe("display capacity");if(!jn(l))return!1;ye??=Ie;for(const{owner:v,level:_,bricks:P}of l){const te=K;for(const ce of P)Xe(ce,!1,zn(ce.slot));const ee=i.domains.get(v).levels&(2<<_)-1;L.push(["brush",Ge(te,_,{...a,owner:v,levels:ee}),8,P.length])}if(a.op===7&&L.push(v=>{for(const{bricks:_}of l)for(const{slot:P}of _)v.copyBufferToBuffer(F[4],P*512,F[2],P*be,512)}),a.op===3&&(a.mask&a.paint)>>>30&&Ye(!0),a.op===3&&a.mask&3<<28&&(a.paint>>>28&3)===2)for(const v of u)v.mesh.geometry.userData.hasFacetedVertices=!0;if(a.op===4||a.op===6){const v=H(a.level)*t*1.5;b.expandByScalar(v).intersect(le.mesh.geometry.boundingBox)}const x=new Map;for(const{owner:v,level:_}of l)x.set(v,Math.max(x.get(v)??0,H(_)));if(a.op!==3){const v=new Map(i.domains);for(const _ of x.keys()){const P=v.get(_);P.singleAdd&&v.set(_,{...P,singleAdd:null})}i.domains=v}for(const v of E.values()){const _=x.get(v.owner);if(!_)continue;const P=8*v.pitch,te=(2<<v.parents.length)*v.pitch+_,ee=[v.x*P-te,v.y*P-te,v.z*P-te];ze(a,ee,ee.map(ce=>ce+P+2*te),a.radius)&&N.add(v)}return!0}const h=D.plan(a,q=>i.occupied(q,a));if(h?.length===0)return!1;if(!h)return pe("authored capacity");const d=yn(a,U,h[0]?.bricks);if(!d)return pe("display capacity");const C=new Set;for(const q of h)q.level>a.level&&(q.bricks=q.bricks.filter(l=>d.joined.has(l.owner)?(On(a,l)&&C.add(l),!0):!1));if(d.joined.size>1){const q=new Map;for(const l of D.entries.values()){if(l.buried||C.has(l)||!d.joined.has(l.owner))continue;const B=l.level,x=a.levels&~i.domains.get(l.owner).levels&(1<<B)-1;if(!x)continue;const v=B<<8|x;q.has(v)||q.set(v,{level:B,parents:x,bricks:[]}),q.get(v).bricks.push(l)}h.unshift(...[...q.values()].sort((l,B)=>l.level-B.level))}const G=d.leaves.length,O=h.reduce((q,l)=>q+l.bricks.length,0);if(K+O+2*G>Ue||de+h.length+Math.ceil(G/Se)+un*u.length-1>We)return pe("command capacity");if(!O||!jn(h))return!1;if(d.joined.size>1){for(const q of D.entries.values())d.joined.has(q.owner)&&D.setOwner(q,a.owner);for(let q=4;q<de*64;q+=64)d.joined.has(y[q])&&(y[q]=a.owner);_e=0}ye??=Ie;for(const{level:q,bricks:l,parents:B}of h){if(!l.length)continue;const x=K;for(const _ of l){const P=_.slot===void 0;P&&(D.insert(_),D.setOwner(_,a.owner)),_.buried=C.has(_),Xe(_,P||_.buried,zn(_.slot))}const v=B?{...a,carve:2,levels:B}:a;L.push(["brush",Ge(x,q,v),8,l.length])}return a.op===0&&a.paint>>>30&&Ye(!0),Q.authoredVoxelSize=H(a.level)*t,(a.paint>>>28&3)===2&&(le.mesh.geometry.userData.hasFacetedVertices=!0),tn(d),E.size?a.carve?b.intersect(le.mesh.geometry.boundingBox):(A.makeEmpty().expandByPoint(I.fromArray(a.from)).expandByPoint(I.fromArray(a.to)).expandByScalar(a.radius+1.5*H(a.level)),A.min.multiplyScalar(t),A.max.multiplyScalar(t),b.union(A)):b.makeEmpty(),!0}function tt(c,a){f.updateWorldMatrix(!0,!0,!0),Q.visibilityFallback=null;const h=c?.cameras?.[0]??c;p.equals(f.matrixWorld)?T&&T--:(p.copy(f.matrixWorld),T=12),U=null;const d=!T&&r==null;if(h?.matrixWorld&&d){c.cameras?.length||h.updateWorldMatrix?.(!0,!1),w.setFromMatrixPosition(h.matrixWorld);const B=c.cameras?.[1]?.matrixWorld;if(B&&w.lerp(g.setFromMatrixPosition(B),.5),f.worldToLocal(w).divideScalar(t),Number.isFinite(w.lengthSq())&&f.matrixWorld.determinant()!==0){U={pos:w.toArray()};const x=!a&&yn(null,U);x&&K+2*x.leaves.length<=Ue&&de+Math.ceil(x.leaves.length/Se)+un*u.length-1<=We&&tn(x)}}const C=k??=[...E.values()];if(!c)return C;function G(B){return Q.visibilityFallback=B,C}const O=c.isArrayCamera||c.cameras?.length>0,q=O?c.cameras:[c];if(!q?.length)return G("waiting for eyes");for(let B=0;B<q.length;B++){const x=q[B];O||x.updateWorldMatrix?.(!0,!1);const v=x?.projectionMatrix,_=x?.matrixWorldInverse,P=x?.coordinateSystem??c.coordinateSystem??In;if(!v?.isMatrix4||!_?.isMatrix4||v.equals(Dt)||P!==In&&P!==at)return G("invalid eye");ae.multiplyMatrices(v,_).multiply(f.matrixWorld);const te=ae.determinant();if(!Number.isFinite(te)||te===0)return G("invalid transform");const ee=oe[B]??=new lt;if(ee.setFromProjectionMatrix(ae,P,x.reversedDepth??c.reversedDepth),ee.planes.some(ce=>!Number.isFinite(ce.constant+ce.normal.lengthSq())))return G("invalid frustum")}if(a&&O&&i.domains.size===1)return C;const l=C.filter(B=>q.some((x,v)=>oe[v].intersectsBox(B.box)));if(a&&O&&l.length&&l.length<C.length){const B=new Set(l.map(x=>x.owner));return C.filter(x=>B.has(x.owner))}return O&&!l.length?G("stereo all-miss"):l}function Sn(c,a,h,d,C,{buffers:G,groups:O}=le){const q=Qe[a];let l=O.get(q);l||O.set(q,l=new Map),l.has(h)||l.set(h,X.createBindGroup({layout:q.getBindGroupLayout(0),entries:He[a].map(B=>({binding:B,resource:B===0?{buffer:G[0],offset:h,size:Xn}:{buffer:G[B]}}))})),c.setPipeline(q),c.setBindGroup(0,l.get(h)),d&&c.dispatchWorkgroups(d,C,1)}function it(){if(!ie())return!1;if(m)return!0;const c=X.createCommandEncoder(),a=c.beginComputePass();X.queue.writeBuffer(F[0],0,new Uint32Array(2)),E.size||X.queue.writeBuffer(F[10],0,new Uint32Array([0,1,0,0,0]));for(const h of["brush","resample_interior","resolve","dual_interior","edges_interior","compact"])Sn(a,h,0,h==="brush"?1:0,1);return a.end(),X.queue.submit([c.finish()]),m=!0,!0}function qn(c,{strokeActive:a=!1}={}){if(Ie++,!E.size&&!L.length||!ie())return!1;const h=performance.now(),d=tt(c,a);if(!L.length&&!N.size&&xe.length===d.length&&d.every((l,B)=>xe[B]===l))return!1;Q.lastBrushBricks=K,Q.lastDisplayBlocks=N.size;const C=X.queue,G=d===xe;for(const l of u)l.shown=G?l.previous:[],l.pending=[];for(const l of N)l.page.pending.push(l);if(N.clear(),!G)for(const l of d)l.page.shown.push(l);for(const l of u){if(l.retired){const v=Ge(0);y.set(l.retired,v/4+36),L.push(["reclaim",v,J/64,1,l]),l.retired=null}const B=l.shown;if(!l.pending.length&&(G||B.length===l.previous.length&&B.every((v,_)=>v===l.previous[_])))continue;const x=Array.from({length:Yn},()=>[]);for(const v of l.pending){const _=v.parents.length,P=_&&v.parents.findIndex(Boolean)===_-1;x[v.coarse?(P?8:1)+_:0].push(v)}if(l.ringHi){const v=l.ringLo*4;C.writeBuffer(l.buffers[12],v*4,l.ringInfo,v,l.ringHi*4-v),l.ringLo=J,l.ringHi=0}if(l.parentHi){const v=J*4+l.parentLo*8;C.writeBuffer(l.buffers[12],v*4,l.ringInfo,v,(l.parentHi-l.parentLo)*8),l.parentLo=J,l.parentHi=0}for(const[v,_]of x.entries()){if(!_.length)continue;const P=v>8,te=P?"_flat":v?"":"_interior",ee=v-(P?8:1),ce=v?P?2197+cn[ee]-cn[ee-1]:cn[ee]:1728;for(let ue=0;ue<_.length;ue+=Se){const fe=Ge(K),se=Math.min(Se,_.length-ue);r==null&&P&&(y[fe/4+17]=2);for(let Ne=ue;Ne<ue+se;Ne++)Xe(_[Ne]);L.push(["resample"+te,fe,Math.ceil(ce/64),se,l]),r==null&&L.push(["resolve",fe,P?2:v?ee+1:1,se,l]),L.push(["dual"+te,fe,v?16:12,se,l],["edges"+te,fe,v?12:8,se,l])}}if(C.writeBuffer(l.buffers[10],0,new Uint32Array([0,1,0,0,0])),$&&C.writeBuffer(l.buffers[15],0,new Uint32Array([0,1,0,0,0])),B.length){const v=Ge(K);for(const _ of B)Xe(_);L.push([$?"compact_glass":"compact",v,B.length,1,l])}l.previous=B,l.mesh.visible=B.length>0,l.glass&&(l.glass.mesh.visible=$)}if(_e!==D.revision){const{dirtyMin:l,dirtyMax:B}=D;B>l&&C.writeBuffer(F[1],l*4,D.table,l,B-l),D.dirtyMin=D.table.length,D.dirtyMax=0,_e=D.revision}de&&C.writeBuffer(F[0],0,y,0,de*64),K&&C.writeBuffer(F[3],0,V,0,K*4);const O=X.createCommandEncoder();if(O.copyBufferToBuffer)for(let l=0;l<j.length;l+=2)O.copyBufferToBuffer(F[2],j[l]*be,F[13],j[l+1]*be,be);let q;for(const l of L)if(typeof l=="function"){if(!O.copyBufferToBuffer)continue;q?.end(),q=null,l(O)}else q??=O.beginComputePass(),Sn(q,...l);return q?.end(),C.submit([O.finish()]),ye!==null&&(Q.triggerToSubmitFrames=Ie-ye),ye=null,xe=d,R.clear(),W.clear(),K=de=j.length=L.length=0,Q.lastComputeCpuMs=performance.now()-h,!0}function An(){Ye(!1);for(const c of[...ve,...Ce])Be(c);Z&&Be(Z),Z=null,sn=[],ve.length=Ce.length=De=0,b.makeEmpty(),D.clear(),k=null,E.clear(),S.length=0,i.clear(),N.clear(),R.clear(),W.clear(),_e=K=de=j.length=L.length=0,ye=null,xe=[],Q.visibilityFallback=null;for(const c of u){c.retired=new Uint32Array(16).fill(4294967295),c.previous=c.pending=c.shown=[];const{mesh:a}=c;a.visible=!1,a.geometry.boundingBox.makeEmpty(),a.geometry.boundingSphere.makeEmpty(),a.geometry.userData.hasFacetedVertices=!1}}function st(){if(ne||(ne=!0,An(),f.removeFromParent(),!le))return;const c=X.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const a of u.splice(0)){a.mesh.removeFromParent(),a.glass&&c.then(a.glass.release,a.glass.release),c.then(a.release,a.release);for(const h of a.owned)Y.retire(h,c);a.groups.clear()}F.length=0,le=null}function _n(){const c=Y?.getStats(),a=t*H(Math.max(0,D.levels.findLastIndex(d=>d))),h=t*H(Math.max(0,D.levels.findIndex(d=>d)));return{...Q,canUndo:!!ve.length,canRedo:!!Ce.length,historyDepth:ve.length,hasGlass:$,tableRevision:D.revision,displayPages:u.length,displayCapacity:u.length*J,...D.getStats(),voxelSize:h,minVoxelSize:a,chunks:D.entries.size,meshChunks:E.size,triangles:E.size?null:0,meshBackend:"gpu",activeBricks:D.entries.size,displayBlocks:E.size,interiorBlocks:i.interior,coarsenedRequests:i.coarsened,pagedBlocks:i.paged,displayRings:i.rings.slice(),ringBias:0,pendingDisplayBlocks:N.size,visibleBlocks:xe.length,gpuPeakBytes:c?.peakBytes??0,gpuLiveBytes:c?.liveBytes??0,gpuRetiredBytes:c?.retiredBytes??0,ready:!!le&&!ne}}function rt(c=new ke){return c.copy(b)}return{beginStroke:kn,endStroke:Mn,undo:()=>Bn(ve,Ce),redo:()=>Bn(Ce,ve),applyStrokeSegment:et,warmupGpu:it,flushCompute:qn,getBounds:rt,getMeshGroup:()=>f,clear:An,dispose:st,getStats:_n,getTelemetry:_n}}function Qt(n,e){const s=new ke,t=new Ln;t.boundingBox=new ke;const r={visible:!0,geometry:t},o=new Map,i=new Map([["v2",r]]);function u(g=new ke){return ht(n,g),e.v2Engine?g.union(e.v2Engine.getBounds(s)):g}function w(){const g=n.getStats(),f=e.v2Engine?.getStats();if(!f)return g;const p={canUndo:f.canUndo,canRedo:f.canRedo};return f.meshChunks?{...g,...p,chunks:g.chunks+f.chunks,meshChunks:g.meshChunks+f.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:g.chunks?Math.max(g.voxelSize,f.voxelSize):f.voxelSize,minVoxelSize:g.chunks?Math.min(g.minVoxelSize,f.minVoxelSize):f.minVoxelSize}:{...g,...p}}return new Proxy(n,{set:(g,f,p)=>Reflect.set(g,f,p),get(g,f){if(f==="getStats")return w;if(f==="getBounds")return u;if((f==="meshBackend"||f==="chunkMeshes"||f==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(s).isEmpty())return f==="meshBackend"?"v2":f==="hasInstalledSurface"?!0:(g.meshBackend==="cpu"?t.boundingBox.copy(s):u(t.boundingBox),g.chunkMeshes.size?new Map(g.chunkMeshes).set("v2",r):i);const p=g[f];return typeof p!="function"?p:(o.has(p)||o.set(p,p.bind(g)),o.get(p))}})}export{It as APPEARANCE_BYTES,Vt as ARENA_BYTES,wt as AuthoredPool,Cn as LIMIT_BYTES,J as PAGE_BLOCKS,Tt as PAGE_BYTES,pn as SLOT_QUADS,hn as SLOT_VERTICES,vt as V2Allocator,_t as VERTEX_BYTES,mt as brushLevel,Ht as createClayV2Engine,Qt as createV2LayerView,Jn as isWebGPUReady,Wt as prewarmClayV2Pipelines};
