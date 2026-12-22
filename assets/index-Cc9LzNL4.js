import{G as st,e as ln,g as xe,B as Ln,V as tn,W as An,d_ as rt,dt as ot,a3 as _n,a as at,e4 as lt,a4 as Ee,a1 as ut,d as ct}from"./OrbitControls-D6f_Si5i.js";import{v as ft}from"./main-Bs4-zmWB.js";import{ak as dt}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const In=224*1024*1024,sn=new WeakMap;function pt(n){return sn.has(n)||sn.set(n,new ht(n)),sn.get(n)}class ht{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:s}=e,t=this.#e+this.#n+s;if(!Number.isSafeInteger(s)||s<=0||s%4||t>In)return null;let r;try{r=this.device.createBuffer(e)}catch{return null}return r?(this.#t.set(r,s),this.#e+=s,this.#i=Math.max(t,this.#i),r):null}retire(e,s){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const r=()=>{e.destroy(),this.#n-=t};if(!s)r();else return s.then(r,r)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:In}}}const Pe=16e3,fe=656*4,Je=32768,we=4,Fe=7,gt=127/32,W=n=>16/(1<<n);function vt(n,e,s=0,t=1){const r=Number.isFinite(t)&&t>1?Math.min(4,t):1,o=n/r;let i=o>=96*e?-4:o>=48*e?-3:o>=24*e?-2:o>=12*e?-1:3;if(r>1)for(;i>-we&&e*W(i+we)<n/26;)i--;return Math.max(-we,Math.min(s,i)||0)}function ae(n,e,s,t=0){return n+32768+65536*(e+32768+65536*(s+32768+65536*t))}const Le=n=>Math.max(0,Math.min(1,n)),Te=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function bt(n){const e=n.color??[123,196,247],s=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(s[0],s[1],s[2])<=1&&typeof e!="number"?255:1,r=f=>Math.round(Le(s[f]*t/255)*255),o=Le(n.translucency??(n.glass===!0?1:0)),i=o>0?Math.max(1,Math.round(3*o)):0;return(r(0)|r(1)<<8|r(2)<<16|Math.round(3*Le(n.roughness??.65))<<24|Math.round(3*Le(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|i<<30)>>>0||1}function mt(n,e){if(!n)return null;const s=Te(n.from??n.to).map(q=>q/e),t=Te(n.to??n.from).map(q=>q/e),r=n.radius/e,o=n.detailLevel??0;if(!Number.isInteger(o)||o<-we||o>3)return null;const i=we+vt(n.radius,e,o,n.detailDensity),f=Le(n.strength??1),v=Le(n.blend??0)*r;if(![...s,...t,r,f,v].every(Number.isFinite)||!(r>0&&f>0)||!Number.isInteger(i)||i<0||i>Fe)return null;const p=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),a=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),g=Te(n.shapeScale??[1,1,1]),y=n.torusTubeRatio??.35,O=n.quaternion??[0,0,0,1],F=[...Te(O),O.w??O[3]],w=Math.hypot(...F),k=Te(n.plane?.point??(p===6?null:[0,0,0])).map(q=>q/e),z=Te(n.plane?.normal??(p===6?null:[0,1,0])),B=Math.hypot(...z);if(p<0||p===2||a<0||!g.every(q=>Number.isFinite(q)&&q>0)||!Number.isFinite(y)||y<=.05||y>.95||![w,B,...k].every(Number.isFinite)||!w||!B)return null;const T=n.channels??{},R=["color","roughness","metallic","flatness","glass"].reduce((q,G,S)=>T[G]??S!==4?q|[16777215,3<<24,3<<26,3<<28,3<<30][S]:q,0),E=r*Math.max(1,...g)*(a===1?Math.sqrt(3):a===2||a===3?Math.SQRT2:1),D=t.map((q,G)=>q-s[G]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:p,shape:a,scale:g,tube:y,mask:R,point:k,normal:z.map(q=>q/B),rotation:F.map(q=>q/w),complex:a!==0||g.some(q=>q!==1),from:s,to:t,delta:D,radius:E,brushRadius:r,level:i,strength:f,blend:v,carve:n.op==="carve",paint:bt(n)}}function ke({from:n,delta:e},s,t,r){const o=[0,1];for(let i=0;i<3;i++){if(!e[i])continue;const f=(s[i]-n[i])/e[i],v=(t[i]-n[i])/e[i];f>0&&f<1&&o.push(f),v>0&&v<1&&o.push(v)}o.length>2&&o.sort((i,f)=>i-f);for(let i=1;i<o.length;i++){const f=(o[i-1]+o[i])/2;let v=0,p=0,a=0;for(let y=0;y<3;y++){const O=n[y]+f*e[y];if(O>=s[y]&&O<=t[y])continue;const F=n[y]-(O<s[y]?s[y]:t[y]);v+=e[y]**2,p+=e[y]*F,a+=F*F}const g=v?Math.max(o[i-1],Math.min(o[i],-p/v)):0;if((v*g+2*p)*g+a<=r*r)return!0}return!1}function $e(n,e,s,t=0,r=0){const o=n.radius+r,i=[],f=[];let v=1;for(let a=0;a<3;a++)if(i[a]=Math.floor((Math.min(n.from[a],n.to[a])-o-t)/e),f[a]=Math.floor((Math.max(n.from[a],n.to[a])+o+t)/e),v*=f[a]-i[a]+1,i[a]<-32768||f[a]>32767||v>Pe*8)return null;const p=[];for(let a=i[2];a<=f[2];a++)for(let g=i[1];g<=f[1];g++)for(let y=i[0];y<=f[0];y++){const O=[y*e-t,g*e-t,a*e-t],F=[O[0]+e+2*t,O[1]+e+2*t,O[2]+e+2*t];ke(n,O,F,o)&&p.push({x:y,y:g,z:a,level:s,key:ae(y,g,a,s)})}return p}function Pn(n,e,s=0){if(n.complex)return!1;const t=W(n.level),r=8*W(e.level),o=n.radius-t/32,i=n.carve?o-Math.sqrt(3)*t:Math.sqrt(Math.max(0,o*o-.75*t*t));return On(n,e,r,i-s)}function Fn(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||On(n,e,8*W(e.level),n.radius))}function On(n,e,s,t){if(t<=s/2)return!1;const[r,o,i]=n.delta,f=r*r+o*o+i*i||1;for(let v=0;v<8;v++){const p=(e.x+(v&1))*s-n.from[0],a=(e.y+(v>>1&1))*s-n.from[1],g=(e.z+(v>>2))*s-n.from[2],y=Math.max(0,Math.min(1,(p*r+a*o+g*i)/f));if((p-y*r)**2+(a-y*o)**2+(g-y*i)**2>=t*t)return!1}return!0}class yt{table=new Int32Array(Je*4);entries=new Map;levels=new Uint32Array(Fe+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const s=new Set;for(const t of e){s.add(t.slot);const r={...t};this.insert(r),this.setOwner(r,t.owner)}for(let t=Pe-1;t>=0;t--)s.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e,s){const t=[];let r=0;for(let o=e.level;o<=Fe;o++){if(o>e.level&&!this.levels[o])continue;const i=8*W(o),f=gt*W(o)+e.blend,v=e.delta.reduce((g,y)=>g*(1+(Math.abs(y)+2*(e.radius+f))/i),1);let p;if(o>e.level&&v>this.entries.size){p=[];for(const g of this.entries.values()){if(g.level!==o||g.buried)continue;const y=[g.x*i,g.y*i,g.z*i];ke(e,y,y.map(O=>O+i),e.radius+f)&&p.push(g)}}else if(p=$e(e,i,o,0,f),!p)return null;const a=[];for(const g of p){if(e.carve&&s&&!s(g))continue;const y=this.entries.get(g.key);if(!(y?.buried&&o>e.level)){if(y)a.push(y);else if(o===e.level){if(e.carve&&this.entries.size===Pe)continue;a.push(g),r++}}}a.length&&t.push({level:o,bricks:a})}return this.entries.size+r<=Pe?t:null}insert(e){const{x:s,y:t,z:r,level:o}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[o]++;let i=(Math.imul(s,73856093)^Math.imul(t,19349663)^Math.imul(r,83492791)^Math.imul(o,2654435761))&Je-1;for(;this.table[i*4+3];)i=i+1&Je-1;e.hash=i*4,this.markHash(e.hash),this.table.set([s,t,r,o<<28|e.slot+1],e.hash)}setOwner(e,s){this.revision++,e.owner=s,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|s<<14|e.slot+1}}const ie=Object.freeze({solid:!0}),pn=Object.freeze({}),Oe=n=>8*W(n),Ge=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),un=[1,3,9].map(n=>{let e=0;for(let s=0;s<27;s++)Math.floor(s/n)%3===0&&(e|=1<<s);return e});un.push(...un.map((n,e)=>n<<[2,6,18][e]));function Ae(n,e,s=0,t){const r=W(n.level),o=Oe(e.level),i=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,f=s+(!i&&(n.carve||n.blend)?r:r/32),v=i?n.blend:.5*n.blend+(n.blend||n.carve?.5*r:0);if(!n.delta[1]&&!n.delta[2]){const[a,g,y]=n.from,O=a+n.delta[0],F=Math.max(0,e.x*o-f-(t?.[0]??0)-Math.max(a,O),Math.min(a,O)-((e.x+1)*o+f+(t?.[3]??0))),w=Math.max(0,e.y*o-f-(t?.[1]??0)-g,g-((e.y+1)*o+f+(t?.[4]??0))),k=Math.max(0,e.z*o-f-(t?.[2]??0)-y,y-((e.z+1)*o+f+(t?.[5]??0)));return F*F+w*w+k*k<=(n.radius+v)**2}if(t){const a=[e.x,e.y,e.z];return ke(n,a.map((g,y)=>g*o-f-t[y]),a.map((g,y)=>(g+1)*o+f+t[y+3]),n.radius+v)}const p=[e.x*o-f,e.y*o-f,e.z*o-f];return ke(n,p,p.map(a=>a+o+2*f),n.radius+v)}function Rn(n){if(n===ie)return 1;if(!n?.children)return 0;let e=0;for(const s of n.children)e+=Rn(s);return e}function Dn(n){const{node:e}=n;if(e===ie||e===pn)return 255;let s=0;for(let t=0;t<8;t++)(e.children?e.children[t]:_e(e,Ge(n,t),t))&&(s|=1<<t);return s}function _e(n,e,s){if(n?.children)return n.children[s];if(!n?.add)return n;if(Ae(n.add,e))return Pn(n.add,e)?ie:n}function Gn(n,e){if(e.complex)return!1;const s=e.radius-n.radius-(n.blend?.5*W(n.level):0);return s<0?!1:n.from.every((t,r)=>t===e.from[r]&&n.to[r]===e.to[r])?!0:s>.001&&ke(e,n.from,n.from,s-.001)&&ke(e,n.to,n.to,s-.001)}function Vn(n,e){return e.carve&&n.level===e.level&&Gn(n,e)}function Nn(n,e,s,t){if(!n&&s.carve||n===ie&&!s.carve||!Ae(s,e))return n;if(Pn(s,e))return s.carve?void 0:ie;const r=n?.add;if(!(r&&Vn(r,s))){if(e.level<t||n?.children){const o=[];for(let i=0;i<8;i++){const f=Ge(e,i);o.push(Nn(_e(n,f,i),f,s,t))}return o.every(i=>!i)?void 0:o.every(i=>i===ie)?ie:{children:o}}return n?pn:{add:s}}}function rn(n,e){const{x:s,y:t,z:r,level:o}=n,i=Oe(o),f=Math.max(0,Math.abs(e[0]-(s+.5)*i)-.5*i),v=Math.max(0,Math.abs(e[1]-(t+.5)*i)-.5*i),p=Math.max(0,Math.abs(e[2]-(r+.5)*i)-.5*i),a=Math.sqrt(f*f+v*v+p*p);let g=n.residentTarget;for(;g>0&&a>380*W(g);)g--;for(;g<n.authoredLevel&&a<240*W(g+1);)g++;return g}function hn(n,{x:e,y:s,z:t,level:r}){let o=n.get(ae(e>>r,s>>r,t>>r))?.node;for(let i=1;i<=r&&o;i++){const f={x:e>>r-i,y:s>>r-i,z:t>>r-i,level:i};o=_e(o,f,f.x&1|(f.y&1)<<1|(f.z&1)<<2)}return o}function xt(n,e,s,t){const r=new Map;function o(w,k,z,B){const T=ae(w,k,z,B);if(r.has(T))return;const R=hn(s,{x:w,y:k,z,level:B});!R||R===ie||r.set(T,{x:w,y:k,z,level:B,node:R})}for(const{x:w,y:k,z,level:B,residentTarget:T}of n.values())for(let R=T-1;R>=0;R--){const E=B-R;o(w>>E,k>>E,z>>E,R)}const i=(w,k,z,B)=>r.has(ae(w,k,z,B));function f(w,k,z,B,T,R,E){const D=r.get(ae(B,T,R,E)),{node:q}=D;if(!q||q===ie)return!1;for(let G=0;G<8;G++)if(!(B!==w&&(G&1)!==+(B<w)||T!==k&&(G>>1&1)!==+(T<k)||R!==z&&G>>2!==+(R<z))&&(q.children?q.children[G]:_e(q,Ge(D,G),G)))return!0;return!1}const v=new Set,p=new Set;function a({x:w,y:k,z,level:B},T){const R=ae(w,k,z,B);for(let E=-1;E<=1;E++)for(let D=-1;D<=1;D++)for(let q=-1;q<=1;q++)T.add(R+q+65536*D+4294967296*E)}if(t){for(const[w,k]of r){const z=t.nodes.get(w);z?z.node!==k.node&&Dn(z)!==Dn(k)&&a(k,p):a(k,v)}for(const[w,k]of t.nodes)r.has(w)||a(k,v)}function g(w,k,z,B,T){if(!t?.maskCache.has(w)||p.has(w))return!1;if(v.size){for(let R=0;R<=T;R++)if(v.has(ae(k>>R,z>>R,B>>R,T-R)))return!1}return!0}const y=new Map,O=new Map;function F({x:w,y:k,z,level:B}){const T=ae(w,k,z,B);if(g(T,w,k,z,B)){const m=t.maskCache.get(T);return y.set(T,m),m}let R=0,E=0;if(e==null){let m=1;for(let C=z-1;C<=z+1;C++)for(let A=k-1;A<=k+1;A++)for(let L=w-1;L<=w+1;L++,m<<=1)B&&!i(L>>1,A>>1,C>>1,B-1)?R|=m:i(L,A,C,B)&&f(w,k,z,L,A,C,B)&&(E|=m)}const D=[];if(R)for(let m=1;m<=B;m++){const C=ae(w>>m,k>>m,z>>m,B-m);if(O.has(C)){D.push(O.get(C));continue}let A=0,L=1;for(let ee=-1;ee<=1;ee++)for(let ge=-1;ge<=1;ge++)for(let H=-1;H<=1;H++,L<<=1)i((w>>m)+H,(k>>m)+ge,(z>>m)+ee,B-m)||(A|=L);O.set(C,A),D.push(A)}for(;D.length;){const m=(1<<D.length)-1;let C=8192;for(const[A,L]of[[w,1],[k,3],[z,9]])(A&m)===0&&(C|=C>>L),(A&m)===m&&(C|=C<<L);if(D.at(-1)&C)break;D.pop()}const q=W(B),G=Array(6).fill(2*q);for(let m=1;m<=D.length;m++){const C=(1<<m)-1;let A=8192;w&C?(w&C)===C&&(A|=A<<1):A|=A>>1,k&C?(k&C)===C&&(A|=A<<3):A|=A>>3,z&C?(z&C)===C&&(A|=A<<9):A|=A>>9,A&=D[m-1];const L=(2<<m)*q;for(let ee=0;ee<6;ee++)A&un[ee]&&(G[ee]=L)}const S={coarse:R,fine:E,parents:D,pads:G};return y.set(T,S),S}return{split:i,masks:F,nodes:r,maskCache:y}}function Qe(n,e){const s=n.delta,t=e.delta,r=n.from.map((w,k)=>w-e.from[k]),o=(w,k)=>w[0]*k[0]+w[1]*k[1]+w[2]*k[2],i=o(s,s),f=o(t,t),v=o(s,t),p=o(s,r),a=o(t,r),g=i*f-v*v,y=n.radius+e.radius+.5*Math.max(n.blend,e.blend),O=(w,k)=>(r[0]+w*s[0]-k*t[0])**2+(r[1]+w*s[1]-k*t[1])**2+(r[2]+w*s[2]-k*t[2])**2<=y*y,F=w=>Math.max(0,Math.min(1,w));if(g>0){const w=(v*a-f*p)/g,k=(i*a-v*p)/g;if(w>=0&&w<=1&&k>=0&&k<=1&&O(w,k))return!0}return O(0,F(a/(f||1)))||O(1,F((a+v)/(f||1)))||O(F(-p/(i||1)),0)||O(F((v-p)/(i||1)),1)}function Un(n,e,s){return!n||n===e?e:e?n===ie||e===ie?ie:!n.children&&!e.children?pn:{children:Array.from({length:8},(r,o)=>{const i=Ge(s,o);return Un(_e(n,i,o),_e(e,i,o),i)})}:n}function Wn(n,e,s){return!n||!Ae(s,e)?!1:n.add?Qe(n.add,s):!n.children||n.children.some((t,r)=>Wn(t,Ge(e,r),s))}function wt(n,e,s){const t=n.singleAdd;if(e.coversFineStroke=!!(t&&t.level>e.level&&!t.complex&&Gn(t,e)),e.coversFineStroke&&n.requests.clear(),t&&e.carve&&(e.coversFineStroke||Vn(t,e)))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const r=e.level,o=W(r),i=s??0,f=s??Math.min(Fe,r+1),v=$e(e,Oe(i),i,o,e.blend+.5*o);if(!v)return!1;for(const p of v){const a=Nn(n.roots.get(p.key)?.node,p,e,f);a?n.roots.set(p.key,{b:p,node:a}):n.roots.delete(p.key)}if(s==null&&r){const p=$e(e,Oe(r),r,o,e.blend+.5*o);if(!p)return!1;for(const a of p)Ae(e,a)&&n.requests.set(a.key,{...a,authoredLevel:r,residentTarget:r,stamp:e.sequence})}if(n.requests.size){const p=new Set(v.map(a=>a.key));for(const[a,g]of n.requests){if(!p.has(ae(g.x>>g.level,g.y>>g.level,g.z>>g.level)))continue;const y=hn(n.roots,g);(!y||y===ie||Fn(e,g))&&n.requests.delete(a)}}return n.levels|=1<<r,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function kt(n,e){const s=Oe(n.level);return((n.x+.5)*s-e[0])**2+((n.y+.5)*s-e[1])**2+((n.z+.5)*s-e[2])**2}class Mt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,s){this.capacity=e,this.fixed=s==null?null:s+we,this.clear()}needsUpdate(e){for(const s of this.domains.values())for(const t of s.requests.values())if(rn(t,e)!==t.residentTarget)return!0;return!1}occupied(e,s){const{x:t,y:r,z:o,level:i}=e;if(this.fixed!=null){const v=this.fixed-i;for(const p of this.domains.values())if(!(p.singleAdd&&!Qe(p.singleAdd,s))){if(v<=0){if(p.roots.has(ae(t>>-v,r>>-v,o>>-v,this.fixed)))return!0}else for(const{b:a}of p.roots.values())if(a.x>>v===t&&a.y>>v===r&&a.z>>v===o)return!0}return!1}const f=this.rootOwners.get(ae(t>>i,r>>i,o>>i));if(f)for(const v of f){const p=this.domains.get(v);if(!(p.singleAdd&&!Qe(p.singleAdd,s))&&hn(p.roots,e))return!0}return!1}plan(e,s,t){const r=s?.pos??this.eye;if(!e){if(this.fixed!=null||!r||this.eye&&Math.abs(r[0]-this.eye[0])<24&&Math.abs(r[1]-this.eye[1])<24&&Math.abs(r[2]-this.eye[2])<24)return;if(!this.paged&&!this.needsUpdate(r)){this.eye=r;return}}const o=new Map(this.domains),i=new Set;let f=this.nextOwner;if(e){for(const S of t??[])S.owner&&i.add(S.owner);const E=$e(e,Oe(0),0,W(e.level),e.blend+.5*W(e.level));if(!E)return null;if(this.fixed!=null)for(const S of o.keys())i.add(S);else for(const S of E)for(const m of this.rootOwners.get(S.key)??[]){if(i.has(m))continue;const C=o.get(m);(C.singleAdd?Qe(C.singleAdd,e):Wn(C.roots.get(S.key).node,S,e))&&i.add(m)}const D=i.size?Math.min(...i):f++,q=o.get(D),G={owner:D,levels:q?.levels??0,roots:new Map(q?.roots),requests:new Map(q?.requests),fresh:!q,singleAdd:i.size===1?q.singleAdd:null};for(const S of i){if(S===D)continue;const m=o.get(S);G.levels|=m.levels;for(const[C,{b:A,node:L}]of m.roots)G.roots.set(C,{b:A,node:Un(G.roots.get(C)?.node,L,A)});for(const[C,A]of m.requests)(G.requests.get(C)?.residentTarget??-1)<A.residentTarget&&G.requests.set(C,A);o.delete(S)}if(e.sequence=this.sequence+1,e.owner=D,!wt(G,e,this.fixed))return null;e.levels=G.levels,o.set(D,G)}let v=!1,p=!1,a=e&&s?.pos&&this.fixed==null?this.strokeView:null;const g=e&&s?.pos&&this.fixed==null&&(!a||r.some((E,D)=>Math.abs(E-a.eye[D])>=24)||e.to.some((E,D)=>Math.abs(E-a.to[D])>=24));if(g&&(a={eye:r,to:e.to}),!e||g)for(const[E,D]of o){let q;for(const[G,S]of D.requests){let m=rn(S,r);e&&(m>=S.residentTarget||S.stamp===e.sequence||Ae(e,S)||(m=Math.max(m,rn(S,e.to)),m>=S.residentTarget))||m!==S.residentTarget&&(!e&&m<S.residentTarget-2&&(m=S.residentTarget-2,p=!0),v=!0,q??=new Map(D.requests),q.set(G,{...S,residentTarget:m}))}q&&o.set(E,{...D,requests:q})}const y=[...o.values()],O=e?.to??r;let F,w,k=0,z=0;const B=this.capacity;let T=B;for(let E=0;;E++){F=[],w=0;for(const{owner:S,levels:m,requests:C,roots:A}of y){const L=o.get(S),ee=!k&&this.cuts.get(L);if(ee){w+=ee.interior;for(const U of ee.leaves)F.push(U);continue}const ge=F.length,H=w,{split:Q,masks:le,nodes:We,maskCache:ne}=xt(C,this.fixed,A,this.cuts.get(this.domains.get(S))),Me=(U,$)=>{if(!$)return;const{x:je,y:ve,z:ze,level:de}=U;if(Q(je,ve,ze,de))for(let te=0;te<8;te++){const pe=Ge(U,te);Me(pe,_e($,pe,te))}else if($===ie)w++;else{$.children&&(w+=Rn($));const te=W(de),pe=le(U);F.push({...U,key:S+"/"+ae(je,ve,ze,de),pitch:te,owner:S,levels:m,...pe,changed:!!(e&&S===e.owner&&Ae(e,U,W(e.level),pe.pads))})}};for(const{b:U,node:$}of A.values())Me(U,$);!k&&F.length<=B&&this.cuts.set(L,{nodes:We,maskCache:ne,interior:w-H,leaves:F.slice(ge).map(U=>U.changed?{...U,changed:!1}:U)})}if(this.fixed!=null){if(F.length>this.capacity)return null;break}if(F.length<=T||E>=2&&F.length<=B)break;if(E===3){if(F.length>B)return null;break}if(T=Math.floor(B*.8),!k)for(const[S,m]of y.entries())y[S]={...m,requests:new Map(m.requests)},o.set(m.owner,y[S]);const D=[];for(const{requests:S}of y)for(const m of S.values())!m.residentTarget||e&&(m.stamp===e.sequence||Ae(e,m))||D.push({requests:S,b:m,dist:kt(m,O)});if(!D.length){if(F.length<=B)break;return null}D.sort((S,m)=>m.dist-S.dist);const q=Math.max(Math.ceil(D.length/4),Math.ceil((F.length-T)*1.5)),G=E===2?D.length:Math.min(D.length,q);for(let S=0;S<G;S++){const{requests:m,b:C}=D[S];m.set(C.key,{...C,residentTarget:E===2?0:C.residentTarget-1})}k+=G}const R=Array(Fe+1).fill(0);for(const E of F)R[E.level]++;return{domains:o,joined:i,edited:e?.owner,nextOwner:f,sequence:e?.sequence??this.sequence,leaves:F,strokeView:a,local:e&&!k&&!v&&i.size<=1,eye:p?null:k||!e?r:this.coarsened?this.eye:null,rings:R,interior:w,coarsened:this.coarsened+k,paged:z}}commit({leaves:e,joined:s,edited:t,local:r,...o}){if(t&&this.fixed==null){for(const i of s)for(const f of this.domains.get(i).roots.keys()){const v=this.rootOwners.get(f);v.delete(i),v.size||this.rootOwners.delete(f)}for(const i of o.domains.get(t).roots.keys())this.rootOwners.has(i)||this.rootOwners.set(i,new Set),this.rootOwners.get(i).add(t)}Object.assign(this,o)}}const jt=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,zt=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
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

