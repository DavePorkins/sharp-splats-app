import{G as ot,e as fn,g as ke,B as Ln,V as on,W as In,d_ as at,dt as lt,a3 as Dn,a as ut,e4 as ct,a4 as Pe,a1 as ft,d as dt}from"./OrbitControls-D6f_Si5i.js";import{v as pt}from"./main-sUpTUvB6.js";import{ak as ht}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const Cn=224*1024*1024,an=new WeakMap;function gt(n){return an.has(n)||an.set(n,new vt(n)),an.get(n)}class vt{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:s}=e,t=this.#e+this.#n+s;if(!Number.isSafeInteger(s)||s<=0||s%4||t>Cn)return null;let o;try{o=this.device.createBuffer(e)}catch{return null}return o?(this.#t.set(o,s),this.#e+=s,this.#i=Math.max(t,this.#i),o):null}retire(e,s){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const o=()=>{e.destroy(),this.#n-=t};if(!s)o();else return s.then(o,o)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:Cn}}}const Ve=16e3,me=656*4,Je=32768,je=4,Le=7,mt=127/32,H=n=>16/(1<<n);function bt(n,e,s=0,t=1){const o=Number.isFinite(t)&&t>1?Math.min(4,t):1,r=n/o;let i=r>=96*e?-4:r>=48*e?-3:r>=24*e?-2:r>=12*e?-1:3;if(o>1)for(;i>-je&&e*H(i+je)<n/26;)i--;return Math.max(-je,Math.min(s,i)||0)}function ge(n,e,s,t=0){return n+32768+65536*(e+32768+65536*(s+32768+65536*t))}const Te=n=>Math.max(0,Math.min(1,n)),Ee=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function yt(n){const e=n.color??[123,196,247],s=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(s[0],s[1],s[2])<=1&&typeof e!="number"?255:1,o=u=>Math.round(Te(s[u]*t/255)*255),r=Te(n.translucency??(n.glass===!0?1:0)),i=r>0?Math.max(1,Math.round(3*r)):0;return(o(0)|o(1)<<8|o(2)<<16|Math.round(3*Te(n.roughness??.65))<<24|Math.round(3*Te(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|i<<30)>>>0||1}function xt(n,e){if(!n)return null;const s=Ee(n.from??n.to).map(j=>j/e),t=Ee(n.to??n.from).map(j=>j/e),o=n.radius/e,r=n.detailLevel??0;if(!Number.isInteger(r)||r<-je||r>3)return null;const i=je+bt(n.radius,e,r,n.detailDensity),u=Te(n.strength??1),w=Te(n.blend??0)*o;if(![...s,...t,o,u,w].every(Number.isFinite)||!(o>0&&u>0)||!Number.isInteger(i)||i<0||i>Le)return null;const g=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),f=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),h=Ee(n.shapeScale??[1,1,1]),m=n.torusTubeRatio??.35,A=n.quaternion??[0,0,0,1],I=[...Ee(A),A.w??A[3]],k=Math.hypot(...I),z=Ee(n.plane?.point??(g===6?null:[0,0,0])).map(j=>j/e),T=Ee(n.plane?.normal??(g===6?null:[0,1,0])),U=Math.hypot(...T);if(g<0||g===2||f<0||!h.every(j=>Number.isFinite(j)&&j>0)||!Number.isFinite(m)||m<=.05||m>.95||![k,U,...z].every(Number.isFinite)||!k||!U)return null;const D=n.channels??{},E=["color","roughness","metallic","flatness","glass"].reduce((j,R,W)=>D[R]??W!==4?j|[16777215,3<<24,3<<26,3<<28,3<<30][W]:j,0),N=o*Math.max(1,...h)*(f===1?Math.sqrt(3):f===2||f===3?Math.SQRT2:1),q=t.map((j,R)=>j-s[R]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:g,shape:f,scale:h,tube:m,mask:E,point:z,normal:T.map(j=>j/U),rotation:I.map(j=>j/k),complex:f!==0||h.some(j=>j!==1),from:s,to:t,delta:q,radius:N,brushRadius:o,level:i,strength:u,blend:w,carve:n.op==="carve",paint:yt(n)}}function ze({from:n,delta:e},s,t,o){const r=[0,1];for(let i=0;i<3;i++){if(!e[i])continue;const u=(s[i]-n[i])/e[i],w=(t[i]-n[i])/e[i];u>0&&u<1&&r.push(u),w>0&&w<1&&r.push(w)}r.length>2&&r.sort((i,u)=>i-u);for(let i=1;i<r.length;i++){const u=(r[i-1]+r[i])/2;let w=0,g=0,f=0;for(let m=0;m<3;m++){const A=n[m]+u*e[m];if(A>=s[m]&&A<=t[m])continue;const I=n[m]-(A<s[m]?s[m]:t[m]);w+=e[m]**2,g+=e[m]*I,f+=I*I}const h=w?Math.max(r[i-1],Math.min(r[i],-g/w)):0;if((w*h+2*g)*h+f<=o*o)return!0}return!1}function Ze(n,e,s,t=0,o=0){const r=n.radius+o,i=[],u=[];let w=1;for(let f=0;f<3;f++)if(i[f]=Math.floor((Math.min(n.from[f],n.to[f])-r-t)/e),u[f]=Math.floor((Math.max(n.from[f],n.to[f])+r+t)/e),w*=u[f]-i[f]+1,i[f]<-32768||u[f]>32767||w>Ve*8)return null;const g=[];for(let f=i[2];f<=u[2];f++)for(let h=i[1];h<=u[1];h++)for(let m=i[0];m<=u[0];m++){const A=[m*e-t,h*e-t,f*e-t],I=[A[0]+e+2*t,A[1]+e+2*t,A[2]+e+2*t];ze(n,A,I,r)&&g.push({x:m,y:h,z:f,level:s,key:ge(m,h,f,s)})}return g}function Fn(n,e,s=0){if(n.complex)return!1;const t=H(n.level),o=8*H(e.level),r=n.radius-t/32,i=n.carve?r-Math.sqrt(3)*t:Math.sqrt(Math.max(0,r*r-.75*t*t));return Rn(n,e,o,i-s)}function On(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||Rn(n,e,8*H(e.level),n.radius))}function Rn(n,e,s,t){if(t<=s/2)return!1;const[o,r,i]=n.delta,u=o*o+r*r+i*i||1;for(let w=0;w<8;w++){const g=(e.x+(w&1))*s-n.from[0],f=(e.y+(w>>1&1))*s-n.from[1],h=(e.z+(w>>2))*s-n.from[2],m=Math.max(0,Math.min(1,(g*o+f*r+h*i)/u));if((g-m*o)**2+(f-m*r)**2+(h-m*i)**2>=t*t)return!1}return!0}class wt{table=new Int32Array(Je*4);entries=new Map;levels=new Uint32Array(Le+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const s=new Set;for(const t of e){s.add(t.slot);const o={...t};this.insert(o),this.setOwner(o,t.owner)}for(let t=Ve-1;t>=0;t--)s.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e,s){const t=[];let o=0;for(let r=e.level;r<=Le;r++){if(r>e.level&&!this.levels[r])continue;const i=8*H(r),u=mt*H(r)+e.blend,w=e.delta.reduce((h,m)=>h*(1+(Math.abs(m)+2*(e.radius+u))/i),1);let g;if(r>e.level&&w>this.entries.size){g=[];for(const h of this.entries.values()){if(h.level!==r||h.buried)continue;const m=[h.x*i,h.y*i,h.z*i];ze(e,m,m.map(A=>A+i),e.radius+u)&&g.push(h)}}else if(g=Ze(e,i,r,0,u),!g)return null;const f=[];for(const h of g){if(e.carve&&s&&!s(h))continue;const m=this.entries.get(h.key);if(!(m?.buried&&r>e.level)){if(m)f.push(m);else if(r===e.level){if(e.carve&&this.entries.size===Ve)continue;f.push(h),o++}}}f.length&&t.push({level:r,bricks:f})}return this.entries.size+o<=Ve?t:null}insert(e){const{x:s,y:t,z:o,level:r}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[r]++;let i=(Math.imul(s,73856093)^Math.imul(t,19349663)^Math.imul(o,83492791)^Math.imul(r,2654435761))&Je-1;for(;this.table[i*4+3];)i=i+1&Je-1;e.hash=i*4,this.markHash(e.hash),this.table.set([s,t,o,r<<28|e.slot+1],e.hash)}setOwner(e,s){this.revision++,e.owner=s,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|s<<14|e.slot+1}}const se=Object.freeze({solid:!0}),vn=Object.freeze({}),Fe=n=>8*H(n),Re=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),dn=[1,3,9].map(n=>{let e=0;for(let s=0;s<27;s++)Math.floor(s/n)%3===0&&(e|=1<<s);return e});dn.push(...dn.map((n,e)=>n<<[2,6,18][e]));function Me(n,e,s=0,t){const o=H(n.level),r=Fe(e.level),i=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,u=s+(!i&&(n.carve||n.blend)?o:o/32),w=i?n.blend:.5*n.blend+(n.blend||n.carve?.5*o:0);if(!n.delta[1]&&!n.delta[2]){const[f,h,m]=n.from,A=f+n.delta[0],I=Math.max(0,e.x*r-u-(t?.[0]??0)-Math.max(f,A),Math.min(f,A)-((e.x+1)*r+u+(t?.[3]??0))),k=Math.max(0,e.y*r-u-(t?.[1]??0)-h,h-((e.y+1)*r+u+(t?.[4]??0))),z=Math.max(0,e.z*r-u-(t?.[2]??0)-m,m-((e.z+1)*r+u+(t?.[5]??0)));return I*I+k*k+z*z<=(n.radius+w)**2}if(t){const f=[e.x,e.y,e.z];return ze(n,f.map((h,m)=>h*r-u-t[m]),f.map((h,m)=>(h+1)*r+u+t[m+3]),n.radius+w)}const g=[e.x*r-u,e.y*r-u,e.z*r-u];return ze(n,g,g.map(f=>f+r+2*u),n.radius+w)}function en(n){if(n===se)return 1;if(!n?.children)return 0;let e=0;for(const s of n.children)e+=en(s);return e}function En(n){const{node:e}=n;if(e===se||e===vn)return 255;let s=0;for(let t=0;t<8;t++)(e.children?e.children[t]:Ae(e,Re(n,t),t))&&(s|=1<<t);return s}function Ae(n,e,s){if(n?.children)return n.children[s];if(!n?.add)return n;if(Me(n.add,e))return Fn(n.add,e)?se:n}function Gn(n,e){if(e.complex)return!1;const s=e.radius-n.radius-(n.blend?.5*H(n.level):0);return s<0?!1:n.from.every((t,o)=>t===e.from[o]&&n.to[o]===e.to[o])?!0:s>.001&&ze(e,n.from,n.from,s-.001)&&ze(e,n.to,n.to,s-.001)}function Nn(n,e){return e.carve&&n.level===e.level&&Gn(n,e)}function Un(n,e,s,t){if(!n&&s.carve||n===se&&!s.carve||!Me(s,e))return n;if(Fn(s,e))return s.carve?void 0:se;const o=n?.add;if(!(o&&Nn(o,s))){if(e.level<t||n?.children){const r=[];for(let i=0;i<8;i++){const u=Re(e,i);r.push(Un(Ae(n,u,i),u,s,t))}return n?.children&&r.every((i,u)=>i===n.children[u])?n:r.every(i=>!i)?void 0:r.every(i=>i===se)?se:{children:r}}return n?vn:{add:s}}}function ln(n,e){const{x:s,y:t,z:o,level:r}=n,i=Fe(r),u=Math.max(0,Math.abs(e[0]-(s+.5)*i)-.5*i),w=Math.max(0,Math.abs(e[1]-(t+.5)*i)-.5*i),g=Math.max(0,Math.abs(e[2]-(o+.5)*i)-.5*i),f=Math.sqrt(u*u+w*w+g*g);let h=n.residentTarget;for(;h>0&&f>380*H(h);)h--;for(;h<n.authoredLevel&&f<240*H(h+1);)h++;return h}function nn(n,{x:e,y:s,z:t,level:o}){let r=n.get(ge(e>>o,s>>o,t>>o))?.node;for(let i=1;i<=o&&r;i++){const u={x:e>>o-i,y:s>>o-i,z:t>>o-i,level:i};r=Ae(r,u,u.x&1|(u.y&1)<<1|(u.z&1)<<2)}return r}function kt(n,e,s,t){const o=new Map;function r(I,k,z,T){const U=ge(I,k,z,T);if(o.has(U))return;const D=nn(s,{x:I,y:k,z,level:T});!D||D===se||o.set(U,{x:I,y:k,z,level:T,node:D})}for(const{x:I,y:k,z,level:T,residentTarget:U}of n.values())for(let D=U-1;D>=0;D--){const E=T-D;r(I>>E,k>>E,z>>E,D)}const i=(I,k,z,T)=>o.has(ge(I,k,z,T));function u(I,k,z,T,U,D,E){const N=o.get(ge(T,U,D,E)),{node:q}=N;if(!q||q===se)return!1;for(let j=0;j<8;j++)if(!(T!==I&&(j&1)!==+(T<I)||U!==k&&(j>>1&1)!==+(U<k)||D!==z&&j>>2!==+(D<z))&&(q.children?q.children[j]:Ae(q,Re(N,j),j)))return!0;return!1}const w=new Set,g=new Set;function f({x:I,y:k,z,level:T},U){const D=ge(I,k,z,T);for(let E=-1;E<=1;E++)for(let N=-1;N<=1;N++)for(let q=-1;q<=1;q++)U.add(D+q+65536*N+4294967296*E)}if(t){for(const[I,k]of o){const z=t.nodes.get(I);z?z.node!==k.node&&En(z)!==En(k)&&f(k,g):f(k,w)}for(const[I,k]of t.nodes)o.has(I)||f(k,w)}const h=new Map,m=new Map;function A({x:I,y:k,z,level:T},U,D){if(!D&&!g.has(U)&&t?.maskCache.has(U)){const b=t.maskCache.get(U);return h.set(U,b),b}let E=0,N=0;if(e==null){let b=1;for(let x=z-1;x<=z+1;x++)for(let M=k-1;M<=k+1;M++)for(let V=I-1;V<=I+1;V++,b<<=1)T&&!i(V>>1,M>>1,x>>1,T-1)?E|=b:i(V,M,x,T)&&u(I,k,z,V,M,x,T)&&(N|=b)}const q=[];if(E)for(let b=1;b<=T;b++){const x=ge(I>>b,k>>b,z>>b,T-b);if(m.has(x)){q.push(m.get(x));continue}let M=0,V=1;for(let L=-1;L<=1;L++)for(let F=-1;F<=1;F++)for(let re=-1;re<=1;re++,V<<=1)i((I>>b)+re,(k>>b)+F,(z>>b)+L,T-b)||(M|=V);m.set(x,M),q.push(M)}for(;q.length;){const b=(1<<q.length)-1;let x=8192;for(const[M,V]of[[I,1],[k,3],[z,9]])(M&b)===0&&(x|=x>>V),(M&b)===b&&(x|=x<<V);if(q.at(-1)&x)break;q.pop()}const j=H(T),R=Array(6).fill(2*j);for(let b=1;b<=q.length;b++){const x=(1<<b)-1;let M=8192;I&x?(I&x)===x&&(M|=M<<1):M|=M>>1,k&x?(k&x)===x&&(M|=M<<3):M|=M>>3,z&x?(z&x)===x&&(M|=M<<9):M|=M>>9,M&=q[b-1];const V=(2<<b)*j;for(let L=0;L<6;L++)M&dn[L]&&(R[L]=V)}const W={coarse:E,fine:N,parents:q,pads:R};return h.set(U,W),W}return{masks:A,nodes:o,maskCache:h,ancestors:w}}function $e(n,e){const s=n.delta,t=e.delta,o=n.from.map((k,z)=>k-e.from[z]),r=(k,z)=>k[0]*z[0]+k[1]*z[1]+k[2]*z[2],i=r(s,s),u=r(t,t),w=r(s,t),g=r(s,o),f=r(t,o),h=i*u-w*w,m=n.radius+e.radius+.5*Math.max(n.blend,e.blend),A=(k,z)=>(o[0]+k*s[0]-z*t[0])**2+(o[1]+k*s[1]-z*t[1])**2+(o[2]+k*s[2]-z*t[2])**2<=m*m,I=k=>Math.max(0,Math.min(1,k));if(h>0){const k=(w*f-u*g)/h,z=(i*f-w*g)/h;if(k>=0&&k<=1&&z>=0&&z<=1&&A(k,z))return!0}return A(0,I(f/(u||1)))||A(1,I((f+w)/(u||1)))||A(I(-g/(i||1)),0)||A(I((w-g)/(i||1)),1)}function Wn(n,e,s){return!n||n===e?e:e?n===se||e===se?se:!n.children&&!e.children?vn:{children:Array.from({length:8},(o,r)=>{const i=Re(s,r);return Wn(Ae(n,i,r),Ae(e,i,r),i)})}:n}function Hn(n,e,s){return!n||!Me(s,e)?!1:n.add?$e(n.add,s):!n.children||n.children.some((t,o)=>Hn(t,Re(e,o),s))}function Qn(n,e,s){if(n===e)return!0;if(!n||!e||n===se||e===se)return!1;if(!s)return en(n)===en(e);if(!n.children||!e.children)return!1;for(let t=0;t<8;t++)if(!Qn(n.children[t],e.children[t],s-1))return!1;return!0}function Mt(n,e,s,t){const o=n.singleAdd;function r(){return n.requests===t.shared&&(n.requests=new Map(n.requests)),n.requests}if(e.coversFineStroke=!!(o&&o.level>e.level&&!o.complex&&Gn(o,e)),e.coversFineStroke&&(r().clear(),t.ok=!1),o&&e.carve&&(e.coversFineStroke||Nn(o,e)))return t.ok=!1,n.roots.clear(),r().clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const i=e.level,u=H(i),w=s??0,g=s??Math.min(Le,i+1),f=Ze(e,Fe(w),w,u,e.blend+.5*u);if(!f)return!1;for(const h of f){const m=n.roots.get(h.key)?.node,A=Un(m,h,e,g);t.ok&&!Qn(m,A,t.depth)&&(t.ok=!1),A?n.roots.set(h.key,{b:h,node:A}):n.roots.delete(h.key)}if(s==null&&i){const h=Ze(e,Fe(i),i,u,e.blend+.5*u);if(!h)return!1;for(const m of h)if(Me(e,m)&&n.requests.get(m.key)?.residentTarget!==i){if(t.ok){const A=nn(n.roots,m);if(!A||A===se)continue;t.cut.nodes.has(ge(m.x>>1,m.y>>1,m.z>>1,i-1))||(t.ok=!1)}r().set(m.key,{...m,authoredLevel:i,residentTarget:i,stamp:e.sequence})}}if(n.requests.size&&(!t.ok||i<t.depth)){const h=new Set(f.map(m=>m.key));for(const[m,A]of n.requests){if(!h.has(ge(A.x>>A.level,A.y>>A.level,A.z>>A.level)))continue;const I=nn(n.roots,A);(!I||I===se||On(e,A))&&(t.ok=!1,r().delete(m))}}return n.levels|=1<<i,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function jt(n,e){const s=Fe(n.level);return((n.x+.5)*s-e[0])**2+((n.y+.5)*s-e[1])**2+((n.z+.5)*s-e[2])**2}class zt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,s){this.capacity=e,this.fixed=s==null?null:s+je,this.clear()}needsUpdate(e){for(const s of this.domains.values())for(const t of s.requests.values())if(ln(t,e)!==t.residentTarget)return!0;return!1}occupied(e,s){const{x:t,y:o,z:r,level:i}=e;if(this.fixed!=null){const w=this.fixed-i;for(const g of this.domains.values())if(!(g.singleAdd&&!$e(g.singleAdd,s))){if(w<=0){if(g.roots.has(ge(t>>-w,o>>-w,r>>-w,this.fixed)))return!0}else for(const{b:f}of g.roots.values())if(f.x>>w===t&&f.y>>w===o&&f.z>>w===r)return!0}return!1}const u=this.rootOwners.get(ge(t>>i,o>>i,r>>i));if(u)for(const w of u){const g=this.domains.get(w);if(!(g.singleAdd&&!$e(g.singleAdd,s))&&nn(g.roots,e))return!0}return!1}plan(e,s,t){const o=s?.pos??this.eye;if(!e){if(this.fixed!=null||!o||this.eye&&Math.abs(o[0]-this.eye[0])<24&&Math.abs(o[1]-this.eye[1])<24&&Math.abs(o[2]-this.eye[2])<24)return;if(!this.paged&&!this.needsUpdate(o)){this.eye=o;return}}const r=new Map(this.domains),i=new Set,u={ok:!1,depth:this.rings.findLastIndex(Boolean)};let w=this.nextOwner;if(e){for(const b of t??[])b.owner&&i.add(b.owner);const q=Ze(e,Fe(0),0,H(e.level),e.blend+.5*H(e.level));if(!q)return null;if(this.fixed!=null)for(const b of r.keys())i.add(b);else for(const b of q)for(const x of this.rootOwners.get(b.key)??[]){if(i.has(x))continue;const M=r.get(x);(M.singleAdd?$e(M.singleAdd,e):Hn(M.roots.get(b.key).node,b,e))&&i.add(x)}const j=i.size?Math.min(...i):w++,R=r.get(j);u.shared=i.size===1?R.requests:null;const W={owner:j,levels:R?.levels??0,roots:new Map(R?.roots),requests:u.shared??new Map(R?.requests),fresh:!R,singleAdd:i.size===1?R.singleAdd:null};for(const b of i){if(b===j)continue;const x=r.get(b);W.levels|=x.levels;for(const[M,{b:V,node:L}]of x.roots)W.roots.set(M,{b:V,node:Wn(W.roots.get(M)?.node,L,V)});for(const[M,V]of x.requests)(W.requests.get(M)?.residentTarget??-1)<V.residentTarget&&W.requests.set(M,V);r.delete(b)}if(e.sequence=this.sequence+1,e.owner=j,u.cut=this.cuts.get(R),u.ok=this.fixed==null&&r.size===1&&i.size===1&&u.cut&&u.cut.leaves.length<=this.capacity&&!this.coarsened&&(R.levels&1<<e.level)!==0&&e.level>=31-Math.clz32(R.levels),!Mt(W,e,this.fixed,u))return null;e.levels=W.levels,r.set(j,W)}let g=!1,f=!1,h=e&&s?.pos&&this.fixed==null?this.strokeView:null;const m=e&&s?.pos&&this.fixed==null&&(!h||o.some((q,j)=>Math.abs(q-h.eye[j])>=24)||e.to.some((q,j)=>Math.abs(q-h.to[j])>=24));if(m&&(h={eye:o,to:e.to}),!e||m)for(const[q,j]of r){let R;for(const[W,b]of j.requests){let x=ln(b,o);e&&(x>=b.residentTarget||b.stamp===e.sequence||Me(e,b)||(x=Math.max(x,ln(b,e.to)),x>=b.residentTarget))||x!==b.residentTarget&&(!e&&x<b.residentTarget-2&&(x=b.residentTarget-2,f=!0),g=!0,R??=new Map(j.requests),R.set(W,{...b,residentTarget:x}))}R&&r.set(q,{...j,requests:R})}if(u.ok&&!g){const q=u.cut,j=[],R=H(e.level);if(!q.runs){q.runs=[];for(let M=0;M<q.leaves.length;M+=32){const V=[1/0,1/0,1/0],L=[-1/0,-1/0,-1/0],F=Math.min(M+32,q.leaves.length);for(let re=M;re<F;re++){const oe=q.leaves[re],Q=8*oe.pitch,X=[oe.x,oe.y,oe.z];for(let Y=0;Y<3;Y++)V[Y]=Math.min(V[Y],X[Y]*Q-oe.pads[Y]),L[Y]=Math.max(L[Y],(X[Y]+1)*Q+oe.pads[Y+3])}q.runs.push({lo:V,hi:L,i:M,end:F})}}const W=e.radius+e.blend+3*R,b=e.from.map((M,V)=>Math.min(M,e.to[V])-W),x=e.from.map((M,V)=>Math.max(M,e.to[V])+W);for(const{lo:M,hi:V,i:L,end:F}of q.runs)if(!(V[0]<b[0]||V[1]<b[1]||V[2]<b[2]||M[0]>x[0]||M[1]>x[1]||M[2]>x[2]))for(let re=L;re<F;re++){const oe=q.leaves[re];Me(e,oe,R,oe.pads)&&j.push(oe)}return this.cuts.set(r.get(e.owner),q),{domains:r,joined:i,edited:e.owner,nextOwner:w,sequence:e.sequence,leaves:q.leaves,changed:j,local:!0,strokeView:h,eye:null,rings:this.rings,interior:this.interior,coarsened:0,paged:0}}const A=[...r.values()],I=e?.to??o;let k,z,T=0,U=0;const D=this.capacity;let E=D;for(let q=0;;q++){k=[],z=0;for(const{owner:b,levels:x,requests:M,roots:V}of A){const L=r.get(b),F=!T&&this.cuts.get(L);if(F){z+=F.interior;for(const ee of F.leaves)k.push(ee);continue}const re=k.length,oe=z,{masks:Q,nodes:X,maskCache:Y,ancestors:Qe}=kt(M,this.fixed,V,this.cuts.get(this.domains.get(b))),ae=(ee,K,fe=!1)=>{if(!K)return;const{x:_e,y:ye,z:Ie,level:xe}=ee,pe=ge(_e,ye,Ie,xe);if(fe||=Qe.has(pe),X.has(pe))for(let ie=0;ie<8;ie++){const $=Re(ee,ie);ae($,Ae(K,$,ie),fe)}else if(K===se)z++;else{K.children&&(z+=en(K));const ie=Q(ee,pe,fe);let $=ie.leaf;(!$||$.levels!==x)&&($={...ee,key:b+"/"+pe,pitch:H(xe),owner:b,levels:x,coarse:ie.coarse,fine:ie.fine,parents:ie.parents,pads:ie.pads,changed:!1},ie.leaf=$),k.push(e&&b===e.owner&&Me(e,ee,H(e.level),ie.pads)?{...$,changed:!0}:$)}};for(const{b:ee,node:K}of V.values())ae(ee,K);!T&&k.length<=D&&this.cuts.set(L,{nodes:X,maskCache:Y,interior:z-oe,leaves:k.slice(re).map(ee=>ee.changed?{...ee,changed:!1}:ee)})}if(this.fixed!=null){if(k.length>this.capacity)return null;break}if(k.length<=E||q>=2&&k.length<=D)break;if(q===3){if(k.length>D)return null;break}if(E=Math.floor(D*.8),!T)for(const[b,x]of A.entries())A[b]={...x,requests:new Map(x.requests)},r.set(x.owner,A[b]);const j=[];for(const{requests:b}of A)for(const x of b.values())!x.residentTarget||e&&(x.stamp===e.sequence||Me(e,x))||j.push({requests:b,b:x,dist:jt(x,I)});if(!j.length){if(k.length<=D)break;return null}j.sort((b,x)=>x.dist-b.dist);const R=Math.max(Math.ceil(j.length/4),Math.ceil((k.length-E)*1.5)),W=q===2?j.length:Math.min(j.length,R);for(let b=0;b<W;b++){const{requests:x,b:M}=j[b];x.set(M.key,{...M,residentTarget:q===2?0:M.residentTarget-1})}T+=W}const N=Array(Le+1).fill(0);for(const q of k)N[q.level]++;return{domains:r,joined:i,edited:e?.owner,nextOwner:w,sequence:e?.sequence??this.sequence,leaves:k,strokeView:h,local:e&&!T&&!g&&i.size<=1,eye:f?null:T||!e?o:this.coarsened?this.eye:null,rings:N,interior:z,coarsened:this.coarsened+T,paged:U}}commit({leaves:e,joined:s,edited:t,local:o,changed:r,...i}){if(t&&!r&&this.fixed==null){for(const u of s)for(const w of this.domains.get(u).roots.keys()){const g=this.rootOwners.get(w);g.delete(u),g.size||this.rootOwners.delete(w)}for(const u of i.domains.get(t).roots.keys())this.rootOwners.has(u)||this.rootOwners.set(u,new Set),this.rootOwners.get(u).add(t)}Object.assign(this,i)}}const St=`// Distances and positions are in base voxel units. Only coverage bits make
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

