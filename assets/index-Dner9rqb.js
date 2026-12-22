import{G as ui,e as tt,g as Ie,B as Pt,V as Jn,a3 as bt,a as ci,e4 as fi,a4 as cn,a1 as di,d as hi,W as wt,d_ as pi,dt as gi}from"./OrbitControls-D6f_Si5i.js";import{v as vi}from"./main-DYXCNH4V.js";import{ak as mi}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const kt=224*1024*1024,Kn=new WeakMap;function yi(n){return Kn.has(n)||Kn.set(n,new xi(n)),Kn.get(n)}class xi{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:i}=e,s=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||s>kt)return null;let a;try{a=this.device.createBuffer(e)}catch{return null}return a?(this.#t.set(a,i),this.#e+=i,this.#i=Math.max(s,this.#i),a):null}retire(e,i){const s=this.#t.get(e);if(!s)return;this.#t.delete(e),this.#e-=s,this.#n+=s;const a=()=>{e.destroy(),this.#n-=s};if(!i)a();else return i.then(a,a)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:kt}}}const pn=24e3,Me=592,jn=11e3,tn=512*4,fn=65536,Bn=fn-1;function Mt(n,e,i,s){return(Math.imul(n,73856093)^Math.imul(e,19349663)^Math.imul(i,83492791)^Math.imul(s,2654435761))&Bn}const Qe=4,gn=7,Bt=127/32,Z=n=>16/(1<<n);function bi(n,e,i=0,s=1,a=!1){const o=Number.isFinite(s)&&s>1?Math.min(4,s):1,u=n/o;let c=a?3:u>=96*e?-4:u>=48*e?-3:u>=24*e?-2:u>=12*e?-1:3;if(o>1||a)for(;c>-Qe&&e*Z(c+Qe)<n/26;)c--;return Math.max(-Qe,Math.min(i,c)||0)}function ge(n,e,i,s=0){return n+32768+65536*(e+32768+65536*(i+32768+65536*s))}const dn=n=>Math.max(0,Math.min(1,n)),un=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function wi(n){const e=n.color??[123,196,247],i=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,s=Math.max(i[0],i[1],i[2])<=1&&typeof e!="number"?255:1,a=c=>Math.round(dn(i[c]*s/255)*255),o=dn(n.translucency??(n.glass===!0?1:0)),u=o>0?Math.max(1,Math.round(3*o)):0;return(a(0)|a(1)<<8|a(2)<<16|Math.round(3*dn(n.roughness??.65))<<24|Math.round(3*dn(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|u<<30)>>>0||1}function ki(n,e){if(!n)return null;const i=un(n.from??n.to).map(C=>C/e),s=un(n.to??n.from).map(C=>C/e),a=n.radius/e,o=n.detailLevel??0;if(!Number.isInteger(o)||o<-Qe||o>3)return null;const u=Qe+bi(n.radius,e,o,n.detailDensity,!!n.fixedDetail),c=dn(n.strength??1),h=dn(n.blend??0)*a;if(![...i,...s,a,c,h].every(Number.isFinite)||!(a>0&&c>0)||!Number.isInteger(u)||u<0||u>gn)return null;const f=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),g=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),m=un(n.shapeScale??[1,1,1]),x=n.torusTubeRatio??.35,b=n.quaternion??[0,0,0,1],k=[...un(b),b.w??b[3]],B=Math.hypot(...k),_=un(n.plane?.point??(f===6?null:[0,0,0])).map(C=>C/e),W=un(n.plane?.normal??(f===6?null:[0,1,0])),ne=Math.hypot(...W);if(f<0||f===2||g<0||!m.every(C=>Number.isFinite(C)&&C>0)||!Number.isFinite(x)||x<=.05||x>.95||![B,ne,..._].every(Number.isFinite)||!B||!ne)return null;const K=n.channels??{},G=["color","roughness","metallic","flatness","glass"].reduce((C,we,N)=>K[we]??N!==4?C|[16777215,3<<24,3<<26,3<<28,3<<30][N]:C,0),L=a*Math.max(1,...m)*(g===1?Math.sqrt(3):g===2||g===3?Math.SQRT2:1),T=s.map((C,we)=>C-i[we]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:f,indexedPaint:!!n.indexedPaint,shape:g,scale:m,tube:x,mask:G,point:_,normal:W.map(C=>C/ne),rotation:k.map(C=>C/B),complex:g!==0||m.some(C=>C!==1),from:i,to:s,delta:T,radius:L,brushRadius:a,level:u,strength:c,blend:h,carve:n.op==="carve",paint:wi(n)}}function De({from:n,delta:e},i,s,a){const o=[0,1];for(let u=0;u<3;u++){if(!e[u])continue;const c=(i[u]-n[u])/e[u],h=(s[u]-n[u])/e[u];c>0&&c<1&&o.push(c),h>0&&h<1&&o.push(h)}o.length>2&&o.sort((u,c)=>u-c);for(let u=1;u<o.length;u++){const c=(o[u-1]+o[u])/2;let h=0,f=0,g=0;for(let x=0;x<3;x++){const b=n[x]+c*e[x];if(b>=i[x]&&b<=s[x])continue;const k=n[x]-(b<i[x]?i[x]:s[x]);h+=e[x]**2,f+=e[x]*k,g+=k*k}const m=h?Math.max(o[u-1],Math.min(o[u],-f/h)):0;if((h*m+2*f)*m+g<=a*a)return!0}return!1}function On(n,e,i,s=0,a=0){const o=n.radius+a,u=[],c=[];let h=1;for(let g=0;g<3;g++)if(u[g]=Math.floor((Math.min(n.from[g],n.to[g])-o-s)/e),c[g]=Math.floor((Math.max(n.from[g],n.to[g])+o+s)/e),h*=c[g]-u[g]+1,u[g]<-32768||c[g]>32767||h>pn*8)return null;const f=[];for(let g=u[2];g<=c[2];g++)for(let m=u[1];m<=c[1];m++)for(let x=u[0];x<=c[0];x++){const b=[x*e-s,m*e-s,g*e-s],k=[b[0]+e+2*s,b[1]+e+2*s,b[2]+e+2*s];De(n,b,k,o)&&f.push({x,y:m,z:g,level:i,key:ge(x,m,g,i)})}return f}function It(n,e,i=0){if(n.complex)return!1;const s=Z(n.level),a=8*Z(e.level),o=n.radius-s/32,u=n.carve?o-Math.sqrt(3)*s:Math.sqrt(Math.max(0,o*o-.75*s*s));return Lt(n,e,a,u-i)}function Dt(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||Lt(n,e,8*Z(e.level),n.radius))}function Lt(n,e,i,s){if(s<=i/2)return!1;const[a,o,u]=n.delta,c=a*a+o*o+u*u||1;for(let h=0;h<8;h++){const f=(e.x+(h&1))*i-n.from[0],g=(e.y+(h>>1&1))*i-n.from[1],m=(e.z+(h>>2))*i-n.from[2],x=Math.max(0,Math.min(1,(f*a+g*o+m*u)/c));if((f-x*a)**2+(g-x*o)**2+(m-x*u)**2>=s*s)return!1}return!0}class Mi{table=new Int32Array(fn*4);entries=new Map;owners=new Map;levels=new Uint32Array(gn+1);revision=0;hashStart=new Uint32Array(fn/256);hashEnd=new Uint32Array(fn/256);markHash(e){const i=e>>>10;(!this.hashEnd[i]||this.hashStart[i]>e)&&(this.hashStart[i]=e),this.hashEnd[i]<e+4&&(this.hashEnd[i]=e+4)}uploadHash(e,i){let s=0,a=0,o=0;for(let u=0;u<=this.hashEnd.length;u++)!this.hashEnd[u]&&u<this.hashEnd.length||(a&&(u===this.hashEnd.length||this.hashStart[u]>a+64)&&(e.writeBuffer(i,s*4,this.table,s,a-s),o+=(a-s)*4,a=0),a||(s=this.hashStart[u]),u<this.hashEnd.length&&(a=this.hashEnd[u]));return this.hashEnd.fill(0),o}free=[];slotLimit=0;freePaint=[];paintLimit=0;paletteLimit=0;freePalettes=[];indexedCount=0;indexPaint(e,i){e.palette||(e.palette=this.freePalettes.pop()??++this.paletteLimit,e.colors=1,this.indexedCount++),e.colors++,e.uniform=i}promote(e){e.palette&&this.indexedCount--,e.dense=this.freePaint.pop()??++this.paintLimit}removeHash(e){let i=e.hash/4;for(let s=i+1&Bn;;s=s+1&Bn){const a=s*4,o=this.table[a+3];if(!o)break;const u=this.table[a],c=this.table[a+1],h=this.table[a+2],f=o>>>29,g=Mt(u,c,h,f);(i-g&Bn)>=(s-g&Bn)||(this.table.copyWithin(i*4,a,a+4),this.entries.get(ge(u,c,h,f)).hash=i*4,this.markHash(i*4),i=s)}this.table.fill(0,i*4,i*4+4),this.markHash(i*4),this.revision++}reclaim(e){let i=0;for(const s of this.entries.values()){if(!(s.buriedAt<=e))continue;this.removeHash(s),this.entries.delete(s.key);const a=this.owners.get(s.owner);a?.delete(s)&&!a.size&&this.owners.delete(s.owner),this.levels[s.level]--,this.free.push(s.slot),s.dense&&this.freePaint.push(s.dense),s.palette&&(this.freePalettes.push(s.palette),s.dense||this.indexedCount--),i++}return i}restore(e){this.clear();const i=new Set,s=new Set,a=new Set;for(const o of e){i.add(o.slot),o.dense&&(s.add(o.dense),this.paintLimit=Math.max(this.paintLimit,o.dense)),o.palette&&(a.add(o.palette),this.paletteLimit=Math.max(this.paletteLimit,o.palette),o.dense||this.indexedCount++);const u={...o};this.insert(u),this.setOwner(u,o.owner)}for(let o=this.paletteLimit;o>0;o--)a.has(o)||this.freePalettes.push(o);for(let o=this.paintLimit;o>0;o--)s.has(o)||this.freePaint.push(o);for(let o=this.slotLimit-1;o>=0;o--)i.has(o)||this.free.push(o)}clear(){this.revision++,this.free.length=this.slotLimit=0,this.freePaint.length=this.paintLimit=0,this.freePalettes.length=this.paletteLimit=this.indexedCount=0,this.entries.clear(),this.owners.clear(),this.table.fill(0);for(let e=0;e<this.hashEnd.length;e++)this.hashStart[e]=e*1024,this.hashEnd[e]=(e+1)*1024;this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}planPaint(e,i,s,a=jn){const o=new Map;let u=this.paintLimit-this.freePaint.length,c=this.paletteLimit-this.freePalettes.length;if(i.op>3)return o;for(const{bricks:h}of e)for(const f of h){if(f.dense||s?.has(f))continue;const g=i.op===0&&(f.palette||i.indexedPaint)&&!(i.levels&(1<<f.level)-1)&&f.uniform!=null;if(g&&f.uniform===i.paint)continue;if(g&&(!f.palette||f.colors<128)){if(f.palette||c++,Math.max(c,this.paletteLimit)+2*Math.max(u,this.paintLimit)>a*2)return null;o.set(f,{indexed:!0,word:i.paint});continue}let m=f.uniform,x=!1;if(i.op===3)x=((m&~i.mask|i.paint&i.mask)>>>0||1)!==m;else if(i.carve||(m??=i.paint,x=m!==i.paint),f.level===i.level&&!x){for(let B=f.level-1;B>=0&&!x;B--){if(!(i.levels&1<<B))continue;const _=f.level-B;for(let W=f.z>>_;W<=f.z+1>>_;W++)for(let ne=f.y>>_;ne<=f.y+1>>_;ne++)for(let K=f.x>>_;K<=f.x+1>>_;K++){const G=this.entries.get(ge(K,ne,W,B));!G||G.buried||(m??=G.uniform,(G.dense||G.palette||m!==G.uniform)&&(x=!0))}}const b=i.levels&(1<<f.level)-1,k=b?31-Math.clz32(b&-b):0;i.carve&&i.radius>=Bt*Z(k)&&(m??=0,m&&(x=!0))}if(x||=!!f.palette,x&&2*++u+Math.max(c,this.paletteLimit)>a*2)return null;(x||m!==f.uniform)&&o.set(f,{mixed:x,word:m})}return o}plan(e,i){const s=[];let a=0;for(let o=e.level;o<=gn;o++){if(o>e.level&&!this.levels[o])continue;const u=8*Z(o),c=Bt*Z(o)+e.blend,h=e.delta.reduce((m,x)=>m*(1+(Math.abs(x)+2*(e.radius+c))/u),1);let f;if(o>e.level&&h>this.entries.size){f=[];for(const m of this.entries.values()){if(m.level!==o||m.buried)continue;const x=[m.x*u,m.y*u,m.z*u];De(e,x,x.map(b=>b+u),e.radius+c)&&f.push(m)}}else if(f=On(e,u,o,0,c),!f)return null;const g=[];for(const m of f){if(e.carve&&i&&!i(m))continue;const x=this.entries.get(m.key);if(!(x?.buried&&o>e.level)){if(x)g.push(x);else if(o===e.level){if(e.carve&&this.entries.size===pn)continue;g.push(m),a++}}}g.length&&s.push({level:o,bricks:g})}return this.entries.size+a<=pn?s:null}insert(e){const{x:i,y:s,z:a,level:o}=e;e.slot??=this.free.pop()??this.slotLimit,this.slotLimit=Math.max(this.slotLimit,e.slot+1),this.revision++,this.entries.set(e.key,e),this.levels[o]++;let u=Mt(i,s,a,o);for(;this.table[u*4+3];)u=u+1&fn-1;e.hash=u*4,this.markHash(e.hash),this.table.set([i,s,a,o<<29|e.slot+1],e.hash)}setOwner(e,i){this.revision++,e.owner!==i&&this.owners.get(e.owner)?.delete(e),this.owners.has(i)||this.owners.set(i,new Set),this.owners.get(i).add(e),e.owner=i,this.markHash(e.hash),this.table[e.hash+3]=e.level<<29|i<<15|e.slot+1}}const pe=Object.freeze({solid:!0}),ot=Object.freeze({}),vn=n=>8*Z(n),yn=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),Rn=[1,3,9].map(n=>{let e=0;for(let i=0;i<27;i++)Math.floor(i/n)%3===0&&(e|=1<<i);return e});Rn.push(...Rn.map((n,e)=>n<<[2,6,18][e]));function Re(n,e,i=0,s){const a=Z(n.level),o=vn(e.level),u=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,c=i+(!u&&(n.carve||n.blend)?a:a/32),h=u?n.blend:.5*n.blend+(n.blend||n.carve?.5*a:0);if(!n.delta[1]&&!n.delta[2]){const[g,m,x]=n.from,b=g+n.delta[0],k=Math.max(0,e.x*o-c-(s?.[0]??0)-Math.max(g,b),Math.min(g,b)-((e.x+1)*o+c+(s?.[3]??0))),B=Math.max(0,e.y*o-c-(s?.[1]??0)-m,m-((e.y+1)*o+c+(s?.[4]??0))),_=Math.max(0,e.z*o-c-(s?.[2]??0)-x,x-((e.z+1)*o+c+(s?.[5]??0)));return k*k+B*B+_*_<=(n.radius+h)**2}if(s){const g=[e.x,e.y,e.z];return De(n,g.map((m,x)=>m*o-c-s[x]),g.map((m,x)=>(m+1)*o+c+s[x+3]),n.radius+h)}const f=[e.x*o-c,e.y*o-c,e.z*o-c];return De(n,f,f.map(g=>g+o+2*c),n.radius+h)}function Gn(n){if(n===pe)return 1;if(!n?.children)return 0;let e=0;for(const i of n.children)e+=Gn(i);return e}function zt(n){const{node:e}=n;if(e===pe||e===ot)return 255;let i=0;for(let s=0;s<8;s++)(e.children?e.children[s]:sn(e,yn(n,s),s))&&(i|=1<<s);return i}function sn(n,e,i){if(n?.children)return n.children[i];if(!n?.add)return n;if(Re(n.add,e))return It(n.add,e)?pe:n}function Ct(n,e){if(e.complex)return!1;const i=e.radius-n.radius-(n.blend?.5*Z(n.level):0);return i<0?!1:n.from.every((s,a)=>s===e.from[a]&&n.to[a]===e.to[a])?!0:i>.001&&De(e,n.from,n.from,i-.001)&&De(e,n.to,n.to,i-.001)}function Tt(n,e){return e.carve&&n.level===e.level&&Ct(n,e)}function Et(n,e,i,s){if(!n&&i.carve||n===pe&&!i.carve||!Re(i,e))return n;if(It(i,e))return i.carve?void 0:pe;const a=n?.add;if(!(a&&Tt(a,i))){if(e.level<s||n?.children){const o=[];for(let u=0;u<8;u++){const c=yn(e,u);o.push(Et(sn(n,c,u),c,i,s))}return n?.children&&o.every((u,c)=>u===n.children[c])?n:o.every(u=>!u)?void 0:o.every(u=>u===pe)?pe:{children:o}}return n?ot:{add:i}}}function Xn(n,e,i=380,s=!1){if(n.fixedDetail)return n.residentTarget;const{x:a,y:o,z:u,level:c}=n,h=vn(c),f=Math.max(0,Math.abs(e[0]-(a+.5)*h)-.5*h),g=Math.max(0,Math.abs(e[1]-(o+.5)*h)-.5*h),m=Math.max(0,Math.abs(e[2]-(u+.5)*h)-.5*h),x=Math.sqrt(f*f+g*g+m*m);let b=n.residentTarget;for(;b>0&&x>i*Z(b);)b--;for(;b<n.authoredLevel;){const k=n.pressureLimit!=null&&b>=n.pressureLimit;if(k&&!s||x>=(k?120:240)*Z(b+1))break;b++}return b}function Un(n,{x:e,y:i,z:s,level:a}){let o=n.get(ge(e>>a,i>>a,s>>a))?.node;for(let u=1;u<=a&&o;u++){const c={x:e>>a-u,y:i>>a-u,z:s>>a-u,level:u};o=sn(o,c,c.x&1|(c.y&1)<<1|(c.z&1)<<2)}return o}function Bi(n,e,i,s){const a=(1<<s)-1,o=1<<s-1;let u=8192,c=1;for(const h of[n,e,i]){const f=h&a;f*8<=o&&(u|=u>>c),(a-f)*8<=o&&(u|=u<<c),c*=3}return u}function zi(n,e,{bounds:i,cmd:s}){const a=Rn.indexOf(e.coarse);if(a<0||e.owner!==s.owner||e.levels!==1<<e.level)return!1;const o=a%3,u=[e.x,e.y,e.z],c=e.pitch,h=(u[o]*8+(a<3?0:8))*c;if(a<3?i[o]<=h+c:i[o+3]>=h-c)return!1;const f=1<<Math.max(n.parents.length,e.parents.length),g=u.map(x=>Math.floor((x*8-1)/f)*f*c),m=u.map(x=>Math.ceil((x*8+9)/f)*f*c);return a<3?m[o]=h+c:g[o]=h-c,!De(s,g,m,s.radius+c/32)}function En(n,e,i){return n.coarse!==e.coarse||n.fine!==e.fine?!0:n.dependencies.length===e.dependencies.length&&n.dependencies.every((s,a)=>s===e.dependencies[a])?!1:!i||!zi(n,e,i)}function ji(n,e,i,s){const a=new Map;function o(k,B,_,W){const ne=ge(k,B,_,W);if(a.has(ne))return;const K=Un(i,{x:k,y:B,z:_,level:W});!K||K===pe||a.set(ne,{x:k,y:B,z:_,level:W,node:K})}for(const{x:k,y:B,z:_,level:W,residentTarget:ne}of n.values())for(let K=ne-1;K>=0;K--){const G=W-K;o(k>>G,B>>G,_>>G,K)}const u=(k,B,_,W)=>a.has(ge(k,B,_,W));function c(k,B,_,W,ne,K,G){const L=a.get(ge(W,ne,K,G)),{node:T}=L;if(!T||T===pe)return!1;for(let C=0;C<8;C++)if(!(W!==k&&(C&1)!==+(W<k)||ne!==B&&(C>>1&1)!==+(ne<B)||K!==_&&C>>2!==+(K<_))&&(T.children?T.children[C]:sn(T,yn(L,C),C)))return!0;return!1}const h=new Set,f=new Set;function g({x:k,y:B,z:_,level:W},ne){const K=ge(k,B,_,W);for(let G=-1;G<=1;G++)for(let L=-1;L<=1;L++)for(let T=-1;T<=1;T++)ne.add(K+T+65536*L+4294967296*G)}if(s){for(const[k,B]of a){const _=s.nodes.get(k);_?_.node!==B.node&&zt(_)!==zt(B)&&g(B,f):g(B,h)}for(const[k,B]of s.nodes)a.has(k)||g(B,h)}const m=new Map,x=new Map;function b({x:k,y:B,z:_,level:W},ne,K){if(!K&&!f.has(ne)&&s?.maskCache.has(ne)){const Q=s.maskCache.get(ne);return m.set(ne,Q),Q}let G=0,L=0;if(e==null){let Q=1;for(let X=_-1;X<=_+1;X++)for(let U=B-1;U<=B+1;U++)for(let J=k-1;J<=k+1;J++,Q<<=1)W&&!u(J>>1,U>>1,X>>1,W-1)?G|=Q:u(J,U,X,W)&&c(k,B,_,J,U,X,W)&&(L|=Q)}const T=[];if(G)for(let Q=1;Q<=W;Q++){const X=ge(k>>Q,B>>Q,_>>Q,W-Q);if(x.has(X)){T.push(x.get(X));continue}let U=0,J=1;for(let fe=-1;fe<=1;fe++)for(let Se=-1;Se<=1;Se++)for(let se=-1;se<=1;se++,J<<=1)u((k>>Q)+se,(B>>Q)+Se,(_>>Q)+fe,W-Q)||(U|=J);x.set(X,U),T.push(U)}for(;T.length;){const Q=(1<<T.length)-1;let X=8192;for(const[U,J]of[[k,1],[B,3],[_,9]])(U&Q)===0&&(X|=X>>J),(U&Q)===Q&&(X|=X<<J);if(T.at(-1)&X)break;T.pop()}const C=Z(W),we=Array(6).fill(2*C),N=[];for(let Q=1;Q<=T.length;Q++){const X=(1<<Q)-1;let U=8192;k&X?(k&X)===X&&(U|=U<<1):U|=U>>1,B&X?(B&X)===X&&(U|=U<<3):U|=U>>3,_&X?(_&X)===X&&(U|=U<<9):U|=U>>9,U&=T[Q-1],N.push(Q<4?U:T[Q-1]&Bi(k,B,_,Q));const J=(2<<Q)*C;for(let fe=0;fe<6;fe++)U&Rn[fe]&&(we[fe]=J)}const ve={coarse:G,fine:L,parents:T,dependencies:N,pads:we};return m.set(ne,ve),ve}return{masks:b,nodes:a,maskCache:m,ancestors:h}}function Vn(n,e){const i=n.delta,s=e.delta,a=n.from.map((B,_)=>B-e.from[_]),o=(B,_)=>B[0]*_[0]+B[1]*_[1]+B[2]*_[2],u=o(i,i),c=o(s,s),h=o(i,s),f=o(i,a),g=o(s,a),m=u*c-h*h,x=n.radius+e.radius+.5*Math.max(n.blend,e.blend),b=(B,_)=>(a[0]+B*i[0]-_*s[0])**2+(a[1]+B*i[1]-_*s[1])**2+(a[2]+B*i[2]-_*s[2])**2<=x*x,k=B=>Math.max(0,Math.min(1,B));if(m>0){const B=(h*g-c*f)/m,_=(u*g-h*f)/m;if(B>=0&&B<=1&&_>=0&&_<=1&&b(B,_))return!0}return b(0,k(g/(c||1)))||b(1,k((g+h)/(c||1)))||b(k(-f/(u||1)),0)||b(k((h-f)/(u||1)),1)}function Vt(n,e,i){return!n||n===e?e:e?n===pe||e===pe?pe:!n.children&&!e.children?ot:{children:Array.from({length:8},(a,o)=>{const u=yn(i,o);return Vt(sn(n,u,o),sn(e,u,o),u)})}:n}function Ft(n,e,i){return!n||!Re(i,e)?!1:n.add?Vn(n.add,i):!n.children||n.children.some((s,a)=>Ft(s,yn(e,a),i))}function Ot(n,e,i){if(n===e)return!0;if(!n||!e||n===pe||e===pe)return!1;if(!i)return Gn(n)===Gn(e);if(!n.children||!e.children)return!1;for(let s=0;s<8;s++)if(!Ot(n.children[s],e.children[s],i-1))return!1;return!0}function Si(n,e,i,s){const a=n.singleAdd;function o(){return n.requests===s.shared&&(n.requests=new Map(n.requests)),n.requests}if(e.coversFineStroke=!!(a&&a.level>e.level&&!a.complex&&Ct(a,e)),e.coversFineStroke&&(o().clear(),s.ok=!1),a&&e.carve&&(e.coversFineStroke||Tt(a,e)))return s.ok=!1,n.roots.clear(),o().clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const u=e.level,c=Z(u),h=i??0,f=i??Math.min(gn,u+1),g=On(e,vn(h),h,c,e.blend+.5*c);if(!g)return!1;for(const m of g){const x=n.roots.get(m.key)?.node,b=Et(x,m,e,f);s.ok&&!Ot(x,b,s.depth)&&(s.ok=!1),b?n.roots.set(m.key,{b:m,node:b}):n.roots.delete(m.key)}if(i==null&&u){const m=On(e,vn(u),u,c,e.blend+.5*c);if(!m)return!1;for(const x of m){if(!Re(e,x))continue;const b=n.requests.get(x.key);if(b?.residentTarget===u){e.fixedDetail&&!b.fixedDetail&&o().set(x.key,{...b,fixedDetail:!0});continue}if(s.ok){const k=Un(n.roots,x);if(!k||k===pe)continue;s.cut.nodes.has(ge(x.x>>1,x.y>>1,x.z>>1,u-1))||(s.ok=!1)}o().set(x.key,{...x,authoredLevel:u,residentTarget:u,fixedDetail:e.fixedDetail,stamp:e.sequence})}}if(n.requests.size&&(!s.ok||u<s.depth)){const m=new Set(g.map(x=>x.key));for(const[x,b]of n.requests){if(!m.has(ge(b.x>>b.level,b.y>>b.level,b.z>>b.level)))continue;const k=Un(n.roots,b);(!k||k===pe||Dt(e,b))&&(s.ok=!1,o().delete(x))}}return n.levels|=1<<u,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function $n(n,e){const i=vn(n.level);return((n.x+.5)*i-e[0])**2+((n.y+.5)*i-e[1])**2+((n.z+.5)*i-e[2])**2}class Ai{clear(){this.domains=new Map,this.cuts=new WeakMap,this.reducible=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.pressure=!1,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[],this.leaves=[]}constructor(e,i){this.capacity=e,this.fixed=i==null?null:i+Qe,this.clear()}canReduce(e){if(!this.reducible.has(e)){let i=!1;for(const s of e.requests.values())if(!s.fixedDetail&&s.residentTarget){i=!0;break}this.reducible.set(e,i)}return this.reducible.get(e)}needsUpdate(e,i,s,a){for(const o of this.domains.values())if(!o.fixedOnly)for(const u of o.requests.values()){const c=Xn(u,e,i,a);if(c<u.residentTarget||s&&c>u.residentTarget)return!0}return!1}occupied(e,i){const{x:s,y:a,z:o,level:u}=e;if(this.fixed!=null){const h=this.fixed-u;for(const f of this.domains.values())if(!(f.singleAdd&&!Vn(f.singleAdd,i))){if(h<=0){if(f.roots.has(ge(s>>-h,a>>-h,o>>-h,this.fixed)))return!0}else for(const{b:g}of f.roots.values())if(g.x>>h===s&&g.y>>h===a&&g.z>>h===o)return!0}return!1}const c=this.rootOwners.get(ge(s>>u,a>>u,o>>u));if(c)for(const h of c){const f=this.domains.get(h);if(!(f.singleAdd&&!Vn(f.singleAdd,i))&&Un(f.roots,e))return!0}return!1}plan(e,i,s){const a=i?.pos??this.eye,o=i?.farPitch,u=this.rings.reduce((R,te)=>R+te,0),c=i?.softTarget&&(!e||e.fixedDetail)&&[...this.domains.values()].every(R=>R.fixedOnly),h=c?Math.floor(this.capacity*.9):i?.softTarget??1/0,f=c?Math.floor(this.capacity*.8):i?.lowTarget??h,g=u>(this.pressure?f:h),m=!g&&u<f&&i?.refine!==!1,x=m&&i?.refine===!0;if(!e){if(this.fixed!=null||!a||this.eye&&Math.abs(a[0]-this.eye[0])<24&&Math.abs(a[1]-this.eye[1])<24&&Math.abs(a[2]-this.eye[2])<24)return;const R=g&&(c||u>this.capacity||[...this.domains.values()].some(te=>this.canReduce(te)));if(!this.paged&&!R&&!this.needsUpdate(a,o,m,x)){this.eye=a;return}}const b=new Map(this.domains),k=new Set,B={ok:!1,depth:this.rings.findLastIndex(Boolean)};let _=this.nextOwner,W;if(e){for(const V of s??[])V.owner&&k.add(V.owner);const R=On(e,vn(0),0,Z(e.level),e.blend+.5*Z(e.level));if(!R)return null;if(this.fixed!=null)for(const V of b.keys())k.add(V);else for(const V of R)for(const q of this.rootOwners.get(V.key)??[]){if(k.has(q))continue;const A=b.get(q);(A.singleAdd?Vn(A.singleAdd,e):Ft(A.roots.get(V.key).node,V,e))&&k.add(q)}let te=k.size?Math.min(...k):_++;const de=V=>this.cuts.get(b.get(V))?.leaves.length??0;for(const V of k)de(V)>de(te)&&(te=V);const D=b.get(te);B.shared=k.size===1?D.requests:null;const O={owner:te,fixedOnly:!!(e.fixedDetail&&(!D||D.fixedOnly)),levels:D?.levels??0,roots:new Map(D?.roots),requests:B.shared??new Map(D?.requests),fresh:!D,singleAdd:k.size===1?D.singleAdd:null};for(const V of k){if(V===te)continue;const q=b.get(V);O.levels|=q.levels,O.fixedOnly&&=q.fixedOnly;for(const[A,{b:F,node:E}]of q.roots)O.roots.set(A,{b:F,node:Vt(O.roots.get(A)?.node,E,F)});for(const[A,F]of q.requests)(O.requests.get(A)?.residentTarget??-1)<F.residentTarget&&O.requests.set(A,F);b.delete(V)}if(e.sequence=this.sequence+1,e.owner=te,B.cut=this.cuts.get(D),B.ok=this.fixed==null&&k.size===1&&B.cut&&this.leaves.length<=this.capacity&&(D.levels&1<<e.level)!==0&&e.level>=31-Math.clz32(D.levels),!Si(O,e,this.fixed,B))return null;if(!e.complex&&!e.blend&&!e.carve&&O.levels===1<<e.level){const V=e.radius+Z(e.level)/32,q=[...e.from.map((A,F)=>Math.min(A,e.to[F])-V),...e.from.map((A,F)=>Math.max(A,e.to[F])+V)];O.bounds=q;for(const A of k){const F=this.domains.get(A).bounds;if(!F){O.bounds=null;break}k.size===1&&(W={bounds:F,cmd:e});for(let E=0;E<3;E++)q[E]=Math.min(q[E],F[E]),q[E+3]=Math.max(q[E+3],F[E+3])}}e.levels=O.levels,b.set(te,O)}let ne=!1,K=!1,G=i?.lodRequests??1/0,L=e&&i?.pos&&this.fixed==null?this.strokeView:null;const T=e&&i?.pos&&this.fixed==null&&(!L||a.some((R,te)=>Math.abs(R-L.eye[te])>=24)||e.to.some((R,te)=>Math.abs(R-L.to[te])>=24));if((T||e&&i?.softTarget&&this.fixed==null)&&(L={eye:a,to:e.to}),!e||T&&!i.softTarget)for(const[R,te]of b){let de;for(const[D,O]of te.requests){let V=Xn(O,a,o,x);if(!(!e&&V>O.residentTarget&&!m)&&!(e&&(V>=O.residentTarget||O.stamp===e.sequence||Re(e,O)||(V=Math.max(V,Xn(O,e.to)),V>=O.residentTarget)))&&V!==O.residentTarget){if(!e&&Number.isFinite(G)){if(!G){K=!0;break}G--}!e&&V<O.residentTarget-2&&(V=O.residentTarget-2,K=!0),ne=!0,de??=new Map(te.requests),de.set(D,{...O,residentTarget:V})}}de&&b.set(R,{...te,requests:de})}if(B.ok&&!ne){const R=B.cut,te=[],de=Z(e.level);if(!R.runs){R.runs=[];for(let q=0;q<R.leaves.length;q+=32){const A=[1/0,1/0,1/0],F=[-1/0,-1/0,-1/0],E=Math.min(q+32,R.leaves.length);for(let ee=q;ee<E;ee++){const le=R.leaves[ee],he=8*le.pitch,me=[le.x,le.y,le.z];for(let ue=0;ue<3;ue++)A[ue]=Math.min(A[ue],me[ue]*he-le.pads[ue]),F[ue]=Math.max(F[ue],(me[ue]+1)*he+le.pads[ue+3])}R.runs.push({lo:A,hi:F,i:q,end:E})}}const D=e.radius+e.blend+3*de,O=e.from.map((q,A)=>Math.min(q,e.to[A])-D),V=e.from.map((q,A)=>Math.max(q,e.to[A])+D);for(const{lo:q,hi:A,i:F,end:E}of R.runs)if(!(A[0]<O[0]||A[1]<O[1]||A[2]<O[2]||q[0]>V[0]||q[1]>V[1]||q[2]>V[2]))for(let ee=F;ee<E;ee++){const le=R.leaves[ee];Re(e,le,de,le.pads)&&te.push(le)}return this.cuts.set(b.get(e.owner),R),{domains:b,joined:k,edited:e.owner,nextOwner:_,sequence:e.sequence,leaves:this.leaves,changed:te,local:!0,strokeView:L,eye:null,rings:this.rings,interior:this.interior,coarsened:this.coarsened,paged:this.paged}}const C=[...b.values()],we=e?.to??a;let N,ve,Q,X=0,U=0;const J=this.capacity,fe=e&&i?.activeBudget,Se=e&&i?.activeBudget!=null,se=g&&(!e||fe);let Y,Ge=se?Math.min(f,J):J;for(let R=0;;R++){let de=function(q){if(!te.has(q)){const A=C[q],F=new Map(A.requests);te.set(q,F),C[q]={...A,requests:F},b.set(A.owner,C[q])}return te.get(q)};N=[],ve=0;for(const{owner:q,levels:A,requests:F,roots:E}of C){const ee=b.get(q),le=(!R||q!==e?.owner)&&this.cuts.get(ee);if(le){ve+=le.interior;for(const ae of le.leaves)N.push(ae);continue}const he=ee===this.domains.get(q);he&&(Q??=new Map(this.leaves.map(ae=>[ae.key,ae])));const me=N.length,ue=ve,{masks:Ae,nodes:Ye,maskCache:qe,ancestors:Sn}=ji(F,this.fixed,E,this.cuts.get(this.domains.get(q))),Je=(ae,Le,on=!1)=>{if(!Le)return;const{x:Ke,y:xn,z:An,level:an}=ae,_e=ge(Ke,xn,An,an);if(on||=Sn.has(_e),Ye.has(_e))for(let Be=0;Be<8;Be++){const ke=yn(ae,Be);Je(ke,sn(Le,ke,Be),on)}else if(Le===pe)ve++;else{Le.children&&(ve+=Gn(Le));const Be=he&&Q.get(q+"/"+_e);if(Be){N.push(Be.changed?{...Be,changed:!1}:Be);return}const ke=Ae(ae,_e,on);let Ce=ke.leaf;(!Ce||Ce.levels!==A)&&(Ce={...ae,key:q+"/"+_e,pitch:Z(an),owner:q,levels:A,coarse:ke.coarse,fine:ke.fine,parents:ke.parents,dependencies:ke.dependencies,pads:ke.pads,changed:!1},ke.leaf=Ce),N.push(e&&q===e.owner&&Re(e,ae,Z(e.level),ke.pads)?{...Ce,changed:!0}:Ce)}};for(const{b:ae,node:Le}of E.values())Je(ae,Le);N.length<=J&&this.cuts.set(ee,{nodes:Ye,maskCache:qe,interior:ve-ue,leaves:N.slice(me).map(ae=>ae.changed?{...ae,changed:!1}:ae)})}if(this.fixed!=null){if(N.length>this.capacity)return null;break}if(fe&&R){let q=0;for(const A of N){if(A.changed)continue;const F=Y.get(A.key);(!F||En(F,A,W))&&q++}if(q>fe)return Y.size>J?null:this.plan(e,{...i,activeBudget:0},s)}if(!e&&m&&N.length>h){this.eye=a;return}if(N.length<=Ge)break;if(Se&&!fe)return null;if(fe&&!R&&(Y=new Map(N.map(q=>[q.key,q]))),se&&R&&N.length<=J){K=!0;break}if(R>=2&&N.length<=J)break;if(R===3){if(N.length>J)return null;break}se||(Ge=Math.floor(J*.8));const te=new Map,D=[];for(let q=0;q<C.length;q++)for(const A of C[q].requests.values()){if(A.fixedDetail&&!c&&N.length<=J||!A.residentTarget||e&&(A.stamp===e.sequence||Re(e,A)))continue;let F=$n(A,we);if(se&&N.length<=J){if(e?F=Math.min(F,$n(A,a)):this.strokeView&&(F=Math.min(F,$n(A,this.strokeView.to))),F<24**2)continue;F/=Z(A.residentTarget)**2}D.push({index:q,b:A,dist:F})}if(!D.length){if(N.length<=J)break;return null}if(fe){const q=D.reduce((E,ee)=>E.dist>=ee.dist?E:ee),A=E=>{const ee=E.level-E.residentTarget+1;return ge(E.x>>ee,E.y>>ee,E.z>>ee,E.residentTarget-1)},F=A(q.b);for(const{index:E,b:ee}of D)E!==q.index||A(ee)!==F||(de(E).set(ee.key,{...ee,residentTarget:ee.residentTarget-1,pressureLimit:ee.residentTarget-1}),X++);continue}D.sort((q,A)=>A.dist-q.dist);const O=Math.max(Math.ceil(D.length/4),Math.ceil((N.length-Ge)*1.5)),V=se&&N.length<=J?Math.min(D.length,i.lodRequests??1/0,256,Math.max(8,2*(N.length-Ge))):R===2?D.length:Math.min(D.length,O);for(let q=0;q<V;q++){const{index:A,b:F}=D[q],E=R===2?0:F.residentTarget-1;de(A).set(F.key,{...F,residentTarget:E,pressureLimit:E})}X+=V}const rn=Array(gn+1).fill(0);for(const R of N)rn[R.level]++;return{domains:b,joined:k,air:W,edited:e?.owner,nextOwner:_,sequence:e?.sequence??this.sequence,leaves:N,strokeView:e?L:this.strokeView,local:e&&!X&&!ne&&k.size<=1,eye:K||e?null:a,pressure:N.length>(g?f:h),rings:rn,interior:ve,coarsened:this.coarsened+X,paged:U}}commit({leaves:e,joined:i,air:s,edited:a,local:o,changed:u,...c}){if(a&&!u&&this.fixed==null){for(const h of i)for(const f of this.domains.get(h).roots.keys()){const g=this.rootOwners.get(f);g.delete(h),g.size||this.rootOwners.delete(f)}for(const h of c.domains.get(a).roots.keys())this.rootOwners.has(h)||this.rootOwners.set(h,new Set),this.rootOwners.get(h).add(a)}this.leaves=e,Object.assign(this,c)}}const qi=`// Distances and positions are in base voxel units. Only coverage bits make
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

// Each indexed brick owns 128 packed index words and 128 material words.
fn paletteBase(id: u32) -> u32 {
  return arrayLength(&paintPool) - (id & 65535u) * 256u;
}

fn paletteIndex(id: u32, i: u32) -> u32 {
  return (paintPool[paletteBase(id) + i/4u] >> ((i%4u)*8u)) & 255u;
}

fn paintAt(word: u32, dense: u32, i: u32) -> u32 {
  if (dense == 0u) { return word; }
  if (dense >= 0x80000000u) {
    return paintPool[paletteBase(dense) + 128u + paletteIndex(dense,i)];
  }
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
`,_i=`struct Snapshot {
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

var<workgroup> indices: array<u32, 64>;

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
    if (info.y >= 0x80000000u) {
      if (lane < 16u) {
        let j = g.x * 16u + lane;
        let base = paletteBase(info.y);
        history[saved-1u].paint[j] = paintPool[base+j];
        history[saved-1u].paint[128u+j] = paintPool[base+128u+j];
      }
    } else if (info.y != 0u) {
      history[saved-1u].paint[i] = paintPool[(info.y-1u)*512u+i];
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
  let indexed = info.w >= 0x80000000u;
  if (cfg.carve != 7u && indexed) {
    var index = 0u;
    if (info.y >= 0x80000000u) { index = paletteIndex(info.y, i); }
    let last = (info.w >> 16u) & 127u;
    indices[lane] = select(index, last, color == info.z);
    // Each palette entry has a single writer, also its inline history
    // reader above. Existing colors remain immutable during the dispatch.
    if (info.y == 0u && i == 0u) { paintPool[paletteBase(info.w)+128u] = info.x; }
    if (info.y != info.w && lane < 16u && g.x*16u+lane == last) {
      paintPool[paletteBase(info.w)+128u+last] = info.z;
    }
  } else if (cfg.carve != 7u && info.w != 0u) {
    paintPool[(info.w-1u)*512u+i] = color;
  }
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
    if (indexed && cfg.carve != 7u) {
      paintPool[paletteBase(info.w)+index] = indices[j] | (indices[j+1u]<<8u) |
        (indices[j+2u]<<16u) | (indices[j+3u]<<24u);
    }
    if (cfg.carve == 7u) { filtered[slot*128u+index] = packed; }
    else { pool[slot].sdf[index] = packed; }
  }
  if (lane < 2u && cfg.carve != 7u) {
    var mask = 0u;
    for (var k = 0u; k < 32u; k++) { mask |= masks[lane * 32u + k] << k; }
    pool[slot].coverage[g.x * 2u + lane] = mask;
  }
}
`,Pi=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,ie=512,nn=32,Ii=10**3,Rt=16,Zn=Rt+2,it=304,st=224,Ne=24576,zn=768,Hn=256,Di=24,Li=32,Ci=new tt,jt=new Uint32Array([0,1,0,0,0]),We=new WeakMap,Oe=4,je=8,Ti=16,St=32,Ei=64,be=128,Vi=256,rt=2800,Fn=Me+tn;function At(n){return n.dense||(n.palette?(2147483648|n.colors-1<<16|n.palette)>>>0:0)}function et(n){return n>>>31?jn*tn-(n&65535)*(tn/2):(n-1)*tn}const Cn=n=>n>>>31?tn/2:tn,mn=[["params",zn*Hn,Ei|je],["table",fn*16,be|je],["pool",pn*Me,be|Oe|je],["jobs",Ne*32,be|je],["scratch",Math.max(nn*17**3*8,pn*512),be|Oe|je],["vertices",ie*it*Di,be|St|Oe|je],["appearance",ie*it*Li,be|St|Oe|je],["quads",ie*st*8,be],["draws",(12*ie+102)*8,be|Oe|je],["indices",ie*st*6*4,be|Ti|Oe],["merged",20,be|Vi|je|Oe],["cellIds",nn*Ii*4,be],["rings",ie*48,be|je],["history",rt*Fn,be|Oe|je],["paintPool",jn*tn,be|Oe|je,16]],Gt=new Set([5,6,7,8,9,10,12]),Fi=mn.reduce((n,[,e],i)=>n+(Gt.has(i)?e:0),0),Oi=mn.reduce((n,[,e])=>n+e,0),qt=mn[9][1]+mn[10][1],hn={reclaim:[0,8],resolve:[0,3,4,12],compact_glass:[0,3,6,7,8,9,10,14,15],brush:[0,1,2,3,13,4,16],resample:[0,1,2,3,4,8,12,16],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])hn[n+"_interior"]=hn[n+"_flat"]=hn[n];const nt=[2197,2926,3269,3485,3701,3917,4133,4349];function at(n){const e=n?.backend,i=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function Yi(n){return at(n)&&We.has(n.backend.device)}function Ut(n){return!!(n.createBindGroupLayout&&n.createPipelineLayout)}function Ht(n){const e=o=>n.createShaderModule({code:qi+`
`+o}),i=e(_i),s=e(`const vertexLimit = ${it}u;
const quadLimit = ${st}u;
`+Pi);function a(o){if(!Ut(n))return"auto";const u=hn[o].map(c=>({binding:c,visibility:4,buffer:c===0?{type:"uniform",hasDynamicOffset:!0,minBindingSize:Hn}:{type:[1,3,12].includes(c)?"read-only-storage":"storage"}}));return n.createPipelineLayout({bindGroupLayouts:[n.createBindGroupLayout({entries:u})]})}return Object.keys(hn).map(o=>({label:"Clay V2 "+o,layout:a(o),compute:{module:o==="brush"?i:s,entryPoint:o}}))}const Tn=new WeakMap;function Ji(n){if(!at(n))return Promise.resolve(!1);const{device:e}=n.backend;if(We.has(e))return Promise.resolve(!0);if(!Tn.has(e)){const i=Promise.resolve().then(async()=>{if(We.has(e))return!0;if(!e.createComputePipelineAsync)Nt(e);else{const s=await Promise.all(Ht(e).map(async a=>[a.compute.entryPoint,await e.createComputePipelineAsync(a)]));We.has(e)||We.set(e,Object.fromEntries(s))}return!0}).catch(()=>!1).finally(()=>Tn.delete(e));Tn.set(e,i)}return Tn.get(e)}function Nt(n){if(We.has(n))return We.get(n);const e=Object.fromEntries(Ht(n).map(i=>[i.compute.entryPoint,n.createComputePipeline(i)]));return We.set(n,e),e}function _t(n,e,i){const s=new Pt,a=new bt(new Float32Array(18),6),o=new bt(new Float32Array(24),8),u=new ci(new Uint32Array(3),1),c=new fi(new Uint32Array(5),1),h=[[a,5],[o,6],[u,9],[c,10]];for(const[g,m]of h)n.get(g).buffer=e[m];s.setAttribute("position",new cn(a,3,0)),s.setAttribute("normal",new cn(a,3,3)),s.setAttribute("color",new cn(o,3,0)),s.setAttribute("aRoughMetal",new cn(o,2,3)),s.setAttribute("aFlatness",new cn(o,2,5)),s.setIndex(u),s.setIndirect(c,0),s.boundingBox=new Ie,s.boundingSphere=new di,s.userData.hasFacetedVertices=!1;const f=new hi(s,i);return f.name="Clay V2 WebGPU surface",f.visible=f.frustumCulled=!1,f.raycast=()=>{},{mesh:f,release(){for(const[g]of h)n.get(g).buffer={destroy(){}};s.dispose();for(const[g]of h)n.delete?.(g)}}}function Ki({renderer:n,material:e,group:i,baseVoxelSize:s=.006,displayLevel:a,maxPages:o=1/0,maxPaintSlots:u=jn}={}){if(!Number.isSafeInteger(u)||u<0||u>jn)throw new RangeError("Invalid paint limit");if(o!==1/0&&(!Number.isSafeInteger(o)||o<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(s)||s<=0||a!=null&&(!Number.isInteger(a)||a<-Qe||a>gn-Qe))throw new RangeError("Invalid Clay V2 grid");const c=new Ai(ie,a),h=[],f=new Jn,g=new Jn,m=new ui,x=new tt,b=new Ie,k=new Ie,B=new Jn;let _=null,W=0,ne=0,K=0,G=null;m.name="Clay V2",i?.add(m);const L=new Mi,T=new Map,C=new Set,we=[],N=[],ve=new Set,Q=new Set;let X=!1;const U=new Uint32Array(zn*64),J=new Float32Array(U.buffer),fe=new Uint32Array(Ne*4),Se=new Int32Array(Ne*4),se=[],Y=[],Ge=[],rn=new tt,R=[],te=new Ie,de={},D={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,lastHashUploadBytes:0,totalHashUploadBytes:0,discardedLodBlocks:0,reusedLodBlocks:0,recycledBlocks:0,displayVoxelSize:s/2**(a??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let O,V,q,A,F=!1,E=0,ee=0,le=0,he=[],me=0,ue=null;function Ae(t){return D.lastRefusal=t,D.refusals++,de[t]=(de[t]??0)+1,!1}function Ye(){if(F||!e||!at(n))return!1;if(A)return O===n.backend.device;O=n.backend.device,V=yi(O);const t=V.getStats();if(t.liveBytes+t.retiredBytes+Oi>t.limitBytes)return!1;try{return q=Nt(O),ae()?(A=h[0],!0):!1}catch(r){for(const d of Y.splice(0))V.retire(d);return D.initializationError=r.message,!1}}let qe=!1;function Sn(t){if(t.glass)return;for(const v of[9,10]){const[p,w,z]=mn[v],P="Clay V2 glass"+p[0].toUpperCase()+p.slice(1)+t.suffix,M=V.allocate({label:P,size:w,usage:z});if(!M)throw new Error("Glass allocation refused");t.owned.push(M),t.buffers[v+5]=M}const r=t.buffers.slice();r[9]=r[14],r[10]=r[15],t.glass=_t(n.backend,r,e.getGlassVariant());const{mesh:d}=t.glass;d.geometry.setAttribute("aTranslucency",new cn(d.geometry.attributes.color.data,1,7)),d.geometry.boundingBox=t.mesh.geometry.boundingBox,d.geometry.boundingSphere=t.mesh.geometry.boundingSphere,d.geometry.userData=t.mesh.geometry.userData,mi(d),t.mesh.add(d)}function Je(t){if(!(qe===t||typeof e?.getGlassVariant!="function")){qe=t;for(const r of h)t&&Sn(r),r.glass&&(r.glass.mesh.visible=t)}}function ae(){const t=h.length,r=Y.slice(),d=[];try{for(const[p,[w,z,P,M=p]]of mn.entries()){if(t&&!Gt.has(p))continue;const l="Clay V2 "+w+(t?"/"+t:""),y=V.allocate({label:l,size:z,usage:P});if(!y)throw new Error("Allocation refused");d.push(y),r[M]=y}const v={..._t(n.backend,r,e),buffers:r,owned:d,suffix:t?"/"+t:"",groups:new Map,previous:[],ringInfo:new Uint32Array(ie*12)};return t||Y.push(...r),qe&&Sn(v),m.add(v.mesh),h.push(v),!0}catch(v){for(const p of d)V.retire(p);return D.initializationError=v.message,!1}}function Le(t){const{liveBytes:r,retiredBytes:d,limitBytes:v}=V.getStats(),p=t?h.filter(w=>!w.glass).length:0;return v-r-d-p*qt}function on(t,r,d,v){const p=qe||t?.op===0&&t.paint>>>30&&e.getGlassVariant,w=Math.floor(Le(p)/(Fi+(p?qt:0)));if(w<0)return null;c.capacity=ie*Math.min(o,h.length+w);const z=c.plan(t,r,d);if(z&&v&&!v(z))return!1;for(;z&&z.leaves.length>h.length*ie;)if(!ae())return c.capacity=h.length*ie,c.plan(t,r,d);return z}Ye();function Ke(t,r=0,d){const v=ee++*64;return U.set([t,L.slotLimit,r,d?.levels??0,d?.owner??0],v),J[v+5]=s,U[v+17]=+(a==null),d&&(J.set([d.brushRadius,d.strength,...d.from,d.blend,...d.delta],v+6),J[v+35]=127/32*Z(d.level),U[v+15]=d.paint,U.set([d.carve===2?2:d.op,d.shape,d.mask],v+16),J[v+19]=d.tube,J.set(d.rotation,v+20),J.set(d.scale,v+24),J.set(d.point,v+28),J.set(d.normal,v+32)),v*4}function xn({x:t,y:r,z:d,slot:v},p=!1,w=0){const z=v|w<<16,P=E++*4;Se[P]=t,Se[P+1]=r,Se[P+2]=d,Se[P+3]=p?~z:z}function An(t,r,d){const v=t.uniform??0,p=At(t),w=d.get(t);w&&(w.indexed?L.indexPaint(t,w.word):w.mixed?L.promote(t):t.uniform=w.word,d.delete(t));const z=At(t);fe.set([v,p,t.uniform??0,z],E*4),xn(t,r,Yt(t.slot,p,z))}function an(t){const r=t.page.retired??=new Uint32Array(16);r[t.slot>>5]|=1<<(t.slot&31),we.push(t.globalSlot)}function _e(t,r){if(c.commit(t),Ce=t.leaves,t.changed){for(const p of t.changed)C.add(T.get(p.key));return}if(_=null,r)for(const[p,w]of r){const z=T.get(p);z&&an(z),T.set(p,w)}const d=t.local;W++;for(const p of t.leaves){if(d&&p.owner!==t.edited)continue;const w=T.get(p.key);w&&(w.generation=W)}for(const p of T.values())d&&p.owner!==t.edited||p.generation===W||(T.delete(p.key),C.delete(p),an(p),D.recycledBlocks++);const v=A.mesh.geometry.boundingBox.makeEmpty();for(const p of t.leaves){let w=T.get(p.key);if(!w){const z=new Ie,P=we.pop()??ne++;w={...p,generation:W,globalSlot:P,page:h[Math.floor(P/ie)],slot:P%ie,box:z},T.set(p.key,w),C.add(w)}if(w.parents===p.parents&&!p.changed&&!C.has(w)&&w.levels===p.levels){v.union(w.box);continue}Be(w,p,t.air),v.union(w.box)}for(const{mesh:p}of h)p.geometry.boundingBox.copy(v),v.getBoundingSphere(p.geometry.boundingSphere),p.geometry.userData.hasFacetedVertices=A.mesh.geometry.userData.hasFacetedVertices;D.displayVoxelSize=Z(Math.max(0,t.rings.findLastIndex(p=>p)))*s}function Be(t,r,d){const{x:v,y:p,z:w,pitch:z,coarse:P,fine:M}=r,l=1<<r.parents.length,y=z*s;t.box.min.set(v*8-l,p*8-l,w*8-l).multiplyScalar(y),t.box.max.set(v*8+8+l,p*8+8+l,w*8+8+l).multiplyScalar(y),(r.changed||En(t,r,d))&&C.add(t),t.levels=r.levels,t.parents=r.parents,t.dependencies=r.dependencies,t.coarse=P,t.fine=M}function ke(t){const{coarse:r,fine:d,parents:v,level:p,levels:w,owner:z,page:{ringInfo:P}}=t,M=ie*4+t.slot*8;v.some((H,I)=>P[M+I]!==H>>>0)&&(P.set(v,M),t.page.parentLo=Math.min(t.page.parentLo??ie,t.slot),t.page.parentHi=Math.max(t.page.parentHi??0,t.slot+1));const l=p|v.length<<9,y=z<<8|w,S=4*t.slot;(P[S]!==r||P[S+1]!==d||P[S+2]!==l||P[S+3]!==y)&&(P.set([r,d,l,y],S),t.page.ringLo=Math.min(t.page.ringLo??ie,t.slot),t.page.ringHi=Math.max(t.page.ringHi??0,t.slot+1))}let Ce=[],Xe=0,oe=null;const xe=[],$e=[],Nn=Array.from({length:rt},(t,r)=>r);function lt(){const{domains:t,nextOwner:r,sequence:d,eye:v,rings:p,interior:w,coarsened:z,paged:P,pressure:M}=c;return{hasGlass:qe,domains:t,nextOwner:r,sequence:d,eye:v,rings:p,interior:w,coarsened:z,paged:P,pressure:M,leaves:Ce,bricks:Array.from(L.entries.values(),l=>({...l})),bounds:b.clone(),faceted:A.mesh.geometry.userData.hasFacetedVertices,pitch:D.authoredVoxelSize}}let qn=!1;function ut(){if(!qn||oe||$e.length||se.length)return;qn=!1;const t=xe[0]?.state.sequence??c.sequence,r=L.reclaim(t);r&&(D.reclaimedBricks=(D.reclaimedBricks??0)+r)}function Ze(t){qn=!0;for(const r of t.slots.values())Nn.push(r)}let ye=null;function Wt(t=18e3){if(!Number.isSafeInteger(t)||t<1||t>1e5)throw RangeError("event limit");ye={version:1,baseVoxelSize:s,displayLevel:a,limit:t,events:[],needsBaseline:!!(L.entries.size||Xe),truncated:!1}}function Qt(){const t=ye;return ye=null,t}function ln(t,r){if(ye.events.length===ye.limit){ye.truncated=!0;return}ye.events.push({type:t,time:performance.now(),...r})}function ct(){ye&&ln("begin"),Xe++}function ft(){return ye&&ln("end"),!Xe||--Xe||!oe?!1:(oe.overflow||xe.push(oe),oe=null,ut(),!0)}function dt(t){if(oe?.overflow)return!0;const r=new Set(t.flatMap(v=>v.bricks));let d=oe?.slots.size??0;for(const v of r)oe?.slots.has(v.slot)||d++;if(!oe){for(const v of $e.splice(0))Ze(v);xe.length>=32&&Ze(xe.shift()),oe={state:lt(),slots:new Map,paints:new Map}}if(d>rt){for(const v of xe.splice(0))Ze(v);return Ze(oe),oe.slots.clear(),oe.overflow=!0,!0}for(;Nn.length<d-oe.slots.size;)Ze(xe.shift());return!0}function Yt(t,r,d){if(d&&!oe.overflow){const w=oe.paints.get(t);w?w[1]=d:oe.paints.set(t,[r,d])}const v=ve.has(t);if(ve.add(t),oe.overflow||oe.slots.has(t))return 0;const p=Nn.pop();return oe.slots.set(t,p),v||Q.has(p)?(Q.add(p),p+1):(N.push(t,p,r),0)}function ht(t,r){if(Xe||!t.length)return!1;wn(),(se.length||C.size)&&mt(),ye&&ln(t===xe?"undo":"redo");const d=t.pop(),{bricks:v,bounds:p,faceted:w,pitch:z,hasGlass:P,...M}=d.state;d.state=lt();const l=O.createCommandEncoder();for(const[S,H]of d.slots){const I=S*Me,j=H*Fn;l.copyBufferToBuffer(Y[2],I,Y[4],0,Me),l.copyBufferToBuffer(Y[13],j,Y[2],I,Me),l.copyBufferToBuffer(Y[4],0,Y[13],j,Me);const $=d.paints.get(S);if($){const[re,ce]=$;ce&&l.copyBufferToBuffer(Y[16],et(ce),Y[4],0,Cn(ce)),re&&l.copyBufferToBuffer(Y[13],j+Me,Y[16],et(re),Cn(re)),ce&&l.copyBufferToBuffer(Y[4],0,Y[13],j+Me,Cn(ce)),$.reverse()}}O.queue.submit([l.finish()]),r.push(d),Je(P);const y=xe[0]?.state.sequence??M.sequence;L.restore(v.filter(S=>!(S.buriedAt<=y))),b.copy(p),D.authoredVoxelSize=z,A.mesh.geometry.userData.hasFacetedVertices=w,c.clear();for(const[S,H]of M.domains)for(const I of H.roots.keys())c.rootOwners.has(I)||c.rootOwners.set(I,new Set),c.rootOwners.get(I).add(S);_e(M);for(const S of T.values())C.add(S);if(!T.size){he=[];for(const S of h)S.previous=[],S.mesh.visible=!1,O.queue.writeBuffer(S.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function Jt(t){const r=!Xe;r&&ct();try{const d=Xt(t);if(ye&&!ye.truncated&&d){const v=t.color,p={...t,color:v?.isColor?v.clone().convertLinearToSRGB().toArray():v};p.quaternion?.isQuaternion&&(p.quaternion=p.quaternion.toArray()),ln("segment",{segment:JSON.parse(JSON.stringify(p))})}return d}finally{r&&ft()}}function Kt(t,r,d){for(let v=t.level-1;v>=0;--v){if(!(r&1<<v))continue;const p=t.level-v,w=1<<p;for(let z=t.z>>p;z<=Math.floor((t.z+1)/w);z++)for(let P=t.y>>p;P<=Math.floor((t.y+1)/w);P++)for(let M=t.x>>p;M<=Math.floor((t.x+1)/w);M++){const l=L.entries.get(ge(M,P,z,v));if(!l||l.buried||!d.has(l.owner))continue;const y=c.domains.get(l.owner)?.singleAdd;if(y&&!y.complex&&!y.blend&&y.level===v){const S=Z(t.level),H=[t.x*8*S,t.y*8*S,t.z*8*S];if(!De(y,H,H.map(I=>I+8*S),y.radius+4*S+1.8*Z(v)))continue}return!0}}return!1}function Xt(t){if(!Ye())return Ae("unavailable");const r=ki(t,s);if(!r)return Ae("invalid segment");if(r.fixedDetail=!!t.fixedDetail,r.carve&&!T.size)return!1;if(r.op>=3){if(r.op===3&&!r.mask)return!1;const l=new Map;for(const j of L.entries.values()){if(j.buried)continue;const{x:$,y:re,z:ce,level:Te,owner:ze}=j,Ee=8*Z(Te),He=[$*Ee,re*Ee,ce*Ee];if(!De(r,He,He.map(li=>li+Ee),r.radius))continue;const en=ze*8+Te;l.has(en)||l.set(en,{owner:ze,level:Te,bricks:[]}),l.get(en).bricks.push(j)}const y=[...l.values()],S=y.reduce((j,$)=>j+$.bricks.length,0);if(!S)return!1;if(E+S+2*T.size>Ne||ee+y.length+Math.ceil(T.size/nn)+Zn*h.length-1>zn)return Ae("command capacity");if(r.op===3&&(r.mask&r.paint)>>>30&&e.getGlassVariant&&Le(!0)<0)return Ae("display capacity");const H=L.planPaint(y,r,null,u);if(!H)return Ae("dense paint capacity");if(!dt(y))return!1;ue??=me;for(const{owner:j,level:$,bricks:re}of y){const ce=E;for(const ze of re)An(ze,!1,H);const Te=c.domains.get(j).levels&(2<<$)-1;se.push(["brush",Ke(ce,$,{...r,owner:j,levels:Te}),8,re.length])}if(r.op===7&&se.push(j=>{for(const{bricks:$}of y)for(const{slot:re}of $)j.copyBufferToBuffer(Y[4],re*512,Y[2],re*Me,512)}),r.op===3&&(r.mask&r.paint)>>>30&&Je(!0),r.op===3&&r.mask&3<<28&&(r.paint>>>28&3)===2)for(const j of h)j.mesh.geometry.userData.hasFacetedVertices=!0;if(r.op===4||r.op===6){const j=Z(r.level)*s*1.5;b.expandByScalar(j).intersect(A.mesh.geometry.boundingBox)}const I=new Map;for(const{owner:j,level:$}of y)I.set(j,Math.max(I.get(j)??0,Z($)));if(r.op!==3){const j=new Map(c.domains);for(const $ of I.keys()){const re=j.get($);(re.singleAdd||re.bounds)&&j.set($,{...re,singleAdd:null,bounds:null})}c.domains=j}pt(r,Math.max(...I.values())),Wn(j=>I.has(j.owner));for(const j of T.values()){const $=I.get(j.owner);if(!$)continue;const re=8*j.pitch,ce=(2<<j.parents.length)*j.pitch+$,Te=[j.x*re-ce,j.y*re-ce,j.z*re-ce];De(r,Te,Te.map(ze=>ze+re+2*ce),r.radius)&&C.add(j)}return!0}const d=L.plan(r,l=>c.occupied(l,r));if(d?.length===0)return!1;if(!d)return Ae("authored capacity");const v=c.coarsened,p=new Set;let w;const z=on(r,G,d[0]?.bricks,l=>{for(const y of d)y.level>r.level&&(y.bricks=y.bricks.filter(S=>l.joined.has(S.owner)?(Dt(r,S)&&p.add(S),!0):!1));return w=L.planPaint(d,r,p,u),w!==null});if(z===!1)return Ae("dense paint capacity");if(!z)return Ae("display capacity");if(z.joined.size>1){const l=new Map;for(const y of z.joined)for(const S of L.owners.get(y)??[]){if(S.buried||p.has(S))continue;const H=S.level,I=r.levels&~c.domains.get(S.owner).levels&(1<<H)-1;if(!I||!Kt(S,I,z.joined))continue;const j=H<<8|I;l.has(j)||l.set(j,{level:H,parents:I,bricks:[]}),l.get(j).bricks.push(S)}d.unshift(...[...l.values()].sort((y,S)=>y.level-S.level))}const P=z.leaves.length,M=d.reduce((l,y)=>l+y.bricks.length,0);if(E+M+2*P>Ne||ee+d.length+Math.ceil(P/nn)+Zn*h.length-1>zn)return Ae("command capacity");if(!M||!dt(d))return!1;if(z.joined.size>1){for(const l of z.joined)if(l!==r.owner){for(const y of L.owners.get(l)??[])L.setOwner(y,r.owner);L.owners.delete(l)}for(let l=4;l<ee*64;l+=64)z.joined.has(U[l])&&(U[l]=r.owner);le=0}ue??=me;for(const{level:l,bricks:y,parents:S}of d){if(!y.length)continue;const H=E;for(const j of y){const $=j.slot===void 0;$&&(L.insert(j),L.setOwner(j,r.owner)),j.buried=p.has(j),j.buriedAt=j.buried?r.sequence:void 0,An(j,$||j.buried,w)}const I=S?{...r,carve:2,levels:S}:r;se.push(["brush",Ke(H,l,I),8,y.length])}if(r.op===0&&r.paint>>>30&&Je(!0),D.authoredVoxelSize=Z(r.level)*s,(r.paint>>>28&3)===2&&(A.mesh.geometry.userData.hasFacetedVertices=!0),Wn(l=>z.joined.has(l.owner)&&(z.joined.size>1||Re(r,l,Z(r.level),l.pads)),P),_e(z),pt(r,Z(r.level)),G?.activeBudget&&z.coarsened>v&&(G.activeBudget=0),r.carve&&!z.domains.get(r.owner).roots.size)for(const l of L.owners.get(r.owner)??[])l.buried=!0,l.buriedAt=r.sequence;return T.size?r.carve?b.intersect(A.mesh.geometry.boundingBox):(k.makeEmpty().expandByPoint(B.fromArray(r.from)).expandByPoint(B.fromArray(r.to)).expandByScalar(r.radius+1.5*Z(r.level)),k.min.multiplyScalar(s),k.max.multiplyScalar(s),b.union(k)):b.makeEmpty(),!0}const _n=8192;let Ve=_n,Pe=null;const Ue=24,$t=1700,Pn=2100;let Fe=new Map,In=null,bn=0;function Wn(t,r=0){if(!Pe&&!Fe.size)return;Pe&&(Fe=Pe.ready),Pe=null;const d=h.length*ie-r;for(const[v,p]of Fe)Fe.size<=d&&!t(p)||(Fe.delete(v),an(p),D.discardedLodBlocks++)}function wn(){Wn(()=>!0)}function Zt(t){const r=G.pos,d=bn>=10;if(!In||r.some((P,M)=>Math.abs(P-In[M])>3)?(In=r,bn=0):bn++,(t||T.size>Ue)&&(G.refine=bn>=10,!d&&G.refine&&(c.eye=null)),!Pe){const P=t||T.size>Pn,M=P?{...G,lodRequests:Ve}:G,l=on(null,M);if(!l){wn();return}if(2*l.leaves.length>Ne||Math.ceil(l.leaves.length/nn)+Zn*h.length-1>zn)return;if(!P&&l.leaves.length<=Pn)return wn(),_e(l);const y=new Map,S=l.leaves.filter(H=>{const I=T.get(H.key);if(I&&!En(I,H))return!1;const j=Fe.get(H.key);return!j||j.levels!==H.levels||En(j,H)?!0:(Fe.delete(H.key),y.set(H.key,j),!1)});if(wn(),D.reusedLodBlocks+=y.size,S.length<=Ue)return Ve=Math.min(_n,Ve*2),_e(l,y);for(;S.length+y.size-Ue>h.length*ie-T.size&&h.length*ie<c.capacity&&ae(););if(S.length+y.size-Ue>h.length*ie-T.size){if(Fe=y,Ve>1){Ve=Math.floor(Ve/2);return}return}Pe={plan:l,pending:S,ready:y}}const{plan:v,pending:p,ready:w}=Pe;if(p.length<=Ue)return Pe=null,Ve=Math.min(_n,Ve*2),_e(v,w);const z=Math.min(Ue,p.length-Ue);for(let P=0;P<z;P++){const M=p.pop(),l=we.pop()??ne++,y={...M,globalSlot:l,page:h[Math.floor(l/ie)],slot:l%ie,box:new Ie};Be(y,M),w.set(M.key,y),C.add(y)}}function pt(t,r){const d=t.radius+t.blend+.5*r,v=new Ie().expandByPoint(B.fromArray(t.from)).expandByPoint(B.fromArray(t.to)).expandByScalar(d+2*r);R.push({cmd:t,box:v,radius:d,step:r})}function ei(t){const r=8*t.pitch,d=(2<<t.parents.length)*t.pitch;te.min.set(t.x*r-d,t.y*r-d,t.z*r-d),te.max.copy(te.min).addScalar(r+2*d);for(const{cmd:v,box:p,radius:w,step:z}of R){if(!p.intersectsBox(te))continue;const{min:P,max:M}=te,l=2*z,y=[P.x-l,P.y-l,P.z-l],S=[M.x+l,M.y+l,M.z+l];if(De(v,y,S,w))return!0}return!1}let Dn,Ln,gt,kn=0,Mn=1/0;const Qn=[];function ni(t,r){const d=ti(t,r);return!G||r||se.length||C.size||D.visibilityFallback==="stereo all-miss"||(Zt(t.isArrayCamera||t.cameras?.length>0),_)?d:vt(t,r)}function ti(t,r){m.updateWorldMatrix(!0,!0,!0),D.visibilityFallback=null;const d=t?.cameras?.[0]??t;x.equals(m.matrixWorld)?K&&K--:(wn(),x.copy(m.matrixWorld),K=12),G=null;const v=!K&&a==null;if(d?.matrixWorld&&v){t.cameras?.length||d.updateWorldMatrix?.(!0,!1),f.setFromMatrixPosition(d.matrixWorld);const p=t.cameras?.[1]?.matrixWorld;if(p&&f.lerp(g.setFromMatrixPosition(p),.5),m.worldToLocal(f).divideScalar(s),Number.isFinite(f.lengthSq())&&m.matrixWorld.determinant()!==0){G={pos:f.toArray(),softTarget:Pn,lowTarget:$t};const w=t.isArrayCamera||t.cameras?.length>0;w&&(G.activeBudget=Ue),w&&!r&&T.size<=Pn&&(G.farPitch=480)}}return vt(t,r)}function vt(t,r){const d=_??=[...T.values()];if(!t)return Dn=null,kn=0,d;const v=t.isArrayCamera||t.cameras?.length>0,p=v?t.cameras:[t];!v&&(K||a!=null)&&t.updateWorldMatrix?.(!0,!1);let w=0,z=d===Dn&&me<Mn;function P(l,y=0){z&&!(Qn[w]===l||y&&Math.abs(Qn[w]-l)<=y)&&(z=!1),w++}function M(l){w=0;const y=l?S=>{Qn[w++]=S}:P;y(v),y(r),y(p?.length),y(v&&r&&R.length?me:0);for(const S of m.matrixWorld.elements)y(S);for(const S of p??[]){y(S?.coordinateSystem??t.coordinateSystem),y(S?.reversedDepth??t.reversedDepth);for(const H of[S?.projectionMatrix,S?.matrixWorldInverse,S?.matrixWorld])if(y(H?.isMatrix4),H?.isMatrix4)for(const I of H.elements)y(I,1e-6)}}return M(!1),z?(D.visibilityFallback=gt,Ln):(M(!0),Dn=d,Ln=ii(d,t,r,v,p),gt=D.visibilityFallback,Ln)}function ii(t,r,d,v,p){const w=kn;kn=0,Mn=1/0;function z(M){return D.visibilityFallback=M,t}if(!p?.length)return z("waiting for eyes");for(let M=0;M<p.length;M++){const l=p[M],y=l?.projectionMatrix,S=l?.matrixWorldInverse,H=l?.coordinateSystem??r.coordinateSystem??wt;if(!y?.isMatrix4||!S?.isMatrix4||y.equals(Ci)||H!==wt&&H!==pi)return z("invalid eye");rn.multiplyMatrices(y,S).multiply(m.matrixWorld);const I=rn.determinant();if(!Number.isFinite(I)||I===0)return z("invalid transform");const j=Ge[M]??=new gi;if(j.setFromProjectionMatrix(rn,H,l.reversedDepth??r.reversedDepth),j.planes.some($=>!Number.isFinite($.constant+$.normal.lengthSq())))return z("invalid frustum")}function P(M){for(let l=0;l<p.length;l++)if(Ge[l].intersectsBox(M.box))return!0;return!1}if(!d||!v){const M=t.filter(P);return v&&!M.length?z("stereo all-miss"):M}if(!t.some(P))return z("stereo all-miss");for(let M=0;M<p.length;M++)for(const l of Ge[M].planes)l.constant+=2*s;return kn=me,t.filter(M=>{if(P(M)||R.length&&ei(M))M.hideAt=1/0;else{if(M.visibleAt!==w||(M.hideAt=Math.min(M.hideAt,me+2),me>=M.hideAt))return!1;Mn=Math.min(Mn,M.hideAt)}return M.visibleAt=me,!0})}function Yn(t,r,d,v,p,{buffers:w,groups:z,suffix:P}=A){const M=q[r];let l=z.get(M);l||z.set(M,l=new Map);const y=Ut(O),S=y?0:d;l.has(S)||l.set(S,O.createBindGroup({label:"Clay V2 "+r+P,layout:M.getBindGroupLayout(0),entries:hn[r].map(H=>({binding:H,resource:H===0?{buffer:w[0],offset:S,size:Hn}:{buffer:w[H]}}))})),t.setPipeline(M),t.setBindGroup(0,l.get(S),y?[d]:void 0),t.dispatchWorkgroups(v,p,1)}function si(){if(!Ye())return!1;if(X)return!0;const t=O.createCommandEncoder(),r=new Uint32Array(128),d=new Float32Array(r.buffer);r.set([0,1,0,1,1]),d.set([s,32,1,64,64,64],5),r[15]=16746496,d[23]=1,d.set([1,1,1],24),d[35]=127/32*16,r.set([1,1],64),d[69]=s,r[81]=1;const v=O.queue;v.writeBuffer(Y[0],0,r),v.writeBuffer(Y[1],0,new Uint32Array([0,0,0,32769])),v.writeBuffer(Y[3],0,new Int32Array([0,0,0,-1,0,0,0,0])),v.writeBuffer(Y[3],Ne*16,new Uint32Array([0,0,r[15],0])),v.writeBuffer(Y[12],0,new Uint32Array([0,0,0,257])),v.writeBuffer(Y[10],0,new Uint32Array([0,1,0,0,0]));const p=t.beginComputePass();Yn(p,"brush",0,8,1);for(const[w,z]of[["resample_interior",27],["resolve",1],["dual_interior",12],["edges_interior",8],["compact",1]])Yn(p,w,Hn,z,1);p.end();for(const[w,z]of[[0,512],[1,16],[2,Me],[3,32],[8,8],[10,4],[12,16]])t.clearBuffer?.(Y[w],0,z);return O.queue.submit([t.finish()]),X=!0,!0}function mt(t,{strokeActive:r=!1}={}){if(me++,D.lastHashUploadBytes=0,!T.size&&!se.length||!Ye())return!1;const d=performance.now(),v=ni(t,r);if(R.length=0,ye&&!ye.truncated){const l=t?.cameras??(t?[t]:[]);ln("frame",{strokeActive:r,world:m.matrixWorld.toArray(),stereo:!!t?.cameras,eyes:l.map(y=>({world:y.matrixWorld.toArray(),projection:y.projectionMatrix?.toArray(),coordinateSystem:y.coordinateSystem,reversedDepth:y.reversedDepth})),brushJobs:E,meshJobs:C.size,blocks:T.size})}if(!se.length&&!C.size&&he.length===v.length&&(v===he||v.every((l,y)=>he[y]===l)))return he=v,!1;D.lastBrushBricks=E,D.lastDisplayBlocks=C.size;const p=O.queue,w=v===he;for(const l of h)l.shown=w?l.previous:[],(l.pending??=[]).length=0;const z=E;for(const l of C)ke(l),l.page.pending.push(l);if(C.clear(),!w)for(const l of v)l.page.shown.push(l);for(const l of h){if(l.retired){const I=Ke(0);U.set(l.retired,I/4+36),se.push(["reclaim",I,ie/64,1,l]),l.retired=null}const y=l.shown,S=w||y.length===l.previous.length&&y.every((I,j)=>I===l.previous[j]);if(!l.pending.length&&S)continue;const H=l.batches??=Array.from({length:Rt},()=>[]);for(const I of H)I.length=0;for(const I of l.pending){const j=I.parents.length,$=j&&I.parents.findIndex(Boolean)===j-1;H[I.coarse?($?8:1)+j:0].push(I)}if(l.ringHi){const I=l.ringLo*4;p.writeBuffer(l.buffers[12],I*4,l.ringInfo,I,l.ringHi*4-I),l.ringLo=ie,l.ringHi=0}if(l.parentHi){const I=ie*4+l.parentLo*8;p.writeBuffer(l.buffers[12],I*4,l.ringInfo,I,(l.parentHi-l.parentLo)*8),l.parentLo=ie,l.parentHi=0}for(const[I,j]of H.entries()){if(!j.length)continue;const $=I>8,re=$?"_flat":I?"":"_interior",ce=I-($?8:1),Te=I?$?2197+nt[ce]-nt[ce-1]:nt[ce]:1728;for(let ze=0;ze<j.length;ze+=nn){const Ee=Ke(E),He=Math.min(nn,j.length-ze);a==null&&$&&(U[Ee/4+17]=2);for(let en=ze;en<ze+He;en++)xn(j[en]);se.push(["resample"+re,Ee,Math.ceil(Te/64),He,l]),a==null&&se.push(["resolve",Ee,$?2:I?ce+1:1,He,l]),se.push(["dual"+re,Ee,I?16:12,He,l],["edges"+re,Ee,I?12:8,He,l])}}if(!(Pe&&S)){if(p.writeBuffer(l.buffers[10],0,jt),qe&&p.writeBuffer(l.buffers[15],0,jt),y.length){const I=Ke(E);for(const j of y)xn(j);se.push([qe?"compact_glass":"compact",I,y.length,1,l])}l.previous=y,l.mesh.visible=y.length>0,l.glass&&(l.glass.mesh.visible=qe)}}le!==L.revision&&(D.lastHashUploadBytes=L.uploadHash(p,Y[1]),D.totalHashUploadBytes+=D.lastHashUploadBytes,le=L.revision),ee&&p.writeBuffer(Y[0],0,U,0,ee*64),z&&p.writeBuffer(Y[3],Ne*16,fe,0,z*4),E&&p.writeBuffer(Y[3],0,Se,0,E*4);const P=O.createCommandEncoder();if(P.copyBufferToBuffer)for(let l=0;l<N.length;l+=3){P.copyBufferToBuffer(Y[2],N[l]*Me,Y[13],N[l+1]*Fn,Me);const y=N[l+2];y&&P.copyBufferToBuffer(Y[16],et(y),Y[13],N[l+1]*Fn+Me,Cn(y))}let M;for(const l of se)if(typeof l=="function"){if(!P.copyBufferToBuffer)continue;M?.end(),M=null,l(P)}else M??=P.beginComputePass(),Yn(M,...l);return M?.end(),p.submit([P.finish()]),X=!0,ue!==null&&(D.triggerToSubmitFrames=me-ue),ue=null,he=v,ve.clear(),Q.clear(),E=ee=N.length=se.length=0,ut(),D.lastComputeCpuMs=performance.now()-d,!0}function yt(){G=null,Dn=Ln=null,R.length=kn=0,D.lastHashUploadBytes=0,Mn=1/0,K=0,x.identity(),ye&&ln("clear"),Je(!1);for(const t of[...xe,...$e])Ze(t);oe&&Ze(oe),oe=null,Ce=[],xe.length=$e.length=Xe=0,b.makeEmpty(),qn=!1,L.clear(),_=null,T.clear(),Pe=In=null,Fe=new Map,ne=bn=0,Ve=_n,we.length=0,c.clear(),C.clear(),ve.clear(),Q.clear(),le=E=ee=N.length=se.length=0,ue=null,he=[],D.visibilityFallback=null;for(const t of h){t.retired=new Uint32Array(16).fill(4294967295),t.previous=t.shown=[],t.pending=[];const{mesh:r}=t;r.visible=!1,r.geometry.boundingBox.makeEmpty(),r.geometry.boundingSphere.makeEmpty(),r.geometry.userData.hasFacetedVertices=!1}}function ri(){if(F||(F=!0,yt(),m.removeFromParent(),!A))return;const t=O.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const r of h.splice(0)){r.mesh.removeFromParent(),r.glass&&t.then(r.glass.release,r.glass.release),t.then(r.release,r.release);for(const d of r.owned)V.retire(d,t);r.groups.clear()}Y.length=0,A=null}function oi(t){t.lastComputeCpuMs=D.lastComputeCpuMs,t.displayBlocks=T.size,t.visibleBlocks=he.length,t.activeBricks=L.entries.size,t.densePaintBricks=L.paintLimit-L.freePaint.length,t.indexedPaintBricks=L.indexedCount,t.lastHashUploadBytes=D.lastHashUploadBytes,t.refusals=D.refusals}function xt(){const t=V?.getStats(),r=s*Z(Math.max(0,L.levels.findLastIndex(v=>v))),d=s*Z(Math.max(0,L.levels.findIndex(v=>v)));return{...D,refusalCounts:{...de},lastSubmittedBlocks:he.length,canUndo:!!xe.length,canRedo:!!$e.length,historyDepth:xe.length,hasGlass:qe,tableRevision:L.revision,displayPages:h.length,displayCapacity:h.length*ie,...L.getStats(),authoredCapacity:pn,densePaintBricks:L.paintLimit-L.freePaint.length,indexedPaintBricks:L.indexedCount,reservedPalettes:L.paletteLimit-L.freePalettes.length,densePaintCapacity:u-Math.ceil(L.paletteLimit/2),voxelSize:d,minVoxelSize:r,chunks:L.entries.size,meshChunks:T.size,triangles:T.size?null:0,meshBackend:"gpu",activeBricks:L.entries.size,displayBlocks:T.size,interiorBlocks:c.interior,coarsenedRequests:c.coarsened,pagedBlocks:c.paged,displayRings:c.rings.slice(),ringBias:0,pendingLodBlocks:Pe?.pending.length??0,lodSettling:c.eye===null||G?.refine===!1,pendingDisplayBlocks:C.size,visibleBlocks:he.length,gpuPeakBytes:t?.peakBytes??0,gpuLiveBytes:t?.liveBytes??0,gpuRetiredBytes:t?.retiredBytes??0,ready:!!A&&!F}}function ai(t=new Ie){return t.copy(b)}return{startRecording:Wt,stopRecording:Qt,beginStroke:ct,endStroke:ft,undo:()=>ht(xe,$e),redo:()=>ht($e,xe),applyStrokeSegment:Jt,warmupGpu:si,flushCompute:mt,getBounds:ai,getMeshGroup:()=>m,clear:yt,dispose:ri,samplePerf:oi,getStats:xt,getTelemetry:xt}}function Xi(n,e){const i=new Ie,s=new Pt;s.boundingBox=new Ie;const a={visible:!0,geometry:s},o=new Map,u=new Map([["v2",a]]);function c(f=new Ie){return vi(n,f),e.v2Engine?f.union(e.v2Engine.getBounds(i)):f}function h(){const f=n.getStats(),g=e.v2Engine?.getStats();if(!g)return f;const m={canUndo:g.canUndo,canRedo:g.canRedo};return g.meshChunks?{...f,...m,chunks:f.chunks+g.chunks,meshChunks:f.meshChunks+g.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:f.chunks?Math.max(f.voxelSize,g.voxelSize):g.voxelSize,minVoxelSize:f.chunks?Math.min(f.minVoxelSize,g.minVoxelSize):g.minVoxelSize}:{...f,...m}}return new Proxy(n,{set:(f,g,m)=>Reflect.set(f,g,m),get(f,g){if(g==="getStats")return h;if(g==="getBounds")return c;if((g==="meshBackend"||g==="chunkMeshes"||g==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(i).isEmpty())return g==="meshBackend"?"v2":g==="hasInstalledSurface"?!0:(f.meshBackend==="cpu"?s.boundingBox.copy(i):c(s.boundingBox),f.chunkMeshes.size?new Map(f.chunkMeshes).set("v2",a):u);const m=f[g];return typeof m!="function"?m:(o.has(m)||o.set(m,m.bind(f)),o.get(m))}})}export{Li as APPEARANCE_BYTES,Oi as ARENA_BYTES,Mi as AuthoredPool,kt as LIMIT_BYTES,ie as PAGE_BLOCKS,Fi as PAGE_BYTES,st as SLOT_QUADS,it as SLOT_VERTICES,xi as V2Allocator,Di as VERTEX_BYTES,Yi as areClayV2PipelinesReady,bi as brushLevel,Ki as createClayV2Engine,Xi as createV2LayerView,at as isWebGPUReady,Ji as prewarmClayV2Pipelines};