fn sampleGrid(id: vec3u, job: vec4i, info: vec4u, d: u32, side: u32) {
  let local = xyz(id.x-offsets[d],side) - vec3i(2);
  let p = ((job.xyz*8) >> vec3u(d)) + local;
  let pitch = 16.0 / f32(1u << ((info.z & 255u)-d));
  let sample = field(vec3f(p) * pitch, info.w & 255u, info.w >> 8u, pitch);
  let index = id.y * 4913u + id.x;
  // Keep the isovalue fixed across seams and edits, even when a distant
  // stroke introduces a new authored level in the same domain.
  scratch[index] = Sample(min(sample.d + bias, pitch * 127.0 / 32.0), sample.paint);
  if (id.x == 0u) {
    atomicStore(&counts[job.w].vertices, 0u);
    atomicStore(&counts[job.w].quads, 0u);
  }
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
  writePaint(index, paint, translucency);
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
  cellIds[cell] = vertexLimit;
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
  cellIds[cell] = vertexLimit;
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
  let count = min(atomicLoad(&counts[slot].quads), quadLimit);
  for (var i = lane; i < count; i += 64u) {
    let packed = quads[slot * quadLimit + i];
    let lo = (packed & vec2u(65535u)) + vec2u(slot * vertexLimit);
    let hi = (packed >> vec2u(16u)) + vec2u(slot * vertexLimit);
    splitTriangle(lo.x, hi.x, lo.y);
    if (packed.y < 0x80000000u) { splitTriangle(lo.x, lo.y, hi.y); }
  }
}
`,X=512,Se=32,St=10**3,Hn=16,on=Hn+1,cn=304,fn=224,Ve=24576,Ne=768,Yn=256,qt=24,At=32,_t=new ln,qe=new WeakMap,ye=4,he=8,It=16,Cn=32,Dt=64,oe=128,Ct=256,dn=2800,Re=[["params",Ne*Yn,Dt|he],["table",Je*16,oe|he],["pool",Pe*fe,oe|ye|he],["jobs",Ve*16,oe|he],["scratch",Math.max(Se*17**3*8,Pe*512),oe|ye|he],["vertices",X*cn*qt,oe|Cn|ye|he],["appearance",X*cn*At,oe|Cn|ye|he],["quads",X*fn*8,oe],["draws",X*8,oe|ye],["indices",X*fn*6*4,oe|It|ye],["merged",20,oe|Ct|he|ye],["cellIds",Se*St*4,oe],["rings",X*48,oe|he],["history",dn*fe,oe|ye|he]],Xn=new Set([5,6,7,8,9,10,12]),Tt=Re.reduce((n,[,e],s)=>n+(Xn.has(s)?e:0),0),Et=Re.reduce((n,[,e])=>n+e,0),Tn=Re[9][1]+Re[10][1],Ue={compact_glass:[0,3,6,7,8,9,10,14,15],brush:[0,1,2,3,13,4],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])Ue[n+"_interior"]=Ue[n+"_flat"]=Ue[n];const an=[2197,2926,3269,3485,3701,3917,4133,4349];function Kn(n){const e=n?.backend,s=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&s?.createBuffer&&s.createShaderModule&&s.createComputePipeline&&s.createBindGroup&&s.createCommandEncoder&&s.queue?.writeBuffer&&s.queue.submit)}function Jn(n){const e=r=>n.createShaderModule({code:jt+`
`+r}),s=e(zt),t=e(`const vertexLimit = ${cn}u;
const quadLimit = ${fn}u;
`+Bt);return Object.keys(Ue).map(r=>({label:"Clay V2 "+r,layout:"auto",compute:{module:r==="brush"?s:t,entryPoint:r}}))}const Ke=new WeakMap;function Nt(n){if(!Kn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(qe.has(e))return Promise.resolve(!0);if(!Ke.has(e)){const s=Promise.resolve().then(async()=>{if(qe.has(e))return!0;if(!e.createComputePipelineAsync)Qn(e);else{const t=await Promise.all(Jn(e).map(async r=>[r.compute.entryPoint,await e.createComputePipelineAsync(r)]));qe.has(e)||qe.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>Ke.delete(e));Ke.set(e,s)}return Ke.get(e)}function Qn(n){if(qe.has(n))return qe.get(n);const e=Object.fromEntries(Jn(n).map(s=>[s.compute.entryPoint,n.createComputePipeline(s)]));return qe.set(n,e),e}function En(n,e,s){const t=new Ln,r=new _n(new Float32Array(18),6),o=new _n(new Float32Array(24),8),i=new at(new Uint32Array(3),1),f=new lt(new Uint32Array(5),1),v=[[r,5],[o,6],[i,9],[f,10]];for(const[a,g]of v)n.get(a).buffer=e[g];t.setAttribute("position",new Ee(r,3,0)),t.setAttribute("normal",new Ee(r,3,3)),t.setAttribute("color",new Ee(o,3,0)),t.setAttribute("aRoughMetal",new Ee(o,2,3)),t.setAttribute("aFlatness",new Ee(o,2,5)),t.setIndex(i),t.setIndirect(f,0),t.boundingBox=new xe,t.boundingSphere=new ut,t.userData.hasFacetedVertices=!1;const p=new ct(t,s);return p.name="Clay V2 WebGPU surface",p.visible=p.frustumCulled=!1,p.raycast=()=>{},{mesh:p,release(){for(const[a]of v)n.get(a).buffer={destroy(){}};t.dispose();for(const[a]of v)n.delete?.(a)}}}function Ut({renderer:n,material:e,group:s,baseVoxelSize:t=.006,displayLevel:r,maxPages:o=1/0}={}){if(o!==1/0&&(!Number.isSafeInteger(o)||o<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||r!=null&&(!Number.isInteger(r)||r<-we||r>Fe-we))throw new RangeError("Invalid Clay V2 grid");const i=new Mt(X,r),f=[],v=new tn,p=new tn,a=new st,g=new ln,y=new xe,O=new xe,F=new tn;let w=0,k=null;a.name="Clay V2",s?.add(a);const z=new yt,B=new Map,T=new Set,R=[],E=[],D=new Set,q=new Set;let G=!1;const S=new Uint32Array(Ne*64),m=new Float32Array(S.buffer),C=new Int32Array(Ve*4),A=[],L=[],ee=[],ge=new ln,H={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(r??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let Q,le,We,ne,Me=!1,U=0,$=0,je=0,ve=[],ze=0,de=null;function te(u){return H.lastRefusal=u,H.refusals++,!1}function pe(){if(Me||!e||!Kn(n))return!1;if(ne)return Q===n.backend.device;Q=n.backend.device,le=pt(Q);const u=le.getStats();if(u.liveBytes+u.retiredBytes+Et>u.limitBytes)return!1;try{return We=Qn(Q),vn()?(ne=f[0],!0):!1}catch(l){for(const h of L.splice(0))le.retire(h);return H.initializationError=l.message,!1}}let be=!1;function gn(u){if(u.glass)return;for(const b of[9,10]){const[x,P,N]=Re[b],c="Clay V2 glass"+x[0].toUpperCase()+x.slice(1)+u.suffix,M=le.allocate({label:c,size:P,usage:N});if(!M)throw new Error("Glass allocation refused");u.owned.push(M),u.buffers[b+5]=M}const l=u.buffers.slice();l[9]=l[14],l[10]=l[15],u.glass=En(n.backend,l,e.getGlassVariant());const{mesh:h}=u.glass;h.geometry.setAttribute("aTranslucency",new Ee(h.geometry.attributes.color.data,1,7)),h.geometry.boundingBox=u.mesh.geometry.boundingBox,h.geometry.boundingSphere=u.mesh.geometry.boundingSphere,h.geometry.userData=u.mesh.geometry.userData,dt(h),u.mesh.add(h)}function He(u){if(!(be===u||typeof e?.getGlassVariant!="function")){be=u;for(const l of f)u&&gn(l),l.glass&&(l.glass.mesh.visible=u)}}function vn(){const u=f.length,l=L.slice(),h=[];try{for(const[x,[P,N,c]]of Re.entries()){if(u&&!Xn.has(x))continue;const M="Clay V2 "+P+(u?"/"+u:""),I=le.allocate({label:M,size:N,usage:c});if(!I)throw new Error("Allocation refused");h.push(I),l[x]=I}const b={...En(n.backend,l,e),buffers:l,owned:h,suffix:u?"/"+u:"",groups:new Map,previous:[],ringInfo:new Uint32Array(X*12)};return u||L.push(...l),be&&gn(b),a.add(b.mesh),f.push(b),!0}catch(b){for(const x of h)le.retire(x);return H.initializationError=b.message,!1}}function bn(u){const{liveBytes:l,retiredBytes:h,limitBytes:b}=le.getStats(),x=u?f.filter(P=>!P.glass).length:0;return b-l-h-x*Tn}function mn(...u){const l=be||u[0]?.op===0&&u[0].paint>>>30&&e.getGlassVariant,h=Math.floor(bn(l)/(Tt+(l?Tn:0)));if(h<0)return null;i.capacity=X*Math.min(o,f.length+h);const b=i.plan(...u);for(;b&&b.leaves.length>f.length*X;)if(!vn())return i.capacity=f.length*X,i.plan(...u);return b}pe();function Ye(u,l=0,h){const b=$++*64;return S.set([u,z.entries.size,l,h?.levels??0,h?.owner??0],b),m[b+5]=t,S[b+17]=Number(Ie&&r==null),h&&(m.set([h.brushRadius,h.strength,...h.from,h.blend,...h.delta],b+6),m[b+35]=127/32*W(h.level),S[b+15]=h.paint,S.set([h.carve===2?2:h.op,h.shape,h.mask],b+16),m[b+19]=h.tube,m.set(h.rotation,b+20),m.set(h.scale,b+24),m.set(h.point,b+28),m.set(h.normal,b+32)),b*4}function Xe({x:u,y:l,z:h,slot:b},x=!1,P=0){const N=b|P<<16;C.set([u,l,h,x?~N:N],U++*4)}function Ze(u){i.commit(u),en=u.leaves;const l=u.local,h=new Set;for(const x of u.leaves)(!l||x.owner===u.edited)&&h.add(x.key);for(const[x,P]of B)l&&P.owner!==u.edited||h.has(x)||(B.delete(x),T.delete(P),R.push(P.globalSlot),H.recycledBlocks++);const b=ne.mesh.geometry.boundingBox.makeEmpty();for(const x of u.leaves){const{x:P,y:N,z:c,pitch:M,coarse:I,fine:j}=x;let d=B.get(x.key);if(!d){const re=new xe,me=R.pop()??B.size;d={...x,globalSlot:me,page:f[Math.floor(me/X)],slot:me%X,box:re},B.set(x.key,d),T.add(d)}if(d.parents===x.parents&&!x.changed&&!T.has(d)&&d.levels===x.levels){b.union(d.box);continue}const _=1<<x.parents.length,V=M*t;d.box.min.set(P*8-_,N*8-_,c*8-_).multiplyScalar(V),d.box.max.set(P*8+8+_,N*8+8+_,c*8+8+_).multiplyScalar(V),b.union(d.box),(x.changed||d.coarse!==I||d.fine!==j||x.parents.length!==d.parents.length||x.parents.some((re,me)=>re!==d.parents[me]))&&T.add(d),d.levels=x.levels,d.parents=x.parents;const{ringInfo:Y}=d.page,Z=X*4+d.slot*8;x.parents.some((re,me)=>Y[Z+me]!==re>>>0)&&(Y.set(x.parents,Z),d.page.parentLo=Math.min(d.page.parentLo??X,d.slot),d.page.parentHi=Math.max(d.page.parentHi??0,d.slot+1)),d.coarse=I,d.fine=j;const J=x.level|x.parents.length<<9,ce=x.owner<<8|x.levels,se=4*d.slot;(Y[se]!==I||Y[se+1]!==j||Y[se+2]!==J||Y[se+3]!==ce)&&(Y.set([I,j,J,ce],se),d.page.ringLo=Math.min(d.page.ringLo??X,d.slot),d.page.ringHi=Math.max(d.page.ringHi??0,d.slot+1))}for(const{mesh:x}of f)x.geometry.boundingBox.copy(b),b.getBoundingSphere(x.geometry.boundingSphere),x.geometry.userData.hasFacetedVertices=ne.mesh.geometry.userData.hasFacetedVertices;H.displayVoxelSize=W(Math.max(0,u.rings.findLastIndex(x=>x)))*t}let Ie=!1,en=[],De=0,K=null;const ue=[],Ce=[],nn=Array.from({length:dn},(u,l)=>l);function yn(){const{domains:u,nextOwner:l,sequence:h,eye:b,rings:x,interior:P,coarsened:N,paged:c}=i;return{hasGlass:be,resolveFaces:Ie,domains:u,nextOwner:l,sequence:h,eye:b,rings:x,interior:P,coarsened:N,paged:c,leaves:en,bricks:Array.from(z.entries.values(),M=>({...M})),bounds:y.clone(),faceted:ne.mesh.geometry.userData.hasFacetedVertices,pitch:H.authoredVoxelSize}}function Be(u){for(const l of u.slots.values())nn.push(l)}function xn(){De++}function wn(){return!De||--De||!K?!1:(K.overflow||ue.push(K),K=null,!0)}function kn(u){if(K?.overflow)return!0;const l=new Set(u.flatMap(b=>b.bricks));let h=K?.slots.size??0;for(const b of l)K?.slots.has(b.slot)||h++;if(!K){for(const b of Ce.splice(0))Be(b);ue.length>=32&&Be(ue.shift()),K={state:yn(),slots:new Map}}if(h>dn){for(const b of ue.splice(0))Be(b);return Be(K),K.slots.clear(),K.overflow=!0,!0}for(;nn.length<h-K.slots.size;)Be(ue.shift());return!0}function Mn(u){const l=D.has(u);if(D.add(u),K.overflow||K.slots.has(u))return 0;const h=nn.pop();return K.slots.set(u,h),l||q.has(h)?(q.add(h),h+1):(E.push(u,h),0)}function jn(u,l){if(De||!u.length)return!1;(A.length||T.size)&&Bn();const h=u.pop(),{bricks:b,bounds:x,faceted:P,pitch:N,hasGlass:c,...M}=h.state;h.state=yn();const I=Q.createCommandEncoder();for(const[j,d]of h.slots){const _=j*fe,V=d*fe;I.copyBufferToBuffer(L[2],_,L[4],0,fe),I.copyBufferToBuffer(L[13],V,L[2],_,fe),I.copyBufferToBuffer(L[4],0,L[13],V,fe)}Q.queue.submit([I.finish()]),l.push(h),He(c),z.restore(b),y.copy(x),H.authoredVoxelSize=N,ne.mesh.geometry.userData.hasFacetedVertices=P,i.clear();for(const[j,d]of M.domains)for(const _ of d.roots.keys())i.rootOwners.has(_)||i.rootOwners.set(_,new Set),i.rootOwners.get(_).add(j);Ie=M.resolveFaces,Ze(M);for(const j of B.values())T.add(j);if(!B.size){ve=[];for(const j of f)j.previous=[],j.mesh.visible=!1,Q.queue.writeBuffer(j.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function $n(u){const l=!De;l&&xn();try{return Zn(u)}finally{l&&wn()}}function Zn(u){if(!pe())return te("unavailable");const l=mt(u,t);if(!l)return te("invalid segment");if(l.carve&&!B.size)return!1;if(l.op>=3){if(l.op===3&&!l.mask)return!1;const c=new Map;for(const d of z.entries.values()){if(d.buried)continue;const{x:_,y:V,z:Y,level:Z,owner:J}=d,ce=8*W(Z),se=[_*ce,V*ce,Y*ce];if(!ke(l,se,se.map(me=>me+ce),l.radius))continue;const re=J*8+Z;c.has(re)||c.set(re,{owner:J,level:Z,bricks:[]}),c.get(re).bricks.push(d)}const M=[...c.values()],I=M.reduce((d,_)=>d+_.bricks.length,0);if(!I)return!1;if(U+I+2*B.size>Ve||$+M.length+Math.ceil(B.size/Se)+on*f.length-1>Ne)return te("command capacity");if(l.op===3&&(l.mask&l.paint)>>>30&&e.getGlassVariant&&bn(!0)<0)return te("display capacity");if(!kn(M))return!1;de??=ze;for(const{owner:d,level:_,bricks:V}of M){const Y=U;for(const J of V)Xe(J,!1,Mn(J.slot));const Z=i.domains.get(d).levels&(2<<_)-1;A.push(["brush",Ye(Y,_,{...l,owner:d,levels:Z}),8,V.length])}if(l.op===7&&A.push(d=>{for(const{bricks:_}of M)for(const{slot:V}of _)d.copyBufferToBuffer(L[4],V*512,L[2],V*fe,512)}),l.op===3&&(l.mask&l.paint)>>>30&&He(!0),l.op===3&&l.mask&3<<28&&(l.paint>>>28&3)===2)for(const d of f)d.mesh.geometry.userData.hasFacetedVertices=!0;if(l.op===4||l.op===6){const d=W(l.level)*t*1.5;y.expandByScalar(d).intersect(ne.mesh.geometry.boundingBox)}const j=new Map;for(const{owner:d,level:_}of M)j.set(d,Math.max(j.get(d)??0,W(_)));if(l.op!==3){const d=new Map(i.domains);for(const _ of j.keys()){const V=d.get(_);V.singleAdd&&d.set(_,{...V,singleAdd:null})}i.domains=d}for(const d of B.values()){const _=j.get(d.owner);if(!_)continue;const V=8*d.pitch,Y=(2<<d.parents.length)*d.pitch+_,Z=[d.x*V-Y,d.y*V-Y,d.z*V-Y];ke(l,Z,Z.map(J=>J+V+2*Y),l.radius)&&T.add(d)}return!0}const h=z.plan(l,c=>i.occupied(c,l));if(h?.length===0)return!1;if(!h)return te("authored capacity");const b=mn(l,k,h[0]?.bricks);if(!b)return te("display capacity");const x=new Set;for(const c of h)c.level>l.level&&(c.bricks=c.bricks.filter(M=>b.joined.has(M.owner)?(Fn(l,M)&&x.add(M),!0):!1));if(b.joined.size>1){const c=new Map;for(const M of z.entries.values()){if(M.buried||x.has(M)||!b.joined.has(M.owner))continue;const I=M.level,j=l.levels&~i.domains.get(M.owner).levels&(1<<I)-1;if(!j)continue;const d=I<<8|j;c.has(d)||c.set(d,{level:I,parents:j,bricks:[]}),c.get(d).bricks.push(M)}h.unshift(...[...c.values()].sort((M,I)=>M.level-I.level))}const P=b.leaves.length,N=h.reduce((c,M)=>c+M.bricks.length,0);if(U+N+2*P>Ve||$+h.length+Math.ceil(P/Se)+on*f.length-1>Ne)return te("command capacity");if(!N||!kn(h))return!1;if(!Ie&&(l.complex||l.carve)){Ie=!0;for(const c of B.values())T.add(c)}if(b.joined.size>1){for(const c of z.entries.values())b.joined.has(c.owner)&&z.setOwner(c,l.owner);for(let c=4;c<$*64;c+=64)b.joined.has(S[c])&&(S[c]=l.owner);je=0}de??=ze;for(const{level:c,bricks:M,parents:I}of h){if(!M.length)continue;const j=U;for(const _ of M){const V=_.slot===void 0;V&&(z.insert(_),z.setOwner(_,l.owner)),_.buried=x.has(_),Xe(_,V||_.buried,Mn(_.slot))}const d=I?{...l,carve:2,levels:I}:l;A.push(["brush",Ye(j,c,d),8,M.length])}return l.op===0&&l.paint>>>30&&He(!0),H.authoredVoxelSize=W(l.level)*t,(l.paint>>>28&3)===2&&(ne.mesh.geometry.userData.hasFacetedVertices=!0),Ze(b),B.size?l.carve?y.intersect(ne.mesh.geometry.boundingBox):(O.makeEmpty().expandByPoint(F.fromArray(l.from)).expandByPoint(F.fromArray(l.to)).expandByScalar(l.radius+1.5*W(l.level)),O.min.multiplyScalar(t),O.max.multiplyScalar(t),y.union(O)):y.makeEmpty(),!0}function et(u,l){a.updateWorldMatrix(!0,!0,!0),H.visibilityFallback=null;const h=u?.cameras?.[0]??u;g.equals(a.matrixWorld)?w&&w--:(g.copy(a.matrixWorld),w=12),k=null;const b=!w&&r==null;if(h?.matrixWorld&&b){u.cameras?.length||h.updateWorldMatrix?.(!0,!1),v.setFromMatrixPosition(h.matrixWorld);const I=u.cameras?.[1]?.matrixWorld;if(I&&v.lerp(p.setFromMatrixPosition(I),.5),a.worldToLocal(v).divideScalar(t),Number.isFinite(v.lengthSq())&&a.matrixWorld.determinant()!==0){k={pos:v.toArray()};const j=!l&&mn(null,k);j&&U+2*j.leaves.length<=Ve&&$+Math.ceil(j.leaves.length/Se)+on*f.length-1<=Ne&&Ze(j)}}const x=[...B.values()];if(!u)return x;function P(I){return H.visibilityFallback=I,x}const N=u.isArrayCamera||u.cameras?.length>0,c=N?u.cameras:[u];if(!c?.length)return P("waiting for eyes");for(let I=0;I<c.length;I++){const j=c[I];N||j.updateWorldMatrix?.(!0,!1);const d=j?.projectionMatrix,_=j?.matrixWorldInverse,V=j?.coordinateSystem??u.coordinateSystem??An;if(!d?.isMatrix4||!_?.isMatrix4||d.equals(_t)||V!==An&&V!==rt)return P("invalid eye");ge.multiplyMatrices(d,_).multiply(a.matrixWorld);const Y=ge.determinant();if(!Number.isFinite(Y)||Y===0)return P("invalid transform");const Z=ee[I]??=new ot;if(Z.setFromProjectionMatrix(ge,V,j.reversedDepth??u.reversedDepth),Z.planes.some(J=>!Number.isFinite(J.constant+J.normal.lengthSq())))return P("invalid frustum")}const M=x.filter(I=>c.some((j,d)=>ee[d].intersectsBox(I.box)));if(l&&N&&M.length&&M.length<x.length){const I=new Set(M.map(j=>j.owner));return x.filter(j=>I.has(j.owner))}return N&&!M.length?P("stereo all-miss"):M}function zn(u,l,h,b,x,{buffers:P,groups:N}=ne){const c=We[l];let M=N.get(c);M||N.set(c,M=new Map),M.has(h)||M.set(h,Q.createBindGroup({layout:c.getBindGroupLayout(0),entries:Ue[l].map(I=>({binding:I,resource:I===0?{buffer:P[0],offset:h,size:Yn}:{buffer:P[I]}}))})),u.setPipeline(c),u.setBindGroup(0,M.get(h)),b&&u.dispatchWorkgroups(b,x,1)}function nt(){if(!pe())return!1;if(G)return!0;const u=Q.createCommandEncoder(),l=u.beginComputePass();Q.queue.writeBuffer(L[0],0,new Uint32Array(2)),B.size||Q.queue.writeBuffer(L[10],0,new Uint32Array([0,1,0,0,0]));for(const h of["brush","resample_interior","dual_interior","edges_interior","compact"])zn(l,h,0,h==="brush"?1:0,1);return l.end(),Q.queue.submit([u.finish()]),G=!0,!0}function Bn(u,{strokeActive:l=!1}={}){if(ze++,!B.size&&!A.length||!pe())return!1;const h=performance.now(),b=et(u,l);if(!A.length&&!T.size&&ve.length===b.length&&b.every((c,M)=>ve[M]===c))return!1;H.lastBrushBricks=U,H.lastDisplayBlocks=T.size;const x=Q.queue;for(const c of f)c.shown=[],c.pending=[];for(const c of T)c.page.pending.push(c);T.clear();for(const c of b)c.page.shown.push(c);for(const c of f){const M=c.shown;if(!c.pending.length&&M.length===c.previous.length&&M.every((j,d)=>j===c.previous[d]))continue;const I=Array.from({length:Hn},()=>[]);for(const j of c.pending){const d=j.parents.length,_=d&&j.parents.findIndex(Boolean)===d-1;I[j.coarse?(_?8:1)+d:0].push(j)}if(c.ringHi){const j=c.ringLo*4;x.writeBuffer(c.buffers[12],j*4,c.ringInfo,j,c.ringHi*4-j),c.ringLo=X,c.ringHi=0}if(c.parentHi){const j=X*4+c.parentLo*8;x.writeBuffer(c.buffers[12],j*4,c.ringInfo,j,(c.parentHi-c.parentLo)*8),c.parentLo=X,c.parentHi=0}for(const[j,d]of I.entries()){if(!d.length)continue;const _=j>8,V=_?"_flat":j?"":"_interior",Y=j-(_?8:1),Z=j?_?2197+an[Y]-an[Y-1]:an[Y]:1728;for(let J=0;J<d.length;J+=Se){const ce=Ye(U),se=Math.min(Se,d.length-J);for(let re=J;re<J+se;re++)Xe(d[re]);A.push(["resample"+V,ce,Math.ceil(Z/64),se,c],["dual"+V,ce,j?16:12,se,c],["edges"+V,ce,j?12:8,se,c])}}if(x.writeBuffer(c.buffers[10],0,new Uint32Array([0,1,0,0,0])),be&&x.writeBuffer(c.buffers[15],0,new Uint32Array([0,1,0,0,0])),M.length){const j=Ye(U);for(const d of M)Xe(d);A.push([be?"compact_glass":"compact",j,M.length,1,c])}c.previous=M,c.mesh.visible=M.length>0,c.glass&&(c.glass.mesh.visible=be)}if(je!==z.revision){const{dirtyMin:c,dirtyMax:M}=z;M>c&&x.writeBuffer(L[1],c*4,z.table,c,M-c),z.dirtyMin=z.table.length,z.dirtyMax=0,je=z.revision}$&&x.writeBuffer(L[0],0,S,0,$*64),U&&x.writeBuffer(L[3],0,C,0,U*4);const P=Q.createCommandEncoder();if(P.copyBufferToBuffer)for(let c=0;c<E.length;c+=2)P.copyBufferToBuffer(L[2],E[c]*fe,L[13],E[c+1]*fe,fe);let N;for(const c of A)if(typeof c=="function"){if(!P.copyBufferToBuffer)continue;N?.end(),N=null,c(P)}else N??=P.beginComputePass(),zn(N,...c);return N?.end(),x.submit([P.finish()]),de!==null&&(H.triggerToSubmitFrames=ze-de),de=null,ve=b,D.clear(),q.clear(),U=$=E.length=A.length=0,H.lastComputeCpuMs=performance.now()-h,!0}function Sn(){He(!1);for(const u of[...ue,...Ce])Be(u);K&&Be(K),K=null,Ie=!1,en=[],ue.length=Ce.length=De=0,y.makeEmpty(),z.clear(),B.clear(),R.length=0,i.clear(),T.clear(),D.clear(),q.clear(),je=U=$=E.length=A.length=0,de=null,ve=[],H.visibilityFallback=null;for(const u of f){u.previous=u.pending=u.shown=[];const{mesh:l}=u;l.visible=!1,l.geometry.boundingBox.makeEmpty(),l.geometry.boundingSphere.makeEmpty(),l.geometry.userData.hasFacetedVertices=!1}}function tt(){if(Me||(Me=!0,Sn(),a.removeFromParent(),!ne))return;const u=Q.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const l of f.splice(0)){l.mesh.removeFromParent(),l.glass&&u.then(l.glass.release,l.glass.release),u.then(l.release,l.release);for(const h of l.owned)le.retire(h,u);l.groups.clear()}L.length=0,ne=null}function qn(){const u=le?.getStats(),l=t*W(Math.max(0,z.levels.findLastIndex(b=>b))),h=t*W(Math.max(0,z.levels.findIndex(b=>b)));return{...H,canUndo:!!ue.length,canRedo:!!Ce.length,historyDepth:ue.length,hasGlass:be,tableRevision:z.revision,displayPages:f.length,displayCapacity:f.length*X,...z.getStats(),voxelSize:h,minVoxelSize:l,chunks:z.entries.size,meshChunks:B.size,triangles:B.size?null:0,meshBackend:"gpu",activeBricks:z.entries.size,displayBlocks:B.size,interiorBlocks:i.interior,coarsenedRequests:i.coarsened,pagedBlocks:i.paged,displayRings:i.rings.slice(),ringBias:0,pendingDisplayBlocks:T.size,visibleBlocks:ve.length,gpuPeakBytes:u?.peakBytes??0,gpuLiveBytes:u?.liveBytes??0,gpuRetiredBytes:u?.retiredBytes??0,ready:!!ne&&!Me}}function it(u=new xe){return u.copy(y)}return{beginStroke:xn,endStroke:wn,undo:()=>jn(ue,Ce),redo:()=>jn(Ce,ue),applyStrokeSegment:$n,warmupGpu:nt,flushCompute:Bn,getBounds:it,getMeshGroup:()=>a,clear:Sn,dispose:tt,getStats:qn,getTelemetry:qn}}function Wt(n,e){const s=new xe,t=new Ln;t.boundingBox=new xe;const r={visible:!0,geometry:t},o=new Map,i=new Map([["v2",r]]);function f(p=new xe){return ft(n,p),e.v2Engine?p.union(e.v2Engine.getBounds(s)):p}function v(){const p=n.getStats(),a=e.v2Engine?.getStats();if(!a)return p;const g={canUndo:a.canUndo,canRedo:a.canRedo};return a.meshChunks?{...p,...g,chunks:p.chunks+a.chunks,meshChunks:p.meshChunks+a.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:p.chunks?Math.max(p.voxelSize,a.voxelSize):a.voxelSize,minVoxelSize:p.chunks?Math.min(p.minVoxelSize,a.minVoxelSize):a.minVoxelSize}:{...p,...g}}return new Proxy(n,{set:(p,a,g)=>Reflect.set(p,a,g),get(p,a){if(a==="getStats")return v;if(a==="getBounds")return f;if((a==="meshBackend"||a==="chunkMeshes"||a==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(s).isEmpty())return a==="meshBackend"?"v2":a==="hasInstalledSurface"?!0:(p.meshBackend==="cpu"?t.boundingBox.copy(s):f(t.boundingBox),p.chunkMeshes.size?new Map(p.chunkMeshes).set("v2",r):i);const g=p[a];return typeof g!="function"?g:(o.has(g)||o.set(g,g.bind(p)),o.get(g))}})}export{At as APPEARANCE_BYTES,Et as ARENA_BYTES,yt as AuthoredPool,In as LIMIT_BYTES,X as PAGE_BLOCKS,Tt as PAGE_BYTES,fn as SLOT_QUADS,cn as SLOT_VERTICES,ht as V2Allocator,qt as VERTEX_BYTES,vt as brushLevel,Ut as createClayV2Engine,Wt as createV2LayerView,Kn as isWebGPUReady,Nt as prewarmClayV2Pipelines};