// Dual contouring shares one vertex per cell. A checkerboard face would
// therefore emit four polygons on one edge. Trim its nearer solid corner
// only for display, using a global tie break shared by all ghost cells.
fn field(pos: vec3f, levels: u32, owner: u32, pitch: f32) -> Sample {
  let s = authoredField(pos,levels,owner);
  if (cfg.shape == 0u) { return s; }
  // Resolve ambiguous faces at the sampled display pitch, including mixed-level cuts.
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
`,qt=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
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
`,Bt=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
  let sample = field(vec3f(p) * pitch, info.w & 255u, info.w >> 8u, pitch);
  let index = id.y * 4913u + id.x;
  // Keep the isovalue fixed across seams and edits, even when a distant
  // stroke introduces a new authored level in the same domain.
  scratch[index] = Sample(min(sample.d + bias, pitch * 127.0 / 32.0), sample.paint);
  if (id.x == 0u) { resetSlot(u32(job.w)); }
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
`,J=512,qe=32,At=10**3,Yn=16,un=Yn+2,pn=304,hn=224,Ue=24576,We=768,Xn=256,_t=24,It=32,Dt=new fn,Be=new WeakMap,we=4,be=8,Ct=16,Pn=32,Et=64,de=128,Pt=256,gn=2800,Oe=[["params",We*Xn,Et|be],["table",Je*16,de|be],["pool",Ve*me,de|we|be],["jobs",Ue*16,de|be],["scratch",Math.max(qe*17**3*8,Ve*512),de|we|be],["vertices",J*pn*_t,de|Pn|we|be],["appearance",J*pn*It,de|Pn|we|be],["quads",J*hn*8,de],["draws",(12*J+102)*8,de|we],["indices",J*hn*6*4,de|Ct|we],["merged",20,de|Pt|be|we],["cellIds",qe*At*4,de],["rings",J*48,de|be],["history",gn*me,de|we|be]],Kn=new Set([5,6,7,8,9,10,12]),Tt=Oe.reduce((n,[,e],s)=>n+(Kn.has(s)?e:0),0),Vt=Oe.reduce((n,[,e])=>n+e,0),Tn=Oe[9][1]+Oe[10][1],He={reclaim:[0,8],compact_glass:[0,3,6,7,8,9,10,14,15],brush:[0,1,2,3,13,4],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])He[n+"_interior"]=He[n+"_flat"]=He[n];const cn=[2197,2926,3269,3485,3701,3917,4133,4349];function Jn(n){const e=n?.backend,s=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&s?.createBuffer&&s.createShaderModule&&s.createComputePipeline&&s.createBindGroup&&s.createCommandEncoder&&s.queue?.writeBuffer&&s.queue.submit)}function $n(n){const e=o=>n.createShaderModule({code:St+`
`+o}),s=e(qt),t=e(`const vertexLimit = ${pn}u;
const quadLimit = ${hn}u;
`+Bt);return Object.keys(He).map(o=>({label:"Clay V2 "+o,layout:"auto",compute:{module:o==="brush"?s:t,entryPoint:o}}))}const Ke=new WeakMap;function Wt(n){if(!Jn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(Be.has(e))return Promise.resolve(!0);if(!Ke.has(e)){const s=Promise.resolve().then(async()=>{if(Be.has(e))return!0;if(!e.createComputePipelineAsync)Zn(e);else{const t=await Promise.all($n(e).map(async o=>[o.compute.entryPoint,await e.createComputePipelineAsync(o)]));Be.has(e)||Be.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>Ke.delete(e));Ke.set(e,s)}return Ke.get(e)}function Zn(n){if(Be.has(n))return Be.get(n);const e=Object.fromEntries($n(n).map(s=>[s.compute.entryPoint,n.createComputePipeline(s)]));return Be.set(n,e),e}function Vn(n,e,s){const t=new Ln,o=new Dn(new Float32Array(18),6),r=new Dn(new Float32Array(24),8),i=new ut(new Uint32Array(3),1),u=new ct(new Uint32Array(5),1),w=[[o,5],[r,6],[i,9],[u,10]];for(const[f,h]of w)n.get(f).buffer=e[h];t.setAttribute("position",new Pe(o,3,0)),t.setAttribute("normal",new Pe(o,3,3)),t.setAttribute("color",new Pe(r,3,0)),t.setAttribute("aRoughMetal",new Pe(r,2,3)),t.setAttribute("aFlatness",new Pe(r,2,5)),t.setIndex(i),t.setIndirect(u,0),t.boundingBox=new ke,t.boundingSphere=new ft,t.userData.hasFacetedVertices=!1;const g=new dt(t,s);return g.name="Clay V2 WebGPU surface",g.visible=g.frustumCulled=!1,g.raycast=()=>{},{mesh:g,release(){for(const[f]of w)n.get(f).buffer={destroy(){}};t.dispose();for(const[f]of w)n.delete?.(f)}}}function Ht({renderer:n,material:e,group:s,baseVoxelSize:t=.006,displayLevel:o,maxPages:r=1/0}={}){if(r!==1/0&&(!Number.isSafeInteger(r)||r<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||o!=null&&(!Number.isInteger(o)||o<-je||o>Le-je))throw new RangeError("Invalid Clay V2 grid");const i=new zt(J,o),u=[],w=new on,g=new on,f=new ot,h=new fn,m=new ke,A=new ke,I=new on;let k=null,z=0,T=0,U=null;f.name="Clay V2",s?.add(f);const D=new wt,E=new Map,N=new Set,q=[],j=[],R=new Set,W=new Set;let b=!1;const x=new Uint32Array(We*64),M=new Float32Array(x.buffer),V=new Int32Array(Ue*4),L=[],F=[],re=[],oe=new fn,Q={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(o??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let X,Y,Qe,ae,ee=!1,K=0,fe=0,_e=0,ye=[],Ie=0,xe=null;function pe(c){return Q.lastRefusal=c,Q.refusals++,!1}function ie(){if(ee||!e||!Jn(n))return!1;if(ae)return X===n.backend.device;X=n.backend.device,Y=gt(X);const c=Y.getStats();if(c.liveBytes+c.retiredBytes+Vt>c.limitBytes)return!1;try{return Qe=Zn(X),bn()?(ae=u[0],!0):!1}catch(a){for(const p of F.splice(0))Y.retire(p);return Q.initializationError=a.message,!1}}let $=!1;function mn(c){if(c.glass)return;for(const d of[9,10]){const[C,G,O]=Oe[d],B="Clay V2 glass"+C[0].toUpperCase()+C.slice(1)+c.suffix,l=Y.allocate({label:B,size:G,usage:O});if(!l)throw new Error("Glass allocation refused");c.owned.push(l),c.buffers[d+5]=l}const a=c.buffers.slice();a[9]=a[14],a[10]=a[15],c.glass=Vn(n.backend,a,e.getGlassVariant());const{mesh:p}=c.glass;p.geometry.setAttribute("aTranslucency",new Pe(p.geometry.attributes.color.data,1,7)),p.geometry.boundingBox=c.mesh.geometry.boundingBox,p.geometry.boundingSphere=c.mesh.geometry.boundingSphere,p.geometry.userData=c.mesh.geometry.userData,ht(p),c.mesh.add(p)}function Ye(c){if(!($===c||typeof e?.getGlassVariant!="function")){$=c;for(const a of u)c&&mn(a),a.glass&&(a.glass.mesh.visible=c)}}function bn(){const c=u.length,a=F.slice(),p=[];try{for(const[C,[G,O,B]]of Oe.entries()){if(c&&!Kn.has(C))continue;const l="Clay V2 "+G+(c?"/"+c:""),S=Y.allocate({label:l,size:O,usage:B});if(!S)throw new Error("Allocation refused");p.push(S),a[C]=S}const d={...Vn(n.backend,a,e),buffers:a,owned:p,suffix:c?"/"+c:"",groups:new Map,previous:[],ringInfo:new Uint32Array(J*12)};return c||F.push(...a),$&&mn(d),f.add(d.mesh),u.push(d),!0}catch(d){for(const C of p)Y.retire(C);return Q.initializationError=d.message,!1}}function yn(c){const{liveBytes:a,retiredBytes:p,limitBytes:d}=Y.getStats(),C=c?u.filter(G=>!G.glass).length:0;return d-a-p-C*Tn}function xn(...c){const a=$||c[0]?.op===0&&c[0].paint>>>30&&e.getGlassVariant,p=Math.floor(yn(a)/(Tt+(a?Tn:0)));if(p<0)return null;i.capacity=J*Math.min(r,u.length+p);const d=i.plan(...c);for(;d&&d.leaves.length>u.length*J;)if(!bn())return i.capacity=u.length*J,i.plan(...c);return d}ie();function Ge(c,a=0,p){const d=fe++*64;return x.set([c,D.entries.size,a,p?.levels??0,p?.owner??0],d),M[d+5]=t,x[d+17]=+(o==null),p&&(M.set([p.brushRadius,p.strength,...p.from,p.blend,...p.delta],d+6),M[d+35]=127/32*H(p.level),x[d+15]=p.paint,x.set([p.carve===2?2:p.op,p.shape,p.mask],d+16),M[d+19]=p.tube,M.set(p.rotation,d+20),M.set(p.scale,d+24),M.set(p.point,d+28),M.set(p.normal,d+32)),d*4}function Xe({x:c,y:a,z:p,slot:d},C=!1,G=0){const O=d|G<<16;V.set([c,a,p,C?~O:O],K++*4)}function tn(c){if(i.commit(c),sn=c.leaves,c.changed){for(const d of c.changed)N.add(E.get(d.key));return}k=null;const a=c.local;z++;for(const d of c.leaves){if(a&&d.owner!==c.edited)continue;const C=E.get(d.key);C&&(C.generation=z)}for(const d of E.values()){if(a&&d.owner!==c.edited||d.generation===z)continue;E.delete(d.key),N.delete(d);const C=d.page.retired??=new Uint32Array(16);C[d.slot>>5]|=1<<(d.slot&31),q.push(d.globalSlot),Q.recycledBlocks++}const p=ae.mesh.geometry.boundingBox.makeEmpty();for(const d of c.leaves){const{x:C,y:G,z:O,pitch:B,coarse:l,fine:S}=d;let y=E.get(d.key);if(!y){const he=new ke,ue=q.pop()??E.size;y={...d,generation:z,globalSlot:ue,page:u[Math.floor(ue/J)],slot:ue%J,box:he},E.set(d.key,y),N.add(y)}if(y.parents===d.parents&&!d.changed&&!N.has(y)&&y.levels===d.levels){p.union(y.box);continue}const v=1<<d.parents.length,_=B*t;y.box.min.set(C*8-v,G*8-v,O*8-v).multiplyScalar(_),y.box.max.set(C*8+8+v,G*8+8+v,O*8+8+v).multiplyScalar(_),p.union(y.box),(d.changed||y.coarse!==l||y.fine!==S||d.parents.length!==y.parents.length||d.parents.some((he,ue)=>he!==y.parents[ue]))&&N.add(y),y.levels=d.levels,y.parents=d.parents;const{ringInfo:P}=y.page,ne=J*4+y.slot*8;d.parents.some((he,ue)=>P[ne+ue]!==he>>>0)&&(P.set(d.parents,ne),y.page.parentLo=Math.min(y.page.parentLo??J,y.slot),y.page.parentHi=Math.max(y.page.parentHi??0,y.slot+1)),y.coarse=l,y.fine=S;const te=d.level|d.parents.length<<9,ce=d.owner<<8|d.levels,le=4*y.slot;(P[le]!==l||P[le+1]!==S||P[le+2]!==te||P[le+3]!==ce)&&(P.set([l,S,te,ce],le),y.page.ringLo=Math.min(y.page.ringLo??J,y.slot),y.page.ringHi=Math.max(y.page.ringHi??0,y.slot+1))}for(const{mesh:d}of u)d.geometry.boundingBox.copy(p),p.getBoundingSphere(d.geometry.boundingSphere),d.geometry.userData.hasFacetedVertices=ae.mesh.geometry.userData.hasFacetedVertices;Q.displayVoxelSize=H(Math.max(0,c.rings.findLastIndex(d=>d)))*t}let sn=[],De=0,Z=null;const ve=[],Ce=[],rn=Array.from({length:gn},(c,a)=>a);function wn(){const{domains:c,nextOwner:a,sequence:p,eye:d,rings:C,interior:G,coarsened:O,paged:B}=i;return{hasGlass:$,domains:c,nextOwner:a,sequence:p,eye:d,rings:C,interior:G,coarsened:O,paged:B,leaves:sn,bricks:Array.from(D.entries.values(),l=>({...l})),bounds:m.clone(),faceted:ae.mesh.geometry.userData.hasFacetedVertices,pitch:Q.authoredVoxelSize}}function Se(c){for(const a of c.slots.values())rn.push(a)}function kn(){De++}function Mn(){return!De||--De||!Z?!1:(Z.overflow||ve.push(Z),Z=null,!0)}function jn(c){if(Z?.overflow)return!0;const a=new Set(c.flatMap(d=>d.bricks));let p=Z?.slots.size??0;for(const d of a)Z?.slots.has(d.slot)||p++;if(!Z){for(const d of Ce.splice(0))Se(d);ve.length>=32&&Se(ve.shift()),Z={state:wn(),slots:new Map}}if(p>gn){for(const d of ve.splice(0))Se(d);return Se(Z),Z.slots.clear(),Z.overflow=!0,!0}for(;rn.length<p-Z.slots.size;)Se(ve.shift());return!0}function zn(c){const a=R.has(c);if(R.add(c),Z.overflow||Z.slots.has(c))return 0;const p=rn.pop();return Z.slots.set(c,p),a||W.has(p)?(W.add(p),p+1):(j.push(c,p),0)}function Sn(c,a){if(De||!c.length)return!1;(L.length||N.size)&&Bn();const p=c.pop(),{bricks:d,bounds:C,faceted:G,pitch:O,hasGlass:B,...l}=p.state;p.state=wn();const S=X.createCommandEncoder();for(const[y,v]of p.slots){const _=y*me,P=v*me;S.copyBufferToBuffer(F[2],_,F[4],0,me),S.copyBufferToBuffer(F[13],P,F[2],_,me),S.copyBufferToBuffer(F[4],0,F[13],P,me)}X.queue.submit([S.finish()]),a.push(p),Ye(B),D.restore(d),m.copy(C),Q.authoredVoxelSize=O,ae.mesh.geometry.userData.hasFacetedVertices=G,i.clear();for(const[y,v]of l.domains)for(const _ of v.roots.keys())i.rootOwners.has(_)||i.rootOwners.set(_,new Set),i.rootOwners.get(_).add(y);tn(l);for(const y of E.values())N.add(y);if(!E.size){ye=[];for(const y of u)y.previous=[],y.mesh.visible=!1,X.queue.writeBuffer(y.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function et(c){const a=!De;a&&kn();try{return nt(c)}finally{a&&Mn()}}function nt(c){if(!ie())return pe("unavailable");const a=xt(c,t);if(!a)return pe("invalid segment");if(a.carve&&!E.size)return!1;if(a.op>=3){if(a.op===3&&!a.mask)return!1;const B=new Map;for(const v of D.entries.values()){if(v.buried)continue;const{x:_,y:P,z:ne,level:te,owner:ce}=v,le=8*H(te),he=[_*le,P*le,ne*le];if(!ze(a,he,he.map(Ne=>Ne+le),a.radius))continue;const ue=ce*8+te;B.has(ue)||B.set(ue,{owner:ce,level:te,bricks:[]}),B.get(ue).bricks.push(v)}const l=[...B.values()],S=l.reduce((v,_)=>v+_.bricks.length,0);if(!S)return!1;if(K+S+2*E.size>Ue||fe+l.length+Math.ceil(E.size/qe)+un*u.length-1>We)return pe("command capacity");if(a.op===3&&(a.mask&a.paint)>>>30&&e.getGlassVariant&&yn(!0)<0)return pe("display capacity");if(!jn(l))return!1;xe??=Ie;for(const{owner:v,level:_,bricks:P}of l){const ne=K;for(const ce of P)Xe(ce,!1,zn(ce.slot));const te=i.domains.get(v).levels&(2<<_)-1;L.push(["brush",Ge(ne,_,{...a,owner:v,levels:te}),8,P.length])}if(a.op===7&&L.push(v=>{for(const{bricks:_}of l)for(const{slot:P}of _)v.copyBufferToBuffer(F[4],P*512,F[2],P*me,512)}),a.op===3&&(a.mask&a.paint)>>>30&&Ye(!0),a.op===3&&a.mask&3<<28&&(a.paint>>>28&3)===2)for(const v of u)v.mesh.geometry.userData.hasFacetedVertices=!0;if(a.op===4||a.op===6){const v=H(a.level)*t*1.5;m.expandByScalar(v).intersect(ae.mesh.geometry.boundingBox)}const y=new Map;for(const{owner:v,level:_}of l)y.set(v,Math.max(y.get(v)??0,H(_)));if(a.op!==3){const v=new Map(i.domains);for(const _ of y.keys()){const P=v.get(_);P.singleAdd&&v.set(_,{...P,singleAdd:null})}i.domains=v}for(const v of E.values()){const _=y.get(v.owner);if(!_)continue;const P=8*v.pitch,ne=(2<<v.parents.length)*v.pitch+_,te=[v.x*P-ne,v.y*P-ne,v.z*P-ne];ze(a,te,te.map(ce=>ce+P+2*ne),a.radius)&&N.add(v)}return!0}const p=D.plan(a,B=>i.occupied(B,a));if(p?.length===0)return!1;if(!p)return pe("authored capacity");const d=xn(a,U,p[0]?.bricks);if(!d)return pe("display capacity");const C=new Set;for(const B of p)B.level>a.level&&(B.bricks=B.bricks.filter(l=>d.joined.has(l.owner)?(On(a,l)&&C.add(l),!0):!1));if(d.joined.size>1){const B=new Map;for(const l of D.entries.values()){if(l.buried||C.has(l)||!d.joined.has(l.owner))continue;const S=l.level,y=a.levels&~i.domains.get(l.owner).levels&(1<<S)-1;if(!y)continue;const v=S<<8|y;B.has(v)||B.set(v,{level:S,parents:y,bricks:[]}),B.get(v).bricks.push(l)}p.unshift(...[...B.values()].sort((l,S)=>l.level-S.level))}const G=d.leaves.length,O=p.reduce((B,l)=>B+l.bricks.length,0);if(K+O+2*G>Ue||fe+p.length+Math.ceil(G/qe)+un*u.length-1>We)return pe("command capacity");if(!O||!jn(p))return!1;if(d.joined.size>1){for(const B of D.entries.values())d.joined.has(B.owner)&&D.setOwner(B,a.owner);for(let B=4;B<fe*64;B+=64)d.joined.has(x[B])&&(x[B]=a.owner);_e=0}xe??=Ie;for(const{level:B,bricks:l,parents:S}of p){if(!l.length)continue;const y=K;for(const _ of l){const P=_.slot===void 0;P&&(D.insert(_),D.setOwner(_,a.owner)),_.buried=C.has(_),Xe(_,P||_.buried,zn(_.slot))}const v=S?{...a,carve:2,levels:S}:a;L.push(["brush",Ge(y,B,v),8,l.length])}return a.op===0&&a.paint>>>30&&Ye(!0),Q.authoredVoxelSize=H(a.level)*t,(a.paint>>>28&3)===2&&(ae.mesh.geometry.userData.hasFacetedVertices=!0),tn(d),E.size?a.carve?m.intersect(ae.mesh.geometry.boundingBox):(A.makeEmpty().expandByPoint(I.fromArray(a.from)).expandByPoint(I.fromArray(a.to)).expandByScalar(a.radius+1.5*H(a.level)),A.min.multiplyScalar(t),A.max.multiplyScalar(t),m.union(A)):m.makeEmpty(),!0}function tt(c,a){f.updateWorldMatrix(!0,!0,!0),Q.visibilityFallback=null;const p=c?.cameras?.[0]??c;h.equals(f.matrixWorld)?T&&T--:(h.copy(f.matrixWorld),T=12),U=null;const d=!T&&o==null;if(p?.matrixWorld&&d){c.cameras?.length||p.updateWorldMatrix?.(!0,!1),w.setFromMatrixPosition(p.matrixWorld);const S=c.cameras?.[1]?.matrixWorld;if(S&&w.lerp(g.setFromMatrixPosition(S),.5),f.worldToLocal(w).divideScalar(t),Number.isFinite(w.lengthSq())&&f.matrixWorld.determinant()!==0){U={pos:w.toArray()};const y=!a&&xn(null,U);y&&K+2*y.leaves.length<=Ue&&fe+Math.ceil(y.leaves.length/qe)+un*u.length-1<=We&&tn(y)}}const C=k??=[...E.values()];if(!c)return C;function G(S){return Q.visibilityFallback=S,C}const O=c.isArrayCamera||c.cameras?.length>0,B=O?c.cameras:[c];if(!B?.length)return G("waiting for eyes");for(let S=0;S<B.length;S++){const y=B[S];O||y.updateWorldMatrix?.(!0,!1);const v=y?.projectionMatrix,_=y?.matrixWorldInverse,P=y?.coordinateSystem??c.coordinateSystem??In;if(!v?.isMatrix4||!_?.isMatrix4||v.equals(Dt)||P!==In&&P!==at)return G("invalid eye");oe.multiplyMatrices(v,_).multiply(f.matrixWorld);const ne=oe.determinant();if(!Number.isFinite(ne)||ne===0)return G("invalid transform");const te=re[S]??=new lt;if(te.setFromProjectionMatrix(oe,P,y.reversedDepth??c.reversedDepth),te.planes.some(ce=>!Number.isFinite(ce.constant+ce.normal.lengthSq())))return G("invalid frustum")}if(a&&O&&i.domains.size===1)return C;const l=C.filter(S=>B.some((y,v)=>re[v].intersectsBox(S.box)));if(a&&O&&l.length&&l.length<C.length){const S=new Set(l.map(y=>y.owner));return C.filter(y=>S.has(y.owner))}return O&&!l.length?G("stereo all-miss"):l}function qn(c,a,p,d,C,{buffers:G,groups:O}=ae){const B=Qe[a];let l=O.get(B);l||O.set(B,l=new Map),l.has(p)||l.set(p,X.createBindGroup({layout:B.getBindGroupLayout(0),entries:He[a].map(S=>({binding:S,resource:S===0?{buffer:G[0],offset:p,size:Xn}:{buffer:G[S]}}))})),c.setPipeline(B),c.setBindGroup(0,l.get(p)),d&&c.dispatchWorkgroups(d,C,1)}function it(){if(!ie())return!1;if(b)return!0;const c=X.createCommandEncoder(),a=c.beginComputePass();X.queue.writeBuffer(F[0],0,new Uint32Array(2)),E.size||X.queue.writeBuffer(F[10],0,new Uint32Array([0,1,0,0,0]));for(const p of["brush","resample_interior","dual_interior","edges_interior","compact"])qn(a,p,0,p==="brush"?1:0,1);return a.end(),X.queue.submit([c.finish()]),b=!0,!0}function Bn(c,{strokeActive:a=!1}={}){if(Ie++,!E.size&&!L.length||!ie())return!1;const p=performance.now(),d=tt(c,a);if(!L.length&&!N.size&&ye.length===d.length&&d.every((l,S)=>ye[S]===l))return!1;Q.lastBrushBricks=K,Q.lastDisplayBlocks=N.size;const C=X.queue,G=d===ye;for(const l of u)l.shown=G?l.previous:[],l.pending=[];for(const l of N)l.page.pending.push(l);if(N.clear(),!G)for(const l of d)l.page.shown.push(l);for(const l of u){if(l.retired){const v=Ge(0);x.set(l.retired,v/4+36),L.push(["reclaim",v,J/64,1,l]),l.retired=null}const S=l.shown;if(!l.pending.length&&(G||S.length===l.previous.length&&S.every((v,_)=>v===l.previous[_])))continue;const y=Array.from({length:Yn},()=>[]);for(const v of l.pending){const _=v.parents.length,P=_&&v.parents.findIndex(Boolean)===_-1;y[v.coarse?(P?8:1)+_:0].push(v)}if(l.ringHi){const v=l.ringLo*4;C.writeBuffer(l.buffers[12],v*4,l.ringInfo,v,l.ringHi*4-v),l.ringLo=J,l.ringHi=0}if(l.parentHi){const v=J*4+l.parentLo*8;C.writeBuffer(l.buffers[12],v*4,l.ringInfo,v,(l.parentHi-l.parentLo)*8),l.parentLo=J,l.parentHi=0}for(const[v,_]of y.entries()){if(!_.length)continue;const P=v>8,ne=P?"_flat":v?"":"_interior",te=v-(P?8:1),ce=v?P?2197+cn[te]-cn[te-1]:cn[te]:1728;for(let le=0;le<_.length;le+=qe){const he=Ge(K),ue=Math.min(qe,_.length-le);for(let Ne=le;Ne<le+ue;Ne++)Xe(_[Ne]);L.push(["resample"+ne,he,Math.ceil(ce/64),ue,l],["dual"+ne,he,v?16:12,ue,l],["edges"+ne,he,v?12:8,ue,l])}}if(C.writeBuffer(l.buffers[10],0,new Uint32Array([0,1,0,0,0])),$&&C.writeBuffer(l.buffers[15],0,new Uint32Array([0,1,0,0,0])),S.length){const v=Ge(K);for(const _ of S)Xe(_);L.push([$?"compact_glass":"compact",v,S.length,1,l])}l.previous=S,l.mesh.visible=S.length>0,l.glass&&(l.glass.mesh.visible=$)}if(_e!==D.revision){const{dirtyMin:l,dirtyMax:S}=D;S>l&&C.writeBuffer(F[1],l*4,D.table,l,S-l),D.dirtyMin=D.table.length,D.dirtyMax=0,_e=D.revision}fe&&C.writeBuffer(F[0],0,x,0,fe*64),K&&C.writeBuffer(F[3],0,V,0,K*4);const O=X.createCommandEncoder();if(O.copyBufferToBuffer)for(let l=0;l<j.length;l+=2)O.copyBufferToBuffer(F[2],j[l]*me,F[13],j[l+1]*me,me);let B;for(const l of L)if(typeof l=="function"){if(!O.copyBufferToBuffer)continue;B?.end(),B=null,l(O)}else B??=O.beginComputePass(),qn(B,...l);return B?.end(),C.submit([O.finish()]),xe!==null&&(Q.triggerToSubmitFrames=Ie-xe),xe=null,ye=d,R.clear(),W.clear(),K=fe=j.length=L.length=0,Q.lastComputeCpuMs=performance.now()-p,!0}function An(){Ye(!1);for(const c of[...ve,...Ce])Se(c);Z&&Se(Z),Z=null,sn=[],ve.length=Ce.length=De=0,m.makeEmpty(),D.clear(),k=null,E.clear(),q.length=0,i.clear(),N.clear(),R.clear(),W.clear(),_e=K=fe=j.length=L.length=0,xe=null,ye=[],Q.visibilityFallback=null;for(const c of u){c.retired=new Uint32Array(16).fill(4294967295),c.previous=c.pending=c.shown=[];const{mesh:a}=c;a.visible=!1,a.geometry.boundingBox.makeEmpty(),a.geometry.boundingSphere.makeEmpty(),a.geometry.userData.hasFacetedVertices=!1}}function st(){if(ee||(ee=!0,An(),f.removeFromParent(),!ae))return;const c=X.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const a of u.splice(0)){a.mesh.removeFromParent(),a.glass&&c.then(a.glass.release,a.glass.release),c.then(a.release,a.release);for(const p of a.owned)Y.retire(p,c);a.groups.clear()}F.length=0,ae=null}function _n(){const c=Y?.getStats(),a=t*H(Math.max(0,D.levels.findLastIndex(d=>d))),p=t*H(Math.max(0,D.levels.findIndex(d=>d)));return{...Q,canUndo:!!ve.length,canRedo:!!Ce.length,historyDepth:ve.length,hasGlass:$,tableRevision:D.revision,displayPages:u.length,displayCapacity:u.length*J,...D.getStats(),voxelSize:p,minVoxelSize:a,chunks:D.entries.size,meshChunks:E.size,triangles:E.size?null:0,meshBackend:"gpu",activeBricks:D.entries.size,displayBlocks:E.size,interiorBlocks:i.interior,coarsenedRequests:i.coarsened,pagedBlocks:i.paged,displayRings:i.rings.slice(),ringBias:0,pendingDisplayBlocks:N.size,visibleBlocks:ye.length,gpuPeakBytes:c?.peakBytes??0,gpuLiveBytes:c?.liveBytes??0,gpuRetiredBytes:c?.retiredBytes??0,ready:!!ae&&!ee}}function rt(c=new ke){return c.copy(m)}return{beginStroke:kn,endStroke:Mn,undo:()=>Sn(ve,Ce),redo:()=>Sn(Ce,ve),applyStrokeSegment:et,warmupGpu:it,flushCompute:Bn,getBounds:rt,getMeshGroup:()=>f,clear:An,dispose:st,getStats:_n,getTelemetry:_n}}function Qt(n,e){const s=new ke,t=new Ln;t.boundingBox=new ke;const o={visible:!0,geometry:t},r=new Map,i=new Map([["v2",o]]);function u(g=new ke){return pt(n,g),e.v2Engine?g.union(e.v2Engine.getBounds(s)):g}function w(){const g=n.getStats(),f=e.v2Engine?.getStats();if(!f)return g;const h={canUndo:f.canUndo,canRedo:f.canRedo};return f.meshChunks?{...g,...h,chunks:g.chunks+f.chunks,meshChunks:g.meshChunks+f.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:g.chunks?Math.max(g.voxelSize,f.voxelSize):f.voxelSize,minVoxelSize:g.chunks?Math.min(g.minVoxelSize,f.minVoxelSize):f.minVoxelSize}:{...g,...h}}return new Proxy(n,{set:(g,f,h)=>Reflect.set(g,f,h),get(g,f){if(f==="getStats")return w;if(f==="getBounds")return u;if((f==="meshBackend"||f==="chunkMeshes"||f==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(s).isEmpty())return f==="meshBackend"?"v2":f==="hasInstalledSurface"?!0:(g.meshBackend==="cpu"?t.boundingBox.copy(s):u(t.boundingBox),g.chunkMeshes.size?new Map(g.chunkMeshes).set("v2",o):i);const h=g[f];return typeof h!="function"?h:(r.has(h)||r.set(h,h.bind(g)),r.get(h))}})}export{It as APPEARANCE_BYTES,Vt as ARENA_BYTES,wt as AuthoredPool,Cn as LIMIT_BYTES,J as PAGE_BLOCKS,Tt as PAGE_BYTES,hn as SLOT_QUADS,pn as SLOT_VERTICES,vt as V2Allocator,_t as VERTEX_BYTES,bt as brushLevel,Ht as createClayV2Engine,Qt as createV2LayerView,Jn as isWebGPUReady,Wt as prewarmClayV2Pipelines};
