import{G as $n,e as rn,g as ye,B as qn,V as $e,W as Mn,d_ as Zn,dt as et,a3 as jn,a as nt,e4 as tt,a4 as Le,a1 as it,d as rt}from"./OrbitControls-D6f_Si5i.js";import{v as st}from"./main-B26B2kgt.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-BXA7TvuQ.js";import"./i18n-tpaz98V8.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";const zn=224*1024*1024,Ze=new WeakMap;function ot(n){return Ze.has(n)||Ze.set(n,new at(n)),Ze.get(n)}class at{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:i}=e,t=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||t>zn)return null;let r;try{r=this.device.createBuffer(e)}catch{return null}return r?(this.#t.set(r,i),this.#e+=i,this.#i=Math.max(t,this.#i),r):null}retire(e,i){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const r=()=>{e.destroy(),this.#n-=t};if(!i)r();else return i.then(r,r)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:zn}}}const Ee=8192,ue=656*4,Ye=Ee*2,xe=4,Pe=7,lt=127/32,U=n=>16/(1<<n);function ut(n,e,i=0,t=1){const r=Number.isFinite(t)&&t>1?Math.min(4,t):1,a=n/r;let s=a>=96*e?-4:a>=48*e?-3:a>=24*e?-2:a>=12*e?-1:3;if(r>1)for(;s>-xe&&e*U(s+xe)<n/26;)s--;return Math.max(-xe,Math.min(i,s)||0)}function ce(n,e,i,t=0){return n+32768+65536*(e+32768+65536*(i+32768+65536*t))}const Ne=n=>Math.max(0,Math.min(1,n)),Ce=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function ct(n){const e=n.color??[123,196,247],i=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(i[0],i[1],i[2])<=1&&typeof e!="number"?255:1,r=a=>Math.round(Ne(i[a]*t/255)*255);return(r(0)|r(1)<<8|r(2)<<16|Math.round(3*Ne(n.roughness??.65))<<24|Math.round(3*Ne(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|(n.glass?1<<30:0)|2147483648)>>>0}function ft(n,e){if(!n)return null;const i=Ce(n.from??n.to).map(A=>A/e),t=Ce(n.to??n.from).map(A=>A/e),r=n.radius/e,a=n.detailLevel??0;if(!Number.isInteger(a)||a<-xe||a>3)return null;const s=xe+ut(n.radius,e,a,n.detailDensity),f=Ne(n.strength??1),b=Ne(n.blend??0)*r;if(![...i,...t,r,f,b].every(Number.isFinite)||!(r>0&&f>0)||!Number.isInteger(s)||s<0||s>Pe)return null;const p=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),o=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),v=Ce(n.shapeScale??[1,1,1]),k=n.torusTubeRatio??.35,R=n.quaternion??[0,0,0,1],L=[...Ce(R),R.w??R[3]],m=Math.hypot(...L),y=Ce(n.plane?.point??(p===6?null:[0,0,0])).map(A=>A/e),j=Ce(n.plane?.normal??(p===6?null:[0,1,0])),z=Math.hypot(...j);if(p<0||p===2||o<0||!v.every(A=>Number.isFinite(A)&&A>0)||!Number.isFinite(k)||k<=.05||k>.95||![m,z,...y].every(Number.isFinite)||!m||!z)return null;const E=n.channels??{},O=["color","roughness","metallic","flatness","glass"].reduce((A,N,S)=>E[N]??S!==4?A|[16777215,3<<24,3<<26,3<<28,1<<30][S]:A,0),P=r*Math.max(1,...v)*(o===1?Math.sqrt(3):o===2||o===3?Math.SQRT2:1),I=t.map((A,N)=>A-i[N]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:p,shape:o,scale:v,tube:k,mask:O,point:y,normal:j.map(A=>A/z),rotation:L.map(A=>A/m),complex:o!==0||v.some(A=>A!==1),from:i,to:t,delta:I,radius:P,brushRadius:r,level:s,strength:f,blend:b,carve:n.op==="carve",paint:ct(n)}}function we({from:n,delta:e},i,t,r){const a=[0,1];for(let s=0;s<3;s++){if(!e[s])continue;const f=(i[s]-n[s])/e[s],b=(t[s]-n[s])/e[s];f>0&&f<1&&a.push(f),b>0&&b<1&&a.push(b)}a.length>2&&a.sort((s,f)=>s-f);for(let s=1;s<a.length;s++){const f=(a[s-1]+a[s])/2;let b=0,p=0,o=0;for(let k=0;k<3;k++){const R=n[k]+f*e[k];if(R>=i[k]&&R<=t[k])continue;const L=n[k]-(R<i[k]?i[k]:t[k]);b+=e[k]**2,p+=e[k]*L,o+=L*L}const v=b?Math.max(a[s-1],Math.min(a[s],-p/b)):0;if((b*v+2*p)*v+o<=r*r)return!0}return!1}function Xe(n,e,i,t=0,r=0){const a=n.radius+r,s=[],f=[];let b=1;for(let o=0;o<3;o++)if(s[o]=Math.floor((Math.min(n.from[o],n.to[o])-a-t)/e),f[o]=Math.floor((Math.max(n.from[o],n.to[o])+a+t)/e),b*=f[o]-s[o]+1,s[o]<-32768||f[o]>32767||b>Ee*8)return null;const p=[];for(let o=s[2];o<=f[2];o++)for(let v=s[1];v<=f[1];v++)for(let k=s[0];k<=f[0];k++){const R=[k*e-t,v*e-t,o*e-t],L=[R[0]+e+2*t,R[1]+e+2*t,R[2]+e+2*t];we(n,R,L,a)&&p.push({x:k,y:v,z:o,level:i,key:ce(k,v,o,i)})}return p}function An(n,e,i=0){if(n.complex)return!1;const t=U(n.level),r=8*U(e.level),a=n.radius-t/32,s=n.carve?a-Math.sqrt(3)*t:Math.sqrt(Math.max(0,a*a-.75*t*t));return In(n,e,r,s-i)}function _n(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||In(n,e,8*U(e.level),n.radius))}function In(n,e,i,t){if(t<=i/2)return!1;const[r,a,s]=n.delta,f=r*r+a*a+s*s||1;for(let b=0;b<8;b++){const p=(e.x+(b&1))*i-n.from[0],o=(e.y+(b>>1&1))*i-n.from[1],v=(e.z+(b>>2))*i-n.from[2],k=Math.max(0,Math.min(1,(p*r+o*a+v*s)/f));if((p-k*r)**2+(o-k*a)**2+(v-k*s)**2>=t*t)return!1}return!0}class dt{table=new Int32Array(Ye*4);entries=new Map;levels=new Uint32Array(Pe+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const i=new Set;for(const t of e){i.add(t.slot);const r={...t};this.insert(r),this.setOwner(r,t.owner)}for(let t=Ee-1;t>=0;t--)i.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const i=[];let t=0;for(let r=e.level;r<=Pe;r++){if(r>e.level&&!this.levels[r])continue;const a=8*U(r),s=lt*U(r)+e.blend,f=e.delta.reduce((o,v)=>o*(1+(Math.abs(v)+2*(e.radius+s))/a),1);let b;if(r>e.level&&f>this.entries.size){b=[];for(const o of this.entries.values()){if(o.level!==r||o.buried)continue;const v=[o.x*a,o.y*a,o.z*a];we(e,v,v.map(k=>k+a),e.radius+s)&&b.push(o)}}else if(b=Xe(e,a,r,0,s),!b)return null;const p=[];for(const o of b){const v=this.entries.get(o.key);v?.buried&&r>e.level||(v?p.push(v):r===e.level&&(p.push(o),t++))}p.length&&i.push({level:r,bricks:p})}return this.entries.size+t<=Ee?i:null}insert(e){const{x:i,y:t,z:r,level:a}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[a]++;let s=(Math.imul(i,73856093)^Math.imul(t,19349663)^Math.imul(r,83492791)^Math.imul(a,2654435761))&Ye-1;for(;this.table[s*4+3];)s=s+1&Ye-1;e.hash=s*4,this.markHash(e.hash),this.table.set([i,t,r,a<<28|e.slot+1],e.hash)}setOwner(e,i){this.revision++,e.owner=i,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|i<<14|e.slot+1}}const te=Object.freeze({solid:!0}),un=Object.freeze({}),Te=n=>8*U(n),Fe=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),sn=[1,3,9].map(n=>{let e=0;for(let i=0;i<27;i++)Math.floor(i/n)%3===0&&(e|=1<<i);return e});sn.push(...sn.map((n,e)=>n<<[2,6,18][e]));function qe(n,e,i=0,t){const r=U(n.level),a=Te(e.level),s=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,f=i+(!s&&(n.carve||n.blend)?r:r/32),b=s?n.blend:.5*n.blend+(n.blend||n.carve?.5*r:0);if(!n.delta[1]&&!n.delta[2]){const[o,v,k]=n.from,R=o+n.delta[0],L=Math.max(0,e.x*a-f-(t?.[0]??0)-Math.max(o,R),Math.min(o,R)-((e.x+1)*a+f+(t?.[3]??0))),m=Math.max(0,e.y*a-f-(t?.[1]??0)-v,v-((e.y+1)*a+f+(t?.[4]??0))),y=Math.max(0,e.z*a-f-(t?.[2]??0)-k,k-((e.z+1)*a+f+(t?.[5]??0)));return L*L+m*m+y*y<=(n.radius+b)**2}if(t){const o=[e.x,e.y,e.z];return we(n,o.map((v,k)=>v*a-f-t[k]),o.map((v,k)=>(v+1)*a+f+t[k+3]),n.radius+b)}const p=[e.x*a-f,e.y*a-f,e.z*a-f];return we(n,p,p.map(o=>o+a+2*f),n.radius+b)}function Dn(n){if(n===te)return 1;if(!n?.children)return 0;let e=0;for(const i of n.children)e+=Dn(i);return e}function Bn(n){const{node:e}=n;if(e===te||e===un)return 255;let i=0;for(let t=0;t<8;t++)(e.children?e.children[t]:Ae(e,Fe(n,t),t))&&(i|=1<<t);return i}function Ae(n,e,i){if(n?.children)return n.children[i];if(!n?.add)return n;if(qe(n.add,e))return An(n.add,e)?te:n}function Cn(n,e){if(e.complex)return!1;const i=e.radius-n.radius-(n.blend?.5*U(n.level):0);return i<0?!1:n.from.every((t,r)=>t===e.from[r]&&n.to[r]===e.to[r])?!0:i>.001&&we(e,n.from,n.from,i-.001)&&we(e,n.to,n.to,i-.001)}function En(n,e){return e.carve&&n.level===e.level&&Cn(n,e)}function Pn(n,e,i,t){if(!n&&i.carve||n===te&&!i.carve||!qe(i,e))return n;if(An(i,e))return i.carve?void 0:te;const r=n?.add;if(!(r&&En(r,i))){if(e.level<t||n?.children){const a=[];for(let s=0;s<8;s++){const f=Fe(e,s);a.push(Pn(Ae(n,f,s),f,i,t))}return a.every(s=>!s)?void 0:a.every(s=>s===te)?te:{children:a}}return n?un:{add:i}}}function en(n,e){const{x:i,y:t,z:r,level:a}=n,s=Te(a),f=Math.max(0,Math.abs(e[0]-(i+.5)*s)-.5*s),b=Math.max(0,Math.abs(e[1]-(t+.5)*s)-.5*s),p=Math.max(0,Math.abs(e[2]-(r+.5)*s)-.5*s),o=Math.sqrt(f*f+b*b+p*p);let v=n.residentTarget;for(;v>0&&o>380*U(v);)v--;for(;v<n.authoredLevel&&o<240*U(v+1);)v++;return v}function Tn(n,{x:e,y:i,z:t,level:r}){let a=n.get(ce(e>>r,i>>r,t>>r))?.node;for(let s=1;s<=r&&a;s++){const f={x:e>>r-s,y:i>>r-s,z:t>>r-s,level:s};a=Ae(a,f,f.x&1|(f.y&1)<<1|(f.z&1)<<2)}return a}function pt(n,e,i,t){const r=new Map;function a(m,y,j,z){const E=ce(m,y,j,z);if(r.has(E))return;const O=Tn(i,{x:m,y,z:j,level:z});!O||O===te||r.set(E,{x:m,y,z:j,level:z,node:O})}for(const{x:m,y,z:j,level:z,residentTarget:E}of n.values())for(let O=E-1;O>=0;O--){const P=z-O;a(m>>P,y>>P,j>>P,O)}const s=(m,y,j,z)=>r.has(ce(m,y,j,z));function f(m,y,j,z,E,O,P){const I=r.get(ce(z,E,O,P)),{node:A}=I;if(!A||A===te)return!1;for(let N=0;N<8;N++)if(!(z!==m&&(N&1)!==+(z<m)||E!==y&&(N>>1&1)!==+(E<y)||O!==j&&N>>2!==+(O<j))&&(A.children?A.children[N]:Ae(A,Fe(I,N),N)))return!0;return!1}const b=new Set,p=new Set;function o({x:m,y,z:j,level:z},E){const O=ce(m,y,j,z);for(let P=-1;P<=1;P++)for(let I=-1;I<=1;I++)for(let A=-1;A<=1;A++)E.add(O+A+65536*I+4294967296*P)}if(t){for(const[m,y]of r){const j=t.nodes.get(m);j?j.node!==y.node&&Bn(j)!==Bn(y)&&o(y,p):o(y,b)}for(const[m,y]of t.nodes)r.has(m)||o(y,b)}function v(m,y,j,z,E){if(!t?.maskCache.has(m)||p.has(m))return!1;if(b.size){for(let O=0;O<=E;O++)if(b.has(ce(y>>O,j>>O,z>>O,E-O)))return!1}return!0}const k=new Map,R=new Map;function L({x:m,y,z:j,level:z}){const E=ce(m,y,j,z);if(v(E,m,y,j,z)){const g=t.maskCache.get(E);return k.set(E,g),g}let O=0,P=0;if(e==null){let g=1;for(let D=j-1;D<=j+1;D++)for(let _=y-1;_<=y+1;_++)for(let T=m-1;T<=m+1;T++,g<<=1)z&&!s(T>>1,_>>1,D>>1,z-1)?O|=g:s(T,_,D,z)&&f(m,y,j,T,_,D,z)&&(P|=g)}const I=[];if(O)for(let g=1;g<=z;g++){const D=ce(m>>g,y>>g,j>>g,z-g);if(R.has(D)){I.push(R.get(D));continue}let _=0,T=1;for(let ee=-1;ee<=1;ee++)for(let ve=-1;ve<=1;ve++)for(let H=-1;H<=1;H++,T<<=1)s((m>>g)+H,(y>>g)+ve,(j>>g)+ee,z-g)||(_|=T);R.set(D,_),I.push(_)}for(;I.length;){const g=(1<<I.length)-1;let D=8192;for(const[_,T]of[[m,1],[y,3],[j,9]])(_&g)===0&&(D|=D>>T),(_&g)===g&&(D|=D<<T);if(I.at(-1)&D)break;I.pop()}const A=U(z),N=Array(6).fill(2*A);for(let g=1;g<=I.length;g++){const D=(1<<g)-1;let _=8192;m&D?(m&D)===D&&(_|=_<<1):_|=_>>1,y&D?(y&D)===D&&(_|=_<<3):_|=_>>3,j&D?(j&D)===D&&(_|=_<<9):_|=_>>9,_&=I[g-1];const T=(2<<g)*A;for(let ee=0;ee<6;ee++)_&sn[ee]&&(N[ee]=T)}const S={coarse:O,fine:P,parents:I,pads:N};return k.set(E,S),S}return{split:s,masks:L,nodes:r,maskCache:k}}function Fn(n,e){const i=n.delta,t=e.delta,r=n.from.map((m,y)=>m-e.from[y]),a=(m,y)=>m[0]*y[0]+m[1]*y[1]+m[2]*y[2],s=a(i,i),f=a(t,t),b=a(i,t),p=a(i,r),o=a(t,r),v=s*f-b*b,k=n.radius+e.radius+.5*Math.max(n.blend,e.blend),R=(m,y)=>(r[0]+m*i[0]-y*t[0])**2+(r[1]+m*i[1]-y*t[1])**2+(r[2]+m*i[2]-y*t[2])**2<=k*k,L=m=>Math.max(0,Math.min(1,m));if(v>0){const m=(b*o-f*p)/v,y=(s*o-b*p)/v;if(m>=0&&m<=1&&y>=0&&y<=1&&R(m,y))return!0}return R(0,L(o/(f||1)))||R(1,L((o+b)/(f||1)))||R(L(-p/(s||1)),0)||R(L((b-p)/(s||1)),1)}function Ln(n,e,i){return!n||n===e?e:e?n===te||e===te?te:!n.children&&!e.children?un:{children:Array.from({length:8},(r,a)=>{const s=Fe(i,a);return Ln(Ae(n,s,a),Ae(e,s,a),s)})}:n}function On(n,e,i){return!n||!qe(i,e)?!1:n.add?Fn(n.add,i):!n.children||n.children.some((t,r)=>On(t,Fe(e,r),i))}function ht(n,e,i){const t=n.singleAdd;if(e.coversFineStroke=!!(t&&t.level>e.level&&!t.complex&&Cn(t,e)),e.coversFineStroke&&n.requests.clear(),t&&e.carve&&(e.coversFineStroke||En(t,e)))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const r=e.level,a=U(r),s=i??0,f=i??Math.min(Pe,r+1),b=Xe(e,Te(s),s,a,e.blend+.5*a);if(!b)return!1;for(const p of b){const o=Pn(n.roots.get(p.key)?.node,p,e,f);o?n.roots.set(p.key,{b:p,node:o}):n.roots.delete(p.key)}if(i==null&&r){const p=Xe(e,Te(r),r,a,e.blend+.5*a);if(!p)return!1;for(const o of p)qe(e,o)&&n.requests.set(o.key,{...o,authoredLevel:r,residentTarget:r,stamp:e.sequence})}if(n.requests.size){const p=new Set(b.map(o=>o.key));for(const[o,v]of n.requests){if(!p.has(ce(v.x>>v.level,v.y>>v.level,v.z>>v.level)))continue;const k=Tn(n.roots,v);(!k||k===te||_n(e,v))&&n.requests.delete(o)}}return n.levels|=1<<r,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function vt(n,e){const i=Te(n.level);return((n.x+.5)*i-e[0])**2+((n.y+.5)*i-e[1])**2+((n.z+.5)*i-e[2])**2}class gt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,i){this.capacity=e,this.fixed=i==null?null:i+xe,this.clear()}needsUpdate(e){for(const i of this.domains.values())for(const t of i.requests.values())if(en(t,e)!==t.residentTarget)return!0;return!1}plan(e,i,t){const r=i?.pos??this.eye;if(!e){if(this.fixed!=null||!r||this.eye&&Math.abs(r[0]-this.eye[0])<24&&Math.abs(r[1]-this.eye[1])<24&&Math.abs(r[2]-this.eye[2])<24)return;if(!this.paged&&!this.needsUpdate(r)){this.eye=r;return}}const a=new Map(this.domains),s=new Set;let f=this.nextOwner;if(e){for(const S of t??[])S.owner&&s.add(S.owner);const P=Xe(e,Te(0),0,U(e.level),e.blend+.5*U(e.level));if(!P)return null;if(this.fixed!=null)for(const S of a.keys())s.add(S);else for(const S of P)for(const g of this.rootOwners.get(S.key)??[]){if(s.has(g))continue;const D=a.get(g);(D.singleAdd?Fn(D.singleAdd,e):On(D.roots.get(S.key).node,S,e))&&s.add(g)}const I=s.size?Math.min(...s):f++,A=a.get(I),N={owner:I,levels:A?.levels??0,roots:new Map(A?.roots),requests:new Map(A?.requests),fresh:!A,singleAdd:s.size===1?A.singleAdd:null};for(const S of s){if(S===I)continue;const g=a.get(S);N.levels|=g.levels;for(const[D,{b:_,node:T}]of g.roots)N.roots.set(D,{b:_,node:Ln(N.roots.get(D)?.node,T,_)});for(const[D,_]of g.requests)(N.requests.get(D)?.residentTarget??-1)<_.residentTarget&&N.requests.set(D,_);a.delete(S)}if(e.sequence=this.sequence+1,e.owner=I,!ht(N,e,this.fixed))return null;e.levels=N.levels,a.set(I,N)}let b=!1,p=!1,o=e&&i?.pos&&this.fixed==null?this.strokeView:null;const v=e&&i?.pos&&this.fixed==null&&(!o||r.some((P,I)=>Math.abs(P-o.eye[I])>=24)||e.to.some((P,I)=>Math.abs(P-o.to[I])>=24));if(v&&(o={eye:r,to:e.to}),!e||v)for(const[P,I]of a){let A;for(const[N,S]of I.requests){let g=en(S,r);e&&(g>=S.residentTarget||S.stamp===e.sequence||qe(e,S)||(g=Math.max(g,en(S,e.to)),g>=S.residentTarget))||g!==S.residentTarget&&(!e&&g<S.residentTarget-2&&(g=S.residentTarget-2,p=!0),b=!0,A??=new Map(I.requests),A.set(N,{...S,residentTarget:g}))}A&&a.set(P,{...I,requests:A})}const k=[...a.values()],R=e?.to??r;let L,m,y=0,j=0;const z=this.capacity;let E=z;for(let P=0;;P++){L=[],m=0;for(const{owner:S,levels:g,requests:D,roots:_}of k){const T=a.get(S),ee=!y&&this.cuts.get(T);if(ee){m+=ee.interior;for(const W of ee.leaves)L.push(W);continue}const ve=L.length,H=m,{split:Q,masks:fe,nodes:Ge,maskCache:ne}=pt(D,this.fixed,_,this.cuts.get(this.domains.get(S))),ke=(W,$)=>{if(!$)return;const{x:Me,y:ge,z:je,level:de}=W;if(Q(Me,ge,je,de))for(let ie=0;ie<8;ie++){const pe=Fe(W,ie);ke(pe,Ae($,pe,ie))}else if($===te)m++;else{$.children&&(m+=Dn($));const ie=U(de),pe=fe(W);L.push({...W,key:S+"/"+ce(Me,ge,je,de),pitch:ie,owner:S,levels:g,...pe,changed:!!(e&&S===e.owner&&qe(e,W,U(e.level),pe.pads))})}};for(const{b:W,node:$}of _.values())ke(W,$);!y&&L.length<=z&&this.cuts.set(T,{nodes:Ge,maskCache:ne,interior:m-H,leaves:L.slice(ve).map(W=>W.changed?{...W,changed:!1}:W)})}if(this.fixed!=null){if(L.length>this.capacity)return null;break}if(L.length<=E||P>=2&&L.length<=z)break;if(P===3){if(L.length>z)return null;break}if(E=Math.floor(z*.8),!y)for(const[S,g]of k.entries())k[S]={...g,requests:new Map(g.requests)},a.set(g.owner,k[S]);const I=[];for(const{requests:S}of k)for(const g of S.values())!g.residentTarget||e&&(g.stamp===e.sequence||qe(e,g))||I.push({requests:S,b:g,dist:vt(g,R)});if(!I.length){if(L.length<=z)break;return null}I.sort((S,g)=>g.dist-S.dist);const A=Math.max(Math.ceil(I.length/4),Math.ceil((L.length-E)*1.5)),N=P===2?I.length:Math.min(I.length,A);for(let S=0;S<N;S++){const{requests:g,b:D}=I[S];g.set(D.key,{...D,residentTarget:P===2?0:D.residentTarget-1})}y+=N}const O=Array(Pe+1).fill(0);for(const P of L)O[P.level]++;return{domains:a,joined:s,edited:e?.owner,nextOwner:f,sequence:e?.sequence??this.sequence,leaves:L,strokeView:o,local:e&&!y&&!b&&s.size<=1,eye:p?null:y||!e?r:this.coarsened?this.eye:null,rings:O,interior:m,coarsened:this.coarsened+y,paged:j}}commit({leaves:e,joined:i,edited:t,local:r,...a}){if(t&&this.fixed==null){for(const s of i)for(const f of this.domains.get(s).roots.keys()){const b=this.rootOwners.get(f);b.delete(s),b.size||this.rootOwners.delete(f)}for(const s of a.domains.get(t).roots.keys())this.rootOwners.has(s)||this.rootOwners.set(s,new Set),this.rootOwners.get(s).add(t)}Object.assign(this,a)}}const bt=`// Distances and positions are in base voxel units. Only coverage bits make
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
      if (cfg.carve != 0u || d <= 0.0 || old.paint == 0u || (cfg.blend > 0.0 && d <= cfg.blend)) {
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
`,yt=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
  var solidPaint = 0u;
  var nearestSolid = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let corner = origin + xyz(c, 2u) * width;
    var s: Sample;
    if (interior) { s = raw(id.y, corner, 0u); }
    else { s = at(id.y, corner, info.x, dep); }
    d[c >> 2u][c & 3u] = s.d;
    inside += u32(s.d < 0.0);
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
  var solidPaint = 0u;
  var nearestSolid = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let corner = origin + xyz(c, 2u) * width;
    var s: Sample;
    if (interior) { s = raw(id.y, corner, 0u); }
    else { s = at_flat(id.y, job, corner, info.x, dep, D, dMask); }
    d[c >> 2u][c & 3u] = s.d;
    inside += u32(s.d < 0.0);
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
  var solidPaint = 0u;
  var nearestSolid = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let s = direct(id.y, origin + xyz(c, 2u));
    d[c>>2u][c&3u] = s.d;
    inside += u32(s.d < 0.0);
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
`,X=512,Be=32,xt=10**3,Rn=16,nn=Rn+1,on=320,an=224,Oe=24576,Re=768,Nn=256,wt=24,kt=28,Mt=new rn,Se=new WeakMap,me=4,he=8,jt=16,Sn=32,zt=64,oe=128,Bt=256,ln=3500,cn=[["params",Re*Nn,zt|he],["table",Ye*16,oe|he],["pool",Ee*ue,oe|me|he],["jobs",Oe*16,oe|he],["scratch",Math.max(Be*17**3*8,Ee*512),oe|me|he],["vertices",X*on*wt,oe|Sn|me|he],["appearance",X*on*kt,oe|Sn|me|he],["quads",X*an*8,oe],["draws",X*8,oe|me],["indices",X*an*6*4,oe|jt|me],["merged",20,oe|Bt|he|me],["cellIds",Be*xt*4,oe],["rings",X*48,oe|he],["history",ln*ue,oe|me|he]],Vn=new Set([5,6,7,8,9,10,12]),St=cn.reduce((n,[,e],i)=>n+(Vn.has(i)?e:0),0),qt=cn.reduce((n,[,e])=>n+e,0),Ve={brush:[0,1,2,3,13,4],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])Ve[n+"_interior"]=Ve[n+"_flat"]=Ve[n];const tn=[2197,2926,3269,3485,3701,3917,4133,4349];function Gn(n){const e=n?.backend,i=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function Wn(n){const e=r=>n.createShaderModule({code:bt+`
`+r}),i=e(mt),t=e(`const vertexLimit = ${on}u;
const quadLimit = ${an}u;
`+yt);return Object.keys(Ve).map(r=>({label:"Clay V2 "+r,layout:"auto",compute:{module:r==="brush"?i:t,entryPoint:r}}))}const He=new WeakMap;function Ft(n){if(!Gn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(Se.has(e))return Promise.resolve(!0);if(!He.has(e)){const i=Promise.resolve().then(async()=>{if(Se.has(e))return!0;if(!e.createComputePipelineAsync)Un(e);else{const t=await Promise.all(Wn(e).map(async r=>[r.compute.entryPoint,await e.createComputePipelineAsync(r)]));Se.has(e)||Se.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>He.delete(e));He.set(e,i)}return He.get(e)}function Un(n){if(Se.has(n))return Se.get(n);const e=Object.fromEntries(Wn(n).map(i=>[i.compute.entryPoint,n.createComputePipeline(i)]));return Se.set(n,e),e}function At(n,e,i){const t=new qn,r=new jn(new Float32Array(18),6),a=new jn(new Float32Array(21),7),s=new nt(new Uint32Array(3),1),f=new tt(new Uint32Array(5),1),b=[[r,5],[a,6],[s,9],[f,10]];for(const[o,v]of b)n.get(o).buffer=e[v];t.setAttribute("position",new Le(r,3,0)),t.setAttribute("normal",new Le(r,3,3)),t.setAttribute("color",new Le(a,3,0)),t.setAttribute("aRoughMetal",new Le(a,2,3)),t.setAttribute("aFlatness",new Le(a,2,5)),t.setIndex(s),t.setIndirect(f,0),t.boundingBox=new ye,t.boundingSphere=new it,t.userData.hasFacetedVertices=!1;const p=new rt(t,i);return p.name="Clay V2 WebGPU surface",p.visible=p.frustumCulled=!1,p.raycast=()=>{},{mesh:p,release(){for(const[o]of b)n.get(o).buffer={destroy(){}};t.dispose();for(const[o]of b)n.delete?.(o)}}}function Lt({renderer:n,material:e,group:i,baseVoxelSize:t=.006,displayLevel:r,maxPages:a=1/0}={}){if(a!==1/0&&(!Number.isSafeInteger(a)||a<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||r!=null&&(!Number.isInteger(r)||r<-xe||r>Pe-xe))throw new RangeError("Invalid Clay V2 grid");const s=new gt(X,r),f=[],b=new $e,p=new $e,o=new $n,v=new rn,k=new ye,R=new ye,L=new $e;let m=0,y=null;o.name="Clay V2",i?.add(o);const j=new dt,z=new Map,E=new Set,O=[],P=[],I=new Set,A=new Set;let N=!1;const S=new Uint32Array(Re*64),g=new Float32Array(S.buffer),D=new Int32Array(Oe*4),_=[],T=[],ee=[],ve=new rn,H={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(r??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let Q,fe,Ge,ne,ke=!1,W=0,$=0,Me=0,ge=[],je=0,de=null;function ie(d){return H.lastRefusal=d,H.refusals++,!1}function pe(){if(ke||!e||!Gn(n))return!1;if(ne)return Q===n.backend.device;Q=n.backend.device,fe=ot(Q);const d=fe.getStats();if(d.liveBytes+d.retiredBytes+qt>d.limitBytes)return!1;try{return Ge=Un(Q),fn()?(ne=f[0],!0):!1}catch(c){for(const h of T.splice(0))fe.retire(h);return H.initializationError=c.message,!1}}function fn(){const d=f.length,c=T.slice(),h=[];try{for(const[x,[F,G,l]]of cn.entries()){if(d&&!Vn.has(x))continue;const M="Clay V2 "+F+(d?"/"+d:""),q=fe.allocate({label:M,size:G,usage:l});if(!q)throw new Error("Allocation refused");h.push(q),c[x]=q}const w={...At(n.backend,c,e),buffers:c,owned:h,groups:new Map,previous:[],ringInfo:new Uint32Array(X*12)};return d||T.push(...c),o.add(w.mesh),f.push(w),!0}catch(w){for(const x of h)fe.retire(x);return H.initializationError=w.message,!1}}function dn(...d){const{liveBytes:c,retiredBytes:h,limitBytes:w}=fe.getStats(),x=Math.floor((w-c-h)/St);s.capacity=X*Math.min(a,f.length+x);const F=s.plan(...d);for(;F&&F.leaves.length>f.length*X;)if(!fn())return s.capacity=f.length*X,s.plan(...d);return F}pe();function We(d,c=0,h){const w=$++*64;return S.set([d,j.entries.size,c,h?.levels??0,h?.owner??0],w),g[w+5]=t,S[w+17]=Number(_e&&r==null),h&&(g.set([h.brushRadius,h.strength,...h.from,h.blend,...h.delta],w+6),g[w+35]=127/32*U(h.level),S[w+15]=h.paint,S.set([h.carve===2?2:h.op,h.shape,h.mask],w+16),g[w+19]=h.tube,g.set(h.rotation,w+20),g.set(h.scale,w+24),g.set(h.point,w+28),g.set(h.normal,w+32)),w*4}function Ue({x:d,y:c,z:h,slot:w},x=!1,F=0){const G=w|F<<16;D.set([d,c,h,x?~G:G],W++*4)}function Ke(d){s.commit(d),Je=d.leaves;const c=d.local,h=new Set;for(const x of d.leaves)(!c||x.owner===d.edited)&&h.add(x.key);for(const[x,F]of z)c&&F.owner!==d.edited||h.has(x)||(z.delete(x),E.delete(F),O.push(F.globalSlot),H.recycledBlocks++);const w=ne.mesh.geometry.boundingBox.makeEmpty();for(const x of d.leaves){const{x:F,y:G,z:l,pitch:M,coarse:q,fine:B}=x;let u=z.get(x.key);if(!u){const se=new ye,be=O.pop()??z.size;u={...x,globalSlot:be,page:f[Math.floor(be/X)],slot:be%X,box:se},z.set(x.key,u),E.add(u)}if(u.parents===x.parents&&!x.changed&&!E.has(u)&&u.levels===x.levels){w.union(u.box);continue}const C=1<<x.parents.length,V=M*t;u.box.min.set(F*8-C,G*8-C,l*8-C).multiplyScalar(V),u.box.max.set(F*8+8+C,G*8+8+C,l*8+8+C).multiplyScalar(V),w.union(u.box),(x.changed||u.coarse!==q||u.fine!==B||x.parents.length!==u.parents.length||x.parents.some((se,be)=>se!==u.parents[be]))&&E.add(u),u.levels=x.levels,u.parents=x.parents;const{ringInfo:Y}=u.page,Z=X*4+u.slot*8;x.parents.some((se,be)=>Y[Z+be]!==se>>>0)&&(Y.set(x.parents,Z),u.page.parentLo=Math.min(u.page.parentLo??X,u.slot),u.page.parentHi=Math.max(u.page.parentHi??0,u.slot+1)),u.coarse=q,u.fine=B;const J=x.level|x.parents.length<<9,le=x.owner<<8|x.levels,re=4*u.slot;(Y[re]!==q||Y[re+1]!==B||Y[re+2]!==J||Y[re+3]!==le)&&(Y.set([q,B,J,le],re),u.page.ringLo=Math.min(u.page.ringLo??X,u.slot),u.page.ringHi=Math.max(u.page.ringHi??0,u.slot+1))}for(const{mesh:x}of f)x.geometry.boundingBox.copy(w),w.getBoundingSphere(x.geometry.boundingSphere),x.geometry.userData.hasFacetedVertices=ne.mesh.geometry.userData.hasFacetedVertices;H.displayVoxelSize=U(Math.max(0,d.rings.findLastIndex(x=>x)))*t}let _e=!1,Je=[],Ie=0,K=null;const ae=[],De=[],Qe=Array.from({length:ln},(d,c)=>c);function pn(){const{domains:d,nextOwner:c,sequence:h,eye:w,rings:x,interior:F,coarsened:G,paged:l}=s;return{resolveFaces:_e,domains:d,nextOwner:c,sequence:h,eye:w,rings:x,interior:F,coarsened:G,paged:l,leaves:Je,bricks:Array.from(j.entries.values(),M=>({...M})),bounds:k.clone(),faceted:ne.mesh.geometry.userData.hasFacetedVertices,pitch:H.authoredVoxelSize}}function ze(d){for(const c of d.slots.values())Qe.push(c)}function hn(){Ie++}function vn(){return!Ie||--Ie||!K?!1:(K.overflow||ae.push(K),K=null,!0)}function gn(d){if(K?.overflow)return!0;const c=new Set(d.flatMap(w=>w.bricks));let h=K?.slots.size??0;for(const w of c)K?.slots.has(w.slot)||h++;if(!K){for(const w of De.splice(0))ze(w);ae.length>=32&&ze(ae.shift()),K={state:pn(),slots:new Map}}if(h>ln){for(const w of ae.splice(0))ze(w);return ze(K),K.slots.clear(),K.overflow=!0,!0}for(;Qe.length<h-K.slots.size;)ze(ae.shift());return!0}function bn(d){const c=I.has(d);if(I.add(d),K.overflow||K.slots.has(d))return 0;const h=Qe.pop();return K.slots.set(d,h),c||A.has(h)?(A.add(h),h+1):(P.push(d,h),0)}function mn(d,c){if(Ie||!d.length)return!1;(_.length||E.size)&&xn();const h=d.pop(),{bricks:w,bounds:x,faceted:F,pitch:G,...l}=h.state;h.state=pn();const M=Q.createCommandEncoder();for(const[q,B]of h.slots){const u=q*ue,C=B*ue;M.copyBufferToBuffer(T[2],u,T[4],0,ue),M.copyBufferToBuffer(T[13],C,T[2],u,ue),M.copyBufferToBuffer(T[4],0,T[13],C,ue)}Q.queue.submit([M.finish()]),c.push(h),j.restore(w),k.copy(x),H.authoredVoxelSize=G,ne.mesh.geometry.userData.hasFacetedVertices=F,s.clear();for(const[q,B]of l.domains)for(const u of B.roots.keys())s.rootOwners.has(u)||s.rootOwners.set(u,new Set),s.rootOwners.get(u).add(q);_e=l.resolveFaces,Ke(l);for(const q of z.values())E.add(q);if(!z.size){ge=[];for(const q of f)q.previous=[],q.mesh.visible=!1,Q.queue.writeBuffer(q.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function Hn(d){const c=!Ie;c&&hn();try{return Yn(d)}finally{c&&vn()}}function Yn(d){if(!pe())return ie("unavailable");const c=ft(d,t);if(!c)return ie("invalid segment");if(c.carve&&!z.size)return!1;if(c.op>=3){if(c.op===3&&!c.mask)return!1;const l=new Map;for(const u of j.entries.values()){if(u.buried)continue;const{x:C,y:V,z:Y,level:Z,owner:J}=u,le=8*U(Z),re=[C*le,V*le,Y*le];if(!we(c,re,re.map(be=>be+le),c.radius))continue;const se=J*8+Z;l.has(se)||l.set(se,{owner:J,level:Z,bricks:[]}),l.get(se).bricks.push(u)}const M=[...l.values()],q=M.reduce((u,C)=>u+C.bricks.length,0);if(!q)return!1;if(W+q+2*z.size>Oe||$+M.length+Math.ceil(z.size/Be)+nn*f.length-1>Re)return ie("command capacity");if(!gn(M))return!1;de??=je;for(const{owner:u,level:C,bricks:V}of M){const Y=W;for(const J of V)Ue(J,!1,bn(J.slot));const Z=s.domains.get(u).levels&(2<<C)-1;_.push(["brush",We(Y,C,{...c,owner:u,levels:Z}),8,V.length])}if(c.op===7&&_.push(u=>{for(const{bricks:C}of M)for(const{slot:V}of C)u.copyBufferToBuffer(T[4],V*512,T[2],V*ue,512)}),c.op===3&&c.mask&3<<28&&(c.paint>>>28&3)===2)for(const u of f)u.mesh.geometry.userData.hasFacetedVertices=!0;if(c.op===4||c.op===6){const u=U(c.level)*t*1.5;k.expandByScalar(u).intersect(ne.mesh.geometry.boundingBox)}const B=new Map;for(const{owner:u,level:C}of M)B.set(u,Math.max(B.get(u)??0,U(C)));if(c.op!==3){const u=new Map(s.domains);for(const C of B.keys()){const V=u.get(C);V.singleAdd&&u.set(C,{...V,singleAdd:null})}s.domains=u}for(const u of z.values()){const C=B.get(u.owner);if(!C)continue;const V=8*u.pitch,Y=(2<<u.parents.length)*u.pitch+C,Z=[u.x*V-Y,u.y*V-Y,u.z*V-Y];we(c,Z,Z.map(J=>J+V+2*Y),c.radius)&&E.add(u)}return!0}const h=j.plan(c);if(!h)return ie("authored capacity");const w=dn(c,y,h[0]?.bricks);if(!w)return ie("display capacity");const x=new Set;for(const l of h)l.level>c.level&&(l.bricks=l.bricks.filter(M=>w.joined.has(M.owner)?(_n(c,M)&&x.add(M),!0):!1));if(w.joined.size>1){const l=new Map;for(const M of j.entries.values()){if(M.buried||x.has(M)||!w.joined.has(M.owner))continue;const q=M.level,B=c.levels&~s.domains.get(M.owner).levels&(1<<q)-1;if(!B)continue;const u=q<<8|B;l.has(u)||l.set(u,{level:q,parents:B,bricks:[]}),l.get(u).bricks.push(M)}h.unshift(...[...l.values()].sort((M,q)=>M.level-q.level))}const F=w.leaves.length,G=h.reduce((l,M)=>l+M.bricks.length,0);if(W+G+2*F>Oe||$+h.length+Math.ceil(F/Be)+nn*f.length-1>Re)return ie("command capacity");if(!G||!gn(h))return!1;if(!_e&&(c.complex||c.carve)){_e=!0;for(const l of z.values())E.add(l)}if(w.joined.size>1){for(const l of j.entries.values())w.joined.has(l.owner)&&j.setOwner(l,c.owner);for(let l=4;l<$*64;l+=64)w.joined.has(S[l])&&(S[l]=c.owner);Me=0}de??=je;for(const{level:l,bricks:M,parents:q}of h){if(!M.length)continue;const B=W;for(const C of M){const V=C.slot===void 0;V&&(j.insert(C),j.setOwner(C,c.owner)),C.buried=x.has(C),Ue(C,V||C.buried,bn(C.slot))}const u=q?{...c,carve:2,levels:q}:c;_.push(["brush",We(B,l,u),8,M.length])}return H.authoredVoxelSize=U(c.level)*t,(c.paint>>>28&3)===2&&(ne.mesh.geometry.userData.hasFacetedVertices=!0),Ke(w),z.size?c.carve?k.intersect(ne.mesh.geometry.boundingBox):(R.makeEmpty().expandByPoint(L.fromArray(c.from)).expandByPoint(L.fromArray(c.to)).expandByScalar(c.radius+1.5*U(c.level)),R.min.multiplyScalar(t),R.max.multiplyScalar(t),k.union(R)):k.makeEmpty(),!0}function Xn(d,c){o.updateWorldMatrix(!0,!0,!0),H.visibilityFallback=null;const h=d?.cameras?.[0]??d;v.equals(o.matrixWorld)?m&&m--:(v.copy(o.matrixWorld),m=12),y=null;const w=!m&&r==null;if(h?.matrixWorld&&w){d.cameras?.length||h.updateWorldMatrix?.(!0,!1),b.setFromMatrixPosition(h.matrixWorld);const q=d.cameras?.[1]?.matrixWorld;if(q&&b.lerp(p.setFromMatrixPosition(q),.5),o.worldToLocal(b).divideScalar(t),Number.isFinite(b.lengthSq())&&o.matrixWorld.determinant()!==0){y={pos:b.toArray()};const B=!c&&dn(null,y);B&&W+2*B.leaves.length<=Oe&&$+Math.ceil(B.leaves.length/Be)+nn*f.length-1<=Re&&Ke(B)}}const x=[...z.values()];if(!d)return x;function F(q){return H.visibilityFallback=q,x}const G=d.isArrayCamera||d.cameras?.length>0,l=G?d.cameras:[d];if(!l?.length)return F("waiting for eyes");for(let q=0;q<l.length;q++){const B=l[q];G||B.updateWorldMatrix?.(!0,!1);const u=B?.projectionMatrix,C=B?.matrixWorldInverse,V=B?.coordinateSystem??d.coordinateSystem??Mn;if(!u?.isMatrix4||!C?.isMatrix4||u.equals(Mt)||V!==Mn&&V!==Zn)return F("invalid eye");ve.multiplyMatrices(u,C).multiply(o.matrixWorld);const Y=ve.determinant();if(!Number.isFinite(Y)||Y===0)return F("invalid transform");const Z=ee[q]??=new et;if(Z.setFromProjectionMatrix(ve,V,B.reversedDepth??d.reversedDepth),Z.planes.some(J=>!Number.isFinite(J.constant+J.normal.lengthSq())))return F("invalid frustum")}const M=x.filter(q=>l.some((B,u)=>ee[u].intersectsBox(q.box)));if(c&&G&&M.length&&M.length<x.length){const q=new Set(M.map(B=>B.owner));return x.filter(B=>q.has(B.owner))}return G&&!M.length?F("stereo all-miss"):M}function yn(d,c,h,w,x,{buffers:F,groups:G}=ne){const l=Ge[c];let M=G.get(l);M||G.set(l,M=new Map),M.has(h)||M.set(h,Q.createBindGroup({layout:l.getBindGroupLayout(0),entries:Ve[c].map(q=>({binding:q,resource:q===0?{buffer:F[0],offset:h,size:Nn}:{buffer:F[q]}}))})),d.setPipeline(l),d.setBindGroup(0,M.get(h)),w&&d.dispatchWorkgroups(w,x,1)}function Kn(){if(!pe())return!1;if(N)return!0;const d=Q.createCommandEncoder(),c=d.beginComputePass();Q.queue.writeBuffer(T[0],0,new Uint32Array(2)),z.size||Q.queue.writeBuffer(T[10],0,new Uint32Array([0,1,0,0,0]));for(const h of["brush","resample_interior","dual_interior","edges_interior","compact"])yn(c,h,0,h==="brush"?1:0,1);return c.end(),Q.queue.submit([d.finish()]),N=!0,!0}function xn(d,{strokeActive:c=!1}={}){if(je++,!z.size&&!_.length||!pe())return!1;const h=performance.now(),w=Xn(d,c);if(!_.length&&!E.size&&ge.length===w.length&&w.every((l,M)=>ge[M]===l))return!1;H.lastBrushBricks=W,H.lastDisplayBlocks=E.size;const x=Q.queue;for(const l of f)l.shown=[],l.pending=[];for(const l of E)l.page.pending.push(l);E.clear();for(const l of w)l.page.shown.push(l);for(const l of f){const M=l.shown;if(!l.pending.length&&M.length===l.previous.length&&M.every((B,u)=>B===l.previous[u]))continue;const q=Array.from({length:Rn},()=>[]);for(const B of l.pending){const u=B.parents.length,C=u&&B.parents.findIndex(Boolean)===u-1;q[B.coarse?(C?8:1)+u:0].push(B)}if(l.ringHi){const B=l.ringLo*4;x.writeBuffer(l.buffers[12],B*4,l.ringInfo,B,l.ringHi*4-B),l.ringLo=X,l.ringHi=0}if(l.parentHi){const B=X*4+l.parentLo*8;x.writeBuffer(l.buffers[12],B*4,l.ringInfo,B,(l.parentHi-l.parentLo)*8),l.parentLo=X,l.parentHi=0}for(const[B,u]of q.entries()){if(!u.length)continue;const C=B>8,V=C?"_flat":B?"":"_interior",Y=B-(C?8:1),Z=B?C?2197+tn[Y]-tn[Y-1]:tn[Y]:1728;for(let J=0;J<u.length;J+=Be){const le=We(W),re=Math.min(Be,u.length-J);for(let se=J;se<J+re;se++)Ue(u[se]);_.push(["resample"+V,le,Math.ceil(Z/64),re,l],["dual"+V,le,B?16:12,re,l],["edges"+V,le,B?12:8,re,l])}}if(x.writeBuffer(l.buffers[10],0,new Uint32Array([0,1,0,0,0])),M.length){const B=We(W);for(const u of M)Ue(u);_.push(["compact",B,M.length,1,l])}l.previous=M,l.mesh.visible=M.length>0}if(Me!==j.revision){const{dirtyMin:l,dirtyMax:M}=j;M>l&&x.writeBuffer(T[1],l*4,j.table,l,M-l),j.dirtyMin=j.table.length,j.dirtyMax=0,Me=j.revision}$&&x.writeBuffer(T[0],0,S,0,$*64),W&&x.writeBuffer(T[3],0,D,0,W*4);const F=Q.createCommandEncoder();if(F.copyBufferToBuffer)for(let l=0;l<P.length;l+=2)F.copyBufferToBuffer(T[2],P[l]*ue,T[13],P[l+1]*ue,ue);let G;for(const l of _)if(typeof l=="function"){if(!F.copyBufferToBuffer)continue;G?.end(),G=null,l(F)}else G??=F.beginComputePass(),yn(G,...l);return G?.end(),x.submit([F.finish()]),de!==null&&(H.triggerToSubmitFrames=je-de),de=null,ge=w,I.clear(),A.clear(),W=$=P.length=_.length=0,H.lastComputeCpuMs=performance.now()-h,!0}function wn(){for(const d of[...ae,...De])ze(d);K&&ze(K),K=null,_e=!1,Je=[],ae.length=De.length=Ie=0,k.makeEmpty(),j.clear(),z.clear(),O.length=0,s.clear(),E.clear(),I.clear(),A.clear(),Me=W=$=P.length=_.length=0,de=null,ge=[],H.visibilityFallback=null;for(const d of f){d.previous=d.pending=d.shown=[];const{mesh:c}=d;c.visible=!1,c.geometry.boundingBox.makeEmpty(),c.geometry.boundingSphere.makeEmpty(),c.geometry.userData.hasFacetedVertices=!1}}function Jn(){if(ke||(ke=!0,wn(),o.removeFromParent(),!ne))return;const d=Q.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const c of f.splice(0)){c.mesh.removeFromParent(),d.then(c.release,c.release);for(const h of c.owned)fe.retire(h,d);c.groups.clear()}T.length=0,ne=null}function kn(){const d=fe?.getStats(),c=t*U(Math.max(0,j.levels.findLastIndex(w=>w))),h=t*U(Math.max(0,j.levels.findIndex(w=>w)));return{...H,canUndo:!!ae.length,canRedo:!!De.length,historyDepth:ae.length,tableRevision:j.revision,displayPages:f.length,displayCapacity:f.length*X,...j.getStats(),voxelSize:h,minVoxelSize:c,chunks:j.entries.size,meshChunks:z.size,triangles:z.size?null:0,meshBackend:"gpu",activeBricks:j.entries.size,displayBlocks:z.size,interiorBlocks:s.interior,coarsenedRequests:s.coarsened,pagedBlocks:s.paged,displayRings:s.rings.slice(),ringBias:0,pendingDisplayBlocks:E.size,visibleBlocks:ge.length,gpuPeakBytes:d?.peakBytes??0,gpuLiveBytes:d?.liveBytes??0,gpuRetiredBytes:d?.retiredBytes??0,ready:!!ne&&!ke}}function Qn(d=new ye){return d.copy(k)}return{beginStroke:hn,endStroke:vn,undo:()=>mn(ae,De),redo:()=>mn(De,ae),applyStrokeSegment:Hn,warmupGpu:Kn,flushCompute:xn,getBounds:Qn,getMeshGroup:()=>o,clear:wn,dispose:Jn,getStats:kn,getTelemetry:kn}}function Ot(n,e){const i=new ye,t=new qn;t.boundingBox=new ye;const r={visible:!0,geometry:t},a=new Map,s=new Map([["v2",r]]);function f(p=new ye){return st(n,p),e.v2Engine?p.union(e.v2Engine.getBounds(i)):p}function b(){const p=n.getStats(),o=e.v2Engine?.getStats();if(!o)return p;const v={canUndo:o.canUndo,canRedo:o.canRedo};return o.meshChunks?{...p,...v,chunks:p.chunks+o.chunks,meshChunks:p.meshChunks+o.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:p.chunks?Math.max(p.voxelSize,o.voxelSize):o.voxelSize,minVoxelSize:p.chunks?Math.min(p.minVoxelSize,o.minVoxelSize):o.minVoxelSize}:{...p,...v}}return new Proxy(n,{set:(p,o,v)=>Reflect.set(p,o,v),get(p,o){if(o==="getStats")return b;if(o==="getBounds")return f;if((o==="meshBackend"||o==="chunkMeshes"||o==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(i).isEmpty())return o==="meshBackend"?"v2":o==="hasInstalledSurface"?!0:(p.meshBackend==="cpu"?t.boundingBox.copy(i):f(t.boundingBox),p.chunkMeshes.size?new Map(p.chunkMeshes).set("v2",r):s);const v=p[o];return typeof v!="function"?v:(a.has(v)||a.set(v,v.bind(p)),a.get(v))}})}export{kt as APPEARANCE_BYTES,qt as ARENA_BYTES,dt as AuthoredPool,zn as LIMIT_BYTES,X as PAGE_BLOCKS,St as PAGE_BYTES,an as SLOT_QUADS,on as SLOT_VERTICES,at as V2Allocator,wt as VERTEX_BYTES,ut as brushLevel,Lt as createClayV2Engine,Ot as createV2LayerView,Gn as isWebGPUReady,Ft as prewarmClayV2Pipelines};
