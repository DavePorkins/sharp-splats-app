import{G as ti,e as $n,g as _e,B as zt,V as Wn,a3 as vt,a as ii,e4 as si,a4 as rn,a1 as ri,d as oi,W as mt,d_ as ai,dt as li}from"./OrbitControls-D6f_Si5i.js";import{v as ui}from"./main-viKEbLcm.js";import{ak as ci}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const yt=224*1024*1024,Qn=new WeakMap;function fi(n){return Qn.has(n)||Qn.set(n,new di(n)),Qn.get(n)}class di{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:i}=e,s=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||s>yt)return null;let o;try{o=this.device.createBuffer(e)}catch{return null}return o?(this.#t.set(o,i),this.#e+=i,this.#i=Math.max(s,this.#i),o):null}retire(e,i){const s=this.#t.get(e);if(!s)return;this.#t.delete(e),this.#e-=s,this.#n+=s;const o=()=>{e.destroy(),this.#n-=s};if(!i)o();else return i.then(o,o)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:yt}}}const ln=24e3,Me=592,Tn=11e3,Ue=512*4,Pn=65536,bn=Pn-1;function xt(n,e,i,s){return(Math.imul(n,73856093)^Math.imul(e,19349663)^Math.imul(i,83492791)^Math.imul(s,2654435761))&bn}const We=4,un=7,bt=127/32,K=n=>16/(1<<n);function hi(n,e,i=0,s=1,o=!1){const l=Number.isFinite(s)&&s>1?Math.min(4,s):1,u=n/l;let c=o?3:u>=96*e?-4:u>=48*e?-3:u>=24*e?-2:u>=12*e?-1:3;if(l>1||o)for(;c>-We&&e*K(c+We)<n/26;)c--;return Math.max(-We,Math.min(i,c)||0)}function ge(n,e,i,s=0){return n+32768+65536*(e+32768+65536*(i+32768+65536*s))}const on=n=>Math.max(0,Math.min(1,n)),sn=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function pi(n){const e=n.color??[123,196,247],i=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,s=Math.max(i[0],i[1],i[2])<=1&&typeof e!="number"?255:1,o=c=>Math.round(on(i[c]*s/255)*255),l=on(n.translucency??(n.glass===!0?1:0)),u=l>0?Math.max(1,Math.round(3*l)):0;return(o(0)|o(1)<<8|o(2)<<16|Math.round(3*on(n.roughness??.65))<<24|Math.round(3*on(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|u<<30)>>>0||1}function gi(n,e){if(!n)return null;const i=sn(n.from??n.to).map(C=>C/e),s=sn(n.to??n.from).map(C=>C/e),o=n.radius/e,l=n.detailLevel??0;if(!Number.isInteger(l)||l<-We||l>3)return null;const u=We+hi(n.radius,e,l,n.detailDensity,!!n.fixedDetail),c=on(n.strength??1),f=on(n.blend??0)*o;if(![...i,...s,o,c,f].every(Number.isFinite)||!(o>0&&c>0)||!Number.isInteger(u)||u<0||u>un)return null;const p=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),d=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),m=sn(n.shapeScale??[1,1,1]),b=n.torusTubeRatio??.35,w=n.quaternion??[0,0,0,1],M=[...sn(w),w.w??w[3]],q=Math.hypot(...M),T=sn(n.plane?.point??(p===6?null:[0,0,0])).map(C=>C/e),N=sn(n.plane?.normal??(p===6?null:[0,1,0])),Y=Math.hypot(...N);if(p<0||p===2||d<0||!m.every(C=>Number.isFinite(C)&&C>0)||!Number.isFinite(b)||b<=.05||b>.95||![q,Y,...T].every(Number.isFinite)||!q||!Y)return null;const $=n.channels??{},J=["color","roughness","metallic","flatness","glass"].reduce((C,be,G)=>$[be]??G!==4?C|[16777215,3<<24,3<<26,3<<28,3<<30][G]:C,0),L=o*Math.max(1,...m)*(d===1?Math.sqrt(3):d===2||d===3?Math.SQRT2:1),E=s.map((C,be)=>C-i[be]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:p,shape:d,scale:m,tube:b,mask:J,point:T,normal:N.map(C=>C/Y),rotation:M.map(C=>C/q),complex:d!==0||m.some(C=>C!==1),from:i,to:s,delta:E,radius:L,brushRadius:o,level:u,strength:c,blend:f,carve:n.op==="carve",paint:pi(n)}}function Ie({from:n,delta:e},i,s,o){const l=[0,1];for(let u=0;u<3;u++){if(!e[u])continue;const c=(i[u]-n[u])/e[u],f=(s[u]-n[u])/e[u];c>0&&c<1&&l.push(c),f>0&&f<1&&l.push(f)}l.length>2&&l.sort((u,c)=>u-c);for(let u=1;u<l.length;u++){const c=(l[u-1]+l[u])/2;let f=0,p=0,d=0;for(let b=0;b<3;b++){const w=n[b]+c*e[b];if(w>=i[b]&&w<=s[b])continue;const M=n[b]-(w<i[b]?i[b]:s[b]);f+=e[b]**2,p+=e[b]*M,d+=M*M}const m=f?Math.max(l[u-1],Math.min(l[u],-p/f)):0;if((f*m+2*p)*m+d<=o*o)return!0}return!1}function Ln(n,e,i,s=0,o=0){const l=n.radius+o,u=[],c=[];let f=1;for(let d=0;d<3;d++)if(u[d]=Math.floor((Math.min(n.from[d],n.to[d])-l-s)/e),c[d]=Math.floor((Math.max(n.from[d],n.to[d])+l+s)/e),f*=c[d]-u[d]+1,u[d]<-32768||c[d]>32767||f>ln*8)return null;const p=[];for(let d=u[2];d<=c[2];d++)for(let m=u[1];m<=c[1];m++)for(let b=u[0];b<=c[0];b++){const w=[b*e-s,m*e-s,d*e-s],M=[w[0]+e+2*s,w[1]+e+2*s,w[2]+e+2*s];Ie(n,w,M,l)&&p.push({x:b,y:m,z:d,level:i,key:ge(b,m,d,i)})}return p}function jt(n,e,i=0){if(n.complex)return!1;const s=K(n.level),o=8*K(e.level),l=n.radius-s/32,u=n.carve?l-Math.sqrt(3)*s:Math.sqrt(Math.max(0,l*l-.75*s*s));return At(n,e,o,u-i)}function St(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||At(n,e,8*K(e.level),n.radius))}function At(n,e,i,s){if(s<=i/2)return!1;const[o,l,u]=n.delta,c=o*o+l*l+u*u||1;for(let f=0;f<8;f++){const p=(e.x+(f&1))*i-n.from[0],d=(e.y+(f>>1&1))*i-n.from[1],m=(e.z+(f>>2))*i-n.from[2],b=Math.max(0,Math.min(1,(p*o+d*l+m*u)/c));if((p-b*o)**2+(d-b*l)**2+(m-b*u)**2>=s*s)return!1}return!0}class vi{table=new Int32Array(Pn*4);entries=new Map;owners=new Map;levels=new Uint32Array(un+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];slotLimit=0;freePaint=[];paintLimit=0;promote(e){e.dense=this.freePaint.pop()??++this.paintLimit}shifted=new Set;removeHash(e){let i=e.hash/4;for(let s=i+1&bn;;s=s+1&bn){const o=s*4,l=this.table[o+3];if(!l)break;const u=this.table[o],c=this.table[o+1],f=this.table[o+2],p=l>>>29,d=xt(u,c,f,p);(i-d&bn)>=(s-d&bn)||(this.table.copyWithin(i*4,o,o+4),this.entries.get(ge(u,c,f,p)).hash=i*4,this.shifted.add(i*4),i=s)}this.table.fill(0,i*4,i*4+4),this.shifted.add(i*4),this.revision++}reclaim(e){let i=0;for(const s of this.entries.values()){if(!(s.buriedAt<=e))continue;this.removeHash(s),this.entries.delete(s.key);const o=this.owners.get(s.owner);o?.delete(s)&&!o.size&&this.owners.delete(s.owner),this.levels[s.level]--,this.free.push(s.slot),s.dense&&this.freePaint.push(s.dense),i++}return i}restore(e){this.clear();const i=new Set,s=new Set;for(const o of e){i.add(o.slot),o.dense&&(s.add(o.dense),this.paintLimit=Math.max(this.paintLimit,o.dense));const l={...o};this.insert(l),this.setOwner(l,o.owner)}for(let o=this.paintLimit;o>0;o--)s.has(o)||this.freePaint.push(o);for(let o=this.slotLimit-1;o>=0;o--)i.has(o)||this.free.push(o)}clear(){this.revision++,this.free.length=this.slotLimit=0,this.freePaint.length=this.paintLimit=0,this.shifted.clear(),this.entries.clear(),this.owners.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}planPaint(e,i,s,o=Tn){const l=new Map;let u=o-this.paintLimit+this.freePaint.length;if(i.op>3)return l;for(const{bricks:c}of e)for(const f of c){if(f.dense||s?.has(f))continue;let p=f.uniform,d=!1;if(i.op===3)d=((p&~i.mask|i.paint&i.mask)>>>0||1)!==p;else if(i.carve||(p??=i.paint,d=p!==i.paint),f.level===i.level&&!d){for(let w=f.level-1;w>=0&&!d;w--){if(!(i.levels&1<<w))continue;const M=f.level-w;for(let q=f.z>>M;q<=f.z+1>>M;q++)for(let T=f.y>>M;T<=f.y+1>>M;T++)for(let N=f.x>>M;N<=f.x+1>>M;N++){const Y=this.entries.get(ge(N,T,q,w));!Y||Y.buried||(p??=Y.uniform,(Y.dense||p!==Y.uniform)&&(d=!0))}}const m=i.levels&(1<<f.level)-1,b=m?31-Math.clz32(m&-m):0;i.carve&&i.radius>=bt*K(b)&&(p??=0,p&&(d=!0))}if(d&&--u<0)return null;(d||p!==f.uniform)&&l.set(f,{mixed:d,word:p})}return l}plan(e,i){const s=[];let o=0;for(let l=e.level;l<=un;l++){if(l>e.level&&!this.levels[l])continue;const u=8*K(l),c=bt*K(l)+e.blend,f=e.delta.reduce((m,b)=>m*(1+(Math.abs(b)+2*(e.radius+c))/u),1);let p;if(l>e.level&&f>this.entries.size){p=[];for(const m of this.entries.values()){if(m.level!==l||m.buried)continue;const b=[m.x*u,m.y*u,m.z*u];Ie(e,b,b.map(w=>w+u),e.radius+c)&&p.push(m)}}else if(p=Ln(e,u,l,0,c),!p)return null;const d=[];for(const m of p){if(e.carve&&i&&!i(m))continue;const b=this.entries.get(m.key);if(!(b?.buried&&l>e.level)){if(b)d.push(b);else if(l===e.level){if(e.carve&&this.entries.size===ln)continue;d.push(m),o++}}}d.length&&s.push({level:l,bricks:d})}return this.entries.size+o<=ln?s:null}insert(e){const{x:i,y:s,z:o,level:l}=e;e.slot??=this.free.pop()??this.slotLimit,this.slotLimit=Math.max(this.slotLimit,e.slot+1),this.revision++,this.entries.set(e.key,e),this.levels[l]++;let u=xt(i,s,o,l);for(;this.table[u*4+3];)u=u+1&Pn-1;e.hash=u*4,this.markHash(e.hash),this.table.set([i,s,o,l<<29|e.slot+1],e.hash)}setOwner(e,i){this.revision++,e.owner!==i&&this.owners.get(e.owner)?.delete(e),this.owners.has(i)||this.owners.set(i,new Set),this.owners.get(i).add(e),e.owner=i,this.markHash(e.hash),this.table[e.hash+3]=e.level<<29|i<<15|e.slot+1}}const he=Object.freeze({solid:!0}),tt=Object.freeze({}),cn=n=>8*K(n),dn=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),Cn=[1,3,9].map(n=>{let e=0;for(let i=0;i<27;i++)Math.floor(i/n)%3===0&&(e|=1<<i);return e});Cn.push(...Cn.map((n,e)=>n<<[2,6,18][e]));function Fe(n,e,i=0,s){const o=K(n.level),l=cn(e.level),u=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,c=i+(!u&&(n.carve||n.blend)?o:o/32),f=u?n.blend:.5*n.blend+(n.blend||n.carve?.5*o:0);if(!n.delta[1]&&!n.delta[2]){const[d,m,b]=n.from,w=d+n.delta[0],M=Math.max(0,e.x*l-c-(s?.[0]??0)-Math.max(d,w),Math.min(d,w)-((e.x+1)*l+c+(s?.[3]??0))),q=Math.max(0,e.y*l-c-(s?.[1]??0)-m,m-((e.y+1)*l+c+(s?.[4]??0))),T=Math.max(0,e.z*l-c-(s?.[2]??0)-b,b-((e.z+1)*l+c+(s?.[5]??0)));return M*M+q*q+T*T<=(n.radius+f)**2}if(s){const d=[e.x,e.y,e.z];return Ie(n,d.map((m,b)=>m*l-c-s[b]),d.map((m,b)=>(m+1)*l+c+s[b+3]),n.radius+f)}const p=[e.x*l-c,e.y*l-c,e.z*l-c];return Ie(n,p,p.map(d=>d+l+2*c),n.radius+f)}function En(n){if(n===he)return 1;if(!n?.children)return 0;let e=0;for(const i of n.children)e+=En(i);return e}function wt(n){const{node:e}=n;if(e===he||e===tt)return 255;let i=0;for(let s=0;s<8;s++)(e.children?e.children[s]:$e(e,dn(n,s),s))&&(i|=1<<s);return i}function $e(n,e,i){if(n?.children)return n.children[i];if(!n?.add)return n;if(Fe(n.add,e))return jt(n.add,e)?he:n}function qt(n,e){if(e.complex)return!1;const i=e.radius-n.radius-(n.blend?.5*K(n.level):0);return i<0?!1:n.from.every((s,o)=>s===e.from[o]&&n.to[o]===e.to[o])?!0:i>.001&&Ie(e,n.from,n.from,i-.001)&&Ie(e,n.to,n.to,i-.001)}function _t(n,e){return e.carve&&n.level===e.level&&qt(n,e)}function It(n,e,i,s){if(!n&&i.carve||n===he&&!i.carve||!Fe(i,e))return n;if(jt(i,e))return i.carve?void 0:he;const o=n?.add;if(!(o&&_t(o,i))){if(e.level<s||n?.children){const l=[];for(let u=0;u<8;u++){const c=dn(e,u);l.push(It($e(n,c,u),c,i,s))}return n?.children&&l.every((u,c)=>u===n.children[c])?n:l.every(u=>!u)?void 0:l.every(u=>u===he)?he:{children:l}}return n?tt:{add:i}}}function Yn(n,e,i=380,s=!1){if(n.fixedDetail)return n.residentTarget;const{x:o,y:l,z:u,level:c}=n,f=cn(c),p=Math.max(0,Math.abs(e[0]-(o+.5)*f)-.5*f),d=Math.max(0,Math.abs(e[1]-(l+.5)*f)-.5*f),m=Math.max(0,Math.abs(e[2]-(u+.5)*f)-.5*f),b=Math.sqrt(p*p+d*d+m*m);let w=n.residentTarget;for(;w>0&&b>i*K(w);)w--;for(;w<n.authoredLevel;){const M=n.pressureLimit!=null&&w>=n.pressureLimit;if(M&&!s||b>=(M?120:240)*K(w+1))break;w++}return w}function Vn(n,{x:e,y:i,z:s,level:o}){let l=n.get(ge(e>>o,i>>o,s>>o))?.node;for(let u=1;u<=o&&l;u++){const c={x:e>>o-u,y:i>>o-u,z:s>>o-u,level:u};l=$e(l,c,c.x&1|(c.y&1)<<1|(c.z&1)<<2)}return l}function mi(n,e,i,s){const o=(1<<s)-1,l=1<<s-1;let u=8192,c=1;for(const f of[n,e,i]){const p=f&o;p*8<=l&&(u|=u>>c),(o-p)*8<=l&&(u|=u<<c),c*=3}return u}function yi(n,e,{bounds:i,cmd:s}){const o=Cn.indexOf(e.coarse);if(o<0||e.owner!==s.owner||e.levels!==1<<e.level)return!1;const l=o%3,u=[e.x,e.y,e.z],c=e.pitch,f=(u[l]*8+(o<3?0:8))*c;if(o<3?i[l]<=f+c:i[l+3]>=f-c)return!1;const p=1<<Math.max(n.parents.length,e.parents.length),d=u.map(b=>Math.floor((b*8-1)/p)*p*c),m=u.map(b=>Math.ceil((b*8+9)/p)*p*c);return o<3?m[l]=f+c:d[l]=f-c,!Ie(s,d,m,s.radius+c/32)}function _n(n,e,i){return n.coarse!==e.coarse||n.fine!==e.fine?!0:n.dependencies.length===e.dependencies.length&&n.dependencies.every((s,o)=>s===e.dependencies[o])?!1:!i||!yi(n,e,i)}function xi(n,e,i,s){const o=new Map;function l(M,q,T,N){const Y=ge(M,q,T,N);if(o.has(Y))return;const $=Vn(i,{x:M,y:q,z:T,level:N});!$||$===he||o.set(Y,{x:M,y:q,z:T,level:N,node:$})}for(const{x:M,y:q,z:T,level:N,residentTarget:Y}of n.values())for(let $=Y-1;$>=0;$--){const J=N-$;l(M>>J,q>>J,T>>J,$)}const u=(M,q,T,N)=>o.has(ge(M,q,T,N));function c(M,q,T,N,Y,$,J){const L=o.get(ge(N,Y,$,J)),{node:E}=L;if(!E||E===he)return!1;for(let C=0;C<8;C++)if(!(N!==M&&(C&1)!==+(N<M)||Y!==q&&(C>>1&1)!==+(Y<q)||$!==T&&C>>2!==+($<T))&&(E.children?E.children[C]:$e(E,dn(L,C),C)))return!0;return!1}const f=new Set,p=new Set;function d({x:M,y:q,z:T,level:N},Y){const $=ge(M,q,T,N);for(let J=-1;J<=1;J++)for(let L=-1;L<=1;L++)for(let E=-1;E<=1;E++)Y.add($+E+65536*L+4294967296*J)}if(s){for(const[M,q]of o){const T=s.nodes.get(M);T?T.node!==q.node&&wt(T)!==wt(q)&&d(q,p):d(q,f)}for(const[M,q]of s.nodes)o.has(M)||d(q,f)}const m=new Map,b=new Map;function w({x:M,y:q,z:T,level:N},Y,$){if(!$&&!p.has(Y)&&s?.maskCache.has(Y)){const R=s.maskCache.get(Y);return m.set(Y,R),R}let J=0,L=0;if(e==null){let R=1;for(let X=T-1;X<=T+1;X++)for(let V=q-1;V<=q+1;V++)for(let Z=M-1;Z<=M+1;Z++,R<<=1)N&&!u(Z>>1,V>>1,X>>1,N-1)?J|=R:u(Z,V,X,N)&&c(M,q,T,Z,V,X,N)&&(L|=R)}const E=[];if(J)for(let R=1;R<=N;R++){const X=ge(M>>R,q>>R,T>>R,N-R);if(b.has(X)){E.push(b.get(X));continue}let V=0,Z=1;for(let we=-1;we<=1;we++)for(let Be=-1;Be<=1;Be++)for(let ie=-1;ie<=1;ie++,Z<<=1)u((M>>R)+ie,(q>>R)+Be,(T>>R)+we,N-R)||(V|=Z);b.set(X,V),E.push(V)}for(;E.length;){const R=(1<<E.length)-1;let X=8192;for(const[V,Z]of[[M,1],[q,3],[T,9]])(V&R)===0&&(X|=X>>Z),(V&R)===R&&(X|=X<<Z);if(E.at(-1)&X)break;E.pop()}const C=K(N),be=Array(6).fill(2*C),G=[];for(let R=1;R<=E.length;R++){const X=(1<<R)-1;let V=8192;M&X?(M&X)===X&&(V|=V<<1):V|=V>>1,q&X?(q&X)===X&&(V|=V<<3):V|=V>>3,T&X?(T&X)===X&&(V|=V<<9):V|=V>>9,V&=E[R-1],G.push(R<4?V:E[R-1]&mi(M,q,T,R));const Z=(2<<R)*C;for(let we=0;we<6;we++)V&Cn[we]&&(be[we]=Z)}const ve={coarse:J,fine:L,parents:E,dependencies:G,pads:be};return m.set(Y,ve),ve}return{masks:w,nodes:o,maskCache:m,ancestors:f}}function In(n,e){const i=n.delta,s=e.delta,o=n.from.map((q,T)=>q-e.from[T]),l=(q,T)=>q[0]*T[0]+q[1]*T[1]+q[2]*T[2],u=l(i,i),c=l(s,s),f=l(i,s),p=l(i,o),d=l(s,o),m=u*c-f*f,b=n.radius+e.radius+.5*Math.max(n.blend,e.blend),w=(q,T)=>(o[0]+q*i[0]-T*s[0])**2+(o[1]+q*i[1]-T*s[1])**2+(o[2]+q*i[2]-T*s[2])**2<=b*b,M=q=>Math.max(0,Math.min(1,q));if(m>0){const q=(f*d-c*p)/m,T=(u*d-f*p)/m;if(q>=0&&q<=1&&T>=0&&T<=1&&w(q,T))return!0}return w(0,M(d/(c||1)))||w(1,M((d+f)/(c||1)))||w(M(-p/(u||1)),0)||w(M((f-p)/(u||1)),1)}function Dt(n,e,i){return!n||n===e?e:e?n===he||e===he?he:!n.children&&!e.children?tt:{children:Array.from({length:8},(o,l)=>{const u=dn(i,l);return Dt($e(n,u,l),$e(e,u,l),u)})}:n}function Tt(n,e,i){return!n||!Fe(i,e)?!1:n.add?In(n.add,i):!n.children||n.children.some((s,o)=>Tt(s,dn(e,o),i))}function Pt(n,e,i){if(n===e)return!0;if(!n||!e||n===he||e===he)return!1;if(!i)return En(n)===En(e);if(!n.children||!e.children)return!1;for(let s=0;s<8;s++)if(!Pt(n.children[s],e.children[s],i-1))return!1;return!0}function bi(n,e,i,s){const o=n.singleAdd;function l(){return n.requests===s.shared&&(n.requests=new Map(n.requests)),n.requests}if(e.coversFineStroke=!!(o&&o.level>e.level&&!o.complex&&qt(o,e)),e.coversFineStroke&&(l().clear(),s.ok=!1),o&&e.carve&&(e.coversFineStroke||_t(o,e)))return s.ok=!1,n.roots.clear(),l().clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const u=e.level,c=K(u),f=i??0,p=i??Math.min(un,u+1),d=Ln(e,cn(f),f,c,e.blend+.5*c);if(!d)return!1;for(const m of d){const b=n.roots.get(m.key)?.node,w=It(b,m,e,p);s.ok&&!Pt(b,w,s.depth)&&(s.ok=!1),w?n.roots.set(m.key,{b:m,node:w}):n.roots.delete(m.key)}if(i==null&&u){const m=Ln(e,cn(u),u,c,e.blend+.5*c);if(!m)return!1;for(const b of m){if(!Fe(e,b))continue;const w=n.requests.get(b.key);if(w?.residentTarget===u){e.fixedDetail&&!w.fixedDetail&&l().set(b.key,{...w,fixedDetail:!0});continue}if(s.ok){const M=Vn(n.roots,b);if(!M||M===he)continue;s.cut.nodes.has(ge(b.x>>1,b.y>>1,b.z>>1,u-1))||(s.ok=!1)}l().set(b.key,{...b,authoredLevel:u,residentTarget:u,fixedDetail:e.fixedDetail,stamp:e.sequence})}}if(n.requests.size&&(!s.ok||u<s.depth)){const m=new Set(d.map(b=>b.key));for(const[b,w]of n.requests){if(!m.has(ge(w.x>>w.level,w.y>>w.level,w.z>>w.level)))continue;const M=Vn(n.roots,w);(!M||M===he||St(e,w))&&(s.ok=!1,l().delete(b))}}return n.levels|=1<<u,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function Jn(n,e){const i=cn(n.level);return((n.x+.5)*i-e[0])**2+((n.y+.5)*i-e[1])**2+((n.z+.5)*i-e[2])**2}class wi{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.pressure=!1,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[],this.leaves=[]}constructor(e,i){this.capacity=e,this.fixed=i==null?null:i+We,this.clear()}needsUpdate(e,i,s,o){for(const l of this.domains.values())if(!l.fixedOnly)for(const u of l.requests.values()){const c=Yn(u,e,i,o);if(c<u.residentTarget||s&&c>u.residentTarget)return!0}return!1}occupied(e,i){const{x:s,y:o,z:l,level:u}=e;if(this.fixed!=null){const f=this.fixed-u;for(const p of this.domains.values())if(!(p.singleAdd&&!In(p.singleAdd,i))){if(f<=0){if(p.roots.has(ge(s>>-f,o>>-f,l>>-f,this.fixed)))return!0}else for(const{b:d}of p.roots.values())if(d.x>>f===s&&d.y>>f===o&&d.z>>f===l)return!0}return!1}const c=this.rootOwners.get(ge(s>>u,o>>u,l>>u));if(c)for(const f of c){const p=this.domains.get(f);if(!(p.singleAdd&&!In(p.singleAdd,i))&&Vn(p.roots,e))return!0}return!1}plan(e,i,s){const o=i?.pos??this.eye,l=i?.farPitch,u=this.rings.reduce((H,W)=>H+W,0),c=i?.softTarget&&(!e||e.fixedDetail)&&[...this.domains.values()].every(H=>H.fixedOnly),f=c?Math.floor(this.capacity*.9):i?.softTarget??1/0,p=c?Math.floor(this.capacity*.8):i?.lowTarget??f,d=u>(this.pressure?p:f),m=!d&&u<p&&i?.refine!==!1,b=m&&i?.refine===!0;if(!e){if(this.fixed!=null||!o||this.eye&&Math.abs(o[0]-this.eye[0])<24&&Math.abs(o[1]-this.eye[1])<24&&Math.abs(o[2]-this.eye[2])<24)return;if(!this.paged&&!d&&!this.needsUpdate(o,l,m,b)){this.eye=o;return}}const w=new Map(this.domains),M=new Set,q={ok:!1,depth:this.rings.findLastIndex(Boolean)};let T=this.nextOwner,N;if(e){for(const B of s??[])B.owner&&M.add(B.owner);const H=Ln(e,cn(0),0,K(e.level),e.blend+.5*K(e.level));if(!H)return null;if(this.fixed!=null)for(const B of w.keys())M.add(B);else for(const B of H)for(const P of this.rootOwners.get(B.key)??[]){if(M.has(P))continue;const O=w.get(P);(O.singleAdd?In(O.singleAdd,e):Tt(O.roots.get(B.key).node,B,e))&&M.add(P)}let W=M.size?Math.min(...M):T++;const ue=B=>this.cuts.get(w.get(B))?.leaves.length??0;for(const B of M)ue(B)>ue(W)&&(W=B);const re=w.get(W);q.shared=M.size===1?re.requests:null;const x={owner:W,fixedOnly:!!(e.fixedDetail&&(!re||re.fixedOnly)),levels:re?.levels??0,roots:new Map(re?.roots),requests:q.shared??new Map(re?.requests),fresh:!re,singleAdd:M.size===1?re.singleAdd:null};for(const B of M){if(B===W)continue;const P=w.get(B);x.levels|=P.levels,x.fixedOnly&&=P.fixedOnly;for(const[O,{b:F,node:se}]of P.roots)x.roots.set(O,{b:F,node:Dt(x.roots.get(O)?.node,se,F)});for(const[O,F]of P.requests)(x.requests.get(O)?.residentTarget??-1)<F.residentTarget&&x.requests.set(O,F);w.delete(B)}if(e.sequence=this.sequence+1,e.owner=W,q.cut=this.cuts.get(re),q.ok=this.fixed==null&&M.size===1&&q.cut&&this.leaves.length<=this.capacity&&(re.levels&1<<e.level)!==0&&e.level>=31-Math.clz32(re.levels),!bi(x,e,this.fixed,q))return null;if(!e.complex&&!e.blend&&!e.carve&&x.levels===1<<e.level){const B=e.radius+K(e.level)/32,P=[...e.from.map((O,F)=>Math.min(O,e.to[F])-B),...e.from.map((O,F)=>Math.max(O,e.to[F])+B)];x.bounds=P;for(const O of M){const F=this.domains.get(O).bounds;if(!F){x.bounds=null;break}M.size===1&&(N={bounds:F,cmd:e});for(let se=0;se<3;se++)P[se]=Math.min(P[se],F[se]),P[se+3]=Math.max(P[se+3],F[se+3])}}e.levels=x.levels,w.set(W,x)}let Y=!1,$=!1,J=i?.lodRequests??1/0,L=e&&i?.pos&&this.fixed==null?this.strokeView:null;const E=e&&i?.pos&&this.fixed==null&&(!L||o.some((H,W)=>Math.abs(H-L.eye[W])>=24)||e.to.some((H,W)=>Math.abs(H-L.to[W])>=24));if((E||e&&i?.softTarget&&this.fixed==null)&&(L={eye:o,to:e.to}),!e||E&&!i.softTarget)for(const[H,W]of w){let ue;for(const[re,x]of W.requests){let B=Yn(x,o,l,b);if(!(!e&&B>x.residentTarget&&!m)&&!(e&&(B>=x.residentTarget||x.stamp===e.sequence||Fe(e,x)||(B=Math.max(B,Yn(x,e.to)),B>=x.residentTarget)))&&B!==x.residentTarget){if(!e&&Number.isFinite(J)){if(!J){$=!0;break}J--}!e&&B<x.residentTarget-2&&(B=x.residentTarget-2,$=!0),Y=!0,ue??=new Map(W.requests),ue.set(re,{...x,residentTarget:B})}}ue&&w.set(H,{...W,requests:ue})}if(q.ok&&!Y){const H=q.cut,W=[],ue=K(e.level);if(!H.runs){H.runs=[];for(let P=0;P<H.leaves.length;P+=32){const O=[1/0,1/0,1/0],F=[-1/0,-1/0,-1/0],se=Math.min(P+32,H.leaves.length);for(let ne=P;ne<se;ne++){const le=H.leaves[ne],Le=8*le.pitch,pe=[le.x,le.y,le.z];for(let oe=0;oe<3;oe++)O[oe]=Math.min(O[oe],pe[oe]*Le-le.pads[oe]),F[oe]=Math.max(F[oe],(pe[oe]+1)*Le+le.pads[oe+3])}H.runs.push({lo:O,hi:F,i:P,end:se})}}const re=e.radius+e.blend+3*ue,x=e.from.map((P,O)=>Math.min(P,e.to[O])-re),B=e.from.map((P,O)=>Math.max(P,e.to[O])+re);for(const{lo:P,hi:O,i:F,end:se}of H.runs)if(!(O[0]<x[0]||O[1]<x[1]||O[2]<x[2]||P[0]>B[0]||P[1]>B[1]||P[2]>B[2]))for(let ne=F;ne<se;ne++){const le=H.leaves[ne];Fe(e,le,ue,le.pads)&&W.push(le)}return this.cuts.set(w.get(e.owner),H),{domains:w,joined:M,edited:e.owner,nextOwner:T,sequence:e.sequence,leaves:this.leaves,changed:W,local:!0,strokeView:L,eye:null,rings:this.rings,interior:this.interior,coarsened:this.coarsened,paged:this.paged}}const C=[...w.values()],be=e?.to??o;let G,ve,R=0,X=0;const V=this.capacity,Z=e&&i?.activeBudget,we=e&&i?.activeBudget!=null,Be=d&&(!e||Z);let ie,U=Be?Math.min(p,V):V;for(let H=0;;H++){G=[],ve=0;for(const{owner:x,levels:B,requests:P,roots:O}of C){const F=w.get(x),se=!H&&this.cuts.get(F);if(se){ve+=se.interior;for(const ce of se.leaves)G.push(ce);continue}const ne=G.length,le=ve,{masks:Le,nodes:pe,maskCache:oe,ancestors:Oe}=xi(P,this.fixed,O,this.cuts.get(this.domains.get(x))),ze=(ce,fe,en=!1)=>{if(!fe)return;const{x:nn,y:hn,z:kn,level:pn}=ce,De=ge(nn,hn,kn,pn);if(en||=Oe.has(De),pe.has(De))for(let de=0;de<8;de++){const je=dn(ce,de);ze(je,$e(fe,je,de),en)}else if(fe===he)ve++;else{fe.children&&(ve+=En(fe));const de=Le(ce,De,en);let je=de.leaf;(!je||je.levels!==B)&&(je={...ce,key:x+"/"+De,pitch:K(pn),owner:x,levels:B,coarse:de.coarse,fine:de.fine,parents:de.parents,dependencies:de.dependencies,pads:de.pads,changed:!1},de.leaf=je),G.push(e&&x===e.owner&&Fe(e,ce,K(e.level),de.pads)?{...je,changed:!0}:je)}};for(const{b:ce,node:fe}of O.values())ze(ce,fe);G.length<=V&&this.cuts.set(F,{nodes:pe,maskCache:oe,interior:ve-le,leaves:G.slice(ne).map(ce=>ce.changed?{...ce,changed:!1}:ce)})}if(this.fixed!=null){if(G.length>this.capacity)return null;break}if(Z&&H){let x=0;for(const B of G){if(B.changed)continue;const P=ie.get(B.key);(!P||_n(P,B,N))&&x++}if(x>Z)return ie.size>V?null:this.plan(e,{...i,activeBudget:0},s)}if(!e&&m&&G.length>f){this.eye=o;return}if(G.length<=U)break;if(we&&!Z)return null;if(Z&&!H&&(ie=new Map(G.map(x=>[x.key,x]))),Be&&H&&G.length<=V){$=!0;break}if(H>=2&&G.length<=V)break;if(H===3){if(G.length>V)return null;break}if(Be||(U=Math.floor(V*.8)),!R)for(const[x,B]of C.entries())C[x]={...B,requests:new Map(B.requests)},w.set(B.owner,C[x]);const W=[];for(const{requests:x}of C)for(const B of x.values()){if(B.fixedDetail&&!c&&G.length<=V||!B.residentTarget||e&&(B.stamp===e.sequence||Fe(e,B)))continue;let P=Jn(B,be);if(Be&&G.length<=V){if(e?P=Math.min(P,Jn(B,o)):this.strokeView&&(P=Math.min(P,Jn(B,this.strokeView.to))),P<24**2)continue;P/=K(B.residentTarget)**2}W.push({requests:x,b:B,dist:P})}if(!W.length){if(G.length<=V)break;return null}if(Z){const x=W.reduce((O,F)=>O.dist>=F.dist?O:F),B=O=>{const F=O.level-O.residentTarget+1;return ge(O.x>>F,O.y>>F,O.z>>F,O.residentTarget-1)},P=B(x.b);for(const{requests:O,b:F}of W)O!==x.requests||B(F)!==P||(O.set(F.key,{...F,residentTarget:F.residentTarget-1,pressureLimit:F.residentTarget-1}),R++);continue}W.sort((x,B)=>B.dist-x.dist);const ue=Math.max(Math.ceil(W.length/4),Math.ceil((G.length-U)*1.5)),re=Be&&G.length<=V?Math.min(W.length,i.lodRequests??1/0,256,Math.max(8,2*(G.length-U))):H===2?W.length:Math.min(W.length,ue);for(let x=0;x<re;x++){const{requests:B,b:P}=W[x],O=H===2?0:P.residentTarget-1;B.set(P.key,{...P,residentTarget:O,pressureLimit:O})}R+=re}const Ze=Array(un+1).fill(0);for(const H of G)Ze[H.level]++;return{domains:w,joined:M,air:N,edited:e?.owner,nextOwner:T,sequence:e?.sequence??this.sequence,leaves:G,strokeView:e?L:this.strokeView,local:e&&!R&&!Y&&M.size<=1,eye:$||e?null:o,pressure:G.length>(d?p:f),rings:Ze,interior:ve,coarsened:this.coarsened+R,paged:X}}commit({leaves:e,joined:i,air:s,edited:o,local:l,changed:u,...c}){if(o&&!u&&this.fixed==null){for(const f of i)for(const p of this.domains.get(f).roots.keys()){const d=this.rootOwners.get(p);d.delete(f),d.size||this.rootOwners.delete(p)}for(const f of c.domains.get(o).roots.keys())this.rootOwners.has(f)||this.rootOwners.set(f,new Set),this.rootOwners.get(f).add(o)}this.leaves=e,Object.assign(this,c)}}const ki=`// Distances and positions are in base voxel units. Only coverage bits make
// inherited samples authoritative. Missing corner weight goes to the parent.
struct Brick {
  sdf: array<u32, 128>,
  material: vec4u, // uniform word, one-based dense slot, reserved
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

@group(0) @binding(16) var<storage, read_write> paintPool: array<u32>;

fn paintAt(word: u32, dense: u32, i: u32) -> u32 {
  if (dense == 0u) { return word; }
  return paintPool[(dense-1u)*512u+i];
}

fn lookup(b: vec3i, level: u32, owner: u32) -> u32 {
  let p = vec3u(b);
  let length = arrayLength(&table);
  var h = ((p.x * 73856093u) ^ (p.y * 19349663u) ^ (p.z * 83492791u) ^ (level * 2654435761u)) & (length - 1u);
  for (var i = 0u; i < length; i++) {
    let entry = table[h];
    if (entry.w == 0) { break; }
    if ((u32(entry.w) >> 29u) == level && all(entry.xyz == b)) {
      if (((u32(entry.w) >> 15u) & 16383u) != owner) { break; }
      return (u32(entry.w) & 32767u) - 1u;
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
        let color = paintAt(pool[slot].material.x, pool[slot].material.y, i);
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
      let color = paintAt(pool[slot].material.x, pool[slot].material.y, i);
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
`,Mi=`struct Snapshot {
  brick: Brick,
  paint: array<u32,512>,
}
@group(0) @binding(13) var<storage, read_write> history: array<Snapshot>;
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
  // The second half of jobs holds immutable before/after descriptors.
  // Eight workgroups can promote one brick without racing on its header.
  let info = vec4u(jobs[arrayLength(&jobs)/2u + cfg.first + g.y]);
  let fresh = job.w < 0;
  let packedJob = select(u32(job.w), u32(~job.w), fresh);
  let slot = packedJob & 65535u;
  let i = g.x * 64u + lane;
  // A second transaction can touch an earlier dispatch's output in this
  // submission. Each lane saves its own bytes before the writes below.
  let saved = packedJob >> 16u;
  if (saved != 0u) {
    if (info.w != 0u) {
      history[saved-1u].paint[i] = paintPool[(info.w-1u)*512u+i];
    }
    if (i == 0u) { history[saved-1u].brick.material = pool[slot].material; }
    if (lane < 16u) {
      let j = g.x * 16u + lane;
      history[saved-1u].brick.sdf[j] = pool[slot].sdf[j];
    }
    if (lane < 2u) {
      let j = g.x * 2u + lane;
      history[saved-1u].brick.coverage[j] = pool[slot].coverage[j];
    }
  }
  if (i == 0u && cfg.carve != 7u) {
    pool[slot].material = vec4u(info.zw,0u,0u);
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
    old = Sample(distanceAt(slot, i, scale), paintAt(info.x, info.y, i));
  } else if (cfg.carve < 2u && !finer) {
    old = authoredField(p, cfg.levels & ((1u << cfg.level) - 1u), cfg.owner);
  }
  var value = old.d;
  var color = old.paint;
  if (cfg.carve >= 3u) {
    // Preserve even the inactive bytes of inherited samples.
    value = distanceAt(slot,i,scale);
    color = paintAt(info.x, info.y, i);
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
  if (cfg.carve != 7u && info.w != 0u) { paintPool[(info.w-1u)*512u+i] = color; }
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
`,Bi=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,ee=512,Xe=32,zi=10**3,Lt=16,Kn=Lt+2,Zn=304,et=224,Ne=24576,wn=768,Fn=256,ji=24,Si=32,Ai=new $n,He=new WeakMap,Ve=4,Ae=8,qi=16,kt=32,_i=64,xe=128,Ii=256,nt=2800,Dn=Me+Ue,fn=[["params",wn*Fn,_i|Ae],["table",Pn*16,xe|Ae],["pool",ln*Me,xe|Ve|Ae],["jobs",Ne*32,xe|Ae],["scratch",Math.max(Xe*17**3*8,ln*512),xe|Ve|Ae],["vertices",ee*Zn*ji,xe|kt|Ve|Ae],["appearance",ee*Zn*Si,xe|kt|Ve|Ae],["quads",ee*et*8,xe],["draws",(12*ee+102)*8,xe|Ve|Ae],["indices",ee*et*6*4,xe|qi|Ve],["merged",20,xe|Ii|Ae|Ve],["cellIds",Xe*zi*4,xe],["rings",ee*48,xe|Ae],["history",nt*Dn,xe|Ve|Ae],["paintPool",Tn*Ue,xe|Ve|Ae,16]],Ct=new Set([5,6,7,8,9,10,12]),Di=fn.reduce((n,[,e],i)=>n+(Ct.has(i)?e:0),0),Ti=fn.reduce((n,[,e])=>n+e,0),Mt=fn[9][1]+fn[10][1],an={reclaim:[0,8],resolve:[0,3,4,12],compact_glass:[0,3,6,7,8,9,10,14,15],brush:[0,1,2,3,13,4,16],resample:[0,1,2,3,4,8,12,16],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])an[n+"_interior"]=an[n+"_flat"]=an[n];const Xn=[2197,2926,3269,3485,3701,3917,4133,4349];function it(n){const e=n?.backend,i=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function Ri(n){return it(n)&&He.has(n.backend.device)}function Et(n){return!!(n.createBindGroupLayout&&n.createPipelineLayout)}function Vt(n){const e=l=>n.createShaderModule({code:ki+`
`+l}),i=e(Mi),s=e(`const vertexLimit = ${Zn}u;
const quadLimit = ${et}u;
`+Bi);function o(l){if(!Et(n))return"auto";const u=an[l].map(c=>({binding:c,visibility:4,buffer:c===0?{type:"uniform",hasDynamicOffset:!0,minBindingSize:Fn}:{type:[1,3,12].includes(c)?"read-only-storage":"storage"}}));return n.createPipelineLayout({bindGroupLayouts:[n.createBindGroupLayout({entries:u})]})}return Object.keys(an).map(l=>({label:"Clay V2 "+l,layout:o(l),compute:{module:l==="brush"?i:s,entryPoint:l}}))}const qn=new WeakMap;function Gi(n){if(!it(n))return Promise.resolve(!1);const{device:e}=n.backend;if(He.has(e))return Promise.resolve(!0);if(!qn.has(e)){const i=Promise.resolve().then(async()=>{if(He.has(e))return!0;if(!e.createComputePipelineAsync)Ft(e);else{const s=await Promise.all(Vt(e).map(async o=>[o.compute.entryPoint,await e.createComputePipelineAsync(o)]));He.has(e)||He.set(e,Object.fromEntries(s))}return!0}).catch(()=>!1).finally(()=>qn.delete(e));qn.set(e,i)}return qn.get(e)}function Ft(n){if(He.has(n))return He.get(n);const e=Object.fromEntries(Vt(n).map(i=>[i.compute.entryPoint,n.createComputePipeline(i)]));return He.set(n,e),e}function Bt(n,e,i){const s=new zt,o=new vt(new Float32Array(18),6),l=new vt(new Float32Array(24),8),u=new ii(new Uint32Array(3),1),c=new si(new Uint32Array(5),1),f=[[o,5],[l,6],[u,9],[c,10]];for(const[d,m]of f)n.get(d).buffer=e[m];s.setAttribute("position",new rn(o,3,0)),s.setAttribute("normal",new rn(o,3,3)),s.setAttribute("color",new rn(l,3,0)),s.setAttribute("aRoughMetal",new rn(l,2,3)),s.setAttribute("aFlatness",new rn(l,2,5)),s.setIndex(u),s.setIndirect(c,0),s.boundingBox=new _e,s.boundingSphere=new ri,s.userData.hasFacetedVertices=!1;const p=new oi(s,i);return p.name="Clay V2 WebGPU surface",p.visible=p.frustumCulled=!1,p.raycast=()=>{},{mesh:p,release(){for(const[d]of f)n.get(d).buffer={destroy(){}};s.dispose();for(const[d]of f)n.delete?.(d)}}}function Ni({renderer:n,material:e,group:i,baseVoxelSize:s=.006,displayLevel:o,maxPages:l=1/0,maxPaintSlots:u=Tn}={}){if(!Number.isSafeInteger(u)||u<0||u>Tn)throw new RangeError("Invalid paint limit");if(l!==1/0&&(!Number.isSafeInteger(l)||l<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(s)||s<=0||o!=null&&(!Number.isInteger(o)||o<-We||o>un-We))throw new RangeError("Invalid Clay V2 grid");const c=new wi(ee,o),f=[],p=new Wn,d=new Wn,m=new ti,b=new $n,w=new _e,M=new _e,q=new Wn;let T=null,N=0,Y=0,$=0,J=null;m.name="Clay V2",i?.add(m);const L=new vi,E=new Map,C=new Set,be=[],G=[],ve=new Set,R=new Set;let X=!1;const V=new Uint32Array(wn*64),Z=new Float32Array(V.buffer),we=new Uint32Array(Ne*4),Be=new Int32Array(Ne*4),ie=[],U=[],Ze=[],H=new $n,W=[],ue=new _e,re={},x={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,lastHashUploadBytes:0,totalHashUploadBytes:0,discardedLodBlocks:0,reusedLodBlocks:0,recycledBlocks:0,displayVoxelSize:s/2**(o??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let B,P,O,F,se=!1,ne=0,le=0,Le=0,pe=[],oe=0,Oe=null;function ze(t){return x.lastRefusal=t,x.refusals++,re[t]=(re[t]??0)+1,!1}function ce(){if(se||!e||!it(n))return!1;if(F)return B===n.backend.device;B=n.backend.device,P=fi(B);const t=P.getStats();if(t.liveBytes+t.retiredBytes+Ti>t.limitBytes)return!1;try{return O=Ft(B),hn()?(F=f[0],!0):!1}catch(r){for(const h of U.splice(0))P.retire(h);return x.initializationError=r.message,!1}}let fe=!1;function en(t){if(t.glass)return;for(const g of[9,10]){const[v,A,_]=fn[g],D="Clay V2 glass"+v[0].toUpperCase()+v.slice(1)+t.suffix,z=P.allocate({label:D,size:A,usage:_});if(!z)throw new Error("Glass allocation refused");t.owned.push(z),t.buffers[g+5]=z}const r=t.buffers.slice();r[9]=r[14],r[10]=r[15],t.glass=Bt(n.backend,r,e.getGlassVariant());const{mesh:h}=t.glass;h.geometry.setAttribute("aTranslucency",new rn(h.geometry.attributes.color.data,1,7)),h.geometry.boundingBox=t.mesh.geometry.boundingBox,h.geometry.boundingSphere=t.mesh.geometry.boundingSphere,h.geometry.userData=t.mesh.geometry.userData,ci(h),t.mesh.add(h)}function nn(t){if(!(fe===t||typeof e?.getGlassVariant!="function")){fe=t;for(const r of f)t&&en(r),r.glass&&(r.glass.mesh.visible=t)}}function hn(){const t=f.length,r=U.slice(),h=[];try{for(const[v,[A,_,D,z=v]]of fn.entries()){if(t&&!Ct.has(v))continue;const a="Clay V2 "+A+(t?"/"+t:""),y=P.allocate({label:a,size:_,usage:D});if(!y)throw new Error("Allocation refused");h.push(y),r[z]=y}const g={...Bt(n.backend,r,e),buffers:r,owned:h,suffix:t?"/"+t:"",groups:new Map,previous:[],ringInfo:new Uint32Array(ee*12)};return t||U.push(...r),fe&&en(g),m.add(g.mesh),f.push(g),!0}catch(g){for(const v of h)P.retire(v);return x.initializationError=g.message,!1}}function kn(t){const{liveBytes:r,retiredBytes:h,limitBytes:g}=P.getStats(),v=t?f.filter(A=>!A.glass).length:0;return g-r-h-v*Mt}function pn(t,r,h,g){const v=fe||t?.op===0&&t.paint>>>30&&e.getGlassVariant,A=Math.floor(kn(v)/(Di+(v?Mt:0)));if(A<0)return null;c.capacity=ee*Math.min(l,f.length+A);const _=c.plan(t,r,h);if(_&&g&&!g(_))return!1;for(;_&&_.leaves.length>f.length*ee;)if(!hn())return c.capacity=f.length*ee,c.plan(t,r,h);return _}ce();function De(t,r=0,h){const g=le++*64;return V.set([t,L.slotLimit,r,h?.levels??0,h?.owner??0],g),Z[g+5]=s,V[g+17]=+(o==null),h&&(Z.set([h.brushRadius,h.strength,...h.from,h.blend,...h.delta],g+6),Z[g+35]=127/32*K(h.level),V[g+15]=h.paint,V.set([h.carve===2?2:h.op,h.shape,h.mask],g+16),Z[g+19]=h.tube,Z.set(h.rotation,g+20),Z.set(h.scale,g+24),Z.set(h.point,g+28),Z.set(h.normal,g+32)),g*4}function de({x:t,y:r,z:h,slot:g},v=!1,A=0){const _=g|A<<16;Be.set([t,r,h,v?~_:_],ne++*4)}function je(t,r,h){const{uniform:g=0,dense:v=0}=t,A=h.get(t);A?.mixed?(L.promote(t),h.delete(t)):A&&(t.uniform=A.word),we.set([g,v,t.uniform??0,t.dense??0],ne*4),de(t,r,Nt(t))}function On(t){const r=t.page.retired??=new Uint32Array(16);r[t.slot>>5]|=1<<(t.slot&31),be.push(t.globalSlot)}function gn(t,r){if(c.commit(t),Rn=t.leaves,t.changed){for(const v of t.changed)C.add(E.get(v.key));return}if(T=null,r)for(const[v,A]of r){const _=E.get(v);_&&On(_),E.set(v,A)}const h=t.local;N++;for(const v of t.leaves){if(h&&v.owner!==t.edited)continue;const A=E.get(v.key);A&&(A.generation=N)}for(const v of E.values())h&&v.owner!==t.edited||v.generation===N||(E.delete(v.key),C.delete(v),On(v),x.recycledBlocks++);const g=F.mesh.geometry.boundingBox.makeEmpty();for(const v of t.leaves){let A=E.get(v.key);if(!A){const _=new _e,D=be.pop()??Y++;A={...v,generation:N,globalSlot:D,page:f[Math.floor(D/ee)],slot:D%ee,box:_},E.set(v.key,A),C.add(A)}if(A.parents===v.parents&&!v.changed&&!C.has(A)&&A.levels===v.levels){g.union(A.box);continue}st(A,v,t.air),g.union(A.box)}for(const{mesh:v}of f)v.geometry.boundingBox.copy(g),g.getBoundingSphere(v.geometry.boundingSphere),v.geometry.userData.hasFacetedVertices=F.mesh.geometry.userData.hasFacetedVertices;x.displayVoxelSize=K(Math.max(0,t.rings.findLastIndex(v=>v)))*s}function st(t,r,h){const{x:g,y:v,z:A,pitch:_,coarse:D,fine:z}=r,a=1<<r.parents.length,y=_*s;t.box.min.set(g*8-a,v*8-a,A*8-a).multiplyScalar(y),t.box.max.set(g*8+8+a,v*8+8+a,A*8+8+a).multiplyScalar(y),(r.changed||_n(t,r,h))&&C.add(t),t.levels=r.levels,t.parents=r.parents,t.dependencies=r.dependencies,t.coarse=D,t.fine=z}function Ot(t){const{coarse:r,fine:h,parents:g,level:v,levels:A,owner:_,page:{ringInfo:D}}=t,z=ee*4+t.slot*8;g.some((I,j)=>D[z+j]!==I>>>0)&&(D.set(g,z),t.page.parentLo=Math.min(t.page.parentLo??ee,t.slot),t.page.parentHi=Math.max(t.page.parentHi??0,t.slot+1));const a=v|g.length<<9,y=_<<8|A,S=4*t.slot;(D[S]!==r||D[S+1]!==h||D[S+2]!==a||D[S+3]!==y)&&(D.set([r,h,a,y],S),t.page.ringLo=Math.min(t.page.ringLo??ee,t.slot),t.page.ringHi=Math.max(t.page.ringHi??0,t.slot+1))}let Rn=[],Qe=0,ae=null;const ye=[],Ye=[],Gn=Array.from({length:nt},(t,r)=>r);function rt(){const{domains:t,nextOwner:r,sequence:h,eye:g,rings:v,interior:A,coarsened:_,paged:D,pressure:z}=c;return{hasGlass:fe,domains:t,nextOwner:r,sequence:h,eye:g,rings:v,interior:A,coarsened:_,paged:D,pressure:z,leaves:Rn,bricks:Array.from(L.entries.values(),a=>({...a})),bounds:w.clone(),faceted:F.mesh.geometry.userData.hasFacetedVertices,pitch:x.authoredVoxelSize}}let Mn=!1;function ot(){if(!Mn||ae||Ye.length||ie.length)return;Mn=!1;const t=ye[0]?.state.sequence??c.sequence,r=L.reclaim(t);r&&(x.reclaimedBricks=(x.reclaimedBricks??0)+r)}function Je(t){Mn=!0;for(const r of t.slots.values())Gn.push(r)}let me=null;function Rt(t=18e3){if(!Number.isSafeInteger(t)||t<1||t>1e5)throw RangeError("event limit");me={version:1,baseVoxelSize:s,displayLevel:o,limit:t,events:[],needsBaseline:!!(L.entries.size||Qe),truncated:!1}}function Gt(){const t=me;return me=null,t}function tn(t,r){if(me.events.length===me.limit){me.truncated=!0;return}me.events.push({type:t,time:performance.now(),...r})}function at(){me&&tn("begin"),Qe++}function lt(){return me&&tn("end"),!Qe||--Qe||!ae?!1:(ae.overflow||ye.push(ae),ae=null,ot(),!0)}function ut(t){if(ae?.overflow)return!0;const r=new Set(t.flatMap(g=>g.bricks));let h=ae?.slots.size??0;for(const g of r)ae?.slots.has(g.slot)||h++;if(!ae){for(const g of Ye.splice(0))Je(g);ye.length>=32&&Je(ye.shift()),ae={state:rt(),slots:new Map,paints:new Map}}if(h>nt){for(const g of ye.splice(0))Je(g);return Je(ae),ae.slots.clear(),ae.overflow=!0,!0}for(;Gn.length<h-ae.slots.size;)Je(ye.shift());return!0}function Nt({slot:t,dense:r=0}){r&&!ae.overflow&&ae.paints.set(t,r);const h=ve.has(t);if(ve.add(t),ae.overflow||ae.slots.has(t))return 0;const g=Gn.pop();return ae.slots.set(t,g),h||R.has(g)?(R.add(g),g+1):(G.push(t,g,r),0)}function ct(t,r){if(Qe||!t.length)return!1;mn(),(ie.length||C.size)&&ht(),me&&tn(t===ye?"undo":"redo");const h=t.pop(),{bricks:g,bounds:v,faceted:A,pitch:_,hasGlass:D,...z}=h.state;h.state=rt();const a=B.createCommandEncoder();for(const[S,I]of h.slots){const j=S*Me,k=I*Dn;a.copyBufferToBuffer(U[2],j,U[4],0,Me),a.copyBufferToBuffer(U[13],k,U[2],j,Me),a.copyBufferToBuffer(U[4],0,U[13],k,Me);const Q=h.paints.get(S);if(Q){const te=(Q-1)*Ue;a.copyBufferToBuffer(U[16],te,U[4],0,Ue),a.copyBufferToBuffer(U[13],k+Me,U[16],te,Ue),a.copyBufferToBuffer(U[4],0,U[13],k+Me,Ue)}}B.queue.submit([a.finish()]),r.push(h),nn(D);const y=ye[0]?.state.sequence??z.sequence;L.restore(g.filter(S=>!(S.buriedAt<=y))),w.copy(v),x.authoredVoxelSize=_,F.mesh.geometry.userData.hasFacetedVertices=A,c.clear();for(const[S,I]of z.domains)for(const j of I.roots.keys())c.rootOwners.has(j)||c.rootOwners.set(j,new Set),c.rootOwners.get(j).add(S);gn(z);for(const S of E.values())C.add(S);if(!E.size){pe=[];for(const S of f)S.previous=[],S.mesh.visible=!1,B.queue.writeBuffer(S.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function Ut(t){const r=!Qe;r&&at();try{const h=Wt(t);if(me&&!me.truncated&&h){const g=t.color,v={...t,color:g?.isColor?g.clone().convertLinearToSRGB().toArray():g};v.quaternion?.isQuaternion&&(v.quaternion=v.quaternion.toArray()),tn("segment",{segment:JSON.parse(JSON.stringify(v))})}return h}finally{r&&lt()}}function Ht(t,r,h){for(let g=t.level-1;g>=0;--g){if(!(r&1<<g))continue;const v=t.level-g,A=1<<v;for(let _=t.z>>v;_<=Math.floor((t.z+1)/A);_++)for(let D=t.y>>v;D<=Math.floor((t.y+1)/A);D++)for(let z=t.x>>v;z<=Math.floor((t.x+1)/A);z++){const a=L.entries.get(ge(z,D,_,g));if(!a||a.buried||!h.has(a.owner))continue;const y=c.domains.get(a.owner)?.singleAdd;if(y&&!y.complex&&!y.blend&&y.level===g){const S=K(t.level),I=[t.x*8*S,t.y*8*S,t.z*8*S];if(!Ie(y,I,I.map(j=>j+8*S),y.radius+4*S+1.8*K(g)))continue}return!0}}return!1}function Wt(t){if(!ce())return ze("unavailable");const r=gi(t,s);if(!r)return ze("invalid segment");if(r.fixedDetail=!!t.fixedDetail,r.carve&&!E.size)return!1;if(r.op>=3){if(r.op===3&&!r.mask)return!1;const a=new Map;for(const k of L.entries.values()){if(k.buried)continue;const{x:Q,y:te,z:ke,level:Te,owner:Se}=k,Pe=8*K(Te),Ge=[Q*Pe,te*Pe,ke*Pe];if(!Ie(r,Ge,Ge.map(ni=>ni+Pe),r.radius))continue;const Ke=Se*8+Te;a.has(Ke)||a.set(Ke,{owner:Se,level:Te,bricks:[]}),a.get(Ke).bricks.push(k)}const y=[...a.values()],S=y.reduce((k,Q)=>k+Q.bricks.length,0);if(!S)return!1;if(ne+S+2*E.size>Ne||le+y.length+Math.ceil(E.size/Xe)+Kn*f.length-1>wn)return ze("command capacity");if(r.op===3&&(r.mask&r.paint)>>>30&&e.getGlassVariant&&kn(!0)<0)return ze("display capacity");const I=L.planPaint(y,r,null,u);if(!I)return ze("dense paint capacity");if(!ut(y))return!1;Oe??=oe;for(const{owner:k,level:Q,bricks:te}of y){const ke=ne;for(const Se of te)je(Se,!1,I);const Te=c.domains.get(k).levels&(2<<Q)-1;ie.push(["brush",De(ke,Q,{...r,owner:k,levels:Te}),8,te.length])}if(r.op===7&&ie.push(k=>{for(const{bricks:Q}of y)for(const{slot:te}of Q)k.copyBufferToBuffer(U[4],te*512,U[2],te*Me,512)}),r.op===3&&(r.mask&r.paint)>>>30&&nn(!0),r.op===3&&r.mask&3<<28&&(r.paint>>>28&3)===2)for(const k of f)k.mesh.geometry.userData.hasFacetedVertices=!0;if(r.op===4||r.op===6){const k=K(r.level)*s*1.5;w.expandByScalar(k).intersect(F.mesh.geometry.boundingBox)}const j=new Map;for(const{owner:k,level:Q}of y)j.set(k,Math.max(j.get(k)??0,K(Q)));if(r.op!==3){const k=new Map(c.domains);for(const Q of j.keys()){const te=k.get(Q);(te.singleAdd||te.bounds)&&k.set(Q,{...te,singleAdd:null,bounds:null})}c.domains=k}ft(r,Math.max(...j.values())),Nn(k=>j.has(k.owner));for(const k of E.values()){const Q=j.get(k.owner);if(!Q)continue;const te=8*k.pitch,ke=(2<<k.parents.length)*k.pitch+Q,Te=[k.x*te-ke,k.y*te-ke,k.z*te-ke];Ie(r,Te,Te.map(Se=>Se+te+2*ke),r.radius)&&C.add(k)}return!0}const h=L.plan(r,a=>c.occupied(a,r));if(h?.length===0)return!1;if(!h)return ze("authored capacity");const g=c.coarsened,v=new Set;let A;const _=pn(r,J,h[0]?.bricks,a=>{for(const y of h)y.level>r.level&&(y.bricks=y.bricks.filter(S=>a.joined.has(S.owner)?(St(r,S)&&v.add(S),!0):!1));return A=L.planPaint(h,r,v,u),A!==null});if(_===!1)return ze("dense paint capacity");if(!_)return ze("display capacity");if(_.joined.size>1){const a=new Map;for(const y of _.joined)for(const S of L.owners.get(y)??[]){if(S.buried||v.has(S))continue;const I=S.level,j=r.levels&~c.domains.get(S.owner).levels&(1<<I)-1;if(!j||!Ht(S,j,_.joined))continue;const k=I<<8|j;a.has(k)||a.set(k,{level:I,parents:j,bricks:[]}),a.get(k).bricks.push(S)}h.unshift(...[...a.values()].sort((y,S)=>y.level-S.level))}const D=_.leaves.length,z=h.reduce((a,y)=>a+y.bricks.length,0);if(ne+z+2*D>Ne||le+h.length+Math.ceil(D/Xe)+Kn*f.length-1>wn)return ze("command capacity");if(!z||!ut(h))return!1;if(_.joined.size>1){for(const a of _.joined)if(a!==r.owner){for(const y of L.owners.get(a)??[])L.setOwner(y,r.owner);L.owners.delete(a)}for(let a=4;a<le*64;a+=64)_.joined.has(V[a])&&(V[a]=r.owner);Le=0}Oe??=oe;for(const{level:a,bricks:y,parents:S}of h){if(!y.length)continue;const I=ne;for(const k of y){const Q=k.slot===void 0;Q&&(L.insert(k),L.setOwner(k,r.owner)),k.buried=v.has(k),k.buriedAt=k.buried?r.sequence:void 0,je(k,Q||k.buried,A)}const j=S?{...r,carve:2,levels:S}:r;ie.push(["brush",De(I,a,j),8,y.length])}if(r.op===0&&r.paint>>>30&&nn(!0),x.authoredVoxelSize=K(r.level)*s,(r.paint>>>28&3)===2&&(F.mesh.geometry.userData.hasFacetedVertices=!0),Nn(a=>_.joined.has(a.owner)&&(_.joined.size>1||Fe(r,a,K(r.level),a.pads)),D),gn(_),ft(r,K(r.level)),J?.activeBudget&&_.coarsened>g&&(J.activeBudget=0),r.carve&&!_.domains.get(r.owner).roots.size)for(const a of L.owners.get(r.owner)??[])a.buried=!0,a.buriedAt=r.sequence;return E.size?r.carve?w.intersect(F.mesh.geometry.boundingBox):(M.makeEmpty().expandByPoint(q.fromArray(r.from)).expandByPoint(q.fromArray(r.to)).expandByScalar(r.radius+1.5*K(r.level)),M.min.multiplyScalar(s),M.max.multiplyScalar(s),w.union(M)):w.makeEmpty(),!0}const Bn=8192;let Ce=Bn,qe=null;const Re=24,Qt=1700,zn=2100;let Ee=new Map,jn=null,vn=0;function Nn(t,r=0){if(!qe&&!Ee.size)return;qe&&(Ee=qe.ready),qe=null;const h=f.length*ee-r;for(const[g,v]of Ee)Ee.size<=h&&!t(v)||(Ee.delete(g),On(v),x.discardedLodBlocks++)}function mn(){Nn(()=>!0)}function Yt(t){const r=J.pos,h=vn>=10;if(!jn||r.some((D,z)=>Math.abs(D-jn[z])>3)?(jn=r,vn=0):vn++,(t||E.size>Re)&&(J.refine=vn>=10,!h&&J.refine&&(c.eye=null)),!qe){const D=t||E.size>zn,z=D?{...J,lodRequests:Ce}:J,a=pn(null,z);if(!a){mn();return}if(2*a.leaves.length>Ne||Math.ceil(a.leaves.length/Xe)+Kn*f.length-1>wn)return;if(!D&&a.leaves.length<=zn)return mn(),gn(a);const y=new Map,S=a.leaves.filter(I=>{const j=E.get(I.key);if(j&&!_n(j,I))return!1;const k=Ee.get(I.key);return!k||k.levels!==I.levels||_n(k,I)?!0:(Ee.delete(I.key),y.set(I.key,k),!1)});if(mn(),x.reusedLodBlocks+=y.size,S.length<=Re)return Ce=Math.min(Bn,Ce*2),gn(a,y);for(;S.length+y.size-Re>f.length*ee-E.size&&f.length*ee<c.capacity&&hn(););if(S.length+y.size-Re>f.length*ee-E.size){if(Ee=y,Ce>1){Ce=Math.floor(Ce/2);return}return}qe={plan:a,pending:S,ready:y}}const{plan:g,pending:v,ready:A}=qe;if(v.length<=Re)return qe=null,Ce=Math.min(Bn,Ce*2),gn(g,A);const _=Math.min(Re,v.length-Re);for(let D=0;D<_;D++){const z=v.pop(),a=be.pop()??Y++,y={...z,globalSlot:a,page:f[Math.floor(a/ee)],slot:a%ee,box:new _e};st(y,z),A.set(z.key,y),C.add(y)}}function ft(t,r){const h=t.radius+t.blend+.5*r,g=new _e().expandByPoint(q.fromArray(t.from)).expandByPoint(q.fromArray(t.to)).expandByScalar(h+2*r);W.push({cmd:t,box:g,radius:h,step:r})}function Jt(t){const r=8*t.pitch,h=(2<<t.parents.length)*t.pitch;ue.min.set(t.x*r-h,t.y*r-h,t.z*r-h),ue.max.copy(ue.min).addScalar(r+2*h);for(const{cmd:g,box:v,radius:A,step:_}of W){if(!v.intersectsBox(ue))continue;const{min:D,max:z}=ue,a=2*_,y=[D.x-a,D.y-a,D.z-a],S=[z.x+a,z.y+a,z.z+a];if(Ie(g,y,S,A))return!0}return!1}let Sn,An,dt,yn=0,xn=1/0;const Un=[];function Kt(t,r){m.updateWorldMatrix(!0,!0,!0),x.visibilityFallback=null;const h=t?.cameras?.[0]??t;b.equals(m.matrixWorld)?$&&$--:(mn(),b.copy(m.matrixWorld),$=12),J=null;const g=!$&&o==null;if(h?.matrixWorld&&g){t.cameras?.length||h.updateWorldMatrix?.(!0,!1),p.setFromMatrixPosition(h.matrixWorld);const S=t.cameras?.[1]?.matrixWorld;if(S&&p.lerp(d.setFromMatrixPosition(S),.5),m.worldToLocal(p).divideScalar(s),Number.isFinite(p.lengthSq())&&m.matrixWorld.determinant()!==0){J={pos:p.toArray(),softTarget:zn,lowTarget:Qt};const I=t.isArrayCamera||t.cameras?.length>0;I&&(J.activeBudget=Re),I&&!r&&E.size<=zn&&(J.farPitch=480),!r&&!ie.length&&!C.size&&Yt(I)}}const v=T??=[...E.values()];if(!t)return Sn=null,yn=0,v;const A=t.isArrayCamera||t.cameras?.length>0,_=A?t.cameras:[t];!A&&!g&&t.updateWorldMatrix?.(!0,!1);let D=0,z=v===Sn&&oe<xn;function a(S,I=0){z&&!(Un[D]===S||I&&Math.abs(Un[D]-S)<=I)&&(z=!1),D++}function y(S){D=0;const I=S?j=>{Un[D++]=j}:a;I(A),I(r),I(_?.length),I(A&&r&&W.length?oe:0);for(const j of m.matrixWorld.elements)I(j);for(const j of _??[]){I(j?.coordinateSystem??t.coordinateSystem),I(j?.reversedDepth??t.reversedDepth);for(const k of[j?.projectionMatrix,j?.matrixWorldInverse,j?.matrixWorld])if(I(k?.isMatrix4),k?.isMatrix4)for(const Q of k.elements)I(Q,1e-6)}}return y(!1),z?(x.visibilityFallback=dt,An):(y(!0),Sn=v,An=Xt(v,t,r,A,_),dt=x.visibilityFallback,An)}function Xt(t,r,h,g,v){const A=yn;yn=0,xn=1/0;function _(z){return x.visibilityFallback=z,t}if(!v?.length)return _("waiting for eyes");for(let z=0;z<v.length;z++){const a=v[z],y=a?.projectionMatrix,S=a?.matrixWorldInverse,I=a?.coordinateSystem??r.coordinateSystem??mt;if(!y?.isMatrix4||!S?.isMatrix4||y.equals(Ai)||I!==mt&&I!==ai)return _("invalid eye");H.multiplyMatrices(y,S).multiply(m.matrixWorld);const j=H.determinant();if(!Number.isFinite(j)||j===0)return _("invalid transform");const k=Ze[z]??=new li;if(k.setFromProjectionMatrix(H,I,a.reversedDepth??r.reversedDepth),k.planes.some(Q=>!Number.isFinite(Q.constant+Q.normal.lengthSq())))return _("invalid frustum")}function D(z){for(let a=0;a<v.length;a++)if(Ze[a].intersectsBox(z.box))return!0;return!1}if(!h||!g){const z=t.filter(D);return g&&!z.length?_("stereo all-miss"):z}if(!t.some(D))return _("stereo all-miss");for(let z=0;z<v.length;z++)for(const a of Ze[z].planes)a.constant+=2*s;return yn=oe,t.filter(z=>{if(D(z)||W.length&&Jt(z))z.hideAt=1/0;else{if(z.visibleAt!==A||(z.hideAt=Math.min(z.hideAt,oe+2),oe>=z.hideAt))return!1;xn=Math.min(xn,z.hideAt)}return z.visibleAt=oe,!0})}function Hn(t,r,h,g,v,{buffers:A,groups:_,suffix:D}=F){const z=O[r];let a=_.get(z);a||_.set(z,a=new Map);const y=Et(B),S=y?0:h;a.has(S)||a.set(S,B.createBindGroup({label:"Clay V2 "+r+D,layout:z.getBindGroupLayout(0),entries:an[r].map(I=>({binding:I,resource:I===0?{buffer:A[0],offset:S,size:Fn}:{buffer:A[I]}}))})),t.setPipeline(z),t.setBindGroup(0,a.get(S),y?[h]:void 0),t.dispatchWorkgroups(g,v,1)}function $t(){if(!ce())return!1;if(X)return!0;const t=B.createCommandEncoder(),r=new Uint32Array(128),h=new Float32Array(r.buffer);r.set([0,1,0,1,1]),h.set([s,32,1,64,64,64],5),r[15]=16746496,h[23]=1,h.set([1,1,1],24),h[35]=127/32*16,r.set([1,1],64),h[69]=s,r[81]=1;const g=B.queue;g.writeBuffer(U[0],0,r),g.writeBuffer(U[1],0,new Uint32Array([0,0,0,32769])),g.writeBuffer(U[3],0,new Int32Array([0,0,0,-1,0,0,0,0])),g.writeBuffer(U[3],Ne*16,new Uint32Array([0,0,r[15],0])),g.writeBuffer(U[12],0,new Uint32Array([0,0,0,257])),g.writeBuffer(U[10],0,new Uint32Array([0,1,0,0,0]));const v=t.beginComputePass();Hn(v,"brush",0,8,1);for(const[A,_]of[["resample_interior",27],["resolve",1],["dual_interior",12],["edges_interior",8],["compact",1]])Hn(v,A,Fn,_,1);v.end();for(const[A,_]of[[0,512],[1,16],[2,Me],[3,32],[8,8],[10,4],[12,16]])t.clearBuffer?.(U[A],0,_);return B.queue.submit([t.finish()]),X=!0,!0}function ht(t,{strokeActive:r=!1}={}){if(oe++,x.lastHashUploadBytes=0,!E.size&&!ie.length||!ce())return!1;const h=performance.now(),g=Kt(t,r);if(W.length=0,me&&!me.truncated){const a=t?.cameras??(t?[t]:[]);tn("frame",{strokeActive:r,world:m.matrixWorld.toArray(),stereo:!!t?.cameras,eyes:a.map(y=>({world:y.matrixWorld.toArray(),projection:y.projectionMatrix?.toArray(),coordinateSystem:y.coordinateSystem,reversedDepth:y.reversedDepth})),brushJobs:ne,meshJobs:C.size,blocks:E.size})}if(!ie.length&&!C.size&&pe.length===g.length&&(g===pe||g.every((a,y)=>pe[y]===a)))return pe=g,!1;x.lastBrushBricks=ne,x.lastDisplayBlocks=C.size;const v=B.queue,A=g===pe;for(const a of f)a.shown=A?a.previous:[],a.pending=[];const _=ne;for(const a of C)Ot(a),a.page.pending.push(a);if(C.clear(),!A)for(const a of g)a.page.shown.push(a);for(const a of f){if(a.retired){const j=De(0);V.set(a.retired,j/4+36),ie.push(["reclaim",j,ee/64,1,a]),a.retired=null}const y=a.shown,S=A||y.length===a.previous.length&&y.every((j,k)=>j===a.previous[k]);if(!a.pending.length&&S)continue;const I=Array.from({length:Lt},()=>[]);for(const j of a.pending){const k=j.parents.length,Q=k&&j.parents.findIndex(Boolean)===k-1;I[j.coarse?(Q?8:1)+k:0].push(j)}if(a.ringHi){const j=a.ringLo*4;v.writeBuffer(a.buffers[12],j*4,a.ringInfo,j,a.ringHi*4-j),a.ringLo=ee,a.ringHi=0}if(a.parentHi){const j=ee*4+a.parentLo*8;v.writeBuffer(a.buffers[12],j*4,a.ringInfo,j,(a.parentHi-a.parentLo)*8),a.parentLo=ee,a.parentHi=0}for(const[j,k]of I.entries()){if(!k.length)continue;const Q=j>8,te=Q?"_flat":j?"":"_interior",ke=j-(Q?8:1),Te=j?Q?2197+Xn[ke]-Xn[ke-1]:Xn[ke]:1728;for(let Se=0;Se<k.length;Se+=Xe){const Pe=De(ne),Ge=Math.min(Xe,k.length-Se);o==null&&Q&&(V[Pe/4+17]=2);for(let Ke=Se;Ke<Se+Ge;Ke++)de(k[Ke]);ie.push(["resample"+te,Pe,Math.ceil(Te/64),Ge,a]),o==null&&ie.push(["resolve",Pe,Q?2:j?ke+1:1,Ge,a]),ie.push(["dual"+te,Pe,j?16:12,Ge,a],["edges"+te,Pe,j?12:8,Ge,a])}}if(!(qe&&S)){if(v.writeBuffer(a.buffers[10],0,new Uint32Array([0,1,0,0,0])),fe&&v.writeBuffer(a.buffers[15],0,new Uint32Array([0,1,0,0,0])),y.length){const j=De(ne);for(const k of y)de(k);ie.push([fe?"compact_glass":"compact",j,y.length,1,a])}a.previous=y,a.mesh.visible=y.length>0,a.glass&&(a.glass.mesh.visible=fe)}}if(Le!==L.revision){const{dirtyMin:a,dirtyMax:y}=L,S=(I,j)=>{v.writeBuffer(U[1],I*4,L.table,I,j-I),x.lastHashUploadBytes+=(j-I)*4};if(y>a&&S(a,y),L.shifted.size){let I=-1,j=0;for(const k of[...L.shifted].sort((Q,te)=>Q-te))k>=a&&k<y||((I<0||k>j+64)&&(I>=0&&S(I,j),I=k),j=k+4);I>=0&&S(I,j),L.shifted.clear()}x.totalHashUploadBytes+=x.lastHashUploadBytes,L.dirtyMin=L.table.length,L.dirtyMax=0,Le=L.revision}le&&v.writeBuffer(U[0],0,V,0,le*64),_&&v.writeBuffer(U[3],Ne*16,we,0,_*4),ne&&v.writeBuffer(U[3],0,Be,0,ne*4);const D=B.createCommandEncoder();if(D.copyBufferToBuffer)for(let a=0;a<G.length;a+=3)D.copyBufferToBuffer(U[2],G[a]*Me,U[13],G[a+1]*Dn,Me),G[a+2]&&D.copyBufferToBuffer(U[16],(G[a+2]-1)*Ue,U[13],G[a+1]*Dn+Me,Ue);let z;for(const a of ie)if(typeof a=="function"){if(!D.copyBufferToBuffer)continue;z?.end(),z=null,a(D)}else z??=D.beginComputePass(),Hn(z,...a);return z?.end(),v.submit([D.finish()]),X=!0,Oe!==null&&(x.triggerToSubmitFrames=oe-Oe),Oe=null,pe=g,ve.clear(),R.clear(),ne=le=G.length=ie.length=0,ot(),x.lastComputeCpuMs=performance.now()-h,!0}function pt(){J=null,Sn=An=null,W.length=yn=0,x.lastHashUploadBytes=0,xn=1/0,$=0,b.identity(),me&&tn("clear"),nn(!1);for(const t of[...ye,...Ye])Je(t);ae&&Je(ae),ae=null,Rn=[],ye.length=Ye.length=Qe=0,w.makeEmpty(),Mn=!1,L.clear(),T=null,E.clear(),qe=jn=null,Ee=new Map,Y=vn=0,Ce=Bn,be.length=0,c.clear(),C.clear(),ve.clear(),R.clear(),Le=ne=le=G.length=ie.length=0,Oe=null,pe=[],x.visibilityFallback=null;for(const t of f){t.retired=new Uint32Array(16).fill(4294967295),t.previous=t.pending=t.shown=[];const{mesh:r}=t;r.visible=!1,r.geometry.boundingBox.makeEmpty(),r.geometry.boundingSphere.makeEmpty(),r.geometry.userData.hasFacetedVertices=!1}}function Zt(){if(se||(se=!0,pt(),m.removeFromParent(),!F))return;const t=B.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const r of f.splice(0)){r.mesh.removeFromParent(),r.glass&&t.then(r.glass.release,r.glass.release),t.then(r.release,r.release);for(const h of r.owned)P.retire(h,t);r.groups.clear()}U.length=0,F=null}function gt(){const t=P?.getStats(),r=s*K(Math.max(0,L.levels.findLastIndex(g=>g))),h=s*K(Math.max(0,L.levels.findIndex(g=>g)));return{...x,refusalCounts:{...re},lastSubmittedBlocks:pe.length,canUndo:!!ye.length,canRedo:!!Ye.length,historyDepth:ye.length,hasGlass:fe,tableRevision:L.revision,displayPages:f.length,displayCapacity:f.length*ee,...L.getStats(),authoredCapacity:ln,densePaintBricks:L.paintLimit-L.freePaint.length,densePaintCapacity:u,voxelSize:h,minVoxelSize:r,chunks:L.entries.size,meshChunks:E.size,triangles:E.size?null:0,meshBackend:"gpu",activeBricks:L.entries.size,displayBlocks:E.size,interiorBlocks:c.interior,coarsenedRequests:c.coarsened,pagedBlocks:c.paged,displayRings:c.rings.slice(),ringBias:0,pendingLodBlocks:qe?.pending.length??0,lodSettling:c.eye===null||J?.refine===!1,pendingDisplayBlocks:C.size,visibleBlocks:pe.length,gpuPeakBytes:t?.peakBytes??0,gpuLiveBytes:t?.liveBytes??0,gpuRetiredBytes:t?.retiredBytes??0,ready:!!F&&!se}}function ei(t=new _e){return t.copy(w)}return{startRecording:Rt,stopRecording:Gt,beginStroke:at,endStroke:lt,undo:()=>ct(ye,Ye),redo:()=>ct(Ye,ye),applyStrokeSegment:Ut,warmupGpu:$t,flushCompute:ht,getBounds:ei,getMeshGroup:()=>m,clear:pt,dispose:Zt,getStats:gt,getTelemetry:gt}}function Ui(n,e){const i=new _e,s=new zt;s.boundingBox=new _e;const o={visible:!0,geometry:s},l=new Map,u=new Map([["v2",o]]);function c(p=new _e){return ui(n,p),e.v2Engine?p.union(e.v2Engine.getBounds(i)):p}function f(){const p=n.getStats(),d=e.v2Engine?.getStats();if(!d)return p;const m={canUndo:d.canUndo,canRedo:d.canRedo};return d.meshChunks?{...p,...m,chunks:p.chunks+d.chunks,meshChunks:p.meshChunks+d.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:p.chunks?Math.max(p.voxelSize,d.voxelSize):d.voxelSize,minVoxelSize:p.chunks?Math.min(p.minVoxelSize,d.minVoxelSize):d.minVoxelSize}:{...p,...m}}return new Proxy(n,{set:(p,d,m)=>Reflect.set(p,d,m),get(p,d){if(d==="getStats")return f;if(d==="getBounds")return c;if((d==="meshBackend"||d==="chunkMeshes"||d==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(i).isEmpty())return d==="meshBackend"?"v2":d==="hasInstalledSurface"?!0:(p.meshBackend==="cpu"?s.boundingBox.copy(i):c(s.boundingBox),p.chunkMeshes.size?new Map(p.chunkMeshes).set("v2",o):u);const m=p[d];return typeof m!="function"?m:(l.has(m)||l.set(m,m.bind(p)),l.get(m))}})}export{Si as APPEARANCE_BYTES,Ti as ARENA_BYTES,vi as AuthoredPool,yt as LIMIT_BYTES,ee as PAGE_BLOCKS,Di as PAGE_BYTES,et as SLOT_QUADS,Zn as SLOT_VERTICES,di as V2Allocator,ji as VERTEX_BYTES,Ri as areClayV2PipelinesReady,hi as brushLevel,Ni as createClayV2Engine,Ui as createV2LayerView,it as isWebGPUReady,Gi as prewarmClayV2Pipelines};
