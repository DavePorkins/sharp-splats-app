import{G as _t,e as _n,g as Ae,B as it,V as zn,a3 as Kn,a as It,e4 as Dt,a4 as Qe,a1 as Ct,d as Tt,W as Xn,d_ as Pt,dt as Et}from"./OrbitControls-D6f_Si5i.js";import{v as Lt}from"./main-Cv-QWu0D.js";import{ak as Vt}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const $n=224*1024*1024,jn=new WeakMap;function Ft(n){return jn.has(n)||jn.set(n,new Rt(n)),jn.get(n)}class Rt{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:s}=e,i=this.#e+this.#n+s;if(!Number.isSafeInteger(s)||s<=0||s%4||i>$n)return null;let l;try{l=this.device.createBuffer(e)}catch{return null}return l?(this.#t.set(l,s),this.#e+=s,this.#i=Math.max(i,this.#i),l):null}retire(e,s){const i=this.#t.get(e);if(!i)return;this.#t.delete(e),this.#e-=i,this.#n+=i;const l=()=>{e.destroy(),this.#n-=i};if(!s)l();else return s.then(l,l)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:$n}}}const Je=16e3,xe=656*4,gn=32768,Pe=4,Ke=7,Ot=127/32,Y=n=>16/(1<<n);function Gt(n,e,s=0,i=1,l=!1){const f=Number.isFinite(i)&&i>1?Math.min(4,i):1,o=n/f;let u=l?3:o>=96*e?-4:o>=48*e?-3:o>=24*e?-2:o>=12*e?-1:3;if(f>1||l)for(;u>-Pe&&e*Y(u+Pe)<n/26;)u--;return Math.max(-Pe,Math.min(s,u)||0)}function ge(n,e,s,i=0){return n+32768+65536*(e+32768+65536*(s+32768+65536*i))}const Ye=n=>Math.max(0,Math.min(1,n)),He=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function Nt(n){const e=n.color??[123,196,247],s=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,i=Math.max(s[0],s[1],s[2])<=1&&typeof e!="number"?255:1,l=u=>Math.round(Ye(s[u]*i/255)*255),f=Ye(n.translucency??(n.glass===!0?1:0)),o=f>0?Math.max(1,Math.round(3*f)):0;return(l(0)|l(1)<<8|l(2)<<16|Math.round(3*Ye(n.roughness??.65))<<24|Math.round(3*Ye(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|o<<30)>>>0||1}function Wt(n,e){if(!n)return null;const s=He(n.from??n.to).map(E=>E/e),i=He(n.to??n.from).map(E=>E/e),l=n.radius/e,f=n.detailLevel??0;if(!Number.isInteger(f)||f<-Pe||f>3)return null;const o=Pe+Gt(n.radius,e,f,n.detailDensity,!!n.fixedDetail),u=Ye(n.strength??1),y=Ye(n.blend??0)*l;if(![...s,...i,l,u,y].every(Number.isFinite)||!(l>0&&u>0)||!Number.isInteger(o)||o<0||o>Ke)return null;const h=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),c=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),b=He(n.shapeScale??[1,1,1]),m=n.torusTubeRatio??.35,P=n.quaternion??[0,0,0,1],T=[...He(P),P.w??P[3]],q=Math.hypot(...T),D=He(n.plane?.point??(h===6?null:[0,0,0])).map(E=>E/e),U=He(n.plane?.normal??(h===6?null:[0,1,0])),Q=Math.hypot(...U);if(h<0||h===2||c<0||!b.every(E=>Number.isFinite(E)&&E>0)||!Number.isFinite(m)||m<=.05||m>.95||![q,Q,...D].every(Number.isFinite)||!q||!Q)return null;const M=n.channels??{},_=["color","roughness","metallic","flatness","glass"].reduce((E,ie,ye)=>M[ie]??ye!==4?E|[16777215,3<<24,3<<26,3<<28,3<<30][ye]:E,0),W=l*Math.max(1,...b)*(c===1?Math.sqrt(3):c===2||c===3?Math.SQRT2:1),J=i.map((E,ie)=>E-s[ie]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:h,shape:c,scale:b,tube:m,mask:_,point:D,normal:U.map(E=>E/Q),rotation:T.map(E=>E/q),complex:c!==0||b.some(E=>E!==1),from:s,to:i,delta:J,radius:W,brushRadius:l,level:o,strength:u,blend:y,carve:n.op==="carve",paint:Nt(n)}}function _e({from:n,delta:e},s,i,l){const f=[0,1];for(let o=0;o<3;o++){if(!e[o])continue;const u=(s[o]-n[o])/e[o],y=(i[o]-n[o])/e[o];u>0&&u<1&&f.push(u),y>0&&y<1&&f.push(y)}f.length>2&&f.sort((o,u)=>o-u);for(let o=1;o<f.length;o++){const u=(f[o-1]+f[o])/2;let y=0,h=0,c=0;for(let m=0;m<3;m++){const P=n[m]+u*e[m];if(P>=s[m]&&P<=i[m])continue;const T=n[m]-(P<s[m]?s[m]:i[m]);y+=e[m]**2,h+=e[m]*T,c+=T*T}const b=y?Math.max(f[o-1],Math.min(f[o],-h/y)):0;if((y*b+2*h)*b+c<=l*l)return!0}return!1}function mn(n,e,s,i=0,l=0){const f=n.radius+l,o=[],u=[];let y=1;for(let c=0;c<3;c++)if(o[c]=Math.floor((Math.min(n.from[c],n.to[c])-f-i)/e),u[c]=Math.floor((Math.max(n.from[c],n.to[c])+f+i)/e),y*=u[c]-o[c]+1,o[c]<-32768||u[c]>32767||y>Je*8)return null;const h=[];for(let c=o[2];c<=u[2];c++)for(let b=o[1];b<=u[1];b++)for(let m=o[0];m<=u[0];m++){const P=[m*e-i,b*e-i,c*e-i],T=[P[0]+e+2*i,P[1]+e+2*i,P[2]+e+2*i];_e(n,P,T,f)&&h.push({x:m,y:b,z:c,level:s,key:ge(m,b,c,s)})}return h}function st(n,e,s=0){if(n.complex)return!1;const i=Y(n.level),l=8*Y(e.level),f=n.radius-i/32,o=n.carve?f-Math.sqrt(3)*i:Math.sqrt(Math.max(0,f*f-.75*i*i));return ot(n,e,l,o-s)}function rt(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||ot(n,e,8*Y(e.level),n.radius))}function ot(n,e,s,i){if(i<=s/2)return!1;const[l,f,o]=n.delta,u=l*l+f*f+o*o||1;for(let y=0;y<8;y++){const h=(e.x+(y&1))*s-n.from[0],c=(e.y+(y>>1&1))*s-n.from[1],b=(e.z+(y>>2))*s-n.from[2],m=Math.max(0,Math.min(1,(h*l+c*f+b*o)/u));if((h-m*l)**2+(c-m*f)**2+(b-m*o)**2>=i*i)return!1}return!0}class Ut{table=new Int32Array(gn*4);entries=new Map;owners=new Map;levels=new Uint32Array(Ke+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];slotLimit=0;reclaim(e){const s=[];for(const l of this.entries.values())l.buriedAt<=e||s.push(l);const i=this.entries.size-s.length;return i&&this.restore(s),i}restore(e){this.clear();const s=new Set;for(const i of e){s.add(i.slot);const l={...i};this.insert(l),this.setOwner(l,i.owner)}for(let i=Je-1;i>=0;i--)s.has(i)||this.free.push(i)}clear(){this.revision++,this.free.length=this.slotLimit=0,this.entries.clear(),this.owners.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e,s){const i=[];let l=0;for(let f=e.level;f<=Ke;f++){if(f>e.level&&!this.levels[f])continue;const o=8*Y(f),u=Ot*Y(f)+e.blend,y=e.delta.reduce((b,m)=>b*(1+(Math.abs(m)+2*(e.radius+u))/o),1);let h;if(f>e.level&&y>this.entries.size){h=[];for(const b of this.entries.values()){if(b.level!==f||b.buried)continue;const m=[b.x*o,b.y*o,b.z*o];_e(e,m,m.map(P=>P+o),e.radius+u)&&h.push(b)}}else if(h=mn(e,o,f,0,u),!h)return null;const c=[];for(const b of h){if(e.carve&&s&&!s(b))continue;const m=this.entries.get(b.key);if(!(m?.buried&&f>e.level)){if(m)c.push(m);else if(f===e.level){if(e.carve&&this.entries.size===Je)continue;c.push(b),l++}}}c.length&&i.push({level:f,bricks:c})}return this.entries.size+l<=Je?i:null}insert(e){const{x:s,y:i,z:l,level:f}=e;e.slot??=this.free.pop()??this.slotLimit,this.slotLimit=Math.max(this.slotLimit,e.slot+1),this.revision++,this.entries.set(e.key,e),this.levels[f]++;let o=(Math.imul(s,73856093)^Math.imul(i,19349663)^Math.imul(l,83492791)^Math.imul(f,2654435761))&gn-1;for(;this.table[o*4+3];)o=o+1&gn-1;e.hash=o*4,this.markHash(e.hash),this.table.set([s,i,l,f<<28|e.slot+1],e.hash)}setOwner(e,s){this.revision++,e.owner!==s&&this.owners.get(e.owner)?.delete(e),this.owners.has(s)||this.owners.set(s,new Set),this.owners.get(s).add(e),e.owner=s,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|s<<14|e.slot+1}}const le=Object.freeze({solid:!0}),Pn=Object.freeze({}),Xe=n=>8*Y(n),Ze=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),In=[1,3,9].map(n=>{let e=0;for(let s=0;s<27;s++)Math.floor(s/n)%3===0&&(e|=1<<s);return e});In.push(...In.map((n,e)=>n<<[2,6,18][e]));function Te(n,e,s=0,i){const l=Y(n.level),f=Xe(e.level),o=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,u=s+(!o&&(n.carve||n.blend)?l:l/32),y=o?n.blend:.5*n.blend+(n.blend||n.carve?.5*l:0);if(!n.delta[1]&&!n.delta[2]){const[c,b,m]=n.from,P=c+n.delta[0],T=Math.max(0,e.x*f-u-(i?.[0]??0)-Math.max(c,P),Math.min(c,P)-((e.x+1)*f+u+(i?.[3]??0))),q=Math.max(0,e.y*f-u-(i?.[1]??0)-b,b-((e.y+1)*f+u+(i?.[4]??0))),D=Math.max(0,e.z*f-u-(i?.[2]??0)-m,m-((e.z+1)*f+u+(i?.[5]??0)));return T*T+q*q+D*D<=(n.radius+y)**2}if(i){const c=[e.x,e.y,e.z];return _e(n,c.map((b,m)=>b*f-u-i[m]),c.map((b,m)=>(b+1)*f+u+i[m+3]),n.radius+y)}const h=[e.x*f-u,e.y*f-u,e.z*f-u];return _e(n,h,h.map(c=>c+f+2*u),n.radius+y)}function yn(n){if(n===le)return 1;if(!n?.children)return 0;let e=0;for(const s of n.children)e+=yn(s);return e}function Zn(n){const{node:e}=n;if(e===le||e===Pn)return 255;let s=0;for(let i=0;i<8;i++)(e.children?e.children[i]:Ge(e,Ze(n,i),i))&&(s|=1<<i);return s}function Ge(n,e,s){if(n?.children)return n.children[s];if(!n?.add)return n;if(Te(n.add,e))return st(n.add,e)?le:n}function at(n,e){if(e.complex)return!1;const s=e.radius-n.radius-(n.blend?.5*Y(n.level):0);return s<0?!1:n.from.every((i,l)=>i===e.from[l]&&n.to[l]===e.to[l])?!0:s>.001&&_e(e,n.from,n.from,s-.001)&&_e(e,n.to,n.to,s-.001)}function lt(n,e){return e.carve&&n.level===e.level&&at(n,e)}function ut(n,e,s,i){if(!n&&s.carve||n===le&&!s.carve||!Te(s,e))return n;if(st(s,e))return s.carve?void 0:le;const l=n?.add;if(!(l&&lt(l,s))){if(e.level<i||n?.children){const f=[];for(let o=0;o<8;o++){const u=Ze(e,o);f.push(ut(Ge(n,u,o),u,s,i))}return n?.children&&f.every((o,u)=>o===n.children[u])?n:f.every(o=>!o)?void 0:f.every(o=>o===le)?le:{children:f}}return n?Pn:{add:s}}}function Bn(n,e,s=380){const{x:i,y:l,z:f,level:o}=n,u=Xe(o),y=Math.max(0,Math.abs(e[0]-(i+.5)*u)-.5*u),h=Math.max(0,Math.abs(e[1]-(l+.5)*u)-.5*u),c=Math.max(0,Math.abs(e[2]-(f+.5)*u)-.5*u),b=Math.sqrt(y*y+h*h+c*c);let m=n.residentTarget;for(;m>0&&b>s*Y(m);)m--;for(;m<n.authoredLevel&&b<240*Y(m+1);)m++;return m}function bn(n,{x:e,y:s,z:i,level:l}){let f=n.get(ge(e>>l,s>>l,i>>l))?.node;for(let o=1;o<=l&&f;o++){const u={x:e>>l-o,y:s>>l-o,z:i>>l-o,level:o};f=Ge(f,u,u.x&1|(u.y&1)<<1|(u.z&1)<<2)}return f}function Ht(n,e,s,i){const l=new Map;function f(T,q,D,U){const Q=ge(T,q,D,U);if(l.has(Q))return;const M=bn(s,{x:T,y:q,z:D,level:U});!M||M===le||l.set(Q,{x:T,y:q,z:D,level:U,node:M})}for(const{x:T,y:q,z:D,level:U,residentTarget:Q}of n.values())for(let M=Q-1;M>=0;M--){const _=U-M;f(T>>_,q>>_,D>>_,M)}const o=(T,q,D,U)=>l.has(ge(T,q,D,U));function u(T,q,D,U,Q,M,_){const W=l.get(ge(U,Q,M,_)),{node:J}=W;if(!J||J===le)return!1;for(let E=0;E<8;E++)if(!(U!==T&&(E&1)!==+(U<T)||Q!==q&&(E>>1&1)!==+(Q<q)||M!==D&&E>>2!==+(M<D))&&(J.children?J.children[E]:Ge(J,Ze(W,E),E)))return!0;return!1}const y=new Set,h=new Set;function c({x:T,y:q,z:D,level:U},Q){const M=ge(T,q,D,U);for(let _=-1;_<=1;_++)for(let W=-1;W<=1;W++)for(let J=-1;J<=1;J++)Q.add(M+J+65536*W+4294967296*_)}if(i){for(const[T,q]of l){const D=i.nodes.get(T);D?D.node!==q.node&&Zn(D)!==Zn(q)&&c(q,h):c(q,y)}for(const[T,q]of i.nodes)l.has(T)||c(q,y)}const b=new Map,m=new Map;function P({x:T,y:q,z:D,level:U},Q,M){if(!M&&!h.has(Q)&&i?.maskCache.has(Q)){const H=i.maskCache.get(Q);return b.set(Q,H),H}let _=0,W=0;if(e==null){let H=1;for(let N=D-1;N<=D+1;N++)for(let G=q-1;G<=q+1;G++)for(let ne=T-1;ne<=T+1;ne++,H<<=1)U&&!o(ne>>1,G>>1,N>>1,U-1)?_|=H:o(ne,G,N,U)&&u(T,q,D,ne,G,N,U)&&(W|=H)}const J=[];if(_)for(let H=1;H<=U;H++){const N=ge(T>>H,q>>H,D>>H,U-H);if(m.has(N)){J.push(m.get(N));continue}let G=0,ne=1;for(let S=-1;S<=1;S++)for(let A=-1;A<=1;A++)for(let te=-1;te<=1;te++,ne<<=1)o((T>>H)+te,(q>>H)+A,(D>>H)+S,U-H)||(G|=ne);m.set(N,G),J.push(G)}for(;J.length;){const H=(1<<J.length)-1;let N=8192;for(const[G,ne]of[[T,1],[q,3],[D,9]])(G&H)===0&&(N|=N>>ne),(G&H)===H&&(N|=N<<ne);if(J.at(-1)&N)break;J.pop()}const E=Y(U),ie=Array(6).fill(2*E);for(let H=1;H<=J.length;H++){const N=(1<<H)-1;let G=8192;T&N?(T&N)===N&&(G|=G<<1):G|=G>>1,q&N?(q&N)===N&&(G|=G<<3):G|=G>>3,D&N?(D&N)===N&&(G|=G<<9):G|=G>>9,G&=J[H-1];const ne=(2<<H)*E;for(let S=0;S<6;S++)G&In[S]&&(ie[S]=ne)}const ye={coarse:_,fine:W,parents:J,pads:ie};return b.set(Q,ye),ye}return{masks:P,nodes:l,maskCache:b,ancestors:y}}function vn(n,e){const s=n.delta,i=e.delta,l=n.from.map((q,D)=>q-e.from[D]),f=(q,D)=>q[0]*D[0]+q[1]*D[1]+q[2]*D[2],o=f(s,s),u=f(i,i),y=f(s,i),h=f(s,l),c=f(i,l),b=o*u-y*y,m=n.radius+e.radius+.5*Math.max(n.blend,e.blend),P=(q,D)=>(l[0]+q*s[0]-D*i[0])**2+(l[1]+q*s[1]-D*i[1])**2+(l[2]+q*s[2]-D*i[2])**2<=m*m,T=q=>Math.max(0,Math.min(1,q));if(b>0){const q=(y*c-u*h)/b,D=(o*c-y*h)/b;if(q>=0&&q<=1&&D>=0&&D<=1&&P(q,D))return!0}return P(0,T(c/(u||1)))||P(1,T((c+y)/(u||1)))||P(T(-h/(o||1)),0)||P(T((y-h)/(o||1)),1)}function ct(n,e,s){return!n||n===e?e:e?n===le||e===le?le:!n.children&&!e.children?Pn:{children:Array.from({length:8},(l,f)=>{const o=Ze(s,f);return ct(Ge(n,o,f),Ge(e,o,f),o)})}:n}function ft(n,e,s){return!n||!Te(s,e)?!1:n.add?vn(n.add,s):!n.children||n.children.some((i,l)=>ft(i,Ze(e,l),s))}function dt(n,e,s){if(n===e)return!0;if(!n||!e||n===le||e===le)return!1;if(!s)return yn(n)===yn(e);if(!n.children||!e.children)return!1;for(let i=0;i<8;i++)if(!dt(n.children[i],e.children[i],s-1))return!1;return!0}function Qt(n,e,s,i){const l=n.singleAdd;function f(){return n.requests===i.shared&&(n.requests=new Map(n.requests)),n.requests}if(e.coversFineStroke=!!(l&&l.level>e.level&&!l.complex&&at(l,e)),e.coversFineStroke&&(f().clear(),i.ok=!1),l&&e.carve&&(e.coversFineStroke||lt(l,e)))return i.ok=!1,n.roots.clear(),f().clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const o=e.level,u=Y(o),y=s??0,h=s??Math.min(Ke,o+1),c=mn(e,Xe(y),y,u,e.blend+.5*u);if(!c)return!1;for(const b of c){const m=n.roots.get(b.key)?.node,P=ut(m,b,e,h);i.ok&&!dt(m,P,i.depth)&&(i.ok=!1),P?n.roots.set(b.key,{b,node:P}):n.roots.delete(b.key)}if(s==null&&o){const b=mn(e,Xe(o),o,u,e.blend+.5*u);if(!b)return!1;for(const m of b)if(Te(e,m)&&n.requests.get(m.key)?.residentTarget!==o){if(i.ok){const P=bn(n.roots,m);if(!P||P===le)continue;i.cut.nodes.has(ge(m.x>>1,m.y>>1,m.z>>1,o-1))||(i.ok=!1)}f().set(m.key,{...m,authoredLevel:o,residentTarget:o,stamp:e.sequence})}}if(n.requests.size&&(!i.ok||o<i.depth)){const b=new Set(c.map(m=>m.key));for(const[m,P]of n.requests){if(!b.has(ge(P.x>>P.level,P.y>>P.level,P.z>>P.level)))continue;const T=bn(n.roots,P);(!T||T===le||rt(e,P))&&(i.ok=!1,f().delete(m))}}return n.levels|=1<<o,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function qn(n,e){const s=Xe(n.level);return((n.x+.5)*s-e[0])**2+((n.y+.5)*s-e[1])**2+((n.z+.5)*s-e[2])**2}class Yt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,s){this.capacity=e,this.fixed=s==null?null:s+Pe,this.clear()}needsUpdate(e,s){for(const i of this.domains.values())for(const l of i.requests.values())if(Bn(l,e,s)!==l.residentTarget)return!0;return!1}occupied(e,s){const{x:i,y:l,z:f,level:o}=e;if(this.fixed!=null){const y=this.fixed-o;for(const h of this.domains.values())if(!(h.singleAdd&&!vn(h.singleAdd,s))){if(y<=0){if(h.roots.has(ge(i>>-y,l>>-y,f>>-y,this.fixed)))return!0}else for(const{b:c}of h.roots.values())if(c.x>>y===i&&c.y>>y===l&&c.z>>y===f)return!0}return!1}const u=this.rootOwners.get(ge(i>>o,l>>o,f>>o));if(u)for(const y of u){const h=this.domains.get(y);if(!(h.singleAdd&&!vn(h.singleAdd,s))&&bn(h.roots,e))return!0}return!1}plan(e,s,i){const l=s?.pos??this.eye,f=s?.farPitch,o=s?.softTarget??1/0,u=this.rings.reduce((S,A)=>S+A,0)>o;if(!e){if(this.fixed!=null||!l||this.eye&&Math.abs(l[0]-this.eye[0])<24&&Math.abs(l[1]-this.eye[1])<24&&Math.abs(l[2]-this.eye[2])<24)return;if(!u&&!this.paged&&!this.needsUpdate(l,f)){this.eye=l;return}}const y=new Map(this.domains),h=new Set,c={ok:!1,depth:this.rings.findLastIndex(Boolean)};let b=this.nextOwner;if(e){for(const x of i??[])x.owner&&h.add(x.owner);const S=mn(e,Xe(0),0,Y(e.level),e.blend+.5*Y(e.level));if(!S)return null;if(this.fixed!=null)for(const x of y.keys())h.add(x);else for(const x of S)for(const C of this.rootOwners.get(x.key)??[]){if(h.has(C))continue;const F=y.get(C);(F.singleAdd?vn(F.singleAdd,e):ft(F.roots.get(x.key).node,x,e))&&h.add(C)}let A=h.size?Math.min(...h):b++;const te=x=>this.cuts.get(y.get(x))?.leaves.length??0;for(const x of h)te(x)>te(A)&&(A=x);const $=y.get(A);c.shared=h.size===1?$.requests:null;const w={owner:A,levels:$?.levels??0,roots:new Map($?.roots),requests:c.shared??new Map($?.requests),fresh:!$,singleAdd:h.size===1?$.singleAdd:null};for(const x of h){if(x===A)continue;const C=y.get(x);w.levels|=C.levels;for(const[F,{b:R,node:ce}]of C.roots)w.roots.set(F,{b:R,node:ct(w.roots.get(F)?.node,ce,R)});for(const[F,R]of C.requests)(w.requests.get(F)?.residentTarget??-1)<R.residentTarget&&w.requests.set(F,R);y.delete(x)}if(e.sequence=this.sequence+1,e.owner=A,c.cut=this.cuts.get($),c.ok=this.fixed==null&&y.size===1&&h.size===1&&c.cut&&c.cut.leaves.length<=this.capacity&&!this.coarsened&&($.levels&1<<e.level)!==0&&e.level>=31-Math.clz32($.levels),!Qt(w,e,this.fixed,c))return null;e.levels=w.levels,y.set(A,w)}let m=!1,P=!1,T=s?.lodRequests??1/0,q=e&&s?.pos&&this.fixed==null?this.strokeView:null;const D=e&&s?.pos&&this.fixed==null&&(!q||l.some((S,A)=>Math.abs(S-q.eye[A])>=24)||e.to.some((S,A)=>Math.abs(S-q.to[A])>=24));if((D||e&&s?.softTarget&&this.fixed==null)&&(q={eye:l,to:e.to}),!e||D&&!s.softTarget)for(const[S,A]of y){let te;for(const[$,w]of A.requests){let x=Bn(w,l,f);if(!(u&&!e&&x>w.residentTarget&&!this.eye)&&!(e&&(x>=w.residentTarget||w.stamp===e.sequence||Te(e,w)||(x=Math.max(x,Bn(w,e.to)),x>=w.residentTarget)))&&x!==w.residentTarget){if(!e&&Number.isFinite(T)){if(!T){P=!0;break}T--}!e&&x<w.residentTarget-2&&(x=w.residentTarget-2,P=!0),m=!0,te??=new Map(A.requests),te.set($,{...w,residentTarget:x})}}te&&y.set(S,{...A,requests:te})}if(c.ok&&!m){const S=c.cut,A=[],te=Y(e.level);if(!S.runs){S.runs=[];for(let C=0;C<S.leaves.length;C+=32){const F=[1/0,1/0,1/0],R=[-1/0,-1/0,-1/0],ce=Math.min(C+32,S.leaves.length);for(let X=C;X<ce;X++){const Z=S.leaves[X],je=8*Z.pitch,fe=[Z.x,Z.y,Z.z];for(let re=0;re<3;re++)F[re]=Math.min(F[re],fe[re]*je-Z.pads[re]),R[re]=Math.max(R[re],(fe[re]+1)*je+Z.pads[re+3])}S.runs.push({lo:F,hi:R,i:C,end:ce})}}const $=e.radius+e.blend+3*te,w=e.from.map((C,F)=>Math.min(C,e.to[F])-$),x=e.from.map((C,F)=>Math.max(C,e.to[F])+$);for(const{lo:C,hi:F,i:R,end:ce}of S.runs)if(!(F[0]<w[0]||F[1]<w[1]||F[2]<w[2]||C[0]>x[0]||C[1]>x[1]||C[2]>x[2]))for(let X=R;X<ce;X++){const Z=S.leaves[X];Te(e,Z,te,Z.pads)&&A.push(Z)}return this.cuts.set(y.get(e.owner),S),{domains:y,joined:h,edited:e.owner,nextOwner:b,sequence:e.sequence,leaves:S.leaves,changed:A,local:!0,strokeView:q,eye:null,rings:this.rings,interior:this.interior,coarsened:0,paged:0}}const U=[...y.values()],Q=e?.to??l;let M,_,W=0,J=0;const E=this.capacity,ie=e&&s?.activeBudget,ye=e&&s?.activeBudget!=null,H=!e&&Number.isFinite(o)||ie&&u;let N,G=H?Math.min(o,E):E;for(let S=0;;S++){M=[],_=0;for(const{owner:w,levels:x,requests:C,roots:F}of U){const R=y.get(w),ce=!W&&this.cuts.get(R);if(ce){_+=ce.interior;for(const se of ce.leaves)M.push(se);continue}const X=M.length,Z=_,{masks:je,nodes:fe,maskCache:re,ancestors:Ie}=Ht(C,this.fixed,F,this.cuts.get(this.domains.get(w))),we=(se,oe,Ne=!1)=>{if(!oe)return;const{x:We,y:en,z:ln,level:nn}=se,ke=ge(We,en,ln,nn);if(Ne||=Ie.has(ke),fe.has(ke))for(let ae=0;ae<8;ae++){const ve=Ze(se,ae);we(ve,Ge(oe,ve,ae),Ne)}else if(oe===le)_++;else{oe.children&&(_+=yn(oe));const ae=je(se,ke,Ne);let ve=ae.leaf;(!ve||ve.levels!==x)&&(ve={...se,key:w+"/"+ke,pitch:Y(nn),owner:w,levels:x,coarse:ae.coarse,fine:ae.fine,parents:ae.parents,pads:ae.pads,changed:!1},ae.leaf=ve),M.push(e&&w===e.owner&&Te(e,se,Y(e.level),ae.pads)?{...ve,changed:!0}:ve)}};for(const{b:se,node:oe}of F.values())we(se,oe);!W&&M.length<=E&&this.cuts.set(R,{nodes:fe,maskCache:re,interior:_-Z,leaves:M.slice(X).map(se=>se.changed?{...se,changed:!1}:se)})}if(this.fixed!=null){if(M.length>this.capacity)return null;break}if(ie&&S){let w=0;for(const x of M){if(x.changed)continue;const C=N.get(x.key);(!C||C.coarse!==x.coarse||C.fine!==x.fine||C.parents.length!==x.parents.length||C.parents.some((F,R)=>F!==x.parents[R]))&&w++}if(w>ie)return N.size>E?null:this.plan(e,{...s,activeBudget:0},i)}if(M.length<=G)break;if(ye&&!ie)return null;if(ie&&!S&&(N=new Map(M.map(w=>[w.key,w]))),H&&S&&M.length<=E){P=!0;break}if(S>=2&&M.length<=E)break;if(S===3){if(M.length>E)return null;break}if(H||(G=Math.floor(E*.8)),!W)for(const[w,x]of U.entries())U[w]={...x,requests:new Map(x.requests)},y.set(x.owner,U[w]);const A=[];for(const{requests:w}of U)for(const x of w.values()){if(!x.residentTarget||e&&(x.stamp===e.sequence||Te(e,x)))continue;let C=qn(x,Q);if(H&&M.length<=E){if(e?C=Math.min(C,qn(x,l)):this.strokeView&&(C=Math.min(C,qn(x,this.strokeView.to))),C<24**2)continue;C/=Y(x.residentTarget)**2}A.push({requests:w,b:x,dist:C})}if(!A.length){if(M.length<=E)break;return null}if(ie){const w=A.reduce((F,R)=>F.dist>=R.dist?F:R),x=F=>{const R=F.level-F.residentTarget+1;return ge(F.x>>R,F.y>>R,F.z>>R,F.residentTarget-1)},C=x(w.b);for(const{requests:F,b:R}of A)F!==w.requests||x(R)!==C||(F.set(R.key,{...R,residentTarget:R.residentTarget-1}),W++);continue}A.sort((w,x)=>x.dist-w.dist);const te=Math.max(Math.ceil(A.length/4),Math.ceil((M.length-G)*1.5)),$=H&&M.length<=E?Math.min(A.length,s.lodRequests??1/0,256,Math.max(8,2*(M.length-G))):S===2?A.length:Math.min(A.length,te);for(let w=0;w<$;w++){const{requests:x,b:C}=A[w];x.set(C.key,{...C,residentTarget:S===2?0:C.residentTarget-1})}W+=$}const ne=Array(Ke+1).fill(0);for(const S of M)ne[S.level]++;return{domains:y,joined:h,edited:e?.owner,nextOwner:b,sequence:e?.sequence??this.sequence,leaves:M,strokeView:e?q:this.strokeView,local:e&&!W&&!m&&h.size<=1,eye:P||e&&s?.softTarget?null:W||!e?l:this.coarsened?this.eye:null,rings:ne,interior:_,coarsened:this.coarsened+W,paged:J}}commit({leaves:e,joined:s,edited:i,local:l,changed:f,...o}){if(i&&!f&&this.fixed==null){for(const u of s)for(const y of this.domains.get(u).roots.keys()){const h=this.rootOwners.get(y);h.delete(u),h.size||this.rootOwners.delete(y)}for(const u of o.domains.get(i).roots.keys())this.rootOwners.has(u)||this.rootOwners.set(u,new Set),this.rootOwners.get(u).add(i)}Object.assign(this,o)}}const Jt=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,Kt=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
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
`,Xt=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,K=512,Re=32,$t=10**3,ht=16,Sn=ht+2,Dn=304,Cn=224,rn=24576,on=768,pt=256,Zt=24,ei=32,ni=new _n,Oe=new WeakMap,Ce=4,ze=8,ti=16,et=32,ii=64,me=128,si=256,Tn=2800,$e=[["params",on*pt,ii|ze],["table",gn*16,me|ze],["pool",Je*xe,me|Ce|ze],["jobs",rn*16,me|ze],["scratch",Math.max(Re*17**3*8,Je*512),me|Ce|ze],["vertices",K*Dn*Zt,me|et|Ce|ze],["appearance",K*Dn*ei,me|et|Ce|ze],["quads",K*Cn*8,me],["draws",(12*K+102)*8,me|Ce],["indices",K*Cn*6*4,me|ti|Ce],["merged",20,me|si|ze|Ce],["cellIds",Re*$t*4,me],["rings",K*48,me|ze],["history",Tn*xe,me|Ce|ze]],gt=new Set([5,6,7,8,9,10,12]),ri=$e.reduce((n,[,e],s)=>n+(gt.has(s)?e:0),0),oi=$e.reduce((n,[,e])=>n+e,0),nt=$e[9][1]+$e[10][1],an={reclaim:[0,8],resolve:[0,3,4,12],compact_glass:[0,3,6,7,8,9,10,14,15],brush:[0,1,2,3,13,4],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])an[n+"_interior"]=an[n+"_flat"]=an[n];const An=[2197,2926,3269,3485,3701,3917,4133,4349];function vt(n){const e=n?.backend,s=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&s?.createBuffer&&s.createShaderModule&&s.createComputePipeline&&s.createBindGroup&&s.createCommandEncoder&&s.queue?.writeBuffer&&s.queue.submit)}function mt(n){const e=l=>n.createShaderModule({code:Jt+`
`+l}),s=e(Kt),i=e(`const vertexLimit = ${Dn}u;
const quadLimit = ${Cn}u;
`+Xt);return Object.keys(an).map(l=>({label:"Clay V2 "+l,layout:"auto",compute:{module:l==="brush"?s:i,entryPoint:l}}))}const pn=new WeakMap;function pi(n){if(!vt(n))return Promise.resolve(!1);const{device:e}=n.backend;if(Oe.has(e))return Promise.resolve(!0);if(!pn.has(e)){const s=Promise.resolve().then(async()=>{if(Oe.has(e))return!0;if(!e.createComputePipelineAsync)yt(e);else{const i=await Promise.all(mt(e).map(async l=>[l.compute.entryPoint,await e.createComputePipelineAsync(l)]));Oe.has(e)||Oe.set(e,Object.fromEntries(i))}return!0}).catch(()=>!1).finally(()=>pn.delete(e));pn.set(e,s)}return pn.get(e)}function yt(n){if(Oe.has(n))return Oe.get(n);const e=Object.fromEntries(mt(n).map(s=>[s.compute.entryPoint,n.createComputePipeline(s)]));return Oe.set(n,e),e}function tt(n,e,s){const i=new it,l=new Kn(new Float32Array(18),6),f=new Kn(new Float32Array(24),8),o=new It(new Uint32Array(3),1),u=new Dt(new Uint32Array(5),1),y=[[l,5],[f,6],[o,9],[u,10]];for(const[c,b]of y)n.get(c).buffer=e[b];i.setAttribute("position",new Qe(l,3,0)),i.setAttribute("normal",new Qe(l,3,3)),i.setAttribute("color",new Qe(f,3,0)),i.setAttribute("aRoughMetal",new Qe(f,2,3)),i.setAttribute("aFlatness",new Qe(f,2,5)),i.setIndex(o),i.setIndirect(u,0),i.boundingBox=new Ae,i.boundingSphere=new Ct,i.userData.hasFacetedVertices=!1;const h=new Tt(i,s);return h.name="Clay V2 WebGPU surface",h.visible=h.frustumCulled=!1,h.raycast=()=>{},{mesh:h,release(){for(const[c]of y)n.get(c).buffer={destroy(){}};i.dispose();for(const[c]of y)n.delete?.(c)}}}function gi({renderer:n,material:e,group:s,baseVoxelSize:i=.006,displayLevel:l,maxPages:f=1/0}={}){if(f!==1/0&&(!Number.isSafeInteger(f)||f<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(i)||i<=0||l!=null&&(!Number.isInteger(l)||l<-Pe||l>Ke-Pe))throw new RangeError("Invalid Clay V2 grid");const o=new Yt(K,l),u=[],y=new zn,h=new zn,c=new _t,b=new _n,m=new Ae,P=new Ae,T=new zn;let q=null,D=0,U=0,Q=null;c.name="Clay V2",s?.add(c);const M=new Ut,_=new Map,W=new Set,J=[],E=[],ie=new Set,ye=new Set;let H=!1;const N=new Uint32Array(on*64),G=new Float32Array(N.buffer),ne=new Int32Array(rn*4),S=[],A=[],te=[],$=new _n,w={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:i/2**(l??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let x,C,F,R,ce=!1,X=0,Z=0,je=0,fe=[],re=0,Ie=null;function we(t){return w.lastRefusal=t,w.refusals++,!1}function se(){if(ce||!e||!vt(n))return!1;if(R)return x===n.backend.device;x=n.backend.device,C=Ft(x);const t=C.getStats();if(t.liveBytes+t.retiredBytes+oi>t.limitBytes)return!1;try{return F=yt(x),en()?(R=u[0],!0):!1}catch(r){for(const d of A.splice(0))C.retire(d);return w.initializationError=r.message,!1}}let oe=!1;function Ne(t){if(t.glass)return;for(const g of[9,10]){const[v,j,I]=$e[g],B="Clay V2 glass"+v[0].toUpperCase()+v.slice(1)+t.suffix,a=C.allocate({label:B,size:j,usage:I});if(!a)throw new Error("Glass allocation refused");t.owned.push(a),t.buffers[g+5]=a}const r=t.buffers.slice();r[9]=r[14],r[10]=r[15],t.glass=tt(n.backend,r,e.getGlassVariant());const{mesh:d}=t.glass;d.geometry.setAttribute("aTranslucency",new Qe(d.geometry.attributes.color.data,1,7)),d.geometry.boundingBox=t.mesh.geometry.boundingBox,d.geometry.boundingSphere=t.mesh.geometry.boundingSphere,d.geometry.userData=t.mesh.geometry.userData,Vt(d),t.mesh.add(d)}function We(t){if(!(oe===t||typeof e?.getGlassVariant!="function")){oe=t;for(const r of u)t&&Ne(r),r.glass&&(r.glass.mesh.visible=t)}}function en(){const t=u.length,r=A.slice(),d=[];try{for(const[v,[j,I,B]]of $e.entries()){if(t&&!gt.has(v))continue;const a="Clay V2 "+j+(t?"/"+t:""),k=C.allocate({label:a,size:I,usage:B});if(!k)throw new Error("Allocation refused");d.push(k),r[v]=k}const g={...tt(n.backend,r,e),buffers:r,owned:d,suffix:t?"/"+t:"",groups:new Map,previous:[],ringInfo:new Uint32Array(K*12)};return t||A.push(...r),oe&&Ne(g),c.add(g.mesh),u.push(g),!0}catch(g){for(const v of d)C.retire(v);return w.initializationError=g.message,!1}}function ln(t){const{liveBytes:r,retiredBytes:d,limitBytes:g}=C.getStats(),v=t?u.filter(j=>!j.glass).length:0;return g-r-d-v*nt}function nn(...t){const r=oe||t[0]?.op===0&&t[0].paint>>>30&&e.getGlassVariant,d=Math.floor(ln(r)/(ri+(r?nt:0)));if(d<0)return null;o.capacity=K*Math.min(f,u.length+d);const g=o.plan(...t);for(;g&&g.leaves.length>u.length*K;)if(!en())return o.capacity=u.length*K,o.plan(...t);return g}se();function ke(t,r=0,d){const g=Z++*64;return N.set([t,M.slotLimit,r,d?.levels??0,d?.owner??0],g),G[g+5]=i,N[g+17]=+(l==null),d&&(G.set([d.brushRadius,d.strength,...d.from,d.blend,...d.delta],g+6),G[g+35]=127/32*Y(d.level),N[g+15]=d.paint,N.set([d.carve===2?2:d.op,d.shape,d.mask],g+16),G[g+19]=d.tube,G.set(d.rotation,g+20),G.set(d.scale,g+24),G.set(d.point,g+28),G.set(d.normal,g+32)),g*4}function ae({x:t,y:r,z:d,slot:g},v=!1,j=0){const I=g|j<<16;ne.set([t,r,d,v?~I:I],X++*4)}function ve(t){const r=t.page.retired??=new Uint32Array(16);r[t.slot>>5]|=1<<(t.slot&31),J.push(t.globalSlot)}function tn(t,r){if(o.commit(t),xn=t.leaves,t.changed){for(const v of t.changed)W.add(_.get(v.key));return}if(q=null,r)for(const[v,j]of r){const I=_.get(v);I&&ve(I),_.set(v,j)}const d=t.local;D++;for(const v of t.leaves){if(d&&v.owner!==t.edited)continue;const j=_.get(v.key);j&&(j.generation=D)}for(const v of _.values())d&&v.owner!==t.edited||v.generation===D||(_.delete(v.key),W.delete(v),ve(v),w.recycledBlocks++);const g=R.mesh.geometry.boundingBox.makeEmpty();for(const v of t.leaves){let j=_.get(v.key);if(!j){const I=new Ae,B=J.pop()??_.size;j={...v,generation:D,globalSlot:B,page:u[Math.floor(B/K)],slot:B%K,box:I},_.set(v.key,j),W.add(j)}if(j.parents===v.parents&&!v.changed&&!W.has(j)&&j.levels===v.levels){g.union(j.box);continue}En(j,v),g.union(j.box)}for(const{mesh:v}of u)v.geometry.boundingBox.copy(g),g.getBoundingSphere(v.geometry.boundingSphere),v.geometry.userData.hasFacetedVertices=R.mesh.geometry.userData.hasFacetedVertices;w.displayVoxelSize=Y(Math.max(0,t.rings.findLastIndex(v=>v)))*i}function En(t,r){const{x:d,y:g,z:v,pitch:j,coarse:I,fine:B}=r,a=1<<r.parents.length,k=j*i;t.box.min.set(d*8-a,g*8-a,v*8-a).multiplyScalar(k),t.box.max.set(d*8+8+a,g*8+8+a,v*8+8+a).multiplyScalar(k),(r.changed||Wn(t,r))&&W.add(t),t.levels=r.levels,t.parents=r.parents;const{ringInfo:V}=t.page,L=K*4+t.slot*8;r.parents.some((ue,he)=>V[L+he]!==ue>>>0)&&(V.set(r.parents,L),t.page.parentLo=Math.min(t.page.parentLo??K,t.slot),t.page.parentHi=Math.max(t.page.parentHi??0,t.slot+1)),t.coarse=I,t.fine=B;const p=r.level|r.parents.length<<9,z=r.owner<<8|r.levels,O=4*t.slot;(V[O]!==I||V[O+1]!==B||V[O+2]!==p||V[O+3]!==z)&&(V.set([I,B,p,z],O),t.page.ringLo=Math.min(t.page.ringLo??K,t.slot),t.page.ringHi=Math.max(t.page.ringHi??0,t.slot+1))}let xn=[],Ee=0,ee=null;const pe=[],Le=[],wn=Array.from({length:Tn},(t,r)=>r);function Ln(){const{domains:t,nextOwner:r,sequence:d,eye:g,rings:v,interior:j,coarsened:I,paged:B}=o;return{hasGlass:oe,domains:t,nextOwner:r,sequence:d,eye:g,rings:v,interior:j,coarsened:I,paged:B,leaves:xn,bricks:Array.from(M.entries.values(),a=>({...a})),bounds:m.clone(),faceted:R.mesh.geometry.userData.hasFacetedVertices,pitch:w.authoredVoxelSize}}let un=!1;function Vn(){if(!un||ee||Le.length||S.length)return;un=!1;const t=pe[0]?.state.sequence??o.sequence,r=M.reclaim(t);r&&(w.reclaimedBricks=(w.reclaimedBricks??0)+r)}function Ve(t){un=!0;for(const r of t.slots.values())wn.push(r)}let de=null;function bt(t=18e3){if(!Number.isSafeInteger(t)||t<1||t>1e5)throw RangeError("event limit");de={version:1,baseVoxelSize:i,displayLevel:l,limit:t,events:[],needsBaseline:!!(M.entries.size||Ee),truncated:!1}}function xt(){const t=de;return de=null,t}function Ue(t,r){if(de.events.length===de.limit){de.truncated=!0;return}de.events.push({type:t,time:performance.now(),...r})}function Fn(){de&&Ue("begin"),Ee++}function Rn(){return de&&Ue("end"),!Ee||--Ee||!ee?!1:(ee.overflow||pe.push(ee),ee=null,Vn(),!0)}function On(t){if(ee?.overflow)return!0;const r=new Set(t.flatMap(g=>g.bricks));let d=ee?.slots.size??0;for(const g of r)ee?.slots.has(g.slot)||d++;if(!ee){for(const g of Le.splice(0))Ve(g);pe.length>=32&&Ve(pe.shift()),ee={state:Ln(),slots:new Map}}if(d>Tn){for(const g of pe.splice(0))Ve(g);return Ve(ee),ee.slots.clear(),ee.overflow=!0,!0}for(;wn.length<d-ee.slots.size;)Ve(pe.shift());return!0}function Gn(t){const r=ie.has(t);if(ie.add(t),ee.overflow||ee.slots.has(t))return 0;const d=wn.pop();return ee.slots.set(t,d),r||ye.has(d)?(ye.add(d),d+1):(E.push(t,d),0)}function Nn(t,r){if(Ee||!t.length)return!1;dn(),(S.length||W.size)&&Qn(),de&&Ue(t===pe?"undo":"redo");const d=t.pop(),{bricks:g,bounds:v,faceted:j,pitch:I,hasGlass:B,...a}=d.state;d.state=Ln();const k=x.createCommandEncoder();for(const[L,p]of d.slots){const z=L*xe,O=p*xe;k.copyBufferToBuffer(A[2],z,A[4],0,xe),k.copyBufferToBuffer(A[13],O,A[2],z,xe),k.copyBufferToBuffer(A[4],0,A[13],O,xe)}x.queue.submit([k.finish()]),r.push(d),We(B);const V=pe[0]?.state.sequence??a.sequence;M.restore(g.filter(L=>!(L.buriedAt<=V))),m.copy(v),w.authoredVoxelSize=I,R.mesh.geometry.userData.hasFacetedVertices=j,o.clear();for(const[L,p]of a.domains)for(const z of p.roots.keys())o.rootOwners.has(z)||o.rootOwners.set(z,new Set),o.rootOwners.get(z).add(L);tn(a);for(const L of _.values())W.add(L);if(!_.size){fe=[];for(const L of u)L.previous=[],L.mesh.visible=!1,x.queue.writeBuffer(L.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function wt(t){const r=!Ee;r&&Fn();try{const d=Mt(t);if(de&&!de.truncated&&d){const g=t.color,v={...t,color:g?.isColor?g.clone().convertLinearToSRGB().toArray():g};v.quaternion?.isQuaternion&&(v.quaternion=v.quaternion.toArray()),Ue("segment",{segment:JSON.parse(JSON.stringify(v))})}return d}finally{r&&Rn()}}function kt(t,r,d){for(let g=t.level-1;g>=0;--g){if(!(r&1<<g))continue;const v=t.level-g,j=1<<v;for(let I=t.z>>v;I<=Math.floor((t.z+1)/j);I++)for(let B=t.y>>v;B<=Math.floor((t.y+1)/j);B++)for(let a=t.x>>v;a<=Math.floor((t.x+1)/j);a++){const k=M.entries.get(ge(a,B,I,g));if(!k||k.buried||!d.has(k.owner))continue;const V=o.domains.get(k.owner)?.singleAdd;if(V&&!V.complex&&!V.blend&&V.level===g){const L=Y(t.level),p=[t.x*8*L,t.y*8*L,t.z*8*L];if(!_e(V,p,p.map(z=>z+8*L),V.radius+4*L+1.8*Y(g)))continue}return!0}}return!1}function Mt(t){if(dn(),!se())return we("unavailable");const r=Wt(t,i);if(!r)return we("invalid segment");if(r.carve&&!_.size)return!1;if(r.op>=3){if(r.op===3&&!r.mask)return!1;const a=new Map;for(const p of M.entries.values()){if(p.buried)continue;const{x:z,y:O,z:ue,level:he,owner:qe}=p,Me=8*Y(he),De=[z*Me,O*Me,ue*Me];if(!_e(r,De,De.map(sn=>sn+Me),r.radius))continue;const Se=qe*8+he;a.has(Se)||a.set(Se,{owner:qe,level:he,bricks:[]}),a.get(Se).bricks.push(p)}const k=[...a.values()],V=k.reduce((p,z)=>p+z.bricks.length,0);if(!V)return!1;if(X+V+2*_.size>rn||Z+k.length+Math.ceil(_.size/Re)+Sn*u.length-1>on)return we("command capacity");if(r.op===3&&(r.mask&r.paint)>>>30&&e.getGlassVariant&&ln(!0)<0)return we("display capacity");if(!On(k))return!1;Ie??=re;for(const{owner:p,level:z,bricks:O}of k){const ue=X;for(const qe of O)ae(qe,!1,Gn(qe.slot));const he=o.domains.get(p).levels&(2<<z)-1;S.push(["brush",ke(ue,z,{...r,owner:p,levels:he}),8,O.length])}if(r.op===7&&S.push(p=>{for(const{bricks:z}of k)for(const{slot:O}of z)p.copyBufferToBuffer(A[4],O*512,A[2],O*xe,512)}),r.op===3&&(r.mask&r.paint)>>>30&&We(!0),r.op===3&&r.mask&3<<28&&(r.paint>>>28&3)===2)for(const p of u)p.mesh.geometry.userData.hasFacetedVertices=!0;if(r.op===4||r.op===6){const p=Y(r.level)*i*1.5;m.expandByScalar(p).intersect(R.mesh.geometry.boundingBox)}const L=new Map;for(const{owner:p,level:z}of k)L.set(p,Math.max(L.get(p)??0,Y(z)));if(r.op!==3){const p=new Map(o.domains);for(const z of L.keys()){const O=p.get(z);O.singleAdd&&p.set(z,{...O,singleAdd:null})}o.domains=p}for(const p of _.values()){const z=L.get(p.owner);if(!z)continue;const O=8*p.pitch,ue=(2<<p.parents.length)*p.pitch+z,he=[p.x*O-ue,p.y*O-ue,p.z*O-ue];_e(r,he,he.map(qe=>qe+O+2*ue),r.radius)&&W.add(p)}return!0}const d=M.plan(r,a=>o.occupied(a,r));if(d?.length===0)return!1;if(!d)return we("authored capacity");const g=o.coarsened,v=nn(r,Q,d[0]?.bricks);if(!v)return we("display capacity");const j=new Set;for(const a of d)a.level>r.level&&(a.bricks=a.bricks.filter(k=>v.joined.has(k.owner)?(rt(r,k)&&j.add(k),!0):!1));if(v.joined.size>1){const a=new Map;for(const k of v.joined)for(const V of M.owners.get(k)??[]){if(V.buried||j.has(V))continue;const L=V.level,p=r.levels&~o.domains.get(V.owner).levels&(1<<L)-1;if(!p||!kt(V,p,v.joined))continue;const z=L<<8|p;a.has(z)||a.set(z,{level:L,parents:p,bricks:[]}),a.get(z).bricks.push(V)}d.unshift(...[...a.values()].sort((k,V)=>k.level-V.level))}const I=v.leaves.length,B=d.reduce((a,k)=>a+k.bricks.length,0);if(X+B+2*I>rn||Z+d.length+Math.ceil(I/Re)+Sn*u.length-1>on)return we("command capacity");if(!B||!On(d))return!1;if(v.joined.size>1){for(const a of v.joined)if(a!==r.owner){for(const k of M.owners.get(a)??[])M.setOwner(k,r.owner);M.owners.delete(a)}for(let a=4;a<Z*64;a+=64)v.joined.has(N[a])&&(N[a]=r.owner);je=0}Ie??=re;for(const{level:a,bricks:k,parents:V}of d){if(!k.length)continue;const L=X;for(const z of k){const O=z.slot===void 0;O&&(M.insert(z),M.setOwner(z,r.owner)),z.buried=j.has(z),z.buriedAt=z.buried?r.sequence:void 0,ae(z,O||z.buried,Gn(z.slot))}const p=V?{...r,carve:2,levels:V}:r;S.push(["brush",ke(L,a,p),8,k.length])}if(r.op===0&&r.paint>>>30&&We(!0),w.authoredVoxelSize=Y(r.level)*i,(r.paint>>>28&3)===2&&(R.mesh.geometry.userData.hasFacetedVertices=!0),tn(v),Q?.activeBudget&&v.coarsened>g&&(Q.activeBudget=0),r.carve&&!v.domains.get(r.owner).roots.size)for(const a of M.owners.get(r.owner)??[])a.buried=!0,a.buriedAt=r.sequence;return _.size?r.carve?m.intersect(R.mesh.geometry.boundingBox):(P.makeEmpty().expandByPoint(T.fromArray(r.from)).expandByPoint(T.fromArray(r.to)).expandByScalar(r.radius+1.5*Y(r.level)),P.min.multiplyScalar(i),P.max.multiplyScalar(i),m.union(P)):m.makeEmpty(),!0}const cn=8192;let Be=cn,be=null;const Fe=24,fn=1920;function dn(){if(be){for(const t of be.ready.values())ve(t);be=null}}function zt(t){if(be&&Q.pos.some((j,I)=>Math.abs(j-be.eye[I])>=24)&&dn(),!be){const j=t||_.size>fn,I=j?{...Q,lodRequests:Be}:Q,B=nn(null,I);if(!B||2*B.leaves.length>rn||Math.ceil(B.leaves.length/Re)+Sn*u.length-1>on)return;if(!j&&B.leaves.length<=fn)return tn(B);const a=B.leaves.filter(k=>{const V=_.get(k.key);return!V||Wn(V,k)});if(a.length<=Fe)return Be=Math.min(cn,Be*2),tn(B);for(;a.length-Fe>u.length*K-_.size&&u.length*K<o.capacity&&en(););if(a.length-Fe>u.length*K-_.size){if(Be>1){Be=Math.floor(Be/2);return}return}be={plan:B,pending:a,ready:new Map,eye:Q.pos}}const{plan:r,pending:d,ready:g}=be;if(d.length<=Fe)return be=null,Be=Math.min(cn,Be*2),tn(r,g);const v=Math.min(Fe,d.length-Fe);for(let j=0;j<v;j++){const I=d.pop(),B=J.pop()??_.size+g.size,a={...I,globalSlot:B,page:u[Math.floor(B/K)],slot:B%K,box:new Ae};En(a,I),g.set(I.key,a),W.add(a)}}function Wn(t,r){return t.coarse!==r.coarse||t.fine!==r.fine||r.parents.length!==t.parents.length||r.parents.some((d,g)=>d!==t.parents[g])}let kn,hn,Un;const Mn=[];function jt(t,r){c.updateWorldMatrix(!0,!0,!0),w.visibilityFallback=null;const d=t?.cameras?.[0]??t;b.equals(c.matrixWorld)?U&&U--:(dn(),b.copy(c.matrixWorld),U=12),Q=null;const g=!U&&l==null;if(d?.matrixWorld&&g){t.cameras?.length||d.updateWorldMatrix?.(!0,!1),y.setFromMatrixPosition(d.matrixWorld);const L=t.cameras?.[1]?.matrixWorld;if(L&&y.lerp(h.setFromMatrixPosition(L),.5),c.worldToLocal(y).divideScalar(i),Number.isFinite(y.lengthSq())&&c.matrixWorld.determinant()!==0){Q={pos:y.toArray(),softTarget:fn};const p=t.isArrayCamera||t.cameras?.length>0;p&&(Q.activeBudget=Fe),p&&!r&&_.size<=fn&&(Q.farPitch=480),!r&&!S.length&&!W.size&&zt(p)}}const v=q??=[..._.values()];if(!t)return v;const j=t.isArrayCamera||t.cameras?.length>0,I=j?t.cameras:[t];!j&&!g&&t.updateWorldMatrix?.(!0,!1);let B=0,a=v===kn;function k(L,p=0){a&&!(Mn[B]===L||p&&Math.abs(Mn[B]-L)<=p)&&(a=!1),B++}function V(L){B=0;const p=L?z=>{Mn[B++]=z}:k;p(j),p(r),p(I?.length);for(const z of c.matrixWorld.elements)p(z);for(const z of I??[]){p(z?.coordinateSystem??t.coordinateSystem),p(z?.reversedDepth??t.reversedDepth);for(const O of[z?.projectionMatrix,z?.matrixWorldInverse,z?.matrixWorld])if(p(O?.isMatrix4),O?.isMatrix4)for(const ue of O.elements)p(ue,1e-6)}}return V(!1),a?(w.visibilityFallback=Un,hn):(V(!0),kn=v,hn=Bt(v,t,r,j,I),Un=w.visibilityFallback,hn)}function Bt(t,r,d,g,v){function j(B){return w.visibilityFallback=B,t}if(!v?.length)return j("waiting for eyes");for(let B=0;B<v.length;B++){const a=v[B],k=a?.projectionMatrix,V=a?.matrixWorldInverse,L=a?.coordinateSystem??r.coordinateSystem??Xn;if(!k?.isMatrix4||!V?.isMatrix4||k.equals(ni)||L!==Xn&&L!==Pt)return j("invalid eye");$.multiplyMatrices(k,V).multiply(c.matrixWorld);const p=$.determinant();if(!Number.isFinite(p)||p===0)return j("invalid transform");const z=te[B]??=new Et;if(z.setFromProjectionMatrix($,L,a.reversedDepth??r.reversedDepth),z.planes.some(O=>!Number.isFinite(O.constant+O.normal.lengthSq())))return j("invalid frustum")}if(d&&g&&o.domains.size===1)return t;const I=t.filter(B=>v.some((a,k)=>te[k].intersectsBox(B.box)));if(d&&g&&I.length&&I.length<t.length){const B=new Set(I.map(a=>a.owner));return t.filter(a=>B.has(a.owner))}return g&&!I.length?j("stereo all-miss"):I}function Hn(t,r,d,g,v,{buffers:j,groups:I}=R){const B=F[r];let a=I.get(B);a||I.set(B,a=new Map),a.has(d)||a.set(d,x.createBindGroup({layout:B.getBindGroupLayout(0),entries:an[r].map(k=>({binding:k,resource:k===0?{buffer:j[0],offset:d,size:pt}:{buffer:j[k]}}))})),t.setPipeline(B),t.setBindGroup(0,a.get(d)),g&&t.dispatchWorkgroups(g,v,1)}function qt(){if(!se())return!1;if(H)return!0;const t=x.createCommandEncoder(),r=t.beginComputePass();x.queue.writeBuffer(A[0],0,new Uint32Array(2)),_.size||x.queue.writeBuffer(A[10],0,new Uint32Array([0,1,0,0,0]));for(const d of["brush","resample_interior","resolve","dual_interior","edges_interior","compact"])Hn(r,d,0,d==="brush"?1:0,1);return r.end(),x.queue.submit([t.finish()]),H=!0,!0}function Qn(t,{strokeActive:r=!1}={}){if(re++,!_.size&&!S.length||!se())return!1;const d=performance.now(),g=jt(t,r);if(de&&!de.truncated){const a=t?.cameras??(t?[t]:[]);Ue("frame",{strokeActive:r,world:c.matrixWorld.toArray(),stereo:!!t?.cameras,eyes:a.map(k=>({world:k.matrixWorld.toArray(),projection:k.projectionMatrix?.toArray(),coordinateSystem:k.coordinateSystem,reversedDepth:k.reversedDepth})),brushJobs:X,meshJobs:W.size,blocks:_.size})}if(!S.length&&!W.size&&fe.length===g.length&&(g===fe||g.every((a,k)=>fe[k]===a)))return fe=g,!1;w.lastBrushBricks=X,w.lastDisplayBlocks=W.size;const v=x.queue,j=g===fe;for(const a of u)a.shown=j?a.previous:[],a.pending=[];for(const a of W)a.page.pending.push(a);if(W.clear(),!j)for(const a of g)a.page.shown.push(a);for(const a of u){if(a.retired){const p=ke(0);N.set(a.retired,p/4+36),S.push(["reclaim",p,K/64,1,a]),a.retired=null}const k=a.shown,V=j||k.length===a.previous.length&&k.every((p,z)=>p===a.previous[z]);if(!a.pending.length&&V)continue;const L=Array.from({length:ht},()=>[]);for(const p of a.pending){const z=p.parents.length,O=z&&p.parents.findIndex(Boolean)===z-1;L[p.coarse?(O?8:1)+z:0].push(p)}if(a.ringHi){const p=a.ringLo*4;v.writeBuffer(a.buffers[12],p*4,a.ringInfo,p,a.ringHi*4-p),a.ringLo=K,a.ringHi=0}if(a.parentHi){const p=K*4+a.parentLo*8;v.writeBuffer(a.buffers[12],p*4,a.ringInfo,p,(a.parentHi-a.parentLo)*8),a.parentLo=K,a.parentHi=0}for(const[p,z]of L.entries()){if(!z.length)continue;const O=p>8,ue=O?"_flat":p?"":"_interior",he=p-(O?8:1),qe=p?O?2197+An[he]-An[he-1]:An[he]:1728;for(let Me=0;Me<z.length;Me+=Re){const De=ke(X),Se=Math.min(Re,z.length-Me);l==null&&O&&(N[De/4+17]=2);for(let sn=Me;sn<Me+Se;sn++)ae(z[sn]);S.push(["resample"+ue,De,Math.ceil(qe/64),Se,a]),l==null&&S.push(["resolve",De,O?2:p?he+1:1,Se,a]),S.push(["dual"+ue,De,p?16:12,Se,a],["edges"+ue,De,p?12:8,Se,a])}}if(!(be&&V)){if(v.writeBuffer(a.buffers[10],0,new Uint32Array([0,1,0,0,0])),oe&&v.writeBuffer(a.buffers[15],0,new Uint32Array([0,1,0,0,0])),k.length){const p=ke(X);for(const z of k)ae(z);S.push([oe?"compact_glass":"compact",p,k.length,1,a])}a.previous=k,a.mesh.visible=k.length>0,a.glass&&(a.glass.mesh.visible=oe)}}if(je!==M.revision){const{dirtyMin:a,dirtyMax:k}=M;k>a&&v.writeBuffer(A[1],a*4,M.table,a,k-a),M.dirtyMin=M.table.length,M.dirtyMax=0,je=M.revision}Z&&v.writeBuffer(A[0],0,N,0,Z*64),X&&v.writeBuffer(A[3],0,ne,0,X*4);const I=x.createCommandEncoder();if(I.copyBufferToBuffer)for(let a=0;a<E.length;a+=2)I.copyBufferToBuffer(A[2],E[a]*xe,A[13],E[a+1]*xe,xe);let B;for(const a of S)if(typeof a=="function"){if(!I.copyBufferToBuffer)continue;B?.end(),B=null,a(I)}else B??=I.beginComputePass(),Hn(B,...a);return B?.end(),v.submit([I.finish()]),Ie!==null&&(w.triggerToSubmitFrames=re-Ie),Ie=null,fe=g,ie.clear(),ye.clear(),X=Z=E.length=S.length=0,Vn(),w.lastComputeCpuMs=performance.now()-d,!0}function Yn(){Q=null,kn=hn=null,U=0,b.identity(),de&&Ue("clear"),We(!1);for(const t of[...pe,...Le])Ve(t);ee&&Ve(ee),ee=null,xn=[],pe.length=Le.length=Ee=0,m.makeEmpty(),un=!1,M.clear(),q=null,_.clear(),be=null,Be=cn,J.length=0,o.clear(),W.clear(),ie.clear(),ye.clear(),je=X=Z=E.length=S.length=0,Ie=null,fe=[],w.visibilityFallback=null;for(const t of u){t.retired=new Uint32Array(16).fill(4294967295),t.previous=t.pending=t.shown=[];const{mesh:r}=t;r.visible=!1,r.geometry.boundingBox.makeEmpty(),r.geometry.boundingSphere.makeEmpty(),r.geometry.userData.hasFacetedVertices=!1}}function St(){if(ce||(ce=!0,Yn(),c.removeFromParent(),!R))return;const t=x.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const r of u.splice(0)){r.mesh.removeFromParent(),r.glass&&t.then(r.glass.release,r.glass.release),t.then(r.release,r.release);for(const d of r.owned)C.retire(d,t);r.groups.clear()}A.length=0,R=null}function Jn(){const t=C?.getStats(),r=i*Y(Math.max(0,M.levels.findLastIndex(g=>g))),d=i*Y(Math.max(0,M.levels.findIndex(g=>g)));return{...w,canUndo:!!pe.length,canRedo:!!Le.length,historyDepth:pe.length,hasGlass:oe,tableRevision:M.revision,displayPages:u.length,displayCapacity:u.length*K,...M.getStats(),voxelSize:d,minVoxelSize:r,chunks:M.entries.size,meshChunks:_.size,triangles:_.size?null:0,meshBackend:"gpu",activeBricks:M.entries.size,displayBlocks:_.size,interiorBlocks:o.interior,coarsenedRequests:o.coarsened,pagedBlocks:o.paged,displayRings:o.rings.slice(),ringBias:0,pendingLodBlocks:be?.pending.length??0,lodSettling:o.eye===null,pendingDisplayBlocks:W.size,visibleBlocks:fe.length,gpuPeakBytes:t?.peakBytes??0,gpuLiveBytes:t?.liveBytes??0,gpuRetiredBytes:t?.retiredBytes??0,ready:!!R&&!ce}}function At(t=new Ae){return t.copy(m)}return{startRecording:bt,stopRecording:xt,beginStroke:Fn,endStroke:Rn,undo:()=>Nn(pe,Le),redo:()=>Nn(Le,pe),applyStrokeSegment:wt,warmupGpu:qt,flushCompute:Qn,getBounds:At,getMeshGroup:()=>c,clear:Yn,dispose:St,getStats:Jn,getTelemetry:Jn}}function vi(n,e){const s=new Ae,i=new it;i.boundingBox=new Ae;const l={visible:!0,geometry:i},f=new Map,o=new Map([["v2",l]]);function u(h=new Ae){return Lt(n,h),e.v2Engine?h.union(e.v2Engine.getBounds(s)):h}function y(){const h=n.getStats(),c=e.v2Engine?.getStats();if(!c)return h;const b={canUndo:c.canUndo,canRedo:c.canRedo};return c.meshChunks?{...h,...b,chunks:h.chunks+c.chunks,meshChunks:h.meshChunks+c.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:h.chunks?Math.max(h.voxelSize,c.voxelSize):c.voxelSize,minVoxelSize:h.chunks?Math.min(h.minVoxelSize,c.minVoxelSize):c.minVoxelSize}:{...h,...b}}return new Proxy(n,{set:(h,c,b)=>Reflect.set(h,c,b),get(h,c){if(c==="getStats")return y;if(c==="getBounds")return u;if((c==="meshBackend"||c==="chunkMeshes"||c==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(s).isEmpty())return c==="meshBackend"?"v2":c==="hasInstalledSurface"?!0:(h.meshBackend==="cpu"?i.boundingBox.copy(s):u(i.boundingBox),h.chunkMeshes.size?new Map(h.chunkMeshes).set("v2",l):o);const b=h[c];return typeof b!="function"?b:(f.has(b)||f.set(b,b.bind(h)),f.get(b))}})}export{ei as APPEARANCE_BYTES,oi as ARENA_BYTES,Ut as AuthoredPool,$n as LIMIT_BYTES,K as PAGE_BLOCKS,ri as PAGE_BYTES,Cn as SLOT_QUADS,Dn as SLOT_VERTICES,Rt as V2Allocator,Zt as VERTEX_BYTES,Gt as brushLevel,gi as createClayV2Engine,vi as createV2LayerView,vt as isWebGPUReady,pi as prewarmClayV2Pipelines};
