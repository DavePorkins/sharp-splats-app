import{G as wt,e as wn,g as ke,B as Jn,V as vn,W as Gn,d_ as kt,dt as Mt,a3 as Nn,a as zt,e4 as jt,a4 as Ue,a1 as St,d as qt}from"./OrbitControls-D6f_Si5i.js";import{v as Bt}from"./main-W6n5FqFu.js";import{ak as At}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const Un=224*1024*1024,mn=new WeakMap;function _t(n){return mn.has(n)||mn.set(n,new It(n)),mn.get(n)}class It{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:r}=e,i=this.#e+this.#n+r;if(!Number.isSafeInteger(r)||r<=0||r%4||i>Un)return null;let a;try{a=this.device.createBuffer(e)}catch{return null}return a?(this.#t.set(a,r),this.#e+=r,this.#i=Math.max(i,this.#i),a):null}retire(e,r){const i=this.#t.get(e);if(!i)return;this.#t.delete(e),this.#e-=i,this.#n+=i;const a=()=>{e.destroy(),this.#n-=i};if(!r)a();else return r.then(a,a)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:Un}}}const He=16e3,me=656*4,an=32768,Ae=4,Qe=7,Dt=127/32,Q=n=>16/(1<<n);function Ct(n,e,r=0,i=1){const a=Number.isFinite(i)&&i>1?Math.min(4,i):1,c=n/a;let s=c>=96*e?-4:c>=48*e?-3:c>=24*e?-2:c>=12*e?-1:3;if(a>1)for(;s>-Ae&&e*Q(s+Ae)<n/26;)s--;return Math.max(-Ae,Math.min(r,s)||0)}function de(n,e,r,i=0){return n+32768+65536*(e+32768+65536*(r+32768+65536*i))}const We=n=>Math.max(0,Math.min(1,n)),Ne=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function Pt(n){const e=n.color??[123,196,247],r=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,i=Math.max(r[0],r[1],r[2])<=1&&typeof e!="number"?255:1,a=u=>Math.round(We(r[u]*i/255)*255),c=We(n.translucency??(n.glass===!0?1:0)),s=c>0?Math.max(1,Math.round(3*c)):0;return(a(0)|a(1)<<8|a(2)<<16|Math.round(3*We(n.roughness??.65))<<24|Math.round(3*We(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|s<<30)>>>0||1}function Et(n,e){if(!n)return null;const r=Ne(n.from??n.to).map(R=>R/e),i=Ne(n.to??n.from).map(R=>R/e),a=n.radius/e,c=n.detailLevel??0;if(!Number.isInteger(c)||c<-Ae||c>3)return null;const s=Ae+Ct(n.radius,e,c,n.detailDensity),u=We(n.strength??1),y=We(n.blend??0)*a;if(![...r,...i,a,u,y].every(Number.isFinite)||!(a>0&&u>0)||!Number.isInteger(s)||s<0||s>Qe)return null;const g=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),f=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),v=Ne(n.shapeScale??[1,1,1]),p=n.torusTubeRatio??.35,_=n.quaternion??[0,0,0,1],P=[...Ne(_),_.w??_[3]],z=Math.hypot(...P),I=Ne(n.plane?.point??(g===6?null:[0,0,0])).map(R=>R/e),T=Ne(n.plane?.normal??(g===6?null:[0,1,0])),G=Math.hypot(...T);if(g<0||g===2||f<0||!v.every(R=>Number.isFinite(R)&&R>0)||!Number.isFinite(p)||p<=.05||p>.95||![z,G,...I].every(Number.isFinite)||!z||!G)return null;const B=n.channels??{},L=["color","roughness","metallic","flatness","glass"].reduce((R,O,N)=>B[O]??N!==4?R|[16777215,3<<24,3<<26,3<<28,3<<30][N]:R,0),U=a*Math.max(1,...v)*(f===1?Math.sqrt(3):f===2||f===3?Math.SQRT2:1),W=i.map((R,O)=>R-r[O]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:g,shape:f,scale:v,tube:p,mask:L,point:I,normal:T.map(R=>R/G),rotation:P.map(R=>R/z),complex:f!==0||v.some(R=>R!==1),from:r,to:i,delta:W,radius:U,brushRadius:a,level:s,strength:u,blend:y,carve:n.op==="carve",paint:Pt(n)}}function Me({from:n,delta:e},r,i,a){const c=[0,1];for(let s=0;s<3;s++){if(!e[s])continue;const u=(r[s]-n[s])/e[s],y=(i[s]-n[s])/e[s];u>0&&u<1&&c.push(u),y>0&&y<1&&c.push(y)}c.length>2&&c.sort((s,u)=>s-u);for(let s=1;s<c.length;s++){const u=(c[s-1]+c[s])/2;let y=0,g=0,f=0;for(let p=0;p<3;p++){const _=n[p]+u*e[p];if(_>=r[p]&&_<=i[p])continue;const P=n[p]-(_<r[p]?r[p]:i[p]);y+=e[p]**2,g+=e[p]*P,f+=P*P}const v=y?Math.max(c[s-1],Math.min(c[s],-g/y)):0;if((y*v+2*g)*v+f<=a*a)return!0}return!1}function un(n,e,r,i=0,a=0){const c=n.radius+a,s=[],u=[];let y=1;for(let f=0;f<3;f++)if(s[f]=Math.floor((Math.min(n.from[f],n.to[f])-c-i)/e),u[f]=Math.floor((Math.max(n.from[f],n.to[f])+c+i)/e),y*=u[f]-s[f]+1,s[f]<-32768||u[f]>32767||y>He*8)return null;const g=[];for(let f=s[2];f<=u[2];f++)for(let v=s[1];v<=u[1];v++)for(let p=s[0];p<=u[0];p++){const _=[p*e-i,v*e-i,f*e-i],P=[_[0]+e+2*i,_[1]+e+2*i,_[2]+e+2*i];Me(n,_,P,c)&&g.push({x:p,y:v,z:f,level:r,key:de(p,v,f,r)})}return g}function Xn(n,e,r=0){if(n.complex)return!1;const i=Q(n.level),a=8*Q(e.level),c=n.radius-i/32,s=n.carve?c-Math.sqrt(3)*i:Math.sqrt(Math.max(0,c*c-.75*i*i));return $n(n,e,a,s-r)}function Kn(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||$n(n,e,8*Q(e.level),n.radius))}function $n(n,e,r,i){if(i<=r/2)return!1;const[a,c,s]=n.delta,u=a*a+c*c+s*s||1;for(let y=0;y<8;y++){const g=(e.x+(y&1))*r-n.from[0],f=(e.y+(y>>1&1))*r-n.from[1],v=(e.z+(y>>2))*r-n.from[2],p=Math.max(0,Math.min(1,(g*a+f*c+v*s)/u));if((g-p*a)**2+(f-p*c)**2+(v-p*s)**2>=i*i)return!1}return!0}class Tt{table=new Int32Array(an*4);entries=new Map;owners=new Map;levels=new Uint32Array(Qe+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const r=new Set;for(const i of e){r.add(i.slot);const a={...i};this.insert(a),this.setOwner(a,i.owner)}for(let i=He-1;i>=0;i--)r.has(i)||this.free.push(i)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.owners.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e,r){const i=[];let a=0;for(let c=e.level;c<=Qe;c++){if(c>e.level&&!this.levels[c])continue;const s=8*Q(c),u=Dt*Q(c)+e.blend,y=e.delta.reduce((v,p)=>v*(1+(Math.abs(p)+2*(e.radius+u))/s),1);let g;if(c>e.level&&y>this.entries.size){g=[];for(const v of this.entries.values()){if(v.level!==c||v.buried)continue;const p=[v.x*s,v.y*s,v.z*s];Me(e,p,p.map(_=>_+s),e.radius+u)&&g.push(v)}}else if(g=un(e,s,c,0,u),!g)return null;const f=[];for(const v of g){if(e.carve&&r&&!r(v))continue;const p=this.entries.get(v.key);if(!(p?.buried&&c>e.level)){if(p)f.push(p);else if(c===e.level){if(e.carve&&this.entries.size===He)continue;f.push(v),a++}}}f.length&&i.push({level:c,bricks:f})}return this.entries.size+a<=He?i:null}insert(e){const{x:r,y:i,z:a,level:c}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[c]++;let s=(Math.imul(r,73856093)^Math.imul(i,19349663)^Math.imul(a,83492791)^Math.imul(c,2654435761))&an-1;for(;this.table[s*4+3];)s=s+1&an-1;e.hash=s*4,this.markHash(e.hash),this.table.set([r,i,a,c<<28|e.slot+1],e.hash)}setOwner(e,r){this.revision++,e.owner!==r&&this.owners.get(e.owner)?.delete(e),this.owners.has(r)||this.owners.set(r,new Set),this.owners.get(r).add(e),e.owner=r,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|r<<14|e.slot+1}}const ie=Object.freeze({solid:!0}),Sn=Object.freeze({}),Ye=n=>8*Q(n),Xe=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),kn=[1,3,9].map(n=>{let e=0;for(let r=0;r<27;r++)Math.floor(r/n)%3===0&&(e|=1<<r);return e});kn.push(...kn.map((n,e)=>n<<[2,6,18][e]));function Be(n,e,r=0,i){const a=Q(n.level),c=Ye(e.level),s=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,u=r+(!s&&(n.carve||n.blend)?a:a/32),y=s?n.blend:.5*n.blend+(n.blend||n.carve?.5*a:0);if(!n.delta[1]&&!n.delta[2]){const[f,v,p]=n.from,_=f+n.delta[0],P=Math.max(0,e.x*c-u-(i?.[0]??0)-Math.max(f,_),Math.min(f,_)-((e.x+1)*c+u+(i?.[3]??0))),z=Math.max(0,e.y*c-u-(i?.[1]??0)-v,v-((e.y+1)*c+u+(i?.[4]??0))),I=Math.max(0,e.z*c-u-(i?.[2]??0)-p,p-((e.z+1)*c+u+(i?.[5]??0)));return P*P+z*z+I*I<=(n.radius+y)**2}if(i){const f=[e.x,e.y,e.z];return Me(n,f.map((v,p)=>v*c-u-i[p]),f.map((v,p)=>(v+1)*c+u+i[p+3]),n.radius+y)}const g=[e.x*c-u,e.y*c-u,e.z*c-u];return Me(n,g,g.map(f=>f+c+2*u),n.radius+y)}function cn(n){if(n===ie)return 1;if(!n?.children)return 0;let e=0;for(const r of n.children)e+=cn(r);return e}function Wn(n){const{node:e}=n;if(e===ie||e===Sn)return 255;let r=0;for(let i=0;i<8;i++)(e.children?e.children[i]:Te(e,Xe(n,i),i))&&(r|=1<<i);return r}function Te(n,e,r){if(n?.children)return n.children[r];if(!n?.add)return n;if(Be(n.add,e))return Xn(n.add,e)?ie:n}function Zn(n,e){if(e.complex)return!1;const r=e.radius-n.radius-(n.blend?.5*Q(n.level):0);return r<0?!1:n.from.every((i,a)=>i===e.from[a]&&n.to[a]===e.to[a])?!0:r>.001&&Me(e,n.from,n.from,r-.001)&&Me(e,n.to,n.to,r-.001)}function et(n,e){return e.carve&&n.level===e.level&&Zn(n,e)}function nt(n,e,r,i){if(!n&&r.carve||n===ie&&!r.carve||!Be(r,e))return n;if(Xn(r,e))return r.carve?void 0:ie;const a=n?.add;if(!(a&&et(a,r))){if(e.level<i||n?.children){const c=[];for(let s=0;s<8;s++){const u=Xe(e,s);c.push(nt(Te(n,u,s),u,r,i))}return n?.children&&c.every((s,u)=>s===n.children[u])?n:c.every(s=>!s)?void 0:c.every(s=>s===ie)?ie:{children:c}}return n?Sn:{add:r}}}function yn(n,e,r=380){const{x:i,y:a,z:c,level:s}=n,u=Ye(s),y=Math.max(0,Math.abs(e[0]-(i+.5)*u)-.5*u),g=Math.max(0,Math.abs(e[1]-(a+.5)*u)-.5*u),f=Math.max(0,Math.abs(e[2]-(c+.5)*u)-.5*u),v=Math.sqrt(y*y+g*g+f*f);let p=n.residentTarget;for(;p>0&&v>r*Q(p);)p--;for(;p<n.authoredLevel&&v<240*Q(p+1);)p++;return p}function fn(n,{x:e,y:r,z:i,level:a}){let c=n.get(de(e>>a,r>>a,i>>a))?.node;for(let s=1;s<=a&&c;s++){const u={x:e>>a-s,y:r>>a-s,z:i>>a-s,level:s};c=Te(c,u,u.x&1|(u.y&1)<<1|(u.z&1)<<2)}return c}function Lt(n,e,r,i){const a=new Map;function c(P,z,I,T){const G=de(P,z,I,T);if(a.has(G))return;const B=fn(r,{x:P,y:z,z:I,level:T});!B||B===ie||a.set(G,{x:P,y:z,z:I,level:T,node:B})}for(const{x:P,y:z,z:I,level:T,residentTarget:G}of n.values())for(let B=G-1;B>=0;B--){const L=T-B;c(P>>L,z>>L,I>>L,B)}const s=(P,z,I,T)=>a.has(de(P,z,I,T));function u(P,z,I,T,G,B,L){const U=a.get(de(T,G,B,L)),{node:W}=U;if(!W||W===ie)return!1;for(let R=0;R<8;R++)if(!(T!==P&&(R&1)!==+(T<P)||G!==z&&(R>>1&1)!==+(G<z)||B!==I&&R>>2!==+(B<I))&&(W.children?W.children[R]:Te(W,Xe(U,R),R)))return!0;return!1}const y=new Set,g=new Set;function f({x:P,y:z,z:I,level:T},G){const B=de(P,z,I,T);for(let L=-1;L<=1;L++)for(let U=-1;U<=1;U++)for(let W=-1;W<=1;W++)G.add(B+W+65536*U+4294967296*L)}if(i){for(const[P,z]of a){const I=i.nodes.get(P);I?I.node!==z.node&&Wn(I)!==Wn(z)&&f(z,g):f(z,y)}for(const[P,z]of i.nodes)a.has(P)||f(z,y)}const v=new Map,p=new Map;function _({x:P,y:z,z:I,level:T},G,B){if(!B&&!g.has(G)&&i?.maskCache.has(G)){const V=i.maskCache.get(G);return v.set(G,V),V}let L=0,U=0;if(e==null){let V=1;for(let A=I-1;A<=I+1;A++)for(let b=z-1;b<=z+1;b++)for(let M=P-1;M<=P+1;M++,V<<=1)T&&!s(M>>1,b>>1,A>>1,T-1)?L|=V:s(M,b,A,T)&&u(P,z,I,M,b,A,T)&&(U|=V)}const W=[];if(L)for(let V=1;V<=T;V++){const A=de(P>>V,z>>V,I>>V,T-V);if(p.has(A)){W.push(p.get(A));continue}let b=0,M=1;for(let D=-1;D<=1;D++)for(let E=-1;E<=1;E++)for(let Z=-1;Z<=1;Z++,M<<=1)s((P>>V)+Z,(z>>V)+E,(I>>V)+D,T-V)||(b|=M);p.set(A,b),W.push(b)}for(;W.length;){const V=(1<<W.length)-1;let A=8192;for(const[b,M]of[[P,1],[z,3],[I,9]])(b&V)===0&&(A|=A>>M),(b&V)===V&&(A|=A<<M);if(W.at(-1)&A)break;W.pop()}const R=Q(T),O=Array(6).fill(2*R);for(let V=1;V<=W.length;V++){const A=(1<<V)-1;let b=8192;P&A?(P&A)===A&&(b|=b<<1):b|=b>>1,z&A?(z&A)===A&&(b|=b<<3):b|=b>>3,I&A?(I&A)===A&&(b|=b<<9):b|=b>>9,b&=W[V-1];const M=(2<<V)*R;for(let D=0;D<6;D++)b&kn[D]&&(O[D]=M)}const N={coarse:L,fine:U,parents:W,pads:O};return v.set(G,N),N}return{masks:_,nodes:a,maskCache:v,ancestors:y}}function ln(n,e){const r=n.delta,i=e.delta,a=n.from.map((z,I)=>z-e.from[I]),c=(z,I)=>z[0]*I[0]+z[1]*I[1]+z[2]*I[2],s=c(r,r),u=c(i,i),y=c(r,i),g=c(r,a),f=c(i,a),v=s*u-y*y,p=n.radius+e.radius+.5*Math.max(n.blend,e.blend),_=(z,I)=>(a[0]+z*r[0]-I*i[0])**2+(a[1]+z*r[1]-I*i[1])**2+(a[2]+z*r[2]-I*i[2])**2<=p*p,P=z=>Math.max(0,Math.min(1,z));if(v>0){const z=(y*f-u*g)/v,I=(s*f-y*g)/v;if(z>=0&&z<=1&&I>=0&&I<=1&&_(z,I))return!0}return _(0,P(f/(u||1)))||_(1,P((f+y)/(u||1)))||_(P(-g/(s||1)),0)||_(P((y-g)/(s||1)),1)}function tt(n,e,r){return!n||n===e?e:e?n===ie||e===ie?ie:!n.children&&!e.children?Sn:{children:Array.from({length:8},(a,c)=>{const s=Xe(r,c);return tt(Te(n,s,c),Te(e,s,c),s)})}:n}function it(n,e,r){return!n||!Be(r,e)?!1:n.add?ln(n.add,r):!n.children||n.children.some((i,a)=>it(i,Xe(e,a),r))}function st(n,e,r){if(n===e)return!0;if(!n||!e||n===ie||e===ie)return!1;if(!r)return cn(n)===cn(e);if(!n.children||!e.children)return!1;for(let i=0;i<8;i++)if(!st(n.children[i],e.children[i],r-1))return!1;return!0}function Vt(n,e,r,i){const a=n.singleAdd;function c(){return n.requests===i.shared&&(n.requests=new Map(n.requests)),n.requests}if(e.coversFineStroke=!!(a&&a.level>e.level&&!a.complex&&Zn(a,e)),e.coversFineStroke&&(c().clear(),i.ok=!1),a&&e.carve&&(e.coversFineStroke||et(a,e)))return i.ok=!1,n.roots.clear(),c().clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const s=e.level,u=Q(s),y=r??0,g=r??Math.min(Qe,s+1),f=un(e,Ye(y),y,u,e.blend+.5*u);if(!f)return!1;for(const v of f){const p=n.roots.get(v.key)?.node,_=nt(p,v,e,g);i.ok&&!st(p,_,i.depth)&&(i.ok=!1),_?n.roots.set(v.key,{b:v,node:_}):n.roots.delete(v.key)}if(r==null&&s){const v=un(e,Ye(s),s,u,e.blend+.5*u);if(!v)return!1;for(const p of v)if(Be(e,p)&&n.requests.get(p.key)?.residentTarget!==s){if(i.ok){const _=fn(n.roots,p);if(!_||_===ie)continue;i.cut.nodes.has(de(p.x>>1,p.y>>1,p.z>>1,s-1))||(i.ok=!1)}c().set(p.key,{...p,authoredLevel:s,residentTarget:s,stamp:e.sequence})}}if(n.requests.size&&(!i.ok||s<i.depth)){const v=new Set(f.map(p=>p.key));for(const[p,_]of n.requests){if(!v.has(de(_.x>>_.level,_.y>>_.level,_.z>>_.level)))continue;const P=fn(n.roots,_);(!P||P===ie||Kn(e,_))&&(i.ok=!1,c().delete(p))}}return n.levels|=1<<s,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function Ft(n,e){const r=Ye(n.level);return((n.x+.5)*r-e[0])**2+((n.y+.5)*r-e[1])**2+((n.z+.5)*r-e[2])**2}class Rt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,r){this.capacity=e,this.fixed=r==null?null:r+Ae,this.clear()}needsUpdate(e,r){for(const i of this.domains.values())for(const a of i.requests.values())if(yn(a,e,r)!==a.residentTarget)return!0;return!1}occupied(e,r){const{x:i,y:a,z:c,level:s}=e;if(this.fixed!=null){const y=this.fixed-s;for(const g of this.domains.values())if(!(g.singleAdd&&!ln(g.singleAdd,r))){if(y<=0){if(g.roots.has(de(i>>-y,a>>-y,c>>-y,this.fixed)))return!0}else for(const{b:f}of g.roots.values())if(f.x>>y===i&&f.y>>y===a&&f.z>>y===c)return!0}return!1}const u=this.rootOwners.get(de(i>>s,a>>s,c>>s));if(u)for(const y of u){const g=this.domains.get(y);if(!(g.singleAdd&&!ln(g.singleAdd,r))&&fn(g.roots,e))return!0}return!1}plan(e,r,i){const a=r?.pos??this.eye,c=r?.farPitch;if(!e){if(this.fixed!=null||!a||this.eye&&Math.abs(a[0]-this.eye[0])<24&&Math.abs(a[1]-this.eye[1])<24&&Math.abs(a[2]-this.eye[2])<24)return;if(!this.paged&&!this.needsUpdate(a,c)){this.eye=a;return}}const s=new Map(this.domains),u=new Set,y={ok:!1,depth:this.rings.findLastIndex(Boolean)};let g=this.nextOwner;if(e){for(const M of i??[])M.owner&&u.add(M.owner);const O=un(e,Ye(0),0,Q(e.level),e.blend+.5*Q(e.level));if(!O)return null;if(this.fixed!=null)for(const M of s.keys())u.add(M);else for(const M of O)for(const D of this.rootOwners.get(M.key)??[]){if(u.has(D))continue;const E=s.get(D);(E.singleAdd?ln(E.singleAdd,e):it(E.roots.get(M.key).node,M,e))&&u.add(D)}let N=u.size?Math.min(...u):g++;const V=M=>this.cuts.get(s.get(M))?.leaves.length??0;for(const M of u)V(M)>V(N)&&(N=M);const A=s.get(N);y.shared=u.size===1?A.requests:null;const b={owner:N,levels:A?.levels??0,roots:new Map(A?.roots),requests:y.shared??new Map(A?.requests),fresh:!A,singleAdd:u.size===1?A.singleAdd:null};for(const M of u){if(M===N)continue;const D=s.get(M);b.levels|=D.levels;for(const[E,{b:Z,node:ae}]of D.roots)b.roots.set(E,{b:Z,node:tt(b.roots.get(E)?.node,ae,Z)});for(const[E,Z]of D.requests)(b.requests.get(E)?.residentTarget??-1)<Z.residentTarget&&b.requests.set(E,Z);s.delete(M)}if(e.sequence=this.sequence+1,e.owner=N,y.cut=this.cuts.get(A),y.ok=this.fixed==null&&s.size===1&&u.size===1&&y.cut&&y.cut.leaves.length<=this.capacity&&!this.coarsened&&(A.levels&1<<e.level)!==0&&e.level>=31-Math.clz32(A.levels),!Vt(b,e,this.fixed,y))return null;e.levels=b.levels,s.set(N,b)}let f=!1,v=!1,p=r?.lodRequests??1/0,_=e&&r?.pos&&this.fixed==null?this.strokeView:null;const P=e&&r?.pos&&this.fixed==null&&(!_||a.some((O,N)=>Math.abs(O-_.eye[N])>=24)||e.to.some((O,N)=>Math.abs(O-_.to[N])>=24));if(P&&(_={eye:a,to:e.to}),!e||P)for(const[O,N]of s){let V;for(const[A,b]of N.requests){let M=yn(b,a,c);if(!(e&&(M>=b.residentTarget||b.stamp===e.sequence||Be(e,b)||(M=Math.max(M,yn(b,e.to)),M>=b.residentTarget)))&&M!==b.residentTarget){if(!e&&Number.isFinite(p)){if(!p){v=!0;break}p--}!e&&M<b.residentTarget-2&&(M=b.residentTarget-2,v=!0),f=!0,V??=new Map(N.requests),V.set(A,{...b,residentTarget:M})}}V&&s.set(O,{...N,requests:V})}if(y.ok&&!f){const O=y.cut,N=[],V=Q(e.level);if(!O.runs){O.runs=[];for(let D=0;D<O.leaves.length;D+=32){const E=[1/0,1/0,1/0],Z=[-1/0,-1/0,-1/0],ae=Math.min(D+32,O.leaves.length);for(let H=D;H<ae;H++){const Y=O.leaves[H],le=8*Y.pitch,ze=[Y.x,Y.y,Y.z];for(let J=0;J<3;J++)E[J]=Math.min(E[J],ze[J]*le-Y.pads[J]),Z[J]=Math.max(Z[J],(ze[J]+1)*le+Y.pads[J+3])}O.runs.push({lo:E,hi:Z,i:D,end:ae})}}const A=e.radius+e.blend+3*V,b=e.from.map((D,E)=>Math.min(D,e.to[E])-A),M=e.from.map((D,E)=>Math.max(D,e.to[E])+A);for(const{lo:D,hi:E,i:Z,end:ae}of O.runs)if(!(E[0]<b[0]||E[1]<b[1]||E[2]<b[2]||D[0]>M[0]||D[1]>M[1]||D[2]>M[2]))for(let H=Z;H<ae;H++){const Y=O.leaves[H];Be(e,Y,V,Y.pads)&&N.push(Y)}return this.cuts.set(s.get(e.owner),O),{domains:s,joined:u,edited:e.owner,nextOwner:g,sequence:e.sequence,leaves:O.leaves,changed:N,local:!0,strokeView:_,eye:null,rings:this.rings,interior:this.interior,coarsened:0,paged:0}}const z=[...s.values()],I=e?.to??a;let T,G,B=0,L=0;const U=this.capacity;let W=U;for(let O=0;;O++){T=[],G=0;for(const{owner:b,levels:M,requests:D,roots:E}of z){const Z=s.get(b),ae=!B&&this.cuts.get(Z);if(ae){G+=ae.interior;for(const $ of ae.leaves)T.push($);continue}const H=T.length,Y=G,{masks:le,nodes:ze,maskCache:J,ancestors:Le}=Lt(D,this.fixed,E,this.cuts.get(this.domains.get(b))),se=($,he,ve=!1)=>{if(!he)return;const{x:Ve,y:je,z:be,level:_e}=$,ue=de(Ve,je,be,_e);if(ve||=Le.has(ue),ze.has(ue))for(let re=0;re<8;re++){const ce=Xe($,re);se(ce,Te(he,ce,re),ve)}else if(he===ie)G++;else{he.children&&(G+=cn(he));const re=le($,ue,ve);let ce=re.leaf;(!ce||ce.levels!==M)&&(ce={...$,key:b+"/"+ue,pitch:Q(_e),owner:b,levels:M,coarse:re.coarse,fine:re.fine,parents:re.parents,pads:re.pads,changed:!1},re.leaf=ce),T.push(e&&b===e.owner&&Be(e,$,Q(e.level),re.pads)?{...ce,changed:!0}:ce)}};for(const{b:$,node:he}of E.values())se($,he);!B&&T.length<=U&&this.cuts.set(Z,{nodes:ze,maskCache:J,interior:G-Y,leaves:T.slice(H).map($=>$.changed?{...$,changed:!1}:$)})}if(this.fixed!=null){if(T.length>this.capacity)return null;break}if(T.length<=W||O>=2&&T.length<=U)break;if(O===3){if(T.length>U)return null;break}if(W=Math.floor(U*.8),!B)for(const[b,M]of z.entries())z[b]={...M,requests:new Map(M.requests)},s.set(M.owner,z[b]);const N=[];for(const{requests:b}of z)for(const M of b.values())!M.residentTarget||e&&(M.stamp===e.sequence||Be(e,M))||N.push({requests:b,b:M,dist:Ft(M,I)});if(!N.length){if(T.length<=U)break;return null}N.sort((b,M)=>M.dist-b.dist);const V=Math.max(Math.ceil(N.length/4),Math.ceil((T.length-W)*1.5)),A=O===2?N.length:Math.min(N.length,V);for(let b=0;b<A;b++){const{requests:M,b:D}=N[b];M.set(D.key,{...D,residentTarget:O===2?0:D.residentTarget-1})}B+=A}const R=Array(Qe+1).fill(0);for(const O of T)R[O.level]++;return{domains:s,joined:u,edited:e?.owner,nextOwner:g,sequence:e?.sequence??this.sequence,leaves:T,strokeView:_,local:e&&!B&&!f&&u.size<=1,eye:v?null:B||!e?a:this.coarsened?this.eye:null,rings:R,interior:G,coarsened:this.coarsened+B,paged:L}}commit({leaves:e,joined:r,edited:i,local:a,changed:c,...s}){if(i&&!c&&this.fixed==null){for(const u of r)for(const y of this.domains.get(u).roots.keys()){const g=this.rootOwners.get(y);g.delete(u),g.size||this.rootOwners.delete(y)}for(const u of s.domains.get(i).roots.keys())this.rootOwners.has(u)||this.rootOwners.set(u,new Set),this.rootOwners.get(u).add(i)}Object.assign(this,s)}}const Ot=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,Gt=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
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
`,Nt=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,K=512,Pe=32,Ut=10**3,rt=16,bn=rt+2,Mn=304,zn=224,Ze=24576,en=768,ot=256,Wt=24,Ht=32,Qt=new wn,Ee=new WeakMap,qe=4,ye=8,Yt=16,Hn=32,Jt=64,fe=128,Xt=256,jn=2800,Je=[["params",en*ot,Jt|ye],["table",an*16,fe|ye],["pool",He*me,fe|qe|ye],["jobs",Ze*16,fe|ye],["scratch",Math.max(Pe*17**3*8,He*512),fe|qe|ye],["vertices",K*Mn*Wt,fe|Hn|qe|ye],["appearance",K*Mn*Ht,fe|Hn|qe|ye],["quads",K*zn*8,fe],["draws",(12*K+102)*8,fe|qe],["indices",K*zn*6*4,fe|Yt|qe],["merged",20,fe|Xt|ye|qe],["cellIds",Pe*Ut*4,fe],["rings",K*48,fe|ye],["history",jn*me,fe|qe|ye]],at=new Set([5,6,7,8,9,10,12]),Kt=Je.reduce((n,[,e],r)=>n+(at.has(r)?e:0),0),$t=Je.reduce((n,[,e])=>n+e,0),Qn=Je[9][1]+Je[10][1],nn={reclaim:[0,8],resolve:[0,3,4,12],compact_glass:[0,3,6,7,8,9,10,14,15],brush:[0,1,2,3,13,4],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])nn[n+"_interior"]=nn[n+"_flat"]=nn[n];const xn=[2197,2926,3269,3485,3701,3917,4133,4349];function lt(n){const e=n?.backend,r=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&r?.createBuffer&&r.createShaderModule&&r.createComputePipeline&&r.createBindGroup&&r.createCommandEncoder&&r.queue?.writeBuffer&&r.queue.submit)}function ut(n){const e=a=>n.createShaderModule({code:Ot+`
`+a}),r=e(Gt),i=e(`const vertexLimit = ${Mn}u;
const quadLimit = ${zn}u;
`+Nt);return Object.keys(nn).map(a=>({label:"Clay V2 "+a,layout:"auto",compute:{module:a==="brush"?r:i,entryPoint:a}}))}const on=new WeakMap;function oi(n){if(!lt(n))return Promise.resolve(!1);const{device:e}=n.backend;if(Ee.has(e))return Promise.resolve(!0);if(!on.has(e)){const r=Promise.resolve().then(async()=>{if(Ee.has(e))return!0;if(!e.createComputePipelineAsync)ct(e);else{const i=await Promise.all(ut(e).map(async a=>[a.compute.entryPoint,await e.createComputePipelineAsync(a)]));Ee.has(e)||Ee.set(e,Object.fromEntries(i))}return!0}).catch(()=>!1).finally(()=>on.delete(e));on.set(e,r)}return on.get(e)}function ct(n){if(Ee.has(n))return Ee.get(n);const e=Object.fromEntries(ut(n).map(r=>[r.compute.entryPoint,n.createComputePipeline(r)]));return Ee.set(n,e),e}function Yn(n,e,r){const i=new Jn,a=new Nn(new Float32Array(18),6),c=new Nn(new Float32Array(24),8),s=new zt(new Uint32Array(3),1),u=new jt(new Uint32Array(5),1),y=[[a,5],[c,6],[s,9],[u,10]];for(const[f,v]of y)n.get(f).buffer=e[v];i.setAttribute("position",new Ue(a,3,0)),i.setAttribute("normal",new Ue(a,3,3)),i.setAttribute("color",new Ue(c,3,0)),i.setAttribute("aRoughMetal",new Ue(c,2,3)),i.setAttribute("aFlatness",new Ue(c,2,5)),i.setIndex(s),i.setIndirect(u,0),i.boundingBox=new ke,i.boundingSphere=new St,i.userData.hasFacetedVertices=!1;const g=new qt(i,r);return g.name="Clay V2 WebGPU surface",g.visible=g.frustumCulled=!1,g.raycast=()=>{},{mesh:g,release(){for(const[f]of y)n.get(f).buffer={destroy(){}};i.dispose();for(const[f]of y)n.delete?.(f)}}}function ai({renderer:n,material:e,group:r,baseVoxelSize:i=.006,displayLevel:a,maxPages:c=1/0}={}){if(c!==1/0&&(!Number.isSafeInteger(c)||c<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(i)||i<=0||a!=null&&(!Number.isInteger(a)||a<-Ae||a>Qe-Ae))throw new RangeError("Invalid Clay V2 grid");const s=new Rt(K,a),u=[],y=new vn,g=new vn,f=new wt,v=new wn,p=new ke,_=new ke,P=new vn;let z=null,I=0,T=0,G=null;f.name="Clay V2",r?.add(f);const B=new Tt,L=new Map,U=new Set,W=[],R=[],O=new Set,N=new Set;let V=!1;const A=new Uint32Array(en*64),b=new Float32Array(A.buffer),M=new Int32Array(Ze*4),D=[],E=[],Z=[],ae=new wn,H={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:i/2**(a??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let Y,le,ze,J,Le=!1,se=0,$=0,he=0,ve=[],Ve=0,je=null;function be(t){return H.lastRefusal=t,H.refusals++,!1}function _e(){if(Le||!e||!lt(n))return!1;if(J)return Y===n.backend.device;Y=n.backend.device,le=_t(Y);const t=le.getStats();if(t.liveBytes+t.retiredBytes+$t>t.limitBytes)return!1;try{return ze=ct(Y),qn()?(J=u[0],!0):!1}catch(o){for(const d of E.splice(0))le.retire(d);return H.initializationError=o.message,!1}}let ue=!1;function re(t){if(t.glass)return;for(const h of[9,10]){const[m,q,S]=Je[h],x="Clay V2 glass"+m[0].toUpperCase()+m.slice(1)+t.suffix,l=le.allocate({label:x,size:q,usage:S});if(!l)throw new Error("Glass allocation refused");t.owned.push(l),t.buffers[h+5]=l}const o=t.buffers.slice();o[9]=o[14],o[10]=o[15],t.glass=Yn(n.backend,o,e.getGlassVariant());const{mesh:d}=t.glass;d.geometry.setAttribute("aTranslucency",new Ue(d.geometry.attributes.color.data,1,7)),d.geometry.boundingBox=t.mesh.geometry.boundingBox,d.geometry.boundingSphere=t.mesh.geometry.boundingSphere,d.geometry.userData=t.mesh.geometry.userData,At(d),t.mesh.add(d)}function ce(t){if(!(ue===t||typeof e?.getGlassVariant!="function")){ue=t;for(const o of u)t&&re(o),o.glass&&(o.glass.mesh.visible=t)}}function qn(){const t=u.length,o=E.slice(),d=[];try{for(const[m,[q,S,x]]of Je.entries()){if(t&&!at.has(m))continue;const l="Clay V2 "+q+(t?"/"+t:""),k=le.allocate({label:l,size:S,usage:x});if(!k)throw new Error("Allocation refused");d.push(k),o[m]=k}const h={...Yn(n.backend,o,e),buffers:o,owned:d,suffix:t?"/"+t:"",groups:new Map,previous:[],ringInfo:new Uint32Array(K*12)};return t||E.push(...o),ue&&re(h),f.add(h.mesh),u.push(h),!0}catch(h){for(const m of d)le.retire(m);return H.initializationError=h.message,!1}}function Bn(t){const{liveBytes:o,retiredBytes:d,limitBytes:h}=le.getStats(),m=t?u.filter(q=>!q.glass).length:0;return h-o-d-m*Qn}function An(...t){const o=ue||t[0]?.op===0&&t[0].paint>>>30&&e.getGlassVariant,d=Math.floor(Bn(o)/(Kt+(o?Qn:0)));if(d<0)return null;s.capacity=K*Math.min(c,u.length+d);const h=s.plan(...t);for(;h&&h.leaves.length>u.length*K;)if(!qn())return s.capacity=u.length*K,s.plan(...t);return h}_e();function Ke(t,o=0,d){const h=$++*64;return A.set([t,B.entries.size,o,d?.levels??0,d?.owner??0],h),b[h+5]=i,A[h+17]=+(a==null),d&&(b.set([d.brushRadius,d.strength,...d.from,d.blend,...d.delta],h+6),b[h+35]=127/32*Q(d.level),A[h+15]=d.paint,A.set([d.carve===2?2:d.op,d.shape,d.mask],h+16),b[h+19]=d.tube,b.set(d.rotation,h+20),b.set(d.scale,h+24),b.set(d.point,h+28),b.set(d.normal,h+32)),h*4}function tn({x:t,y:o,z:d,slot:h},m=!1,q=0){const S=h|q<<16;M.set([t,o,d,m?~S:S],se++*4)}function dn(t){const o=t.page.retired??=new Uint32Array(16);o[t.slot>>5]|=1<<(t.slot&31),W.push(t.globalSlot)}function Fe(t,o){if(s.commit(t),hn=t.leaves,t.changed){for(const m of t.changed)U.add(L.get(m.key));return}if(z=null,o)for(const[m,q]of o){const S=L.get(m);S&&dn(S),L.set(m,q)}const d=t.local;I++;for(const m of t.leaves){if(d&&m.owner!==t.edited)continue;const q=L.get(m.key);q&&(q.generation=I)}for(const m of L.values())d&&m.owner!==t.edited||m.generation===I||(L.delete(m.key),U.delete(m),dn(m),H.recycledBlocks++);const h=J.mesh.geometry.boundingBox.makeEmpty();for(const m of t.leaves){let q=L.get(m.key);if(!q){const S=new ke,x=W.pop()??L.size;q={...m,generation:I,globalSlot:x,page:u[Math.floor(x/K)],slot:x%K,box:S},L.set(m.key,q),U.add(q)}if(q.parents===m.parents&&!m.changed&&!U.has(q)&&q.levels===m.levels){h.union(q.box);continue}_n(q,m),h.union(q.box)}for(const{mesh:m}of u)m.geometry.boundingBox.copy(h),h.getBoundingSphere(m.geometry.boundingSphere),m.geometry.userData.hasFacetedVertices=J.mesh.geometry.userData.hasFacetedVertices;H.displayVoxelSize=Q(Math.max(0,t.rings.findLastIndex(m=>m)))*i}function _n(t,o){const{x:d,y:h,z:m,pitch:q,coarse:S,fine:x}=o,l=1<<o.parents.length,k=q*i;t.box.min.set(d*8-l,h*8-l,m*8-l).multiplyScalar(k),t.box.max.set(d*8+8+l,h*8+8+l,m*8+8+l).multiplyScalar(k),(o.changed||Ln(t,o))&&U.add(t),t.levels=o.levels,t.parents=o.parents;const{ringInfo:C}=t.page,j=K*4+t.slot*8;o.parents.some((ne,te)=>C[j+te]!==ne>>>0)&&(C.set(o.parents,j),t.page.parentLo=Math.min(t.page.parentLo??K,t.slot),t.page.parentHi=Math.max(t.page.parentHi??0,t.slot+1)),t.coarse=S,t.fine=x;const w=o.level|o.parents.length<<9,F=o.owner<<8|o.levels,X=4*t.slot;(C[X]!==S||C[X+1]!==x||C[X+2]!==w||C[X+3]!==F)&&(C.set([S,x,w,F],X),t.page.ringLo=Math.min(t.page.ringLo??K,t.slot),t.page.ringHi=Math.max(t.page.ringHi??0,t.slot+1))}let hn=[],Ie=0,ee=null;const pe=[],Re=[],pn=Array.from({length:jn},(t,o)=>o);function In(){const{domains:t,nextOwner:o,sequence:d,eye:h,rings:m,interior:q,coarsened:S,paged:x}=s;return{hasGlass:ue,domains:t,nextOwner:o,sequence:d,eye:h,rings:m,interior:q,coarsened:S,paged:x,leaves:hn,bricks:Array.from(B.entries.values(),l=>({...l})),bounds:p.clone(),faceted:J.mesh.geometry.userData.hasFacetedVertices,pitch:H.authoredVoxelSize}}function De(t){for(const o of t.slots.values())pn.push(o)}let oe=null;function ft(t=18e3){if(!Number.isSafeInteger(t)||t<1||t>1e5)throw RangeError("event limit");oe={version:1,baseVoxelSize:i,displayLevel:a,limit:t,events:[],needsBaseline:!!(B.entries.size||Ie),truncated:!1}}function dt(){const t=oe;return oe=null,t}function Oe(t,o){if(oe.events.length===oe.limit){oe.truncated=!0;return}oe.events.push({type:t,time:performance.now(),...o})}function Dn(){oe&&Oe("begin"),Ie++}function Cn(){return oe&&Oe("end"),!Ie||--Ie||!ee?!1:(ee.overflow||pe.push(ee),ee=null,!0)}function Pn(t){if(ee?.overflow)return!0;const o=new Set(t.flatMap(h=>h.bricks));let d=ee?.slots.size??0;for(const h of o)ee?.slots.has(h.slot)||d++;if(!ee){for(const h of Re.splice(0))De(h);pe.length>=32&&De(pe.shift()),ee={state:In(),slots:new Map}}if(d>jn){for(const h of pe.splice(0))De(h);return De(ee),ee.slots.clear(),ee.overflow=!0,!0}for(;pn.length<d-ee.slots.size;)De(pe.shift());return!0}function En(t){const o=O.has(t);if(O.add(t),ee.overflow||ee.slots.has(t))return 0;const d=pn.pop();return ee.slots.set(t,d),o||N.has(d)?(N.add(d),d+1):(R.push(t,d),0)}function Tn(t,o){if(Ie||!t.length)return!1;rn(),(D.length||U.size)&&Fn(),oe&&Oe(t===pe?"undo":"redo");const d=t.pop(),{bricks:h,bounds:m,faceted:q,pitch:S,hasGlass:x,...l}=d.state;d.state=In();const k=Y.createCommandEncoder();for(const[C,j]of d.slots){const w=C*me,F=j*me;k.copyBufferToBuffer(E[2],w,E[4],0,me),k.copyBufferToBuffer(E[13],F,E[2],w,me),k.copyBufferToBuffer(E[4],0,E[13],F,me)}Y.queue.submit([k.finish()]),o.push(d),ce(x),B.restore(h),p.copy(m),H.authoredVoxelSize=S,J.mesh.geometry.userData.hasFacetedVertices=q,s.clear();for(const[C,j]of l.domains)for(const w of j.roots.keys())s.rootOwners.has(w)||s.rootOwners.set(w,new Set),s.rootOwners.get(w).add(C);Fe(l);for(const C of L.values())U.add(C);if(!L.size){ve=[];for(const C of u)C.previous=[],C.mesh.visible=!1,Y.queue.writeBuffer(C.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function ht(t){const o=!Ie;o&&Dn();try{const d=gt(t);if(oe&&!oe.truncated&&d){const h=t.color,m={...t,color:h?.isColor?h.clone().convertLinearToSRGB().toArray():h};m.quaternion?.isQuaternion&&(m.quaternion=m.quaternion.toArray()),Oe("segment",{segment:JSON.parse(JSON.stringify(m))})}return d}finally{o&&Cn()}}function pt(t,o,d){for(let h=t.level-1;h>=0;--h){if(!(o&1<<h))continue;const m=t.level-h,q=1<<m;for(let S=t.z>>m;S<=Math.floor((t.z+1)/q);S++)for(let x=t.y>>m;x<=Math.floor((t.y+1)/q);x++)for(let l=t.x>>m;l<=Math.floor((t.x+1)/q);l++){const k=B.entries.get(de(l,x,S,h));if(!k||k.buried||!d.has(k.owner))continue;const C=s.domains.get(k.owner)?.singleAdd;if(C&&!C.complex&&!C.blend&&C.level===h){const j=Q(t.level),w=[t.x*8*j,t.y*8*j,t.z*8*j];if(!Me(C,w,w.map(F=>F+8*j),C.radius+4*j+1.8*Q(h)))continue}return!0}}return!1}function gt(t){if(rn(),!_e())return be("unavailable");const o=Et(t,i);if(!o)return be("invalid segment");if(o.carve&&!L.size)return!1;if(o.op>=3){if(o.op===3&&!o.mask)return!1;const x=new Map;for(const j of B.entries.values()){if(j.buried)continue;const{x:w,y:F,z:X,level:ne,owner:te}=j,Ge=8*Q(ne),Se=[w*Ge,F*Ge,X*Ge];if(!Me(o,Se,Se.map(Ce=>Ce+Ge),o.radius))continue;const we=te*8+ne;x.has(we)||x.set(we,{owner:te,level:ne,bricks:[]}),x.get(we).bricks.push(j)}const l=[...x.values()],k=l.reduce((j,w)=>j+w.bricks.length,0);if(!k)return!1;if(se+k+2*L.size>Ze||$+l.length+Math.ceil(L.size/Pe)+bn*u.length-1>en)return be("command capacity");if(o.op===3&&(o.mask&o.paint)>>>30&&e.getGlassVariant&&Bn(!0)<0)return be("display capacity");if(!Pn(l))return!1;je??=Ve;for(const{owner:j,level:w,bricks:F}of l){const X=se;for(const te of F)tn(te,!1,En(te.slot));const ne=s.domains.get(j).levels&(2<<w)-1;D.push(["brush",Ke(X,w,{...o,owner:j,levels:ne}),8,F.length])}if(o.op===7&&D.push(j=>{for(const{bricks:w}of l)for(const{slot:F}of w)j.copyBufferToBuffer(E[4],F*512,E[2],F*me,512)}),o.op===3&&(o.mask&o.paint)>>>30&&ce(!0),o.op===3&&o.mask&3<<28&&(o.paint>>>28&3)===2)for(const j of u)j.mesh.geometry.userData.hasFacetedVertices=!0;if(o.op===4||o.op===6){const j=Q(o.level)*i*1.5;p.expandByScalar(j).intersect(J.mesh.geometry.boundingBox)}const C=new Map;for(const{owner:j,level:w}of l)C.set(j,Math.max(C.get(j)??0,Q(w)));if(o.op!==3){const j=new Map(s.domains);for(const w of C.keys()){const F=j.get(w);F.singleAdd&&j.set(w,{...F,singleAdd:null})}s.domains=j}for(const j of L.values()){const w=C.get(j.owner);if(!w)continue;const F=8*j.pitch,X=(2<<j.parents.length)*j.pitch+w,ne=[j.x*F-X,j.y*F-X,j.z*F-X];Me(o,ne,ne.map(te=>te+F+2*X),o.radius)&&U.add(j)}return!0}const d=B.plan(o,x=>s.occupied(x,o));if(d?.length===0)return!1;if(!d)return be("authored capacity");const h=An(o,G,d[0]?.bricks);if(!h)return be("display capacity");const m=new Set;for(const x of d)x.level>o.level&&(x.bricks=x.bricks.filter(l=>h.joined.has(l.owner)?(Kn(o,l)&&m.add(l),!0):!1));if(h.joined.size>1){const x=new Map;for(const l of h.joined)for(const k of B.owners.get(l)??[]){if(k.buried||m.has(k))continue;const C=k.level,j=o.levels&~s.domains.get(k.owner).levels&(1<<C)-1;if(!j||!pt(k,j,h.joined))continue;const w=C<<8|j;x.has(w)||x.set(w,{level:C,parents:j,bricks:[]}),x.get(w).bricks.push(k)}d.unshift(...[...x.values()].sort((l,k)=>l.level-k.level))}const q=h.leaves.length,S=d.reduce((x,l)=>x+l.bricks.length,0);if(se+S+2*q>Ze||$+d.length+Math.ceil(q/Pe)+bn*u.length-1>en)return be("command capacity");if(!S||!Pn(d))return!1;if(h.joined.size>1){for(const x of h.joined)if(x!==o.owner){for(const l of B.owners.get(x)??[])B.setOwner(l,o.owner);B.owners.delete(x)}for(let x=4;x<$*64;x+=64)h.joined.has(A[x])&&(A[x]=o.owner);he=0}je??=Ve;for(const{level:x,bricks:l,parents:k}of d){if(!l.length)continue;const C=se;for(const w of l){const F=w.slot===void 0;F&&(B.insert(w),B.setOwner(w,o.owner)),w.buried=m.has(w),tn(w,F||w.buried,En(w.slot))}const j=k?{...o,carve:2,levels:k}:o;D.push(["brush",Ke(C,x,j),8,l.length])}return o.op===0&&o.paint>>>30&&ce(!0),H.authoredVoxelSize=Q(o.level)*i,(o.paint>>>28&3)===2&&(J.mesh.geometry.userData.hasFacetedVertices=!0),Fe(h),L.size?o.carve?p.intersect(J.mesh.geometry.boundingBox):(_.makeEmpty().expandByPoint(P.fromArray(o.from)).expandByPoint(P.fromArray(o.to)).expandByScalar(o.radius+1.5*Q(o.level)),_.min.multiplyScalar(i),_.max.multiplyScalar(i),p.union(_)):p.makeEmpty(),!0}const sn=8192;let xe=sn,ge=null;const $e=24;function rn(){if(ge){for(const t of ge.ready.values())dn(t);ge=null}}function vt(t){if(ge&&G.pos.some((q,S)=>Math.abs(q-ge.eye[S])>=24)&&rn(),!ge){const q=t?{...G,lodRequests:xe}:G,S=An(null,q);if(!S||2*S.leaves.length>Ze||Math.ceil(S.leaves.length/Pe)+bn*u.length-1>en)return;if(!t)return Fe(S);const x=S.leaves.filter(l=>{const k=L.get(l.key);return!k||Ln(k,l)});if(x.length<=$e)return xe=Math.min(sn,xe*2),Fe(S);if(x.length-$e>u.length*K-L.size){if(xe>1){xe=Math.floor(xe/2);return}return H.atomicLodExceptions=(H.atomicLodExceptions??0)+1,Fe(S)}ge={plan:S,pending:x,ready:new Map,eye:G.pos}}const{plan:o,pending:d,ready:h}=ge;if(d.length<=$e)return ge=null,xe=Math.min(sn,xe*2),Fe(o,h);const m=Math.min($e,d.length-$e);for(let q=0;q<m;q++){const S=d.pop(),x=W.pop()??L.size+h.size,l={...S,globalSlot:x,page:u[Math.floor(x/K)],slot:x%K,box:new ke};_n(l,S),h.set(S.key,l),U.add(l)}}function Ln(t,o){return t.coarse!==o.coarse||t.fine!==o.fine||o.parents.length!==t.parents.length||o.parents.some((d,h)=>d!==t.parents[h])}function mt(t,o){f.updateWorldMatrix(!0,!0,!0),H.visibilityFallback=null;const d=t?.cameras?.[0]??t;v.equals(f.matrixWorld)?T&&T--:(rn(),v.copy(f.matrixWorld),T=12),G=null;const h=!T&&a==null;if(d?.matrixWorld&&h){t.cameras?.length||d.updateWorldMatrix?.(!0,!1),y.setFromMatrixPosition(d.matrixWorld);const k=t.cameras?.[1]?.matrixWorld;if(k&&y.lerp(g.setFromMatrixPosition(k),.5),f.worldToLocal(y).divideScalar(i),Number.isFinite(y.lengthSq())&&f.matrixWorld.determinant()!==0){G={pos:y.toArray()};const C=t.isArrayCamera||t.cameras?.length>0;C&&!o&&L.size<s.capacity*.7&&(G.farPitch=480),!o&&!D.length&&!U.size&&vt(C)}}const m=z??=[...L.values()];if(!t)return m;function q(k){return H.visibilityFallback=k,m}const S=t.isArrayCamera||t.cameras?.length>0,x=S?t.cameras:[t];if(!x?.length)return q("waiting for eyes");for(let k=0;k<x.length;k++){const C=x[k];S||C.updateWorldMatrix?.(!0,!1);const j=C?.projectionMatrix,w=C?.matrixWorldInverse,F=C?.coordinateSystem??t.coordinateSystem??Gn;if(!j?.isMatrix4||!w?.isMatrix4||j.equals(Qt)||F!==Gn&&F!==kt)return q("invalid eye");ae.multiplyMatrices(j,w).multiply(f.matrixWorld);const X=ae.determinant();if(!Number.isFinite(X)||X===0)return q("invalid transform");const ne=Z[k]??=new Mt;if(ne.setFromProjectionMatrix(ae,F,C.reversedDepth??t.reversedDepth),ne.planes.some(te=>!Number.isFinite(te.constant+te.normal.lengthSq())))return q("invalid frustum")}if(o&&S&&s.domains.size===1)return m;const l=m.filter(k=>x.some((C,j)=>Z[j].intersectsBox(k.box)));if(o&&S&&l.length&&l.length<m.length){const k=new Set(l.map(C=>C.owner));return m.filter(C=>k.has(C.owner))}return S&&!l.length?q("stereo all-miss"):l}function Vn(t,o,d,h,m,{buffers:q,groups:S}=J){const x=ze[o];let l=S.get(x);l||S.set(x,l=new Map),l.has(d)||l.set(d,Y.createBindGroup({layout:x.getBindGroupLayout(0),entries:nn[o].map(k=>({binding:k,resource:k===0?{buffer:q[0],offset:d,size:ot}:{buffer:q[k]}}))})),t.setPipeline(x),t.setBindGroup(0,l.get(d)),h&&t.dispatchWorkgroups(h,m,1)}function yt(){if(!_e())return!1;if(V)return!0;const t=Y.createCommandEncoder(),o=t.beginComputePass();Y.queue.writeBuffer(E[0],0,new Uint32Array(2)),L.size||Y.queue.writeBuffer(E[10],0,new Uint32Array([0,1,0,0,0]));for(const d of["brush","resample_interior","resolve","dual_interior","edges_interior","compact"])Vn(o,d,0,d==="brush"?1:0,1);return o.end(),Y.queue.submit([t.finish()]),V=!0,!0}function Fn(t,{strokeActive:o=!1}={}){if(Ve++,!L.size&&!D.length||!_e())return!1;const d=performance.now(),h=mt(t,o);if(oe&&!oe.truncated){const l=t?.cameras??(t?[t]:[]);Oe("frame",{strokeActive:o,world:f.matrixWorld.toArray(),stereo:!!t?.cameras,eyes:l.map(k=>({world:k.matrixWorld.toArray(),projection:k.projectionMatrix?.toArray(),coordinateSystem:k.coordinateSystem,reversedDepth:k.reversedDepth})),brushJobs:se,meshJobs:U.size,blocks:L.size})}if(!D.length&&!U.size&&ve.length===h.length&&h.every((l,k)=>ve[k]===l))return!1;H.lastBrushBricks=se,H.lastDisplayBlocks=U.size;const m=Y.queue,q=h===ve;for(const l of u)l.shown=q?l.previous:[],l.pending=[];for(const l of U)l.page.pending.push(l);if(U.clear(),!q)for(const l of h)l.page.shown.push(l);for(const l of u){if(l.retired){const w=Ke(0);A.set(l.retired,w/4+36),D.push(["reclaim",w,K/64,1,l]),l.retired=null}const k=l.shown,C=q||k.length===l.previous.length&&k.every((w,F)=>w===l.previous[F]);if(!l.pending.length&&C)continue;const j=Array.from({length:rt},()=>[]);for(const w of l.pending){const F=w.parents.length,X=F&&w.parents.findIndex(Boolean)===F-1;j[w.coarse?(X?8:1)+F:0].push(w)}if(l.ringHi){const w=l.ringLo*4;m.writeBuffer(l.buffers[12],w*4,l.ringInfo,w,l.ringHi*4-w),l.ringLo=K,l.ringHi=0}if(l.parentHi){const w=K*4+l.parentLo*8;m.writeBuffer(l.buffers[12],w*4,l.ringInfo,w,(l.parentHi-l.parentLo)*8),l.parentLo=K,l.parentHi=0}for(const[w,F]of j.entries()){if(!F.length)continue;const X=w>8,ne=X?"_flat":w?"":"_interior",te=w-(X?8:1),Ge=w?X?2197+xn[te]-xn[te-1]:xn[te]:1728;for(let Se=0;Se<F.length;Se+=Pe){const we=Ke(se),Ce=Math.min(Pe,F.length-Se);a==null&&X&&(A[we/4+17]=2);for(let gn=Se;gn<Se+Ce;gn++)tn(F[gn]);D.push(["resample"+ne,we,Math.ceil(Ge/64),Ce,l]),a==null&&D.push(["resolve",we,X?2:w?te+1:1,Ce,l]),D.push(["dual"+ne,we,w?16:12,Ce,l],["edges"+ne,we,w?12:8,Ce,l])}}if(!(ge&&C)){if(m.writeBuffer(l.buffers[10],0,new Uint32Array([0,1,0,0,0])),ue&&m.writeBuffer(l.buffers[15],0,new Uint32Array([0,1,0,0,0])),k.length){const w=Ke(se);for(const F of k)tn(F);D.push([ue?"compact_glass":"compact",w,k.length,1,l])}l.previous=k,l.mesh.visible=k.length>0,l.glass&&(l.glass.mesh.visible=ue)}}if(he!==B.revision){const{dirtyMin:l,dirtyMax:k}=B;k>l&&m.writeBuffer(E[1],l*4,B.table,l,k-l),B.dirtyMin=B.table.length,B.dirtyMax=0,he=B.revision}$&&m.writeBuffer(E[0],0,A,0,$*64),se&&m.writeBuffer(E[3],0,M,0,se*4);const S=Y.createCommandEncoder();if(S.copyBufferToBuffer)for(let l=0;l<R.length;l+=2)S.copyBufferToBuffer(E[2],R[l]*me,E[13],R[l+1]*me,me);let x;for(const l of D)if(typeof l=="function"){if(!S.copyBufferToBuffer)continue;x?.end(),x=null,l(S)}else x??=S.beginComputePass(),Vn(x,...l);return x?.end(),m.submit([S.finish()]),je!==null&&(H.triggerToSubmitFrames=Ve-je),je=null,ve=h,O.clear(),N.clear(),se=$=R.length=D.length=0,H.lastComputeCpuMs=performance.now()-d,!0}function Rn(){G=null,T=0,v.identity(),oe&&Oe("clear"),ce(!1);for(const t of[...pe,...Re])De(t);ee&&De(ee),ee=null,hn=[],pe.length=Re.length=Ie=0,p.makeEmpty(),B.clear(),z=null,L.clear(),ge=null,xe=sn,W.length=0,s.clear(),U.clear(),O.clear(),N.clear(),he=se=$=R.length=D.length=0,je=null,ve=[],H.visibilityFallback=null;for(const t of u){t.retired=new Uint32Array(16).fill(4294967295),t.previous=t.pending=t.shown=[];const{mesh:o}=t;o.visible=!1,o.geometry.boundingBox.makeEmpty(),o.geometry.boundingSphere.makeEmpty(),o.geometry.userData.hasFacetedVertices=!1}}function bt(){if(Le||(Le=!0,Rn(),f.removeFromParent(),!J))return;const t=Y.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const o of u.splice(0)){o.mesh.removeFromParent(),o.glass&&t.then(o.glass.release,o.glass.release),t.then(o.release,o.release);for(const d of o.owned)le.retire(d,t);o.groups.clear()}E.length=0,J=null}function On(){const t=le?.getStats(),o=i*Q(Math.max(0,B.levels.findLastIndex(h=>h))),d=i*Q(Math.max(0,B.levels.findIndex(h=>h)));return{...H,canUndo:!!pe.length,canRedo:!!Re.length,historyDepth:pe.length,hasGlass:ue,tableRevision:B.revision,displayPages:u.length,displayCapacity:u.length*K,...B.getStats(),voxelSize:d,minVoxelSize:o,chunks:B.entries.size,meshChunks:L.size,triangles:L.size?null:0,meshBackend:"gpu",activeBricks:B.entries.size,displayBlocks:L.size,interiorBlocks:s.interior,coarsenedRequests:s.coarsened,pagedBlocks:s.paged,displayRings:s.rings.slice(),ringBias:0,pendingLodBlocks:ge?.pending.length??0,lodSettling:s.eye===null,pendingDisplayBlocks:U.size,visibleBlocks:ve.length,gpuPeakBytes:t?.peakBytes??0,gpuLiveBytes:t?.liveBytes??0,gpuRetiredBytes:t?.retiredBytes??0,ready:!!J&&!Le}}function xt(t=new ke){return t.copy(p)}return{startRecording:ft,stopRecording:dt,beginStroke:Dn,endStroke:Cn,undo:()=>Tn(pe,Re),redo:()=>Tn(Re,pe),applyStrokeSegment:ht,warmupGpu:yt,flushCompute:Fn,getBounds:xt,getMeshGroup:()=>f,clear:Rn,dispose:bt,getStats:On,getTelemetry:On}}function li(n,e){const r=new ke,i=new Jn;i.boundingBox=new ke;const a={visible:!0,geometry:i},c=new Map,s=new Map([["v2",a]]);function u(g=new ke){return Bt(n,g),e.v2Engine?g.union(e.v2Engine.getBounds(r)):g}function y(){const g=n.getStats(),f=e.v2Engine?.getStats();if(!f)return g;const v={canUndo:f.canUndo,canRedo:f.canRedo};return f.meshChunks?{...g,...v,chunks:g.chunks+f.chunks,meshChunks:g.meshChunks+f.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:g.chunks?Math.max(g.voxelSize,f.voxelSize):f.voxelSize,minVoxelSize:g.chunks?Math.min(g.minVoxelSize,f.minVoxelSize):f.minVoxelSize}:{...g,...v}}return new Proxy(n,{set:(g,f,v)=>Reflect.set(g,f,v),get(g,f){if(f==="getStats")return y;if(f==="getBounds")return u;if((f==="meshBackend"||f==="chunkMeshes"||f==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(r).isEmpty())return f==="meshBackend"?"v2":f==="hasInstalledSurface"?!0:(g.meshBackend==="cpu"?i.boundingBox.copy(r):u(i.boundingBox),g.chunkMeshes.size?new Map(g.chunkMeshes).set("v2",a):s);const v=g[f];return typeof v!="function"?v:(c.has(v)||c.set(v,v.bind(g)),c.get(v))}})}export{Ht as APPEARANCE_BYTES,$t as ARENA_BYTES,Tt as AuthoredPool,Un as LIMIT_BYTES,K as PAGE_BLOCKS,Kt as PAGE_BYTES,zn as SLOT_QUADS,Mn as SLOT_VERTICES,It as V2Allocator,Wt as VERTEX_BYTES,Ct as brushLevel,ai as createClayV2Engine,li as createV2LayerView,lt as isWebGPUReady,oi as prewarmClayV2Pipelines};
