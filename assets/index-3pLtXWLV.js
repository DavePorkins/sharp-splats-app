import{G as On,e as Ke,g as fe,B as yn,V as Ye,W as pn,d_ as Rn,dt as Dn,a3 as gn,a as Nn,e4 as Vn,a4 as Ee,a1 as Wn,d as Gn}from"./OrbitControls-B3DnL_jJ.js";import{v as Un}from"./main-CwWbXAqE.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./mr-tracking-DhC0MoAi.js";import"./i18n-tpaz98V8.js";import"./user-view-BAnNTUqs.js";import"./phone-transfer-dzJq8fOl.js";const vn=224*1024*1024,Xe=new WeakMap;function Hn(e){return Xe.has(e)||Xe.set(e,new Yn(e)),Xe.get(e)}class Yn{#t=new Map;#e=0;#n=0;#i=0;constructor(n){this.device=n}allocate(n){const{size:i}=n,t=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||t>vn)return null;let r;try{r=this.device.createBuffer(n)}catch{return null}return r?(this.#t.set(r,i),this.#e+=i,this.#i=Math.max(t,this.#i),r):null}retire(n,i){const t=this.#t.get(n);if(!t)return;this.#t.delete(n),this.#e-=t,this.#n+=t;const r=()=>{n.destroy(),this.#n-=t};if(!i)r();else return i.then(r,r)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:vn}}}const Me=8192,ne=656*4,De=Me*2,Be=4,ze=7,en=127/32,D=e=>16/(1<<e);function Xn(e,n,i=0){const t=e>=48*n?-4:e>=24*n?-3:e>=12*n?-2:e>=6*n?-1:3;return Math.max(-Be,Math.min(i,t)||0)}function de(e,n,i,t=0){return e+32768+65536*(n+32768+65536*(i+32768+65536*t))}const Te=e=>Math.max(0,Math.min(1,e)),ke=e=>e?.x!==void 0?[e.x,e.y,e.z]:[e?.[0],e?.[1],e?.[2]];function Kn(e){const n=e.color??[123,196,247],i=typeof n=="number"?[n>>16&255,n>>8&255,n&255]:n.isColor?n.clone().convertLinearToSRGB().toArray():n,t=Math.max(i[0],i[1],i[2])<=1&&typeof n!="number"?255:1,r=a=>Math.round(Te(i[a]*t/255)*255);return(r(0)|r(1)<<8|r(2)<<16|Math.round(3*Te(e.roughness??.65))<<24|Math.round(3*Te(e.metallic??0))<<26|(e.flatness==null?0:e.flatness?2:1)<<28|(e.glass?1<<30:0)|2147483648)>>>0}function Qn(e,n){if(!e)return null;const i=ke(e.from??e.to).map(w=>w/n),t=ke(e.to??e.from).map(w=>w/n),r=e.radius/n,a=e.detailLevel??0;if(!Number.isInteger(a)||a<-Be||a>3)return null;const s=Be+Xn(e.radius,n,a),c=Te(e.strength??1),m=Te(e.blend??0)*r;if(![...i,...t,r,c,m].every(Number.isFinite)||!(r>0&&c>0)||!Number.isInteger(s)||s<0||s>ze)return null;const f=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(e.op==="rebrush"?"paint":e.op??"add"),o=["sphere","cube","cylinder","cone","torus"].indexOf(e.shape??"sphere"),b=ke(e.shapeScale??[1,1,1]),j=e.torusTubeRatio??.35,A=e.quaternion??[0,0,0,1],C=[...ke(A),A.w??A[3]],S=Math.hypot(...C),h=ke(e.plane?.point??(f===6?null:[0,0,0])).map(w=>w/n),q=ke(e.plane?.normal??(f===6?null:[0,1,0])),x=Math.hypot(...q);if(f<0||f===2||o<0||!b.every(w=>Number.isFinite(w)&&w>0)||!Number.isFinite(j)||j<=.05||j>.95||![S,x,...h].every(Number.isFinite)||!S||!x)return null;const I=e.channels??{},E=["color","roughness","metallic","flatness","glass"].reduce((w,L,W)=>I[L]??W!==4?w|[16777215,3<<24,3<<26,3<<28,1<<30][W]:w,0),T=r*Math.max(1,...b)*(o===1?Math.sqrt(3):o===2||o===3?Math.SQRT2:1),B=t.map((w,L)=>w-i[L]);return e.color!=null&&typeof e.color!="number"&&!e.color.isColor&&!(e.color.length>=3&&[e.color[0],e.color[1],e.color[2]].every(Number.isFinite))?null:{op:f,shape:o,scale:b,tube:j,mask:E,point:h,normal:q.map(w=>w/x),rotation:C.map(w=>w/S),complex:o!==0||b.some(w=>w!==1),from:i,to:t,delta:B,radius:T,brushRadius:r,level:s,strength:c,blend:m,carve:e.op==="carve",paint:Kn(e)}}function je({from:e,delta:n},i,t,r){const a=[0,1];for(let s=0;s<3;s++){if(!n[s])continue;const c=(i[s]-e[s])/n[s],m=(t[s]-e[s])/n[s];c>0&&c<1&&a.push(c),m>0&&m<1&&a.push(m)}a.length>2&&a.sort((s,c)=>s-c);for(let s=1;s<a.length;s++){const c=(a[s-1]+a[s])/2;let m=0,f=0,o=0;for(let j=0;j<3;j++){const A=e[j]+c*n[j];if(A>=i[j]&&A<=t[j])continue;const C=e[j]-(A<i[j]?i[j]:t[j]);m+=n[j]**2,f+=n[j]*C,o+=C*C}const b=m?Math.max(a[s-1],Math.min(a[s],-f/m)):0;if((m*b+2*f)*b+o<=r*r)return!0}return!1}function Ne(e,n,i,t=0,r=0){const a=e.radius+r,s=[],c=[];let m=1;for(let o=0;o<3;o++)if(s[o]=Math.floor((Math.min(e.from[o],e.to[o])-a-t)/n),c[o]=Math.floor((Math.max(e.from[o],e.to[o])+a+t)/n),m*=c[o]-s[o]+1,s[o]<-32768||c[o]>32767||m>Me*8)return null;const f=[];for(let o=s[2];o<=c[2];o++)for(let b=s[1];b<=c[1];b++)for(let j=s[0];j<=c[0];j++){const A=[j*n-t,b*n-t,o*n-t],C=[A[0]+n+2*t,A[1]+n+2*t,A[2]+n+2*t];je(e,A,C,a)&&f.push({x:j,y:b,z:o,level:i,key:de(j,b,o,i)})}return f}class $n{table=new Int32Array(De*4);entries=new Map;levels=new Uint32Array(ze+1);revision=0;dirtyMin=this.table.length;dirtyMax=0;markHash(n){this.dirtyMin=Math.min(this.dirtyMin,n),this.dirtyMax=Math.max(this.dirtyMax,n+4)}free=[];restore(n){this.clear();const i=new Set;for(const t of n){i.add(t.slot);const r={...t};this.insert(r),this.setOwner(r,t.owner)}for(let t=Me-1;t>=0;t--)i.has(t)||this.free.push(t)}clear(){this.revision++,this.free.length=0,this.entries.clear(),this.table.fill(0),this.dirtyMin=0,this.dirtyMax=this.table.length,this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(n){const i=[];let t=0;for(let r=ze;r>=n.level;r--){if(r>n.level&&!this.levels[r])continue;const a=8*D(r),s=en*D(n.level)+n.blend,c=n.delta.reduce((o,b)=>o*(1+(Math.abs(b)+2*(n.radius+s))/a),1);let m;if(r>n.level&&c>this.entries.size){m=[];for(const o of this.entries.values()){if(o.level!==r)continue;const b=[o.x*a,o.y*a,o.z*a];je(n,b,b.map(j=>j+a),n.radius+s)&&m.push(o)}}else if(m=Ne(n,a,r,0,s),!m)return null;const f=[];for(const o of m){const b=this.entries.get(o.key);b?f.push(b):r===n.level&&(f.push(o),t++)}f.length&&i.push({level:r,bricks:f})}return this.entries.size+t<=Me?i:null}insert(n){const{x:i,y:t,z:r,level:a}=n;n.slot??=this.free.pop()??this.entries.size,this.revision++,this.entries.set(n.key,n),this.levels[a]++;let s=(Math.imul(i,73856093)^Math.imul(t,19349663)^Math.imul(r,83492791)^Math.imul(a,2654435761))&De-1;for(;this.table[s*4+3];)s=s+1&De-1;n.hash=s*4,this.markHash(n.hash),this.table.set([i,t,r,a<<28|n.slot+1],n.hash)}setOwner(n,i){this.revision++,n.owner=i,this.markHash(n.hash),this.table[n.hash+3]=n.level<<28|i<<14|n.slot+1}}const Z=Object.freeze({solid:!0}),xn=Object.freeze({}),be=e=>8*D(e),Fe=(e,n)=>({x:e.x*2+(n&1),y:e.y*2+(n>>1&1),z:e.z*2+(n>>2),level:e.level+1});function Se(e,n,i=0){const t=D(e.level),r=be(n.level),a=i+(e.carve||e.blend?t:t/32),s=[n.x*r-a,n.y*r-a,n.z*r-a];return je(e,s,s.map(c=>c+r+2*a),e.radius+.5*e.blend+(e.blend||e.carve?.5*t:0))}function wn(e,n){if(e.complex)return!1;const i=D(e.level),t=be(n.level),r=((1-e.strength)*en*i+i/32)/e.strength,a=Math.max(0,e.radius-r),s=e.strength===1&&!e.carve?Math.sqrt(Math.max(0,a*a-.75*i*i)):a-Math.sqrt(3)*i;if(s<=t/2)return!1;const[c,m,f]=e.delta,o=c*c+m*m+f*f||1;for(let b=0;b<8;b++){const j=(n.x+(b&1))*t-e.from[0],A=(n.y+(b>>1&1))*t-e.from[1],C=(n.z+(b>>2))*t-e.from[2],S=Math.max(0,Math.min(1,(j*c+A*m+C*f)/o));if((j-S*c)**2+(A-S*m)**2+(C-S*f)**2>=s*s)return!1}return!0}function qe(e,n,i){if(e?.children)return e.children[i];if(!e?.add)return e;if(Se(e.add,n))return wn(e.add,n)?Z:e}function kn(e,n){if(n.complex||!n.carve||n.strength!==1||e.level!==n.level)return!1;const i=n.radius-e.radius-(e.blend?.5*D(e.level):0);return i<0?!1:e.from.every((t,r)=>t===n.from[r]&&e.to[r]===n.to[r])?!0:i>.001&&je(n,e.from,e.from,i-.001)&&je(n,e.to,e.to,i-.001)}function Mn(e,n,i,t){if(!e&&i.carve||e===Z&&!i.carve||!Se(i,n))return e;if(wn(i,n))return i.carve?void 0:Z;const r=e?.add;if(!(r&&kn(r,i))){if(n.level<t||e?.children){const a=[];for(let s=0;s<8;s++){const c=Fe(n,s);a.push(Mn(qe(e,c,s),c,i,t))}return a.every(s=>!s)?void 0:a.every(s=>s===Z)?Z:{children:a}}return e?xn:{add:i}}}function Jn(e,n){const{x:i,y:t,z:r,level:a}=e,s=be(a),c=(o,b)=>Math.max(0,Math.abs(n[o]-(b+.5)*s)-.5*s),m=Math.hypot(c(0,i),c(1,t),c(2,r));let f=e.residentTarget;for(;f>0&&m>800*D(f);)f--;for(;f<e.authoredLevel&&m<500*D(f+1);)f++;return f}function Qe(e,{x:n,y:i,z:t,level:r}){let a=e.get(de(n>>r,i>>r,t>>r))?.node;for(let s=1;s<=r&&a;s++){const c={x:n>>r-s,y:i>>r-s,z:t>>r-s,level:s};a=qe(a,c,c.x&1|(c.y&1)<<1|(c.z&1)<<2)}return a}function Zn(e,n,i,t){let r=0;const a=new Set;function s(A,C,S,h){const q=de(A,C,S,h);if(a.has(q))return;const x=Qe(i,{x:A,y:C,z:S,level:h});!x||x===Z||(a.add(q),r=Math.max(r,h+1))}for(const{x:A,y:C,z:S,level:h,residentTarget:q}of e.values())for(let x=q-1;x>=0;x--){const I=h-x;s(A>>I,C>>I,S>>I,x)}const c=(A,C,S,h)=>a.has(de(A,C,S,h));function m(A,C,S,h,q,x,I){const E={x:h,y:q,z:x,level:I},T=Qe(i,E);if(!T||T===Z)return!1;for(let B=0;B<8;B++){if(h!==A&&(B&1)!==+(h<A)||q!==C&&(B>>1&1)!==+(q<C)||x!==S&&B>>2!==+(x<S))continue;const w=Fe(E,B);if(qe(T,w,B))return!0}return!1}const f=t&&t.splits.size===a.size&&[...a].every(A=>t.splits.has(A)),o=new Map,b=new Map;function j({x:A,y:C,z:S,level:h}){const q=de(A,C,S,h);if(f&&h===r&&t.finest.has(q)){const B=t.finest.get(q);return o.set(q,B),B}let x=0,I=0;if(n==null){let B=1;for(let w=S-1;w<=S+1;w++)for(let L=C-1;L<=C+1;L++)for(let W=A-1;W<=A+1;W++,B<<=1)h&&!c(W>>1,L>>1,w>>1,h-1)?x|=B:c(W,L,w,h)&&m(A,C,S,W,L,w,h)&&(I|=B)}const E=[];if(x)for(let B=1;B<=h;B++){const w=de(A>>B,C>>B,S>>B,h-B);if(b.has(w)){E.push(b.get(w));continue}let L=0,W=1;for(let oe=-1;oe<=1;oe++)for(let R=-1;R<=1;R++)for(let G=-1;G<=1;G++,W<<=1)c((A>>B)+G,(C>>B)+R,(S>>B)+oe,h-B)||(L|=W);b.set(w,L),E.push(L)}for(;E.length;){const B=(1<<E.length)-1;let w=8192;for(const[L,W]of[[A,1],[C,3],[S,9]])(L&B)===0&&(w|=w>>W),(L&B)===B&&(w|=w<<W);if(E.at(-1)&w)break;E.pop()}const T={coarse:x,fine:I,parents:E};return h===r&&o.set(q,T),T}return{split:c,masks:j,splits:a,finest:o}}function mn(e){return e.complex||e.carve?e.radius:Math.max(0,e.radius-(1-e.strength)*en*D(e.level)/e.strength)}function Bn(e,n){const i=e.delta,t=n.delta,r=e.from.map((S,h)=>S-n.from[h]),a=(S,h)=>S[0]*h[0]+S[1]*h[1]+S[2]*h[2],s=a(i,i),c=a(t,t),m=a(i,t),f=a(i,r),o=a(t,r),b=s*c-m*m,j=mn(e)+mn(n)+.5*Math.max(e.blend,n.blend),A=(S,h)=>(r[0]+S*i[0]-h*t[0])**2+(r[1]+S*i[1]-h*t[1])**2+(r[2]+S*i[2]-h*t[2])**2<=j*j,C=S=>Math.max(0,Math.min(1,S));if(b>0){const S=(m*o-c*f)/b,h=(s*o-m*f)/b;if(S>=0&&S<=1&&h>=0&&h<=1&&A(S,h))return!0}return A(0,C(o/(c||1)))||A(1,C((o+m)/(c||1)))||A(C(-f/(s||1)),0)||A(C((m-f)/(s||1)),1)}function zn(e,n,i){return!e||e===n?n:n?e===Z||n===Z?Z:!e.children&&!n.children?xn:{children:Array.from({length:8},(r,a)=>{const s=Fe(i,a);return zn(qe(e,s,a),qe(n,s,a),s)})}:e}function jn(e,n,i){return!e||!Se(i,n)?!1:e.add?Bn(e.add,i):!e.children||e.children.some((t,r)=>jn(t,Fe(n,r),i))}function et(e,n,i){if(e.singleAdd&&kn(e.singleAdd,n))return e.roots.clear(),e.requests.clear(),e.singleAdd=null,e.levels|=1<<n.level,!0;const t=n.level,r=D(t),a=i??0,s=i??Math.min(ze,t+1),c=Ne(n,be(a),a,r,n.blend+.5*r);if(!c)return!1;for(const m of c){const f=Mn(e.roots.get(m.key)?.node,m,n,s);f?e.roots.set(m.key,{b:m,node:f}):e.roots.delete(m.key)}if(i==null&&t){const m=Ne(n,be(t),t,r,n.blend+.5*r);if(!m)return!1;for(const f of m)Se(n,f)&&e.requests.set(f.key,{...f,authoredLevel:t,residentTarget:t,stamp:n.sequence})}if(e.requests.size){const m=new Set(c.map(f=>f.key));for(const[f,o]of e.requests){if(!m.has(de(o.x>>o.level,o.y>>o.level,o.z>>o.level)))continue;const b=Qe(e.roots,o);(!b||b===Z)&&e.requests.delete(f)}}return e.levels|=1<<t,e.singleAdd=e.fresh&&!n.carve?n:null,e.fresh=!1,!0}function nt(e,n){const i=be(e.level);return((e.x+.5)*i-n[0])**2+((e.y+.5)*i-n[1])**2+((e.z+.5)*i-n[2])**2}class tt{clear(){this.domains=new Map,this.cuts=new WeakMap,this.rootOwners=new Map,this.eye=null,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[]}constructor(n,i){this.capacity=n,this.fixed=i==null?null:i+Be,this.clear()}plan(n,i,t){const r=i?.pos??this.eye,a=new Map(this.domains),s=new Set;let c=this.nextOwner;if(n){for(const E of t??[])E.owner&&s.add(E.owner);const h=Ne(n,be(0),0,D(n.level),n.blend+.5*D(n.level));if(!h)return null;if(this.fixed!=null)for(const E of a.keys())s.add(E);else for(const E of h)for(const T of this.rootOwners.get(E.key)??[]){if(s.has(T))continue;const B=a.get(T);(B.singleAdd?Bn(B.singleAdd,n):jn(B.roots.get(E.key).node,E,n))&&s.add(T)}const q=s.size?Math.min(...s):c++,x=a.get(q),I={owner:q,levels:x?.levels??0,roots:new Map(x?.roots),requests:new Map(x?.requests),blended:x?.blended??!1,fresh:!x,singleAdd:s.size===1?x.singleAdd:null};for(const E of s){if(E===q)continue;const T=a.get(E);I.levels|=T.levels,I.blended||=T.blended;for(const[B,{b:w,node:L}]of T.roots)I.roots.set(B,{b:w,node:zn(I.roots.get(B)?.node,L,w)});for(const[B,w]of T.requests)(I.requests.get(B)?.residentTarget??-1)<w.residentTarget&&I.requests.set(B,w);a.delete(E)}if(n.sequence=this.sequence+1,n.owner=q,!et(I,n,this.fixed))return null;I.blended||=!!(n.blend&&I.levels>>n.level+1),n.levels=I.levels,a.set(q,I)}else{if(this.fixed!=null||!r||this.eye&&r.every((q,x)=>Math.abs(q-this.eye[x])<8))return;let h=!1;for(const[q,x]of a){const I=new Map(x.requests);for(const[E,T]of I){const B=Jn(T,r);B!==T.residentTarget&&(I.set(E,{...T,residentTarget:B}),h=!0)}a.set(q,{...x,requests:I})}if(!h&&!this.paged){this.eye=r;return}}const m=[...a.values()],f=n?.to??r;let o,b,j=0,A=0;const C=this.capacity;for(;;){o=[],b=0;for(const{owner:x,levels:I,requests:E,roots:T}of m){const B=a.get(x),w=!j&&this.cuts.get(B);if(w){b+=w.interior;for(const P of w.leaves)o.push(P);continue}const L=o.length,W=b,{split:oe,masks:R,splits:G,finest:te}=Zn(E,this.fixed,T,this.cuts.get(this.domains.get(x))),Ae=(P,ie)=>{if(!ie)return;const{x:H,y:Q,z:he,level:re}=P;if(oe(H,Q,he,re))for(let $=0;$<8;$++){const J=Fe(P,$);Ae(J,qe(ie,J,$))}else if(ie===Z)b++;else{const $=D(re),J=R(P),ae=(2<<J.parents.length)*$;o.push({...P,key:x+"/"+de(H,Q,he,re),pitch:$,owner:x,levels:I,blended:B.blended,...J,changed:!!(n&&x===n.owner&&Se(n,P,ae+D(n.level)))})}};for(const{b:P,node:ie}of T.values())Ae(P,ie);!j&&o.length<=C&&this.cuts.set(B,{splits:G,finest:te,interior:b-W,leaves:o.slice(L).map(P=>P.changed?{...P,changed:!1}:P)})}if(this.fixed!=null){if(o.length>this.capacity)return null;break}if(o.length<=C)break;if(!j)for(const[x,I]of m.entries())m[x]={...I,requests:new Map(I.requests)},a.set(I.owner,m[x]);const h=[];for(const{requests:x}of m)for(const I of x.values())!I.residentTarget||n&&(I.stamp===n.sequence||Se(n,I))||h.push({requests:x,b:I,dist:nt(I,f)});if(!h.length)return null;h.sort((x,I)=>I.dist-x.dist);const q=Math.min(h.length,Math.max(Math.ceil(h.length/8),o.length-C));for(let x=0;x<q;x++){const{requests:I,b:E}=h[x];I.set(E.key,{...E,residentTarget:E.residentTarget-1})}j+=q}const S=Array(ze+1).fill(0);for(const h of o)S[h.level]++;return{domains:a,joined:s,edited:n?.owner,nextOwner:c,sequence:n?.sequence??this.sequence,leaves:o,eye:n&&!this.coarsened&&!j?null:r,rings:S,interior:b,coarsened:this.coarsened+j,paged:A}}commit({leaves:n,joined:i,edited:t,...r}){if(t&&this.fixed==null){for(const a of i)for(const s of this.domains.get(a).roots.keys()){const c=this.rootOwners.get(s);c.delete(a),c.size||this.rootOwners.delete(s)}for(const a of r.domains.get(t).roots.keys())this.rootOwners.has(a)||this.rootOwners.set(a,new Set),this.rootOwners.get(a).add(t)}Object.assign(this,r)}}const it=`// Distances and positions are in base voxel units. Only coverage bits make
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
    var weight = 0.0;
    var cached = vec3i(0x7fffffff);
    var slot = 0xffffffffu;
    for (var j = 0u; j < 8u; j++) {
      let corner = xyz(j, 2u);
      let factors = mix(vec3f(1) - fract(p), fract(p), vec3f(corner));
      let w = factors.x * factors.y * factors.z;
      if (w == 0.0) { continue; }
      let q = base + corner;
      let b = q >> vec3u(3);
      if (any(b != cached)) {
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
`,rt=`@group(0) @binding(14) var<storage, read_write> filtered: array<u32>;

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
  let job = jobs[cfg.first + g.y];
  let fresh = job.w < 0;
  let slot = select(u32(job.w), u32(~job.w), fresh);
  let i = g.x * 64u + lane;
  let scale = f32(1u << cfg.level) * 0.0625;
  let p = vec3f(job.xyz * 8 + xyz(i, 8u)) / scale;
  let v = p - cfg.start;
  let t = clamp(dot(v, cfg.delta) / max(dot(cfg.delta, cfg.delta), 1e-20), 0.0, 1.0);
  let d = brushDistance(v - cfg.delta * t);
  var covered = false;
  if (!fresh) {
    covered = (pool[slot].coverage[i / 32u] & (1u << (i % 32u))) != 0u;
  }
  var old: Sample;
  if (covered) {
    old = Sample(distanceAt(slot, i, scale), pool[slot].paint[i]);
  } else if (cfg.carve < 2u) {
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
  } else if (d <= 127.0 / (32.0 * scale) + cfg.blend) {
    let sign = select(1.0, -1.0, cfg.carve != 0u);
    let a = old.d * sign;
    let extent = 127.0 / (32.0 * scale);
    let saturated = a >= extent * 0.99;
    let fade = clamp((extent - a) / max(extent * 0.25, 1e-5), 0.0, 1.0);
    let k = select(cfg.blend * fade, 0.0, saturated);
    let h = max(k - abs(a - d), 0.0);
    let united = min(a, d) - h * h / max(4.0 * k, 1e-20);
    if (united < a) {
      // Recover the brush air distance continuously through the last
      // quarter of a finer band to avoid a second surface at saturation.
      let local = clamp(a, -cfg.refExtent, cfg.refExtent);
      let base = select(mix(cfg.refExtent, local, select(1.0, fade, extent < cfg.refExtent)), cfg.refExtent, saturated);
      value = sign * mix(base, united, cfg.strength);
      color = cfg.paint;
      covered = true;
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
`,st=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
  // Keep one continuation per depth. Each child is aligned at its
  // parent's width, so only a strictly coarser face can subdivide it.
  var frames: array<vec4i, 8>;
  var weights: array<f32, 8>;
  frames[0] = vec4i(p,i32(start)*16);
  weights[0] = 1.0;
  var top = 0i;
  var result = Sample(0.0,0u);
  while (top >= 0) {
    let q = frames[top].xyz;
    let w = weights[top];
    let d = max(u32(frames[top].w)/16u, depth(job,q,true));
    let width = 1 << d;
    let rem = (job.xyz*8 + q) & vec3i(width-1);
    if (all(rem == vec3i(0))) {
      let s = raw(batch,q,d);
      result.d += w*s.d;
      if (s.paint != 0u) { result.paint = s.paint; }
      top--;
      continue;
    }
    let f = vec3f(rem)/f32(width);
    var child = false;
    for (var c = frames[top].w % 16; c < 8; c++) {
      let corner = xyz(u32(c),2u);
      let factors = mix(vec3f(1)-f,f,vec3f(corner));
      let weight = factors.x*factors.y*factors.z;
      if (weight == 0.0) { continue; }
      frames[top].w = i32(d)*16+c+1;
      top++;
      frames[top] = vec4i(q-rem+corner*width,i32(d)*16);
      weights[top] = w*weight;
      child = true;
      break;
    }
    if (!child) { top--; }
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
    if (d > (info.z >> 9u)) { return; }
  }
  sampleGrid(id, job, info, d);
}

@compute @workgroup_size(64)
fn resample_interior(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= 2197u) { return; }
  let job = jobs[cfg.first + id.y];
  sampleGrid(id, job, rings[job.w], 0u);
}

fn sampleGrid(id: vec3u, job: vec4i, info: vec4u, d: u32) {
  let local = xyz(id.x-offsets[d],u32(sideAt(d))) - vec3i(2);
  let p = ((job.xyz*8) >> vec3u(d)) + local;
  let pitch = 16.0 / f32(1u << ((info.z & 255u)-d));
  let sample = field(vec3f(p) * pitch, info.w & 255u, info.w >> 8u);
  let index = id.y * 4913u + id.x;
  // Coarse blends over quantized fine overrides can leave alternating
  // signs within one SDF code of zero. Use the same conservative isovalue
  // on both sides of every seam, before hanging-node interpolation.
  let finest = firstLeadingBit(info.w & 255u);
  let bias = select(0.0, 0.5 / f32(1u << finest), (info.z & 256u) != 0u);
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

@compute @workgroup_size(64)
fn dual(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= cells) { return; }
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  let p = xyz(id.x, 10u) - vec3i(1);
  let dep = cellDepth(job,p,info.x);
  let cell = id.y * cells + id.x;
  if (cellIndex(id.y, p, info.x) != cell) { return; }
  cellIds[cell] = vertexLimit;
  if (info.x == 0u && any(p == vec3i(8))) { return; }
  let width = 1 << dep;
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let pitch = 16.0 / f32(1u << (info.z & 255u));
  var d: array<f32, 8>;
  var inside = 0u;
  var paint = 0u;
  var nearest = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let s = at(id.y, origin + xyz(c, 2u) * width, info.x, dep);
    d[c] = s.d;
    inside += u32(s.d < 0.0);
    if (s.paint != 0u && abs(s.d) < nearest) {
      nearest = abs(s.d);
      paint = s.paint;
    }
  }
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
      let b = d[c + bit];
      if ((d[c] < 0.0) != (b < 0.0)) {
        var q = vec3f(xyz(c, 2u));
        q[a] = d[c] / (d[c] - b);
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
    var ids = select(vec4u(a,d,c,b), vec4u(a,b,c,d), negative);
    if (any(ids >= vec4u(vertexLimit))) { continue; }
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
}

fn direct(batch: u32, p: vec3i) -> Sample {
  return scratch[batch * 4913u + linear(p + vec3i(2), 13)];
}

@compute @workgroup_size(64)
fn dual_interior(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= cells) { return; }
  let job = jobs[cfg.first + id.y];
  let info = rings[job.w];
  let p = xyz(id.x, 10u) - vec3i(1);
  let dep = 0u;
  let cell = id.y * cells + id.x;
  cellIds[cell] = vertexLimit;
  if (any(p == vec3i(8))) { return; }
  let width = 1 << dep;
  let origin = p - ((job.xyz*8+p) & vec3i(width-1));
  let pitch = 16.0 / f32(1u << (info.z & 255u));
  var d: mat2x4f;
  var inside = 0u;
  var paint = 0u;
  var nearest = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let s = direct(id.y, origin + xyz(c, 2u));
    d[c>>2u][c&3u] = s.d;
    inside += u32(s.d < 0.0);
    if (s.paint != 0u && abs(s.d) < nearest) {
      nearest = abs(s.d);
      paint = s.paint;
    }
  }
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
  if (id.x >= 729u) { return; }
  let slot = u32(jobs[cfg.first + id.y].w);
  let info = rings[slot];
  let p = xyz(id.x, 9u);
  if (any(p == vec3i(8))) { return; }
  let negative = direct(id.y, p).d < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    if (p[axis] == 8) { continue; }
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
    let a = cellIds[id.y * cells + linear(p + vec3i(1), 10)];
    let b = cellIds[id.y * cells + linear(p-u + vec3i(1), 10)];
    let c = cellIds[id.y * cells + linear(p-u-v + vec3i(1), 10)];
    let d = cellIds[id.y * cells + linear(p-v + vec3i(1), 10)];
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
`,V=512,ve=16,ot=10**3,$e=512,Je=512,Ce=24576,Le=512,Sn=256,at=24,lt=28,ct=new Ke,me=new WeakMap,ce=4,ue=8,ut=16,bn=32,ft=64,K=128,dt=256,Ze=3500,nn=[["params",Le*Sn,ft|ue],["table",De*16,K|ue],["pool",Me*ne,K|ce|ue],["jobs",Ce*16,K|ue],["scratch",ve*17**3*8,K],["vertices",V*$e*at,K|bn|ce],["appearance",V*$e*lt,K|bn|ce],["quads",V*Je*8,K],["draws",V*8,K|ce],["indices",V*Je*6*4,K|ut|ce],["merged",20,K|dt|ue|ce],["cellIds",ve*ot*4,K],["rings",V*48,K|ue],["history",Ze*ne,ce|ue],["filtered",Me*512,K|ce|ue]],qn=new Set([5,6,7,8,9,10,12]),ht=nn.reduce((e,[,n],i)=>e+(qn.has(i)?n:0),0),pt=nn.reduce((e,[,n])=>e+n,0),Ve={brush:[0,1,2,3,14],resample:[0,1,2,3,4,8,12],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const e of["resample","dual","edges"])Ve[e+"_interior"]=Ve[e];const gt=[2197,2926,3269,3485,3701,3917,4133,4349];function An(e){const n=e?.backend,i=n?.device;return!!(n?.isWebGPUBackend!==!1&&n?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function In(e){const n=r=>e.createShaderModule({code:it+`
`+r}),i=n(rt),t=n(`const vertexLimit = ${$e}u;
const quadLimit = ${Je}u;
`+st);return Object.keys(Ve).map(r=>({label:"Clay V2 "+r,layout:"auto",compute:{module:r==="brush"?i:t,entryPoint:r}}))}const Re=new WeakMap;function Bt(e){if(!An(e))return Promise.resolve(!1);const{device:n}=e.backend;if(me.has(n))return Promise.resolve(!0);if(!Re.has(n)){const i=Promise.resolve().then(async()=>{if(me.has(n))return!0;if(!n.createComputePipelineAsync)_n(n);else{const t=await Promise.all(In(n).map(async r=>[r.compute.entryPoint,await n.createComputePipelineAsync(r)]));me.has(n)||me.set(n,Object.fromEntries(t))}return!0}).catch(()=>!1).finally(()=>Re.delete(n));Re.set(n,i)}return Re.get(n)}function _n(e){if(me.has(e))return me.get(e);const n=Object.fromEntries(In(e).map(i=>[i.compute.entryPoint,e.createComputePipeline(i)]));return me.set(e,n),n}function vt(e,n,i){const t=new yn,r=new gn(new Float32Array(18),6),a=new gn(new Float32Array(21),7),s=new Nn(new Uint32Array(3),1),c=new Vn(new Uint32Array(5),1),m=[[r,5],[a,6],[s,9],[c,10]];for(const[o,b]of m)e.get(o).buffer=n[b];t.setAttribute("position",new Ee(r,3,0)),t.setAttribute("normal",new Ee(r,3,3)),t.setAttribute("color",new Ee(a,3,0)),t.setAttribute("aRoughMetal",new Ee(a,2,3)),t.setAttribute("aFlatness",new Ee(a,2,5)),t.setIndex(s),t.setIndirect(c,0),t.boundingBox=new fe,t.boundingSphere=new Wn,t.userData.hasFacetedVertices=!1;const f=new Gn(t,i);return f.name="Clay V2 WebGPU surface",f.visible=f.frustumCulled=!1,f.raycast=()=>{},{mesh:f,release(){for(const[o]of m)e.get(o).buffer={destroy(){}};t.dispose();for(const[o]of m)e.delete?.(o)}}}function zt({renderer:e,material:n,group:i,baseVoxelSize:t=.006,displayLevel:r,maxPages:a=1/0}={}){if(a!==1/0&&(!Number.isSafeInteger(a)||a<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(t)||t<=0||r!=null&&(!Number.isInteger(r)||r<-Be||r>ze-Be))throw new RangeError("Invalid Clay V2 grid");const s=new tt(V,r),c=[],m=new Ye,f=new Ye,o=new On,b=new Ke,j=new fe,A=new fe,C=new Ye;let S=0;o.name="Clay V2",i?.add(o);const h=new $n,q=new Map,x=new Set,I=[],E=new Uint32Array(Le*64),T=new Float32Array(E.buffer),B=new Int32Array(Ce*4),w=[],L=[],W=[],oe=new Ke,R={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayVoxelSize:t/2**(r??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let G,te,Ae,P,ie=!1,H=0,Q=0,he=0,re=[],$=0,J=null;function ae(d){return R.lastRefusal=d,R.refusals++,!1}function We(){if(ie||!n||!An(e))return!1;if(P)return G===e.backend.device;G=e.backend.device,te=Hn(G);const d=te.getStats();if(d.liveBytes+d.retiredBytes+pt>d.limitBytes)return!1;try{return Ae=_n(G),tn()?(P=c[0],!0):!1}catch(u){for(const g of L.splice(0))te.retire(g);return R.initializationError=u.message,!1}}function tn(){const d=c.length,u=L.slice(),g=[];try{for(const[v,[F,z,l]]of nn.entries()){if(d&&!qn.has(v))continue;const M="Clay V2 "+F+(d?"/"+d:""),k=te.allocate({label:M,size:z,usage:l});if(!k)throw new Error("Allocation refused");g.push(k),u[v]=k}const y={...vt(e.backend,u,n),buffers:u,owned:g,groups:new Map,previous:[],ringInfo:new Uint32Array(V*12)};return d||L.push(...u),o.add(y.mesh),c.push(y),!0}catch(y){for(const v of g)te.retire(v);return R.initializationError=y.message,!1}}function rn(...d){const{liveBytes:u,retiredBytes:g,limitBytes:y}=te.getStats(),v=Math.floor((y-u-g)/ht);s.capacity=V*Math.min(a,c.length+v);const F=s.plan(...d);for(;F&&F.leaves.length>c.length*V;)if(!tn())return s.capacity=c.length*V,s.plan(...d);return F}We();function Pe(d,u=0,g){const y=Q++*64;return E.set([d,h.entries.size,u,g?.levels??0,g?.owner??0],y),T[y+5]=t,E[y+17]=Number(ye&&r==null),g&&(T.set([g.brushRadius,g.strength,...g.from,g.blend,...g.delta],y+6),T[y+35]=127/32*D(g.level),E[y+15]=g.paint,E.set([g.carve===2?2:g.op,g.shape,g.mask],y+16),T[y+19]=g.tube,T.set(g.rotation,y+20),T.set(g.scale,y+24),T.set(g.point,y+28),T.set(g.normal,y+32)),y*4}function Oe({x:d,y:u,z:g,slot:y},v=!1){B.set([d,u,g,v?~y:y],H++*4)}function Ge(d){s.commit(d),Ue=d.leaves;const u=d.edited&&!d.coarsened&&d.joined?.size<=1,g=new Set;for(const v of d.leaves)(!u||v.owner===d.edited)&&g.add(v.key);for(const[v,F]of q)u&&F.owner!==d.edited||g.has(v)||(q.delete(v),x.delete(F),I.push(F.globalSlot),R.recycledBlocks++);const y=P.mesh.geometry.boundingBox.makeEmpty();for(const v of d.leaves){const{x:F,y:z,z:l,pitch:M,coarse:k,fine:_}=v;let p=q.get(v.key);if(!p){const _e=new fe,ge=I.pop()??q.size;p={...v,globalSlot:ge,page:c[Math.floor(ge/V)],slot:ge%V,box:_e},q.set(v.key,p),x.add(p)}if(p.parents===v.parents&&!v.changed&&!x.has(p)&&p.levels===v.levels&&p.blended===v.blended){y.union(p.box);continue}const O=1<<v.parents.length,U=M*t;p.box.min.set(F*8-O,z*8-O,l*8-O).multiplyScalar(U),p.box.max.set(F*8+8+O,z*8+8+O,l*8+8+O).multiplyScalar(U),y.union(p.box),(p.blended!==v.blended||v.blended&&p.levels!==v.levels||v.changed||v.parents.length!==p.parents.length||v.parents.some((_e,ge)=>_e!==p.parents[ge])||p.coarse!==k||p.fine!==_)&&x.add(p),p.blended=v.blended,p.levels=v.levels,p.parents=v.parents;const{ringInfo:N}=p.page,Y=V*4+p.slot*8;v.parents.some((_e,ge)=>N[Y+ge]!==_e>>>0)&&(N.set(v.parents,Y),p.page.parentLo=Math.min(p.page.parentLo??V,p.slot),p.page.parentHi=Math.max(p.page.parentHi??0,p.slot+1)),p.coarse=k,p.fine=_;const le=v.level|Number(v.blended)<<8|v.parents.length<<9,ee=v.owner<<8|v.levels,pe=4*p.slot;(N[pe]!==k||N[pe+1]!==_||N[pe+2]!==le||N[pe+3]!==ee)&&(N.set([k,_,le,ee],pe),p.page.ringLo=Math.min(p.page.ringLo??V,p.slot),p.page.ringHi=Math.max(p.page.ringHi??0,p.slot+1))}for(const{mesh:v}of c)v.geometry.boundingBox.copy(y),y.getBoundingSphere(v.geometry.boundingSphere),v.geometry.userData.hasFacetedVertices=P.mesh.geometry.userData.hasFacetedVertices;R.displayVoxelSize=D(Math.max(0,d.rings.findLastIndex(v=>v)))*t}let ye=!1,Ue=[],xe=0,X=null;const se=[],we=[],He=Array.from({length:Ze},(d,u)=>u);function sn(){const{domains:d,nextOwner:u,sequence:g,eye:y,rings:v,interior:F,coarsened:z,paged:l}=s;return{resolveFaces:ye,domains:d,nextOwner:u,sequence:g,eye:y,rings:v,interior:F,coarsened:z,paged:l,leaves:Ue,bricks:Array.from(h.entries.values(),M=>({...M})),bounds:j.clone(),faceted:P.mesh.geometry.userData.hasFacetedVertices,pitch:R.authoredVoxelSize}}function Ie(d){for(const u of d.slots.values())He.push(u)}function on(){xe++}function an(){return!xe||--xe||!X?!1:(se.push(X),X=null,!0)}function ln(d){const u=new Set(d.flatMap(y=>y.bricks));let g=X?.slots.size??0;for(const y of u)X?.slots.has(y.slot)||g++;if(g>Ze)return ae("history capacity");if(!X){for(const y of we.splice(0))Ie(y);se.length>=32&&Ie(se.shift()),X={state:sn(),slots:new Map}}for(;He.length<g-X.slots.size;)Ie(se.shift());return!0}function cn(d){if(X.slots.has(d))return;const u=He.pop();X.slots.set(d,u),w.push(g=>g.copyBufferToBuffer(L[2],d*ne,L[13],u*ne,ne))}function un(d,u){if(xe||!d.length)return!1;w.length&&fn();const g=d.pop(),{bricks:y,bounds:v,faceted:F,pitch:z,...l}=g.state;g.state=sn();const M=G.createCommandEncoder();for(const[k,_]of g.slots){const p=k*ne,O=_*ne;M.copyBufferToBuffer(L[2],p,L[14],0,ne),M.copyBufferToBuffer(L[13],O,L[2],p,ne),M.copyBufferToBuffer(L[14],0,L[13],O,ne)}G.queue.submit([M.finish()]),u.push(g),h.restore(y),j.copy(v),R.authoredVoxelSize=z,P.mesh.geometry.userData.hasFacetedVertices=F,s.clear();for(const[k,_]of l.domains)for(const p of _.roots.keys())s.rootOwners.has(p)||s.rootOwners.set(p,new Set),s.rootOwners.get(p).add(k);ye=l.resolveFaces,Ge(l);for(const k of q.values())x.add(k);if(!q.size){re=[];for(const k of c)k.previous=[],k.mesh.visible=!1,G.queue.writeBuffer(k.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}function En(d){const u=!xe;u&&on();try{return Cn(d)}finally{u&&an()}}function Cn(d){if(!We())return ae("unavailable");const u=Qn(d,t);if(!u)return ae("invalid segment");if(u.carve&&!q.size)return!1;if(u.op>=3){if(u.op===3&&!u.mask)return!1;const z=new Map;for(const k of h.entries.values()){const{x:_,y:p,z:O,level:U,owner:N}=k,Y=8*D(U),le=[_*Y,p*Y,O*Y];if(!je(u,le,le.map(pe=>pe+Y),u.radius))continue;const ee=N*8+U;z.has(ee)||z.set(ee,{owner:N,level:U,bricks:[]}),z.get(ee).bricks.push(k)}const l=[...z.values()],M=l.reduce((k,_)=>k+_.bricks.length,0);if(!M)return!1;if(H+M+2*q.size>Ce||Q+l.length+Math.ceil(q.size/ve)+3*c.length-1>Le)return ae("command capacity");if(!ln(l))return!1;J??=$;for(const{owner:k,level:_,bricks:p}of l){const O=H;for(const N of p)cn(N.slot),Oe(N);const U=s.domains.get(k).levels&(2<<_)-1;w.push(["brush",Pe(O,_,{...u,owner:k,levels:U}),8,p.length])}if(u.op===7&&w.push(k=>{for(const{bricks:_}of l)for(const{slot:p}of _)k.copyBufferToBuffer(L[14],p*512,L[2],p*ne,512)}),u.op===3&&u.mask&3<<28&&(u.paint>>>28&3)===2)for(const k of c)k.mesh.geometry.userData.hasFacetedVertices=!0;if(u.op===4||u.op===6){const k=D(u.level)*t*1.5;j.expandByScalar(k).intersect(P.mesh.geometry.boundingBox)}for(const k of q.values())x.add(k);return!0}const g=h.plan(u);if(!g)return ae("authored capacity");const y=rn(u,null,g.at(-1)?.bricks);if(!y)return ae("display capacity");for(const z of g)z.level>u.level&&(z.bricks=z.bricks.filter(l=>y.joined.has(l.owner)));if(y.joined.size>1){const z=new Map;for(const l of h.entries.values()){if(!y.joined.has(l.owner))continue;const M=l.level,k=u.levels&~s.domains.get(l.owner).levels&(1<<M)-1;if(!k)continue;const _=M<<8|k;z.has(_)||z.set(_,{level:M,parents:k,bricks:[]}),z.get(_).bricks.push(l)}g.unshift(...[...z.values()].sort((l,M)=>l.level-M.level))}const v=y.leaves.length,F=g.reduce((z,l)=>z+l.bricks.length,0);if(H+F+2*v>Ce||Q+g.length+Math.ceil(v/ve)+3*c.length-1>Le)return ae("command capacity");if(!F||!ln(g))return!1;if(!ye&&(u.complex||u.carve)){ye=!0;for(const z of q.values())x.add(z)}if(y.joined.size>1){for(const z of h.entries.values())y.joined.has(z.owner)&&h.setOwner(z,u.owner);for(let z=4;z<Q*64;z+=64)y.joined.has(E[z])&&(E[z]=u.owner);he=0}J??=$;for(const{level:z,bricks:l,parents:M}of g){if(!l.length)continue;const k=H;for(const p of l){const O=p.slot===void 0;O&&(h.insert(p),h.setOwner(p,u.owner)),cn(p.slot),Oe(p,O)}const _=M?{...u,carve:2,levels:M}:u;w.push(["brush",Pe(k,z,_),8,l.length])}return R.authoredVoxelSize=D(u.level)*t,(u.paint>>>28&3)===2&&(P.mesh.geometry.userData.hasFacetedVertices=!0),Ge(y),q.size?u.carve?j.intersect(P.mesh.geometry.boundingBox):(A.makeEmpty().expandByPoint(C.fromArray(u.from)).expandByPoint(C.fromArray(u.to)).expandByScalar(u.radius+1.5*D(u.level)),A.min.multiplyScalar(t),A.max.multiplyScalar(t),j.union(A)):j.makeEmpty(),!0}function Ln(d,u){o.updateWorldMatrix(!0,!0,!0),R.visibilityFallback=null;const g=d?.cameras?.[0]??d;if(b.equals(o.matrixWorld)?S&&S--:(b.copy(o.matrixWorld),S=12),!u&&!S&&g?.matrixWorld&&r==null){d.cameras?.length||g.updateWorldMatrix?.(!0,!1),m.setFromMatrixPosition(g.matrixWorld);const M=d.cameras?.[1]?.matrixWorld;if(M&&m.lerp(f.setFromMatrixPosition(M),.5),o.worldToLocal(m).divideScalar(t),Number.isFinite(m.lengthSq())&&o.matrixWorld.determinant()!==0){const k=rn(null,{pos:m.toArray()});k&&H+2*k.leaves.length<=Ce&&Q+Math.ceil(k.leaves.length/ve)+3*c.length-1<=Le&&Ge(k)}}const y=[...q.values()];if(!d)return y;function v(M){return R.visibilityFallback=M,y}const F=d.isArrayCamera||d.cameras?.length>0,z=F?d.cameras:[d];if(!z?.length)return v("waiting for eyes");for(let M=0;M<z.length;M++){const k=z[M];F||k.updateWorldMatrix?.(!0,!1);const _=k?.projectionMatrix,p=k?.matrixWorldInverse,O=k?.coordinateSystem??d.coordinateSystem??pn;if(!_?.isMatrix4||!p?.isMatrix4||_.equals(ct)||O!==pn&&O!==Rn)return v("invalid eye");oe.multiplyMatrices(_,p).multiply(o.matrixWorld);const U=oe.determinant();if(!Number.isFinite(U)||U===0)return v("invalid transform");const N=W[M]??=new Dn;if(N.setFromProjectionMatrix(oe,O,k.reversedDepth??d.reversedDepth),N.planes.some(Y=>!Number.isFinite(Y.constant+Y.normal.lengthSq())))return v("invalid frustum")}const l=y.filter(M=>z.some((k,_)=>W[_].intersectsBox(M.box)));return F&&!l.length?v("stereo all-miss"):l}function Tn(d,u,g,y,v,{buffers:F,groups:z}=P){const l=Ae[u];let M=z.get(l);M||z.set(l,M=new Map),M.has(g)||M.set(g,G.createBindGroup({layout:l.getBindGroupLayout(0),entries:Ve[u].map(k=>({binding:k,resource:k===0?{buffer:F[0],offset:g,size:Sn}:{buffer:F[k]}}))})),d.setPipeline(l),d.setBindGroup(0,M.get(g)),d.dispatchWorkgroups(y,v,1)}function fn(d,{strokeActive:u=!1}={}){if($++,!q.size&&!w.length||!We())return!1;const g=performance.now(),y=Ln(d,u);if(!w.length&&!x.size&&re.length===y.length&&y.every((l,M)=>re[M]===l))return!1;R.lastBrushBricks=H,R.lastDisplayBlocks=x.size;const v=G.queue;for(const l of c)l.shown=[],l.pending=[];for(const l of y)l.page.shown.push(l);for(const l of x)l.page.pending.push(l);for(const l of c){const M=l.shown;if(!l.pending.length&&M.length===l.previous.length&&M.every((_,p)=>_===l.previous[p]))continue;const k=[[],[]];for(const _ of l.pending)k[+!!l.ringInfo[_.slot*4]].push(_);if(l.ringHi){const _=l.ringLo*4;v.writeBuffer(l.buffers[12],_*4,l.ringInfo,_,l.ringHi*4-_),l.ringLo=V,l.ringHi=0}if(l.parentHi){const _=V*4+l.parentLo*8;v.writeBuffer(l.buffers[12],_*4,l.ringInfo,_,(l.parentHi-l.parentLo)*8),l.parentLo=V,l.parentHi=0}for(const[_,p]of k.entries()){const O=_?"":"_interior";for(let U=0;U<p.length;U+=ve){const N=Pe(H),Y=Math.min(ve,p.length-U);let le=0;for(let ee=U;ee<U+Y;ee++)Oe(p[ee]),_&&(le=Math.max(le,l.ringInfo[p[ee].slot*4+2]>>>9));w.push(["resample"+O,N,Math.ceil(gt[le]/64),Y,l],["dual"+O,N,16,Y,l],["edges"+O,N,12,Y,l])}}if(v.writeBuffer(l.buffers[10],0,new Uint32Array([0,1,0,0,0])),M.length){const _=Pe(H);for(const p of M)Oe(p);w.push(["compact",_,M.length,1,l])}l.previous=M,l.mesh.visible=M.length>0}if(he!==h.revision){const{dirtyMin:l,dirtyMax:M}=h;M>l&&v.writeBuffer(L[1],l*4,h.table,l,M-l),h.dirtyMin=h.table.length,h.dirtyMax=0,he=h.revision}Q&&v.writeBuffer(L[0],0,E,0,Q*64),H&&v.writeBuffer(L[3],0,B,0,H*4);const F=G.createCommandEncoder();let z;for(const l of w)if(typeof l=="function"){if(!F.copyBufferToBuffer)continue;z?.end(),z=null,l(F)}else z??=F.beginComputePass(),Tn(z,...l);return z?.end(),v.submit([F.finish()]),J!==null&&(R.triggerToSubmitFrames=$-J),J=null,re=y,x.clear(),H=Q=w.length=0,R.lastComputeCpuMs=performance.now()-g,!0}function dn(){for(const d of[...se,...we])Ie(d);X&&Ie(X),X=null,ye=!1,Ue=[],se.length=we.length=xe=0,j.makeEmpty(),h.clear(),q.clear(),I.length=0,s.clear(),x.clear(),he=H=Q=w.length=0,J=null,re=[],R.visibilityFallback=null;for(const d of c){d.previous=d.pending=d.shown=[];const{mesh:u}=d;u.visible=!1,u.geometry.boundingBox.makeEmpty(),u.geometry.boundingSphere.makeEmpty(),u.geometry.userData.hasFacetedVertices=!1}}function Fn(){if(ie||(ie=!0,dn(),o.removeFromParent(),!P))return;const d=G.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const u of c.splice(0)){u.mesh.removeFromParent(),d.then(u.release,u.release);for(const g of u.owned)te.retire(g,d);u.groups.clear()}L.length=0,P=null}function hn(){const d=te?.getStats(),u=t*D(Math.max(0,h.levels.findLastIndex(y=>y))),g=t*D(Math.max(0,h.levels.findIndex(y=>y)));return{...R,canUndo:!!se.length,canRedo:!!we.length,historyDepth:se.length,tableRevision:h.revision,displayPages:c.length,displayCapacity:c.length*V,...h.getStats(),voxelSize:g,minVoxelSize:u,chunks:h.entries.size,meshChunks:q.size,triangles:q.size?null:0,meshBackend:"gpu",activeBricks:h.entries.size,displayBlocks:q.size,interiorBlocks:s.interior,coarsenedRequests:s.coarsened,pagedBlocks:s.paged,displayRings:s.rings.slice(),ringBias:0,visibleBlocks:re.length,gpuPeakBytes:d?.peakBytes??0,gpuLiveBytes:d?.liveBytes??0,gpuRetiredBytes:d?.retiredBytes??0,ready:!!P&&!ie}}function Pn(d=new fe){return d.copy(j)}return{beginStroke:on,endStroke:an,undo:()=>un(se,we),redo:()=>un(we,se),applyStrokeSegment:En,flushCompute:fn,getBounds:Pn,getMeshGroup:()=>o,clear:dn,dispose:Fn,getStats:hn,getTelemetry:hn}}function jt(e,n){const i=new fe,t=new yn;t.boundingBox=new fe;const r={visible:!0,geometry:t},a=new Map,s=new Map([["v2",r]]);function c(f=new fe){return Un(e,f),n.v2Engine?f.union(n.v2Engine.getBounds(i)):f}function m(){const f=e.getStats(),o=n.v2Engine?.getStats();if(!o)return f;const b={canUndo:o.canUndo,canRedo:o.canRedo};return o.meshChunks?{...f,...b,chunks:f.chunks+o.chunks,meshChunks:f.meshChunks+o.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:f.chunks?Math.max(f.voxelSize,o.voxelSize):o.voxelSize,minVoxelSize:f.chunks?Math.min(f.minVoxelSize,o.minVoxelSize):o.minVoxelSize}:{...f,...b}}return new Proxy(e,{set:(f,o,b)=>Reflect.set(f,o,b),get(f,o){if(o==="getStats")return m;if(o==="getBounds")return c;if((o==="meshBackend"||o==="chunkMeshes"||o==="hasInstalledSurface")&&n.v2Engine&&!n.v2Engine.getBounds(i).isEmpty())return o==="meshBackend"?"v2":o==="hasInstalledSurface"?!0:(f.meshBackend==="cpu"?t.boundingBox.copy(i):c(t.boundingBox),f.chunkMeshes.size?new Map(f.chunkMeshes).set("v2",r):s);const b=f[o];return typeof b!="function"?b:(a.has(b)||a.set(b,b.bind(f)),a.get(b))}})}export{lt as APPEARANCE_BYTES,pt as ARENA_BYTES,$n as AuthoredPool,vn as LIMIT_BYTES,V as PAGE_BLOCKS,ht as PAGE_BYTES,Je as SLOT_QUADS,$e as SLOT_VERTICES,Yn as V2Allocator,at as VERTEX_BYTES,Xn as brushLevel,zt as createClayV2Engine,jt as createV2LayerView,An as isWebGPUReady,Bt as prewarmClayV2Pipelines};
