import{G as nt,e as on,g as ye,B as In,V as en,W as Bn,d_ as tt,dt as it,a3 as Sn,a as rt,e4 as st,a4 as Te,a1 as ot,d as at}from"./OrbitControls-D6f_Si5i.js";import{v as lt}from"./main-Cwrv105x.js";import{ak as ut}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const qn=224*1024*1024,nn=new WeakMap;function ct(n){return nn.has(n)||nn.set(n,new ft(n)),nn.get(n)}class ft{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:i}=e,t=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||t>qn)return null;let s;try{s=this.device.createBuffer(e)}catch{return null}return s?(this.#t.set(s,i),this.#e+=i,this.#i=Math.max(t,this.#i),s):null}retire(e,i){const t=this.#t.get(e);if(!t)return;this.#t.delete(e),this.#e-=t,this.#n+=t;const s=()=>{e.destroy(),this.#n-=t};if(!i)s();else return i.then(s,s)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:qn}}}const Fe=8192,ue=656*4,Ke=Fe*2,xe=4,Le=7,dt=127/32,U=n=>16/(1<<n);function pt(n,e,i=0,t=1){const s=Number.isFinite(t)&&t>1?Math.min(4,t):1,a=n/s;let r=a>=96*e?-4:a>=48*e?-3:a>=24*e?-2:a>=12*e?-1:3;if(s>1)for(;r>-xe&&e*U(r+xe)<n/26;)r--;return Math.max(-xe,Math.min(i,r)||0)}function ce(n,e,i,t=0){return n+32768+65536*(e+32768+65536*(i+32768+65536*t))}const Pe=n=>Math.max(0,Math.min(1,n)),Ee=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function ht(n){const e=n.color??[123,196,247],i=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,t=Math.max(i[0],i[1],i[2])<=1&&typeof e!="number"?255:1,s=d=>Math.round(Pe(i[d]*t/255)*255),a=Pe(n.translucency??(n.glass===!0?1:0)),r=a>0?Math.max(1,Math.round(3*a)):0;return(s(0)|s(1)<<8|s(2)<<16|Math.round(3*Pe(n.roughness??.65))<<24|Math.round(3*Pe(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|r<<30)>>>0||1}function vt(n,e){if(!n)return null;const i=Ee(n.from??n.to).map(q=>q/e),t=Ee(n.to??n.from).map(q=>q/e),s=n.radius/e,a=n.detailLevel??0;if(!Number.isInteger(a)||a<-xe||a>3)return null;const r=xe+pt(n.radius,e,a,n.detailDensity),d=Pe(n.strength??1),b=Pe(n.blend??0)*s;if(![...i,...t,s,d,b].every(Number.isFinite)||!(s>0&&d>0)||!Number.isInteger(r)||r<0||r>Le)return null;const p=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),o=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),v=Ee(n.shapeScale??[1,1,1]),M=n.torusTubeRatio??.35,R=n.quaternion??[0,0,0,1],L=[...Ee(R),R.w??R[3]],m=Math.hypot(...L),y=Ee(n.plane?.point??(p===6?null:[0,0,0])).map(q=>q/e),z=Ee(n.plane?.normal??(p===6?null:[0,1,0])),B=Math.hypot(...z);if(p<0||p===2||o<0||!v.every(q=>Number.isFinite(q)&&q>0)||!Number.isFinite(M)||M<=.05||M>.95||![m,B,...y].every(Number.isFinite)||!m||!B)return null;const E=n.channels??{},O=["color","roughness","metallic","flatness","glass"].reduce((q,G,S)=>E[G]??S!==4?q|[16777215,3<<24,3<<26,3<<28,3<<30][S]:q,0),T=s*Math.max(1,...v)*(o===1?Math.sqrt(3):o===2||o===3?Math.SQRT2:1),D=t.map((q,G)=>q-i[G]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:p,shape:o,scale:v,tube:M,mask:O,point:y,normal:z.map(q=>q/B),rotation:L.map(q=>q/m),complex:o!==0||v.some(q=>q!==1),from:i,to:t,delta:D,radius:T,brushRadius:s,level:r,strength:d,blend:b,carve:n.op==="carve",paint:ht(n)}}function we({from:n,delta:e},i,t,s){const a=[0,1];for(let r=0;r<3;r++){if(!e[r])continue;const d=(i[r]-n[r])/e[r],b=(t[r]-n[r])/e[r];d>0&&d<1&&a.push(d),b>0&&b<1&&a.push(b)}a.length>2&&a.sort((r,d)=>r-d);for(let r=1;r<a.length;r++){const d=(a[r-1]+a[r])/2;let b=0,p=0,o=0;for(let M=0;M<3;M++){const R=n[M]+d*e[M];if(R>=i[M]&&R<=t[M])continue;const L=n[M]-(R<i[M]?i[M]:t[M]);b+=e[M]**2,p+=e[M]*L,o+=L*L}const v=b?Math.max(a[r-1],Math.min(a[r],-p/b)):0;if((b*v+2*p)*v+o<=s*s)return!0}return!1}function Je(n,e,i,t=0,s=0){const a=n.radius+s,r=[],d=[];let b=1;for(let o=0;o<3;o++)if(r[o]=Math.floor((Math.min(n.from[o],n.to[o])-a-t)/e),d[o]=Math.floor((Math.max(n.from[o],n.to[o])+a+t)/e),b*=d[o]-r[o]+1,r[o]<-32768||d[o]>32767||b>Fe*8)return null;const p=[];for(let o=r[2];o<=d[2];o++)for(let v=r[1];v<=d[1];v++)for(let M=r[0];M<=d[0];M++){const R=[M*e-t,v*e-t,o*e-t],L=[R[0]+e+2*t,R[1]+e+2*t,R[2]+e+2*t];we(n,R,L,a)&&p.push({x:M,y:v,z:o,level:i,key:ce(M,v,o,i)})}return p}function Dn(n,e,i=0){if(n.complex)return!1;const t=U(n.level),s=8*U(e.level),a=n.radius-t/32,r=n.carve?a-Math.sqrt(3)*t:Math.sqrt(Math.max(0,a*a-.75*t*t));return En(n,e,s,r-i)}function Cn(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||En(n,e,8*U(e.level),n.radius))}function En(n,e,i,t){if(t<=i/2)return!1;const[s,a,r]=n.delta,d=s*s+a*a+r*r||1;for(let b=0;b<8;b++){const p=(e.x+(b&1))*i-n.from[0],o=(e.y+(b>>1&1))*i-n.from[1],v=(e.z+(b>>2))*i-n.from[2],M=Math.max(0,Math.min(1,(p*s+o*a+v*r)/d));if((p-M*s)**2+(o-M*a)**2+(v-M*r)**2>=t*t)return!1}return!0}class gt{table=new Int32Array(Ke*4);entries=new Map;levels=new Uint32Array(Le+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(e){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,e+4)}free=[];restore(e){this.clear();const i=new Set;for(const t of e){i.add(t.slot);const s={...t};this.insert(s),this.setOwner(s,t.owner)}for(let t=Fe-1;t>=0;t--)i.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(e){const i=[];let t=0;for(let s=e.level;s<=Le;s++){if(s>e.level&&!this.levels[s])continue;const a=8*U(s),r=dt*U(s)+e.blend,d=e.delta.reduce((o,v)=>o*(1+(Math.abs(v)+2*(e.radius+r))/a),1);let b;if(s>e.level&&d>this.entries.size){b=[];for(const o of this.entries.values()){if(o.level!==s||o.buried)continue;const v=[o.x*a,o.y*a,o.z*a];we(e,v,v.map(M=>M+a),e.radius+r)&&b.push(o)}}else if(b=Je(e,a,s,0,r),!b)return null;const p=[];for(const o of b){const v=this.entries.get(o.key);v?.buried&&s>e.level||(v?p.push(v):s===e.level&&(p.push(o),t++))}p.length&&i.push({level:s,bricks:p})}return this.entries.size+t<=Fe?i:null}insert(e){const{x:i,y:t,z:s,level:a}=e;e.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(e.key,e),this.levels[a]++;let r=(Math.imul(i,73856093)^Math.imul(t,19349663)^Math.imul(s,83492791)^Math.imul(a,2654435761))&Ke-1;for(;this.table[r*4+3];)r=r+1&Ke-1;e.hash=r*4,this.markHash(e.hash),this.table.set([i,t,s,a<<28|e.slot+1],e.hash)}setOwner(e,i){this.revision++,e.owner=i,this.markHash(e.hash),this.table[e.hash+3]=e.level<<28|i<<14|e.slot+1}}const te=Object.freeze({solid:!0}),fn=Object.freeze({}),Oe=n=>8*U(n),Re=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),an=[1,3,9].map(n=>{let e=0;for(let i=0;i<27;i++)Math.floor(i/n)%3===0&&(e|=1<<i);return e});an.push(...an.map((n,e)=>n<<[2,6,18][e]));function qe(n,e,i=0,t){const s=U(n.level),a=Oe(e.level),r=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,d=i+(!r&&(n.carve||n.blend)?s:s/32),b=r?n.blend:.5*n.blend+(n.blend||n.carve?.5*s:0);if(!n.delta[1]&&!n.delta[2]){const[o,v,M]=n.from,R=o+n.delta[0],L=Math.max(0,e.x*a-d-(t?.[0]??0)-Math.max(o,R),Math.min(o,R)-((e.x+1)*a+d+(t?.[3]??0))),m=Math.max(0,e.y*a-d-(t?.[1]??0)-v,v-((e.y+1)*a+d+(t?.[4]??0))),y=Math.max(0,e.z*a-d-(t?.[2]??0)-M,M-((e.z+1)*a+d+(t?.[5]??0)));return L*L+m*m+y*y<=(n.radius+b)**2}if(t){const o=[e.x,e.y,e.z];return we(n,o.map((v,M)=>v*a-d-t[M]),o.map((v,M)=>(v+1)*a+d+t[M+3]),n.radius+b)}const p=[e.x*a-d,e.y*a-d,e.z*a-d];return we(n,p,p.map(o=>o+a+2*d),n.radius+b)}function Tn(n){if(n===te)return 1;if(!n?.children)return 0;let e=0;for(const i of n.children)e+=Tn(i);return e}function An(n){const{node:e}=n;if(e===te||e===fn)return 255;let i=0;for(let t=0;t<8;t++)(e.children?e.children[t]:Ae(e,Re(n,t),t))&&(i|=1<<t);return i}function Ae(n,e,i){if(n?.children)return n.children[i];if(!n?.add)return n;if(qe(n.add,e))return Dn(n.add,e)?te:n}function Pn(n,e){if(e.complex)return!1;const i=e.radius-n.radius-(n.blend?.5*U(n.level):0);return i<0?!1:n.from.every((t,s)=>t===e.from[s]&&n.to[s]===e.to[s])?!0:i>.001&&we(e,n.from,n.from,i-.001)&&we(e,n.to,n.to,i-.001)}function Fn(n,e){return e.carve&&n.level===e.level&&Pn(n,e)}function Ln(n,e,i,t){if(!n&&i.carve||n===te&&!i.carve||!qe(i,e))return n;if(Dn(i,e))return i.carve?void 0:te;const s=n?.add;if(!(s&&Fn(s,i))){if(e.level<t||n?.children){const a=[];for(let r=0;r<8;r++){const d=Re(e,r);a.push(Ln(Ae(n,d,r),d,i,t))}return a.every(r=>!r)?void 0:a.every(r=>r===te)?te:{children:a}}return n?fn:{add:i}}}function tn(n,e){const{x:i,y:t,z:s,level:a}=n,r=Oe(a),d=Math.max(0,Math.abs(e[0]-(i+.5)*r)-.5*r),b=Math.max(0,Math.abs(e[1]-(t+.5)*r)-.5*r),p=Math.max(0,Math.abs(e[2]-(s+.5)*r)-.5*r),o=Math.sqrt(d*d+b*b+p*p);let v=n.residentTarget;for(;v>0&&o>380*U(v);)v--;for(;v<n.authoredLevel&&o<240*U(v+1);)v++;return v}function On(n,{x:e,y:i,z:t,level:s}){let a=n.get(ce(e>>s,i>>s,t>>s))?.node;for(let r=1;r<=s&&a;r++){const d={x:e>>s-r,y:i>>s-r,z:t>>s-r,level:r};a=Ae(a,d,d.x&1|(d.y&1)<<1|(d.z&1)<<2)}return a}function bt(n,e,i,t){const s=new Map;function a(m,y,z,B){const E=ce(m,y,z,B);if(s.has(E))return;const O=On(i,{x:m,y,z,level:B});!O||O===te||s.set(E,{x:m,y,z,level:B,node:O})}for(const{x:m,y,z,level:B,residentTarget:E}of n.values())for(let O=E-1;O>=0;O--){const T=B-O;a(m>>T,y>>T,z>>T,O)}const r=(m,y,z,B)=>s.has(ce(m,y,z,B));function d(m,y,z,B,E,O,T){const D=s.get(ce(B,E,O,T)),{node:q}=D;if(!q||q===te)return!1;for(let G=0;G<8;G++)if(!(B!==m&&(G&1)!==+(B<m)||E!==y&&(G>>1&1)!==+(E<y)||O!==z&&G>>2!==+(O<z))&&(q.children?q.children[G]:Ae(q,Re(D,G),G)))return!0;return!1}const b=new Set,p=new Set;function o({x:m,y,z,level:B},E){const O=ce(m,y,z,B);for(let T=-1;T<=1;T++)for(let D=-1;D<=1;D++)for(let q=-1;q<=1;q++)E.add(O+q+65536*D+4294967296*T)}if(t){for(const[m,y]of s){const z=t.nodes.get(m);z?z.node!==y.node&&An(z)!==An(y)&&o(y,p):o(y,b)}for(const[m,y]of t.nodes)s.has(m)||o(y,b)}function v(m,y,z,B,E){if(!t?.maskCache.has(m)||p.has(m))return!1;if(b.size){for(let O=0;O<=E;O++)if(b.has(ce(y>>O,z>>O,B>>O,E-O)))return!1}return!0}const M=new Map,R=new Map;function L({x:m,y,z,level:B}){const E=ce(m,y,z,B);if(v(E,m,y,z,B)){const g=t.maskCache.get(E);return M.set(E,g),g}let O=0,T=0;if(e==null){let g=1;for(let C=z-1;C<=z+1;C++)for(let A=y-1;A<=y+1;A++)for(let P=m-1;P<=m+1;P++,g<<=1)B&&!r(P>>1,A>>1,C>>1,B-1)?O|=g:r(P,A,C,B)&&d(m,y,z,P,A,C,B)&&(T|=g)}const D=[];if(O)for(let g=1;g<=B;g++){const C=ce(m>>g,y>>g,z>>g,B-g);if(R.has(C)){D.push(R.get(C));continue}let A=0,P=1;for(let ee=-1;ee<=1;ee++)for(let ve=-1;ve<=1;ve++)for(let H=-1;H<=1;H++,P<<=1)r((m>>g)+H,(y>>g)+ve,(z>>g)+ee,B-g)||(A|=P);R.set(C,A),D.push(A)}for(;D.length;){const g=(1<<D.length)-1;let C=8192;for(const[A,P]of[[m,1],[y,3],[z,9]])(A&g)===0&&(C|=C>>P),(A&g)===g&&(C|=C<<P);if(D.at(-1)&C)break;D.pop()}const q=U(B),G=Array(6).fill(2*q);for(let g=1;g<=D.length;g++){const C=(1<<g)-1;let A=8192;m&C?(m&C)===C&&(A|=A<<1):A|=A>>1,y&C?(y&C)===C&&(A|=A<<3):A|=A>>3,z&C?(z&C)===C&&(A|=A<<9):A|=A>>9,A&=D[g-1];const P=(2<<g)*q;for(let ee=0;ee<6;ee++)A&an[ee]&&(G[ee]=P)}const S={coarse:O,fine:T,parents:D,pads:G};return M.set(E,S),S}return{split:r,masks:L,nodes:s,maskCache:M}}function Rn(n,e){const i=n.delta,t=e.delta,s=n.from.map((m,y)=>m-e.from[y]),a=(m,y)=>m[0]*y[0]+m[1]*y[1]+m[2]*y[2],r=a(i,i),d=a(t,t),b=a(i,t),p=a(i,s),o=a(t,s),v=r*d-b*b,M=n.radius+e.radius+.5*Math.max(n.blend,e.blend),R=(m,y)=>(s[0]+m*i[0]-y*t[0])**2+(s[1]+m*i[1]-y*t[1])**2+(s[2]+m*i[2]-y*t[2])**2<=M*M,L=m=>Math.max(0,Math.min(1,m));if(v>0){const m=(b*o-d*p)/v,y=(r*o-b*p)/v;if(m>=0&&m<=1&&y>=0&&y<=1&&R(m,y))return!0}return R(0,L(o/(d||1)))||R(1,L((o+b)/(d||1)))||R(L(-p/(r||1)),0)||R(L((b-p)/(r||1)),1)}function Gn(n,e,i){return!n||n===e?e:e?n===te||e===te?te:!n.children&&!e.children?fn:{children:Array.from({length:8},(s,a)=>{const r=Re(i,a);return Gn(Ae(n,r,a),Ae(e,r,a),r)})}:n}function Vn(n,e,i){return!n||!qe(i,e)?!1:n.add?Rn(n.add,i):!n.children||n.children.some((t,s)=>Vn(t,Re(e,s),i))}function mt(n,e,i){const t=n.singleAdd;if(e.coversFineStroke=!!(t&&t.level>e.level&&!t.complex&&Pn(t,e)),e.coversFineStroke&&n.requests.clear(),t&&e.carve&&(e.coversFineStroke||Fn(t,e)))return n.roots.clear(),n.requests.clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const s=e.level,a=U(s),r=i??0,d=i??Math.min(Le,s+1),b=Je(e,Oe(r),r,a,e.blend+.5*a);if(!b)return!1;for(const p of b){const o=Ln(n.roots.get(p.key)?.node,p,e,d);o?n.roots.set(p.key,{b:p,node:o}):n.roots.delete(p.key)}if(i==null&&s){const p=Je(e,Oe(s),s,a,e.blend+.5*a);if(!p)return!1;for(const o of p)qe(e,o)&&n.requests.set(o.key,{...o,authoredLevel:s,residentTarget:s,stamp:e.sequence})}if(n.requests.size){const p=new Set(b.map(o=>o.key));for(const[o,v]of n.requests){if(!p.has(ce(v.x>>v.level,v.y>>v.level,v.z>>v.level)))continue;const M=On(n.roots,v);(!M||M===te||Cn(e,v))&&n.requests.delete(o)}}return n.levels|=1<<s,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function yt(n,e){const i=Oe(n.level);return((n.x+.5)*i-e[0])**2+((n.y+.5)*i-e[1])**2+((n.z+.5)*i-e[2])**2}class xt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(e,i){this.capacity=e,this.fixed=i==null?null:i+xe,this.clear()}needsUpdate(e){for(const i of this.domains.values())for(const t of i.requests.values())if(tn(t,e)!==t.residentTarget)return!0;return!1}plan(e,i,t){const s=i?.pos??this.eye;if(!e){if(this.fixed!=null||!s||this.eye&&Math.abs(s[0]-this.eye[0])<24&&Math.abs(s[1]-this.eye[1])<24&&Math.abs(s[2]-this.eye[2])<24)return;if(!this.paged&&!this.needsUpdate(s)){this.eye=s;return}}const a=new Map(this.domains),r=new Set;let d=this.nextOwner;if(e){for(const S of t??[])S.owner&&r.add(S.owner);const T=Je(e,Oe(0),0,U(e.level),e.blend+.5*U(e.level));if(!T)return null;if(this.fixed!=null)for(const S of a.keys())r.add(S);else for(const S of T)for(const g of this.rootOwners.get(S.key)??[]){if(r.has(g))continue;const C=a.get(g);(C.singleAdd?Rn(C.singleAdd,e):Vn(C.roots.get(S.key).node,S,e))&&r.add(g)}const D=r.size?Math.min(...r):d++,q=a.get(D),G={owner:D,levels:q?.levels??0,roots:new Map(q?.roots),requests:new Map(q?.requests),fresh:!q,singleAdd:r.size===1?q.singleAdd:null};for(const S of r){if(S===D)continue;const g=a.get(S);G.levels|=g.levels;for(const[C,{b:A,node:P}]of g.roots)G.roots.set(C,{b:A,node:Gn(G.roots.get(C)?.node,P,A)});for(const[C,A]of g.requests)(G.requests.get(C)?.residentTarget??-1)<A.residentTarget&&G.requests.set(C,A);a.delete(S)}if(e.sequence=this.sequence+1,e.owner=D,!mt(G,e,this.fixed))return null;e.levels=G.levels,a.set(D,G)}let b=!1,p=!1,o=e&&i?.pos&&this.fixed==null?this.strokeView:null;const v=e&&i?.pos&&this.fixed==null&&(!o||s.some((T,D)=>Math.abs(T-o.eye[D])>=24)||e.to.some((T,D)=>Math.abs(T-o.to[D])>=24));if(v&&(o={eye:s,to:e.to}),!e||v)for(const[T,D]of a){let q;for(const[G,S]of D.requests){let g=tn(S,s);e&&(g>=S.residentTarget||S.stamp===e.sequence||qe(e,S)||(g=Math.max(g,tn(S,e.to)),g>=S.residentTarget))||g!==S.residentTarget&&(!e&&g<S.residentTarget-2&&(g=S.residentTarget-2,p=!0),b=!0,q??=new Map(D.requests),q.set(G,{...S,residentTarget:g}))}q&&a.set(T,{...D,requests:q})}const M=[...a.values()],R=e?.to??s;let L,m,y=0,z=0;const B=this.capacity;let E=B;for(let T=0;;T++){L=[],m=0;for(const{owner:S,levels:g,requests:C,roots:A}of M){const P=a.get(S),ee=!y&&this.cuts.get(P);if(ee){m+=ee.interior;for(const W of ee.leaves)L.push(W);continue}const ve=L.length,H=m,{split:Q,masks:fe,nodes:We,maskCache:ne}=bt(C,this.fixed,A,this.cuts.get(this.domains.get(S))),ke=(W,$)=>{if(!$)return;const{x:Me,y:ge,z:je,level:de}=W;if(Q(Me,ge,je,de))for(let ie=0;ie<8;ie++){const pe=Re(W,ie);ke(pe,Ae($,pe,ie))}else if($===te)m++;else{$.children&&(m+=Tn($));const ie=U(de),pe=fe(W);L.push({...W,key:S+"/"+ce(Me,ge,je,de),pitch:ie,owner:S,levels:g,...pe,changed:!!(e&&S===e.owner&&qe(e,W,U(e.level),pe.pads))})}};for(const{b:W,node:$}of A.values())ke(W,$);!y&&L.length<=B&&this.cuts.set(P,{nodes:We,maskCache:ne,interior:m-H,leaves:L.slice(ve).map(W=>W.changed?{...W,changed:!1}:W)})}if(this.fixed!=null){if(L.length>this.capacity)return null;break}if(L.length<=E||T>=2&&L.length<=B)break;if(T===3){if(L.length>B)return null;break}if(E=Math.floor(B*.8),!y)for(const[S,g]of M.entries())M[S]={...g,requests:new Map(g.requests)},a.set(g.owner,M[S]);const D=[];for(const{requests:S}of M)for(const g of S.values())!g.residentTarget||e&&(g.stamp===e.sequence||qe(e,g))||D.push({requests:S,b:g,dist:yt(g,R)});if(!D.length){if(L.length<=B)break;return null}D.sort((S,g)=>g.dist-S.dist);const q=Math.max(Math.ceil(D.length/4),Math.ceil((L.length-E)*1.5)),G=T===2?D.length:Math.min(D.length,q);for(let S=0;S<G;S++){const{requests:g,b:C}=D[S];g.set(C.key,{...C,residentTarget:T===2?0:C.residentTarget-1})}y+=G}const O=Array(Le+1).fill(0);for(const T of L)O[T.level]++;return{domains:a,joined:r,edited:e?.owner,nextOwner:d,sequence:e?.sequence??this.sequence,leaves:L,strokeView:o,local:e&&!y&&!b&&r.size<=1,eye:p?null:y||!e?s:this.coarsened?this.eye:null,rings:O,interior:m,coarsened:this.coarsened+y,paged:z}}commit({leaves:e,joined:i,edited:t,local:s,...a}){if(t&&this.fixed==null){for(const r of i)for(const d of this.domains.get(r).roots.keys()){const b=this.rootOwners.get(d);b.delete(r),b.size||this.rootOwners.delete(d)}for(const r of a.domains.get(t).roots.keys())this.rootOwners.has(r)||this.rootOwners.set(r,new Set),this.rootOwners.get(r).add(t)}Object.assign(this,a)}}const wt=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,kt=`@group(0) @binding(13) var<storage, read_write> history: array<Brick>;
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
`,Mt=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
  let base = index * 8u;
  appearance[base] = c.x;
  appearance[base+1u] = c.y;
  appearance[base+2u] = c.z;
  appearance[base+3u] = f32((paint >> 24u) & 3u) / 3.0;
  appearance[base+4u] = f32((paint >> 26u) & 3u) / 3.0;
  let mode = (paint >> 28u) & 3u;
  appearance[base+5u] = f32(mode == 1u);
  appearance[base+6u] = f32(mode == 2u);
  let g = (paint >> 30u) & 3u;
  appearance[base+7u] = select(0.0, 1.0 + f32(g) / 3.0, g != 0u);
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
`,X=512,Be=32,jt=10**3,Nn=16,rn=Nn+1,ln=304,un=224,Ge=24576,Ve=768,Wn=256,zt=24,Bt=32,St=new on,Se=new WeakMap,me=4,he=8,qt=16,_n=32,At=64,oe=128,_t=256,cn=3500,dn=[["params",Ve*Wn,At|he],["table",Ke*16,oe|he],["pool",Fe*ue,oe|me|he],["jobs",Ge*16,oe|he],["scratch",Math.max(Be*17**3*8,Fe*512),oe|me|he],["vertices",X*ln*zt,oe|_n|me|he],["appearance",X*ln*Bt,oe|_n|me|he],["quads",X*un*8,oe],["draws",X*8,oe|me],["indices",X*un*6*4,oe|qt|me],["merged",20,oe|_t|he|me],["cellIds",Be*jt*4,oe],["rings",X*48,oe|he],["history",cn*ue,oe|me|he]],Un=new Set([5,6,7,8,9,10,12]),It=dn.reduce((n,[,e],i)=>n+(Un.has(i)?e:0),0),Dt=dn.reduce((n,[,e])=>n+e,0),Ne={brush:[0,1,2,3,13,4],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])Ne[n+"_interior"]=Ne[n+"_flat"]=Ne[n];const sn=[2197,2926,3269,3485,3701,3917,4133,4349];function Hn(n){const e=n?.backend,i=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function Yn(n){const e=s=>n.createShaderModule({code:wt+`
`+s}),i=e(kt),t=e(`const vertexLimit = ${ln}u;
const quadLimit = ${un}u;
`+Mt);return Object.keys(Ne).map(s=>({label:"Clay V2 "+s,layout:"auto",compute:{module:s==="brush"?i:t,entryPoint:s}}))}const Xe=new WeakMap;function Gt(n){if(!Hn(n))return Promise.resolve(!1);const{device:e}=n.backend;if(Se.has(e))return Promise.resolve(!0);if(!Xe.has(e)){const i=Promise.resolve().then(async()=>{if(Se.has(e))return!0;if(!e.createComputePipelineAsync)Xn(e);else{const t=await Promise.all(Yn(e).map(async s=>[s.compute.entryPoint,await e.createComputePipelineAsync(s)]));Se.has(e)||Se.set(e,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>Xe.delete(e));Xe.set(e,i)}return Xe.get(e)}function Xn(n){if(Se.has(n))return Se.get(n);const e=Object.fromEntries(Yn(n).map(i=>[i.compute.entryPoint,n.createComputePipeline(i)]));return Se.set(n,e),e}function Ct(n,e,i){const t=new In,s=new Sn(new Float32Array(18),6),a=new Sn(new Float32Array(24),8),r=new rt(new Uint32Array(3),1),d=new st(new Uint32Array(5),1),b=[[s,5],[a,6],[r,9],[d,10]];for(const[o,v]of b)n.get(o).buffer=e[v];t.setAttribute("position",new Te(s,3,0)),t.setAttribute("normal",new Te(s,3,3)),t.setAttribute("color",new Te(a,3,0)),t.setAttribute("aRoughMetal",new Te(a,2,3)),t.setAttribute("aFlatness",new Te(a,2,5)),t.setIndex(r),t.setIndirect(d,0),t.boundingBox=new ye,t.boundingSphere=new ot,t.userData.hasFacetedVertices=!1;const p=new at(t,i);return p.name="Clay V2 WebGPU surface",p.visible=p.frustumCulled=!1,p.raycast=()=>{},{mesh:p,release(){for(const[o]of b)n.get(o).buffer={destroy(){}};t.dispose();for(const[o]of b)n.delete?.(o)}}}function Vt({renderer:n,material:e,group:i,baseVoxelSize:t=.006,displayLevel:s,maxPages:a=1/0}={}){if(a!==1/0&&(!Number.isSafeInteger(a)||a<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||s!=null&&(!Number.isInteger(s)||s<-xe||s>Le-xe))throw new RangeError("Invalid Clay V2 grid");const r=new xt(X,s),d=[],b=new en,p=new en,o=new nt,v=new on,M=new ye,R=new ye,L=new en;let m=0,y=null;o.name="Clay V2",i?.add(o);const z=new gt,B=new Map,E=new Set,O=[],T=[],D=new Set,q=new Set;let G=!1;const S=new Uint32Array(Ve*64),g=new Float32Array(S.buffer),C=new Int32Array(Ge*4),A=[],P=[],ee=[],ve=new on,H={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(s??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let Q,fe,We,ne,ke=!1,W=0,$=0,Me=0,ge=[],je=0,de=null;function ie(f){return H.lastRefusal=f,H.refusals++,!1}function pe(){if(ke||!e||!Hn(n))return!1;if(ne)return Q===n.backend.device;Q=n.backend.device,fe=ct(Q);const f=fe.getStats();if(f.liveBytes+f.retiredBytes+Dt>f.limitBytes)return!1;try{return We=Xn(Q),hn()?(ne=d[0],!0):!1}catch(l){for(const h of P.splice(0))fe.retire(h);return H.initializationError=l.message,!1}}let _e=!1;function pn({mesh:f}){const l=f.geometry;_e?(l.setAttribute("aTranslucency",new Te(l.attributes.color.data,1,7)),f.material=e.getGlassVariant()):(l.deleteAttribute("aTranslucency"),f.material=e),ut(f)}function Ue(f){_e===f||typeof e?.getGlassVariant!="function"||(_e=f,d.forEach(pn))}function hn(){const f=d.length,l=P.slice(),h=[];try{for(const[w,[F,N,u]]of dn.entries()){if(f&&!Un.has(w))continue;const j="Clay V2 "+F+(f?"/"+f:""),I=fe.allocate({label:j,size:N,usage:u});if(!I)throw new Error("Allocation refused");h.push(I),l[w]=I}const x={...Ct(n.backend,l,e),buffers:l,owned:h,groups:new Map,previous:[],ringInfo:new Uint32Array(X*12)};return f||P.push(...l),_e&&pn(x),o.add(x.mesh),d.push(x),!0}catch(x){for(const w of h)fe.retire(w);return H.initializationError=x.message,!1}}function vn(...f){const{liveBytes:l,retiredBytes:h,limitBytes:x}=fe.getStats(),w=Math.floor((x-l-h)/It);r.capacity=X*Math.min(a,d.length+w);const F=r.plan(...f);for(;F&&F.leaves.length>d.length*X;)if(!hn())return r.capacity=d.length*X,r.plan(...f);return F}pe();function He(f,l=0,h){const x=$++*64;return S.set([f,z.entries.size,l,h?.levels??0,h?.owner??0],x),g[x+5]=t,S[x+17]=Number(Ie&&s==null),h&&(g.set([h.brushRadius,h.strength,...h.from,h.blend,...h.delta],x+6),g[x+35]=127/32*U(h.level),S[x+15]=h.paint,S.set([h.carve===2?2:h.op,h.shape,h.mask],x+16),g[x+19]=h.tube,g.set(h.rotation,x+20),g.set(h.scale,x+24),g.set(h.point,x+28),g.set(h.normal,x+32)),x*4}function Ye({x:f,y:l,z:h,slot:x},w=!1,F=0){const N=x|F<<16;C.set([f,l,h,w?~N:N],W++*4)}function Qe(f){r.commit(f),$e=f.leaves;const l=f.local,h=new Set;for(const w of f.leaves)(!l||w.owner===f.edited)&&h.add(w.key);for(const[w,F]of B)l&&F.owner!==f.edited||h.has(w)||(B.delete(w),E.delete(F),O.push(F.globalSlot),H.recycledBlocks++);const x=ne.mesh.geometry.boundingBox.makeEmpty();for(const w of f.leaves){const{x:F,y:N,z:u,pitch:j,coarse:I,fine:k}=w;let c=B.get(w.key);if(!c){const se=new ye,be=O.pop()??B.size;c={...w,globalSlot:be,page:d[Math.floor(be/X)],slot:be%X,box:se},B.set(w.key,c),E.add(c)}if(c.parents===w.parents&&!w.changed&&!E.has(c)&&c.levels===w.levels){x.union(c.box);continue}const _=1<<w.parents.length,V=j*t;c.box.min.set(F*8-_,N*8-_,u*8-_).multiplyScalar(V),c.box.max.set(F*8+8+_,N*8+8+_,u*8+8+_).multiplyScalar(V),x.union(c.box),(w.changed||c.coarse!==I||c.fine!==k||w.parents.length!==c.parents.length||w.parents.some((se,be)=>se!==c.parents[be]))&&E.add(c),c.levels=w.levels,c.parents=w.parents;const{ringInfo:Y}=c.page,Z=X*4+c.slot*8;w.parents.some((se,be)=>Y[Z+be]!==se>>>0)&&(Y.set(w.parents,Z),c.page.parentLo=Math.min(c.page.parentLo??X,c.slot),c.page.parentHi=Math.max(c.page.parentHi??0,c.slot+1)),c.coarse=I,c.fine=k;const J=w.level|w.parents.length<<9,le=w.owner<<8|w.levels,re=4*c.slot;(Y[re]!==I||Y[re+1]!==k||Y[re+2]!==J||Y[re+3]!==le)&&(Y.set([I,k,J,le],re),c.page.ringLo=Math.min(c.page.ringLo??X,c.slot),c.page.ringHi=Math.max(c.page.ringHi??0,c.slot+1))}for(const{mesh:w}of d)w.geometry.boundingBox.copy(x),x.getBoundingSphere(w.geometry.boundingSphere),w.geometry.userData.hasFacetedVertices=ne.mesh.geometry.userData.hasFacetedVertices;H.displayVoxelSize=U(Math.max(0,f.rings.findLastIndex(w=>w)))*t}let Ie=!1,$e=[],De=0,K=null;const ae=[],Ce=[],Ze=Array.from({length:cn},(f,l)=>l);function gn(){const{domains:f,nextOwner:l,sequence:h,eye:x,rings:w,interior:F,coarsened:N,paged:u}=r;return{hasGlass:_e,resolveFaces:Ie,domains:f,nextOwner:l,sequence:h,eye:x,rings:w,interior:F,coarsened:N,paged:u,leaves:$e,bricks:Array.from(z.entries.values(),j=>({...j})),bounds:M.clone(),faceted:ne.mesh.geometry.userData.hasFacetedVertices,pitch:H.authoredVoxelSize}}function ze(f){for(const l of f.slots.values())Ze.push(l)}function bn(){De++}function mn(){return!De||--De||!K?!1:(K.overflow||ae.push(K),K=null,!0)}function yn(f){if(K?.overflow)return!0;const l=new Set(f.flatMap(x=>x.bricks));let h=K?.slots.size??0;for(const x of l)K?.slots.has(x.slot)||h++;if(!K){for(const x of Ce.splice(0))ze(x);ae.length>=32&&ze(ae.shift()),K={state:gn(),slots:new Map}}if(h>cn){for(const x of ae.splice(0))ze(x);return ze(K),K.slots.clear(),K.overflow=!0,!0}for(;Ze.length<h-K.slots.size;)ze(ae.shift());return!0}function xn(f){const l=D.has(f);if(D.add(f),K.overflow||K.slots.has(f))return 0;const h=Ze.pop();return K.slots.set(f,h),l||q.has(h)?(q.add(h),h+1):(T.push(f,h),0)}function wn(f,l){if(De||!f.length)return!1;(A.length||E.size)&&Mn();const h=f.pop(),{bricks:x,bounds:w,faceted:F,pitch:N,hasGlass:u,...j}=h.state;h.state=gn();const I=Q.createCommandEncoder();for(const[k,c]of h.slots){const _=k*ue,V=c*ue;I.copyBufferToBuffer(P[2],_,P[4],0,ue),I.copyBufferToBuffer(P[13],V,P[2],_,ue),I.copyBufferToBuffer(P[4],0,P[13],V,ue)}Q.queue.submit([I.finish()]),l.push(h),Ue(u),z.restore(x),M.copy(w),H.authoredVoxelSize=N,ne.mesh.geometry.userData.hasFacetedVertices=F,r.clear();for(const[k,c]of j.domains)for(const _ of c.roots.keys())r.rootOwners.has(_)||r.rootOwners.set(_,new Set),r.rootOwners.get(_).add(k);Ie=j.resolveFaces,Qe(j);for(const k of B.values())E.add(k);if(!B.size){ge=[];for(const k of d)k.previous=[],k.mesh.visible=!1,Q.queue.writeBuffer(k.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function Kn(f){const l=!De;l&&bn();try{return Jn(f)}finally{l&&mn()}}function Jn(f){if(!pe())return ie("unavailable");const l=vt(f,t);if(!l)return ie("invalid segment");if(l.carve&&!B.size)return!1;if(l.op>=3){if(l.op===3&&!l.mask)return!1;const u=new Map;for(const c of z.entries.values()){if(c.buried)continue;const{x:_,y:V,z:Y,level:Z,owner:J}=c,le=8*U(Z),re=[_*le,V*le,Y*le];if(!we(l,re,re.map(be=>be+le),l.radius))continue;const se=J*8+Z;u.has(se)||u.set(se,{owner:J,level:Z,bricks:[]}),u.get(se).bricks.push(c)}const j=[...u.values()],I=j.reduce((c,_)=>c+_.bricks.length,0);if(!I)return!1;if(W+I+2*B.size>Ge||$+j.length+Math.ceil(B.size/Be)+rn*d.length-1>Ve)return ie("command capacity");if(!yn(j))return!1;de??=je;for(const{owner:c,level:_,bricks:V}of j){const Y=W;for(const J of V)Ye(J,!1,xn(J.slot));const Z=r.domains.get(c).levels&(2<<_)-1;A.push(["brush",He(Y,_,{...l,owner:c,levels:Z}),8,V.length])}if(l.op===7&&A.push(c=>{for(const{bricks:_}of j)for(const{slot:V}of _)c.copyBufferToBuffer(P[4],V*512,P[2],V*ue,512)}),l.op===3&&(l.mask&l.paint)>>>30&&Ue(!0),l.op===3&&l.mask&3<<28&&(l.paint>>>28&3)===2)for(const c of d)c.mesh.geometry.userData.hasFacetedVertices=!0;if(l.op===4||l.op===6){const c=U(l.level)*t*1.5;M.expandByScalar(c).intersect(ne.mesh.geometry.boundingBox)}const k=new Map;for(const{owner:c,level:_}of j)k.set(c,Math.max(k.get(c)??0,U(_)));if(l.op!==3){const c=new Map(r.domains);for(const _ of k.keys()){const V=c.get(_);V.singleAdd&&c.set(_,{...V,singleAdd:null})}r.domains=c}for(const c of B.values()){const _=k.get(c.owner);if(!_)continue;const V=8*c.pitch,Y=(2<<c.parents.length)*c.pitch+_,Z=[c.x*V-Y,c.y*V-Y,c.z*V-Y];we(l,Z,Z.map(J=>J+V+2*Y),l.radius)&&E.add(c)}return!0}const h=z.plan(l);if(!h)return ie("authored capacity");const x=vn(l,y,h[0]?.bricks);if(!x)return ie("display capacity");const w=new Set;for(const u of h)u.level>l.level&&(u.bricks=u.bricks.filter(j=>x.joined.has(j.owner)?(Cn(l,j)&&w.add(j),!0):!1));if(x.joined.size>1){const u=new Map;for(const j of z.entries.values()){if(j.buried||w.has(j)||!x.joined.has(j.owner))continue;const I=j.level,k=l.levels&~r.domains.get(j.owner).levels&(1<<I)-1;if(!k)continue;const c=I<<8|k;u.has(c)||u.set(c,{level:I,parents:k,bricks:[]}),u.get(c).bricks.push(j)}h.unshift(...[...u.values()].sort((j,I)=>j.level-I.level))}const F=x.leaves.length,N=h.reduce((u,j)=>u+j.bricks.length,0);if(W+N+2*F>Ge||$+h.length+Math.ceil(F/Be)+rn*d.length-1>Ve)return ie("command capacity");if(!N||!yn(h))return!1;if(!Ie&&(l.complex||l.carve)){Ie=!0;for(const u of B.values())E.add(u)}if(x.joined.size>1){for(const u of z.entries.values())x.joined.has(u.owner)&&z.setOwner(u,l.owner);for(let u=4;u<$*64;u+=64)x.joined.has(S[u])&&(S[u]=l.owner);Me=0}de??=je;for(const{level:u,bricks:j,parents:I}of h){if(!j.length)continue;const k=W;for(const _ of j){const V=_.slot===void 0;V&&(z.insert(_),z.setOwner(_,l.owner)),_.buried=w.has(_),Ye(_,V||_.buried,xn(_.slot))}const c=I?{...l,carve:2,levels:I}:l;A.push(["brush",He(k,u,c),8,j.length])}return l.op===0&&l.paint>>>30&&Ue(!0),H.authoredVoxelSize=U(l.level)*t,(l.paint>>>28&3)===2&&(ne.mesh.geometry.userData.hasFacetedVertices=!0),Qe(x),B.size?l.carve?M.intersect(ne.mesh.geometry.boundingBox):(R.makeEmpty().expandByPoint(L.fromArray(l.from)).expandByPoint(L.fromArray(l.to)).expandByScalar(l.radius+1.5*U(l.level)),R.min.multiplyScalar(t),R.max.multiplyScalar(t),M.union(R)):M.makeEmpty(),!0}function Qn(f,l){o.updateWorldMatrix(!0,!0,!0),H.visibilityFallback=null;const h=f?.cameras?.[0]??f;v.equals(o.matrixWorld)?m&&m--:(v.copy(o.matrixWorld),m=12),y=null;const x=!m&&s==null;if(h?.matrixWorld&&x){f.cameras?.length||h.updateWorldMatrix?.(!0,!1),b.setFromMatrixPosition(h.matrixWorld);const I=f.cameras?.[1]?.matrixWorld;if(I&&b.lerp(p.setFromMatrixPosition(I),.5),o.worldToLocal(b).divideScalar(t),Number.isFinite(b.lengthSq())&&o.matrixWorld.determinant()!==0){y={pos:b.toArray()};const k=!l&&vn(null,y);k&&W+2*k.leaves.length<=Ge&&$+Math.ceil(k.leaves.length/Be)+rn*d.length-1<=Ve&&Qe(k)}}const w=[...B.values()];if(!f)return w;function F(I){return H.visibilityFallback=I,w}const N=f.isArrayCamera||f.cameras?.length>0,u=N?f.cameras:[f];if(!u?.length)return F("waiting for eyes");for(let I=0;I<u.length;I++){const k=u[I];N||k.updateWorldMatrix?.(!0,!1);const c=k?.projectionMatrix,_=k?.matrixWorldInverse,V=k?.coordinateSystem??f.coordinateSystem??Bn;if(!c?.isMatrix4||!_?.isMatrix4||c.equals(St)||V!==Bn&&V!==tt)return F("invalid eye");ve.multiplyMatrices(c,_).multiply(o.matrixWorld);const Y=ve.determinant();if(!Number.isFinite(Y)||Y===0)return F("invalid transform");const Z=ee[I]??=new it;if(Z.setFromProjectionMatrix(ve,V,k.reversedDepth??f.reversedDepth),Z.planes.some(J=>!Number.isFinite(J.constant+J.normal.lengthSq())))return F("invalid frustum")}const j=w.filter(I=>u.some((k,c)=>ee[c].intersectsBox(I.box)));if(l&&N&&j.length&&j.length<w.length){const I=new Set(j.map(k=>k.owner));return w.filter(k=>I.has(k.owner))}return N&&!j.length?F("stereo all-miss"):j}function kn(f,l,h,x,w,{buffers:F,groups:N}=ne){const u=We[l];let j=N.get(u);j||N.set(u,j=new Map),j.has(h)||j.set(h,Q.createBindGroup({layout:u.getBindGroupLayout(0),entries:Ne[l].map(I=>({binding:I,resource:I===0?{buffer:F[0],offset:h,size:Wn}:{buffer:F[I]}}))})),f.setPipeline(u),f.setBindGroup(0,j.get(h)),x&&f.dispatchWorkgroups(x,w,1)}function $n(){if(!pe())return!1;if(G)return!0;const f=Q.createCommandEncoder(),l=f.beginComputePass();Q.queue.writeBuffer(P[0],0,new Uint32Array(2)),B.size||Q.queue.writeBuffer(P[10],0,new Uint32Array([0,1,0,0,0]));for(const h of["brush","resample_interior","dual_interior","edges_interior","compact"])kn(l,h,0,h==="brush"?1:0,1);return l.end(),Q.queue.submit([f.finish()]),G=!0,!0}function Mn(f,{strokeActive:l=!1}={}){if(je++,!B.size&&!A.length||!pe())return!1;const h=performance.now(),x=Qn(f,l);if(!A.length&&!E.size&&ge.length===x.length&&x.every((u,j)=>ge[j]===u))return!1;H.lastBrushBricks=W,H.lastDisplayBlocks=E.size;const w=Q.queue;for(const u of d)u.shown=[],u.pending=[];for(const u of E)u.page.pending.push(u);E.clear();for(const u of x)u.page.shown.push(u);for(const u of d){const j=u.shown;if(!u.pending.length&&j.length===u.previous.length&&j.every((k,c)=>k===u.previous[c]))continue;const I=Array.from({length:Nn},()=>[]);for(const k of u.pending){const c=k.parents.length,_=c&&k.parents.findIndex(Boolean)===c-1;I[k.coarse?(_?8:1)+c:0].push(k)}if(u.ringHi){const k=u.ringLo*4;w.writeBuffer(u.buffers[12],k*4,u.ringInfo,k,u.ringHi*4-k),u.ringLo=X,u.ringHi=0}if(u.parentHi){const k=X*4+u.parentLo*8;w.writeBuffer(u.buffers[12],k*4,u.ringInfo,k,(u.parentHi-u.parentLo)*8),u.parentLo=X,u.parentHi=0}for(const[k,c]of I.entries()){if(!c.length)continue;const _=k>8,V=_?"_flat":k?"":"_interior",Y=k-(_?8:1),Z=k?_?2197+sn[Y]-sn[Y-1]:sn[Y]:1728;for(let J=0;J<c.length;J+=Be){const le=He(W),re=Math.min(Be,c.length-J);for(let se=J;se<J+re;se++)Ye(c[se]);A.push(["resample"+V,le,Math.ceil(Z/64),re,u],["dual"+V,le,k?16:12,re,u],["edges"+V,le,k?12:8,re,u])}}if(w.writeBuffer(u.buffers[10],0,new Uint32Array([0,1,0,0,0])),j.length){const k=He(W);for(const c of j)Ye(c);A.push(["compact",k,j.length,1,u])}u.previous=j,u.mesh.visible=j.length>0}if(Me!==z.revision){const{dirtyMin:u,dirtyMax:j}=z;j>u&&w.writeBuffer(P[1],u*4,z.table,u,j-u),z.dirtyMin=z.table.length,z.dirtyMax=0,Me=z.revision}$&&w.writeBuffer(P[0],0,S,0,$*64),W&&w.writeBuffer(P[3],0,C,0,W*4);const F=Q.createCommandEncoder();if(F.copyBufferToBuffer)for(let u=0;u<T.length;u+=2)F.copyBufferToBuffer(P[2],T[u]*ue,P[13],T[u+1]*ue,ue);let N;for(const u of A)if(typeof u=="function"){if(!F.copyBufferToBuffer)continue;N?.end(),N=null,u(F)}else N??=F.beginComputePass(),kn(N,...u);return N?.end(),w.submit([F.finish()]),de!==null&&(H.triggerToSubmitFrames=je-de),de=null,ge=x,D.clear(),q.clear(),W=$=T.length=A.length=0,H.lastComputeCpuMs=performance.now()-h,!0}function jn(){Ue(!1);for(const f of[...ae,...Ce])ze(f);K&&ze(K),K=null,Ie=!1,$e=[],ae.length=Ce.length=De=0,M.makeEmpty(),z.clear(),B.clear(),O.length=0,r.clear(),E.clear(),D.clear(),q.clear(),Me=W=$=T.length=A.length=0,de=null,ge=[],H.visibilityFallback=null;for(const f of d){f.previous=f.pending=f.shown=[];const{mesh:l}=f;l.visible=!1,l.geometry.boundingBox.makeEmpty(),l.geometry.boundingSphere.makeEmpty(),l.geometry.userData.hasFacetedVertices=!1}}function Zn(){if(ke||(ke=!0,jn(),o.removeFromParent(),!ne))return;const f=Q.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const l of d.splice(0)){l.mesh.removeFromParent(),f.then(l.release,l.release);for(const h of l.owned)fe.retire(h,f);l.groups.clear()}P.length=0,ne=null}function zn(){const f=fe?.getStats(),l=t*U(Math.max(0,z.levels.findLastIndex(x=>x))),h=t*U(Math.max(0,z.levels.findIndex(x=>x)));return{...H,canUndo:!!ae.length,canRedo:!!Ce.length,historyDepth:ae.length,hasGlass:_e,tableRevision:z.revision,displayPages:d.length,displayCapacity:d.length*X,...z.getStats(),voxelSize:h,minVoxelSize:l,chunks:z.entries.size,meshChunks:B.size,triangles:B.size?null:0,meshBackend:"gpu",activeBricks:z.entries.size,displayBlocks:B.size,interiorBlocks:r.interior,coarsenedRequests:r.coarsened,pagedBlocks:r.paged,displayRings:r.rings.slice(),ringBias:0,pendingDisplayBlocks:E.size,visibleBlocks:ge.length,gpuPeakBytes:f?.peakBytes??0,gpuLiveBytes:f?.liveBytes??0,gpuRetiredBytes:f?.retiredBytes??0,ready:!!ne&&!ke}}function et(f=new ye){return f.copy(M)}return{beginStroke:bn,endStroke:mn,undo:()=>wn(ae,Ce),redo:()=>wn(Ce,ae),applyStrokeSegment:Kn,warmupGpu:$n,flushCompute:Mn,getBounds:et,getMeshGroup:()=>o,clear:jn,dispose:Zn,getStats:zn,getTelemetry:zn}}function Nt(n,e){const i=new ye,t=new In;t.boundingBox=new ye;const s={visible:!0,geometry:t},a=new Map,r=new Map([["v2",s]]);function d(p=new ye){return lt(n,p),e.v2Engine?p.union(e.v2Engine.getBounds(i)):p}function b(){const p=n.getStats(),o=e.v2Engine?.getStats();if(!o)return p;const v={canUndo:o.canUndo,canRedo:o.canRedo};return o.meshChunks?{...p,...v,chunks:p.chunks+o.chunks,meshChunks:p.meshChunks+o.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:p.chunks?Math.max(p.voxelSize,o.voxelSize):o.voxelSize,minVoxelSize:p.chunks?Math.min(p.minVoxelSize,o.minVoxelSize):o.minVoxelSize}:{...p,...v}}return new Proxy(n,{set:(p,o,v)=>Reflect.set(p,o,v),get(p,o){if(o==="getStats")return b;if(o==="getBounds")return d;if((o==="meshBackend"||o==="chunkMeshes"||o==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(i).isEmpty())return o==="meshBackend"?"v2":o==="hasInstalledSurface"?!0:(p.meshBackend==="cpu"?t.boundingBox.copy(i):d(t.boundingBox),p.chunkMeshes.size?new Map(p.chunkMeshes).set("v2",s):r);const v=p[o];return typeof v!="function"?v:(a.has(v)||a.set(v,v.bind(p)),a.get(v))}})}export{Bt as APPEARANCE_BYTES,Dt as ARENA_BYTES,gt as AuthoredPool,qn as LIMIT_BYTES,X as PAGE_BLOCKS,It as PAGE_BYTES,un as SLOT_QUADS,ln as SLOT_VERTICES,ft as V2Allocator,zt as VERTEX_BYTES,pt as brushLevel,Vt as createClayV2Engine,Nt as createV2LayerView,Hn as isWebGPUReady,Gt as prewarmClayV2Pipelines};
