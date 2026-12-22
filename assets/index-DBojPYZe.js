import{G as di,e as ot,g as Oe,B as Ct,V as Zn,a3 as Mt,a as hi,e4 as pi,a4 as gn,a1 as gi,d as vi,W as Bt,d_ as yi,dt as mi}from"./OrbitControls-D6f_Si5i.js";import{v as xi}from"./main-CRe-7Z-S.js";import{ak as bi}from"./mr-tracking-D4VFea96.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./user-view-t6XMqodr.js";import"./phone-transfer-dzJq8fOl.js";import"./i18n-tpaz98V8.js";const zt=224*1024*1024,et=new WeakMap;function wi(n){return et.has(n)||et.set(n,new ki(n)),et.get(n)}class ki{#t=new Map;#e=0;#n=0;#i=0;constructor(e){this.device=e}allocate(e){const{size:i}=e,s=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||s>zt)return null;let o;try{o=this.device.createBuffer(e)}catch{return null}return o?(this.#t.set(o,i),this.#e+=i,this.#i=Math.max(s,this.#i),o):null}retire(e,i){const s=this.#t.get(e);if(!s)return;this.#t.delete(e),this.#e-=s,this.#n+=s;const o=()=>{e.destroy(),this.#n-=s};if(!i)o();else return i.then(o,o)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#i,limitBytes:zt}}}const xn=24e3,Ce=592,Pn=11e3,on=512*4,vn=65536,qn=vn-1;function jt(n,e,i,s){return(Math.imul(n,73856093)^Math.imul(e,19349663)^Math.imul(i,83492791)^Math.imul(s,2654435761))&qn}const Ze=4,bn=7,St=127/32,Q=n=>16/(1<<n);function Mi(n,e,i=0,s=1,o=!1){const r=Number.isFinite(s)&&s>1?Math.min(4,s):1,l=n/r;let u=o?3:l>=96*e?-4:l>=48*e?-3:l>=24*e?-2:l>=12*e?-1:3;if(r>1||o)for(;u>-Ze&&e*Q(u+Ze)<n/26;)u--;return Math.max(-Ze,Math.min(i,u)||0)}function ve(n,e,i,s=0){return n+32768+65536*(e+32768+65536*(i+32768+65536*s))}const yn=n=>Math.max(0,Math.min(1,n)),pn=n=>n?.x!==void 0?[n.x,n.y,n.z]:[n?.[0],n?.[1],n?.[2]];function Bi(n){const e=n.color??[123,196,247],i=typeof e=="number"?[e>>16&255,e>>8&255,e&255]:e.isColor?e.clone().convertLinearToSRGB().toArray():e,s=Math.max(i[0],i[1],i[2])<=1&&typeof e!="number"?255:1,o=u=>Math.round(yn(i[u]*s/255)*255),r=yn(n.translucency??(n.glass===!0?1:0)),l=r>0?Math.max(1,Math.round(3*r)):0;return(o(0)|o(1)<<8|o(2)<<16|Math.round(3*yn(n.roughness??.65))<<24|Math.round(3*yn(n.metallic??0))<<26|(n.flatness==null?0:n.flatness?2:1)<<28|l<<30)>>>0||1}function zi(n,e){if(!n)return null;const i=pn(n.from??n.to).map(B=>B/e),s=pn(n.to??n.from).map(B=>B/e),o=n.radius/e,r=n.detailLevel??0;if(!Number.isInteger(r)||r<-Ze||r>3)return null;const l=Ze+Mi(n.radius,e,r,n.detailDensity,!!n.fixedDetail),u=yn(n.strength??1),h=yn(n.blend??0)*o;if(![...i,...s,o,u,h].every(Number.isFinite)||!(o>0&&u>0)||!Number.isInteger(l)||l<0||l>bn)return null;const d=["add","carve","join","paint","inflate","deflate","flatten","smooth"].indexOf(n.op==="rebrush"?"paint":n.op??"add"),p=["sphere","cube","cylinder","cone","torus"].indexOf(n.shape??"sphere"),m=pn(n.shapeScale??[1,1,1]),x=n.torusTubeRatio??.35,S=n.quaternion??[0,0,0,1],G=[...pn(S),S.w??S[3]],C=Math.hypot(...G),V=pn(n.plane?.point??(d===6?null:[0,0,0])).map(B=>B/e),ce=pn(n.plane?.normal??(d===6?null:[0,1,0])),qe=Math.hypot(...ce);if(d<0||d===2||p<0||!m.every(B=>Number.isFinite(B)&&B>0)||!Number.isFinite(x)||x<=.05||x>.95||![C,qe,...V].every(Number.isFinite)||!C||!qe)return null;const ke=n.channels??{},fe=["color","roughness","metallic","flatness","glass"].reduce((B,U,K)=>ke[U]??K!==4?B|[16777215,3<<24,3<<26,3<<28,3<<30][K]:B,0),k=o*Math.max(1,...m)*(p===1?Math.sqrt(3):p===2||p===3?Math.SQRT2:1),z=s.map((B,U)=>B-i[U]);return n.color!=null&&typeof n.color!="number"&&!n.color.isColor&&!(n.color.length>=3&&[n.color[0],n.color[1],n.color[2]].every(Number.isFinite))?null:{op:d,indexedPaint:!!n.indexedPaint,shape:p,scale:m,tube:x,mask:fe,point:V,normal:ce.map(B=>B/qe),rotation:G.map(B=>B/C),complex:p!==0||m.some(B=>B!==1),from:i,to:s,delta:z,radius:k,brushRadius:o,level:l,strength:u,blend:h,carve:n.op==="carve",paint:Bi(n)}}function Re({from:n,delta:e},i,s,o){const r=[0,1];for(let l=0;l<3;l++){if(!e[l])continue;const u=(i[l]-n[l])/e[l],h=(s[l]-n[l])/e[l];u>0&&u<1&&r.push(u),h>0&&h<1&&r.push(h)}r.length>2&&r.sort((l,u)=>l-u);for(let l=1;l<r.length;l++){const u=(r[l-1]+r[l])/2;let h=0,d=0,p=0;for(let x=0;x<3;x++){const S=n[x]+u*e[x];if(S>=i[x]&&S<=s[x])continue;const G=n[x]-(S<i[x]?i[x]:s[x]);h+=e[x]**2,d+=e[x]*G,p+=G*G}const m=h?Math.max(r[l-1],Math.min(r[l],-d/h)):0;if((h*m+2*d)*m+p<=o*o)return!0}return!1}function Nn(n,e,i,s=0,o=0){const r=n.radius+o,l=[],u=[];let h=1;for(let p=0;p<3;p++)if(l[p]=Math.floor((Math.min(n.from[p],n.to[p])-r-s)/e),u[p]=Math.floor((Math.max(n.from[p],n.to[p])+r+s)/e),h*=u[p]-l[p]+1,l[p]<-32768||u[p]>32767||h>xn*8)return null;const d=[];for(let p=l[2];p<=u[2];p++)for(let m=l[1];m<=u[1];m++)for(let x=l[0];x<=u[0];x++){const S=[x*e-s,m*e-s,p*e-s],G=[S[0]+e+2*s,S[1]+e+2*s,S[2]+e+2*s];Re(n,S,G,r)&&d.push({x,y:m,z:p,level:i,key:ve(x,m,p,i)})}return d}function Lt(n,e,i=0){if(n.complex)return!1;const s=Q(n.level),o=8*Q(e.level),r=n.radius-s/32,l=n.carve?r-Math.sqrt(3)*s:Math.sqrt(Math.max(0,r*r-.75*s*s));return Et(n,e,o,l-i)}function Tt(n,e){return e.level>n.level&&(n.op===0||n.op===1)&&!n.complex&&(n.coversFineStroke||Et(n,e,8*Q(e.level),n.radius))}function Et(n,e,i,s){if(s<=i/2)return!1;const[o,r,l]=n.delta,u=o*o+r*r+l*l||1;for(let h=0;h<8;h++){const d=(e.x+(h&1))*i-n.from[0],p=(e.y+(h>>1&1))*i-n.from[1],m=(e.z+(h>>2))*i-n.from[2],x=Math.max(0,Math.min(1,(d*o+p*r+m*l)/u));if((d-x*o)**2+(p-x*r)**2+(m-x*l)**2>=s*s)return!1}return!0}class ji{table=new Int32Array(vn*4);entries=new Map;owners=new Map;levels=new Uint32Array(bn+1);revision=0;hashStart=new Uint32Array(vn/256);hashEnd=new Uint32Array(vn/256);markHash(e){const i=e>>>10;(!this.hashEnd[i]||this.hashStart[i]>e)&&(this.hashStart[i]=e),this.hashEnd[i]<e+4&&(this.hashEnd[i]=e+4)}uploadHash(e,i){let s=0,o=0,r=0;for(let l=0;l<=this.hashEnd.length;l++)!this.hashEnd[l]&&l<this.hashEnd.length||(o&&(l===this.hashEnd.length||this.hashStart[l]>o+64)&&(e.writeBuffer(i,s*4,this.table,s,o-s),r+=(o-s)*4,o=0),o||(s=this.hashStart[l]),l<this.hashEnd.length&&(o=this.hashEnd[l]));return this.hashEnd.fill(0),r}free=[];slotLimit=0;freePaint=[];paintLimit=0;paletteLimit=0;freePalettes=[];indexedCount=0;indexPaint(e,i){e.palette||(e.palette=this.freePalettes.pop()??++this.paletteLimit,e.colors=1,this.indexedCount++),e.colors++,e.uniform=i}promote(e){e.palette&&this.indexedCount--,e.dense=this.freePaint.pop()??++this.paintLimit}removeHash(e){let i=e.hash/4;for(let s=i+1&qn;;s=s+1&qn){const o=s*4,r=this.table[o+3];if(!r)break;const l=this.table[o],u=this.table[o+1],h=this.table[o+2],d=r>>>29,p=jt(l,u,h,d);(i-p&qn)>=(s-p&qn)||(this.table.copyWithin(i*4,o,o+4),this.entries.get(ve(l,u,h,d)).hash=i*4,this.markHash(i*4),i=s)}this.table.fill(0,i*4,i*4+4),this.markHash(i*4),this.revision++}tombstones=new Set;setBurial(e,i){e.buried&&this.tombstones.delete(e),e.buriedAt=i,e.buried=i!=null,e.buried&&this.tombstones.add(e)}reclaim(e,i=1/0){let s=0;for(const o of this.tombstones){if(s>=i||o.buriedAt>e)break;this.tombstones.delete(o),this.removeHash(o),this.entries.delete(o.key);const r=this.owners.get(o.owner);r?.delete(o)&&!r.size&&this.owners.delete(o.owner),this.levels[o.level]--,this.free.push(o.slot),o.dense&&this.freePaint.push(o.dense),o.palette&&(this.freePalettes.push(o.palette),o.dense||this.indexedCount--),s++}return s}restore(e){this.clear();const i=new Set,s=new Set,o=new Set;for(const r of e){i.add(r.slot),r.dense&&(s.add(r.dense),this.paintLimit=Math.max(this.paintLimit,r.dense)),r.palette&&(o.add(r.palette),this.paletteLimit=Math.max(this.paletteLimit,r.palette),r.dense||this.indexedCount++);const l={...r};this.insert(l),this.setOwner(l,r.owner)}this.tombstones=new Set([...this.entries.values()].filter(r=>r.buried).sort((r,l)=>r.buriedAt-l.buriedAt));for(let r=this.paletteLimit;r>0;r--)o.has(r)||this.freePalettes.push(r);for(let r=this.paintLimit;r>0;r--)s.has(r)||this.freePaint.push(r);for(let r=this.slotLimit-1;r>=0;r--)i.has(r)||this.free.push(r)}clear(){this.revision++,this.free.length=this.slotLimit=0,this.freePaint.length=this.paintLimit=0,this.freePalettes.length=this.paletteLimit=this.indexedCount=0,this.tombstones.clear(),this.entries.clear(),this.owners.clear(),this.table.fill(0);for(let e=0;e<this.hashEnd.length;e++)this.hashStart[e]=e*1024,this.hashEnd[e]=(e+1)*1024;this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}*parents(e,i){for(let s=e.level-1;s>=0;s--){if(!(i&1<<s))continue;const o=e.level-s;for(let r=e.z>>o;r<=e.z+1>>o;r++)for(let l=e.y>>o;l<=e.y+1>>o;l++)for(let u=e.x>>o;u<=e.x+1>>o;u++){const h=this.entries.get(ve(u,l,r,s));h&&!h.buried&&(yield h)}}}planPaint(e,i,s,o=Pn){const r=new Map;let l=this.paintLimit-this.freePaint.length,u=this.paletteLimit-this.freePalettes.length;if(i.op>3)return r;for(const{bricks:h}of e)for(const d of h){if(d.dense||s?.has(d))continue;const p=d.level===i.level?i.levels&(1<<d.level)-1:0,m=i.op===0&&(d.palette||i.indexedPaint)&&d.uniform!=null&&(!p||this.parents(d,p).next().done);if(m&&d.uniform===i.paint)continue;if(m&&(!d.palette||d.colors<128)){if(d.palette||u++,Math.max(u,this.paletteLimit)+2*Math.max(l,this.paintLimit)>o*2)return null;r.set(d,{indexed:!0,word:i.paint});continue}let x=d.uniform,S=!1;if(i.op===3)S=((x&~i.mask|i.paint&i.mask)>>>0||1)!==x;else if(i.carve||(x??=i.paint,S=x!==i.paint),d.level===i.level&&!S){if(p){for(const C of this.parents(d,p))if(x??=C.uniform,C.dense||C.palette||x!==C.uniform){S=!0;break}}const G=p?31-Math.clz32(p&-p):0;i.carve&&i.radius>=St*Q(G)&&(x??=0,x&&(S=!0))}if(S||=!!d.palette,S&&2*++l+Math.max(u,this.paletteLimit)>o*2)return null;(S||x!==d.uniform)&&r.set(d,{mixed:S,word:x})}return r}plan(e,i){const s=[];let o=0;for(let r=e.level;r<=bn;r++){if(r>e.level&&!this.levels[r])continue;const l=8*Q(r),u=St*Q(r)+e.blend,h=e.delta.reduce((m,x)=>m*(1+(Math.abs(x)+2*(e.radius+u))/l),1);let d;if(r>e.level&&h>this.entries.size){d=[];for(const m of this.entries.values()){if(m.level!==r||m.buried)continue;const x=[m.x*l,m.y*l,m.z*l];Re(e,x,x.map(S=>S+l),e.radius+u)&&d.push(m)}}else if(d=Nn(e,l,r,0,u),!d)return null;const p=[];for(const m of d){if(e.carve&&i&&!i(m))continue;const x=this.entries.get(m.key);if(!(x?.buried&&r>e.level)){if(x)p.push(x);else if(r===e.level){if(e.carve&&this.entries.size===xn)continue;p.push(m),o++}}}p.length&&s.push({level:r,bricks:p})}return this.entries.size+o<=xn?s:null}insert(e){const{x:i,y:s,z:o,level:r}=e;e.slot??=this.free.pop()??this.slotLimit,this.slotLimit=Math.max(this.slotLimit,e.slot+1),this.revision++,this.entries.set(e.key,e),this.levels[r]++;let l=jt(i,s,o,r);for(;this.table[l*4+3];)l=l+1&vn-1;e.hash=l*4,this.markHash(e.hash),this.table.set([i,s,o,r<<29|e.slot+1],e.hash)}setOwner(e,i){this.revision++,e.owner!==i&&this.owners.get(e.owner)?.delete(e),this.owners.has(i)||this.owners.set(i,new Set),this.owners.get(i).add(e),e.owner=i,this.markHash(e.hash),this.table[e.hash+3]=e.level<<29|i<<15|e.slot+1}}const we=Object.freeze({solid:!0}),ct=Object.freeze({}),an=n=>8*Q(n),kn=(n,e)=>({x:n.x*2+(e&1),y:n.y*2+(e>>1&1),z:n.z*2+(e>>2),level:n.level+1}),Wn=[1,3,9].map(n=>{let e=0;for(let i=0;i<27;i++)Math.floor(i/n)%3===0&&(e|=1<<i);return e});Wn.push(...Wn.map((n,e)=>n<<[2,6,18][e]));function Ue(n,e,i=0,s){const o=Q(n.level),r=an(e.level),l=n.op===0&&!n.complex&&n.blend>0&&e.level>n.level+1,u=i+(!l&&(n.carve||n.blend)?o:o/32),h=l?n.blend:.5*n.blend+(n.blend||n.carve?.5*o:0);if(!n.delta[1]&&!n.delta[2]){const[p,m,x]=n.from,S=p+n.delta[0],G=Math.max(0,e.x*r-u-(s?.[0]??0)-Math.max(p,S),Math.min(p,S)-((e.x+1)*r+u+(s?.[3]??0))),C=Math.max(0,e.y*r-u-(s?.[1]??0)-m,m-((e.y+1)*r+u+(s?.[4]??0))),V=Math.max(0,e.z*r-u-(s?.[2]??0)-x,x-((e.z+1)*r+u+(s?.[5]??0)));return G*G+C*C+V*V<=(n.radius+h)**2}if(s){const p=[e.x,e.y,e.z];return Re(n,p.map((m,x)=>m*r-u-s[x]),p.map((m,x)=>(m+1)*r+u+s[x+3]),n.radius+h)}const d=[e.x*r-u,e.y*r-u,e.z*r-u];return Re(n,d,d.map(p=>p+r+2*u),n.radius+h)}function Qn(n){if(n===we)return 1;if(!n?.children)return 0;let e=0;for(const i of n.children)e+=Qn(i);return e}function At(n){const{node:e}=n;if(e===we||e===ct)return 255;let i=0;for(let s=0;s<8;s++)(e.children?e.children[s]:ln(e,kn(n,s),s))&&(i|=1<<s);return i}function ln(n,e,i){if(n?.children)return n.children[i];if(!n?.add)return n;if(Ue(n.add,e))return Lt(n.add,e)?we:n}function Vt(n,e){if(e.complex)return!1;const i=e.radius-n.radius-(n.blend?.5*Q(n.level):0);return i<0?!1:n.from.every((s,o)=>s===e.from[o]&&n.to[o]===e.to[o])?!0:i>.001&&Re(e,n.from,n.from,i-.001)&&Re(e,n.to,n.to,i-.001)}function Ft(n,e){return e.carve&&n.level===e.level&&Vt(n,e)}function Ot(n,e,i,s){if(!n&&i.carve||n===we&&!i.carve||!Ue(i,e))return n;if(Lt(i,e))return i.carve?void 0:we;const o=n?.add;if(!(o&&Ft(o,i))){if(e.level<s||n?.children){const r=[];for(let l=0;l<8;l++){const u=kn(e,l);r.push(Ot(ln(n,u,l),u,i,s))}return n?.children&&r.every((l,u)=>l===n.children[u])?n:r.every(l=>!l)?void 0:r.every(l=>l===we)?we:{children:r}}return n?ct:{add:i}}}function nt(n,e,i=380,s=!1){if(n.fixedDetail)return n.residentTarget;const{x:o,y:r,z:l,level:u}=n,h=an(u),d=Math.max(0,Math.abs(e[0]-(o+.5)*h)-.5*h),p=Math.max(0,Math.abs(e[1]-(r+.5)*h)-.5*h),m=Math.max(0,Math.abs(e[2]-(l+.5)*h)-.5*h),x=Math.sqrt(d*d+p*p+m*m);let S=n.residentTarget;for(;S>0&&x>i*Q(S);)S--;for(;S<n.authoredLevel;){const G=n.pressureLimit!=null&&S>=n.pressureLimit;if(G&&!s||x>=(G?120:240)*Q(S+1))break;S++}return S}function Yn(n,{x:e,y:i,z:s,level:o}){let r=n.get(ve(e>>o,i>>o,s>>o))?.node;for(let l=1;l<=o&&r;l++){const u={x:e>>o-l,y:i>>o-l,z:s>>o-l,level:l};r=ln(r,u,u.x&1|(u.y&1)<<1|(u.z&1)<<2)}return r}function Si(n,e,i,s){const o=(1<<s)-1,r=1<<s-1;let l=8192,u=1;for(const h of[n,e,i]){const d=h&o;d*8<=r&&(l|=l>>u),(o-d)*8<=r&&(l|=l<<u),u*=3}return l}function Ai(n,e,{bounds:i,cmd:s}){const o=Wn.indexOf(e.coarse);if(o<0||e.owner!==s.owner||e.levels!==1<<e.level)return!1;const r=o%3,l=[e.x,e.y,e.z],u=e.pitch,h=(l[r]*8+(o<3?0:8))*u;if(o<3?i[r]<=h+u:i[r+3]>=h-u)return!1;const d=1<<Math.max(n.parents.length,e.parents.length),p=l.map(x=>Math.floor((x*8-1)/d)*d*u),m=l.map(x=>Math.ceil((x*8+9)/d)*d*u);return o<3?m[r]=h+u:p[r]=h-u,!Re(s,p,m,s.radius+u/32)}function Gn(n,e,i){return n.coarse!==e.coarse||n.fine!==e.fine?!0:n.dependencies.length===e.dependencies.length&&n.dependencies.every((s,o)=>s===e.dependencies[o])?!1:!i||!Ai(n,e,i)}function*qi(n,e,i,s,o,r){let l=0;const u=o?new Map(s.nodes):new Map;if(o)for(const[k,z]of s.nodes)o.has(ve(z.x>>z.level,z.y>>z.level,z.z>>z.level))&&u.delete(k);function h(k,z,B,U){const K=ve(k,z,B,U);if(u.has(K))return;const de=Yn(i,{x:k,y:z,z:B,level:U});!de||de===we||u.set(K,{x:k,y:z,z:B,level:U,node:de})}for(const{x:k,y:z,z:B,level:U,residentTarget:K}of n.values())if(r&&!(++l%128)&&(yield),!(o&&!o.has(ve(k>>U,z>>U,B>>U))))for(let de=K-1;de>=0;de--){const E=U-de;h(k>>E,z>>E,B>>E,de)}const d=(k,z,B,U)=>u.has(ve(k,z,B,U));function p(k,z,B,U,K,de,E){const re=u.get(ve(U,K,de,E)),{node:X}=re;if(!X||X===we)return!1;for(let oe=0;oe<8;oe++)if(!(U!==k&&(oe&1)!==+(U<k)||K!==z&&(oe>>1&1)!==+(K<z)||de!==B&&oe>>2!==+(de<B))&&(X.children?X.children[oe]:ln(X,kn(re,oe),oe)))return!0;return!1}const m=new Set,x=new Set,S=new Set;function G({x:k,y:z,z:B,level:U},K){const de=ve(k,z,B,U);for(let E=-1;E<=1;E++)for(let re=-1;re<=1;re++)for(let X=-1;X<=1;X++)K.add(de+X+65536*re+4294967296*E),o&&S.add(ve(k+X>>U,z+re>>U,B+E>>U))}if(s){for(const[k,z]of u){r&&!(++l%128)&&(yield);const B=s.nodes.get(k);B?B.node!==z.node&&At(B)!==At(z)&&G(z,x):G(z,m)}for(const[k,z]of s.nodes)r&&!(++l%128)&&(yield),u.has(k)||G(z,m)}const C=new Map;let V,ce;function qe(k,z){const B=s?.branches.get(k);if(B&&o&&!o.has(k)&&!S.has(k)&&B.levels===z)return C.set(k,B),B;ce=B?.masks,V=new Map,C.set(k,{levels:z,masks:V})}const ke=new Map;function fe({x:k,y:z,z:B,level:U},K,de){if(!de&&!x.has(K)&&ce?.has(K)){const P=ce.get(K);return V.set(K,P),P}let E=0,re=0;if(e==null){let P=1;for(let $=B-1;$<=B+1;$++)for(let Y=z-1;Y<=z+1;Y++)for(let ae=k-1;ae<=k+1;ae++,P<<=1)U&&!d(ae>>1,Y>>1,$>>1,U-1)?E|=P:d(ae,Y,$,U)&&p(k,z,B,ae,Y,$,U)&&(re|=P)}const X=[];if(E)for(let P=1;P<=U;P++){const $=ve(k>>P,z>>P,B>>P,U-P);if(ke.has($)){X.push(ke.get($));continue}let Y=0,ae=1;for(let me=-1;me<=1;me++)for(let F=-1;F<=1;F++)for(let _=-1;_<=1;_++,ae<<=1)d((k>>P)+_,(z>>P)+F,(B>>P)+me,U-P)||(Y|=ae);ke.set($,Y),X.push(Y)}for(;X.length;){const P=(1<<X.length)-1;let $=8192;for(const[Y,ae]of[[k,1],[z,3],[B,9]])(Y&P)===0&&($|=$>>ae),(Y&P)===P&&($|=$<<ae);if(X.at(-1)&$)break;X.pop()}const oe=Q(U),en=Array(6).fill(2*oe),pe=[];for(let P=1;P<=X.length;P++){const $=(1<<P)-1;let Y=8192;k&$?(k&$)===$&&(Y|=Y<<1):Y|=Y>>1,z&$?(z&$)===$&&(Y|=Y<<3):Y|=Y>>3,B&$?(B&$)===$&&(Y|=Y<<9):Y|=Y>>9,Y&=X[P-1],pe.push(P<4?Y:X[P-1]&Si(k,z,B,P));const ae=(2<<P)*oe;for(let me=0;me<6;me++)Y&Wn[me]&&(en[me]=ae)}const ie={coarse:E,fine:re,parents:X,dependencies:pe,pads:en};return V.set(K,ie),ie}return{masks:fe,nodes:u,branch:qe,branches:C,ancestors:m}}function Un(n,e){const i=n.delta,s=e.delta,o=n.from.map((C,V)=>C-e.from[V]),r=(C,V)=>C[0]*V[0]+C[1]*V[1]+C[2]*V[2],l=r(i,i),u=r(s,s),h=r(i,s),d=r(i,o),p=r(s,o),m=l*u-h*h,x=n.radius+e.radius+.5*Math.max(n.blend,e.blend),S=(C,V)=>(o[0]+C*i[0]-V*s[0])**2+(o[1]+C*i[1]-V*s[1])**2+(o[2]+C*i[2]-V*s[2])**2<=x*x,G=C=>Math.max(0,Math.min(1,C));if(m>0){const C=(h*p-u*d)/m,V=(l*p-h*d)/m;if(C>=0&&C<=1&&V>=0&&V<=1&&S(C,V))return!0}return S(0,G(p/(u||1)))||S(1,G((p+h)/(u||1)))||S(G(-d/(l||1)),0)||S(G((h-d)/(l||1)),1)}function Rt(n,e,i){return!n||n===e?e:e?n===we||e===we?we:!n.children&&!e.children?ct:{children:Array.from({length:8},(o,r)=>{const l=kn(i,r);return Rt(ln(n,l,r),ln(e,l,r),l)})}:n}function Gt(n,e,i){return!n||!Ue(i,e)?!1:n.add?Un(n.add,i):!n.children||n.children.some((s,o)=>Gt(s,kn(e,o),i))}function Ut(n,e,i){if(n===e)return!0;if(!n||!e||n===we||e===we)return!1;if(!i)return Qn(n)===Qn(e);if(!n.children||!e.children)return!1;for(let s=0;s<8;s++)if(!Ut(n.children[s],e.children[s],i-1))return!1;return!0}function Ii(n,e,i,s){const o=n.singleAdd;function r(){return n.requests===s.shared&&(n.requests=new Map(n.requests)),n.requests}if(e.coversFineStroke=!!(o&&o.level>e.level&&!o.complex&&Vt(o,e)),e.coversFineStroke&&(r().clear(),s.ok=!1),o&&e.carve&&(e.coversFineStroke||Ft(o,e)))return s.ok=!1,n.roots.clear(),r().clear(),n.singleAdd=null,n.levels|=1<<e.level,!0;const l=e.level,u=Q(l),h=i??0,d=i??Math.min(bn,l+1),p=Nn(e,an(h),h,u,e.blend+.5*u);if(!p)return!1;s.affected=new Set(p.map(m=>m.key));for(const m of p){const x=n.roots.get(m.key)?.node,S=Ot(x,m,e,d);s.ok&&!Ut(x,S,s.depth)&&(s.ok=!1),S?n.roots.set(m.key,{b:m,node:S}):n.roots.delete(m.key)}if(i==null&&l){const m=Nn(e,an(l),l,u,e.blend+.5*u);if(!m)return!1;for(const x of m){if(!Ue(e,x))continue;const S=n.requests.get(x.key);if(S?.residentTarget===l){e.fixedDetail&&!S.fixedDetail&&r().set(x.key,{...S,fixedDetail:!0});continue}if(s.ok){const G=Yn(n.roots,x);if(!G||G===we)continue;s.cut.nodes.has(ve(x.x>>1,x.y>>1,x.z>>1,l-1))||(s.ok=!1)}r().set(x.key,{...x,authoredLevel:l,residentTarget:l,fixedDetail:e.fixedDetail,stamp:e.sequence})}}if(n.requests.size&&(!s.ok||l<s.depth)){const m=s.affected;for(const[x,S]of n.requests){if(!m.has(ve(S.x>>S.level,S.y>>S.level,S.z>>S.level)))continue;const G=Yn(n.roots,S);(!G||G===we||Tt(e,S))&&(s.ok=!1,r().delete(x))}}return n.levels|=1<<l,n.singleAdd=n.fresh&&!e.carve?e:null,n.fresh=!1,!0}function tt(n,e){const i=an(n.level);return((n.x+.5)*i-e[0])**2+((n.y+.5)*i-e[1])**2+((n.z+.5)*i-e[2])**2}class Pi{clear(){this.pendingIdle=null,this.domains=new Map,this.cuts=new WeakMap,this.reducible=new WeakMap,this.rootOwners=new Map,this.eye=this.strokeView=null,this.pressure=!1,this.interior=this.coarsened=this.paged=this.sequence=0,this.nextOwner=1,this.rings=[],this.leaves=[]}constructor(e,i){this.capacity=e,this.fixed=i==null?null:i+Ze,this.clear()}canReduce(e){if(!this.reducible.has(e)){let i=!1;for(const s of e.requests.values())if(!s.fixedDetail&&s.residentTarget){i=!0;break}this.reducible.set(e,i)}return this.reducible.get(e)}*needsUpdate(e,i,s,o,r){let l=0;for(const u of this.domains.values())if(!u.fixedOnly)for(const h of u.requests.values()){r&&!(++l%256)&&(yield);const d=nt(h,e,i,o);if(d<h.residentTarget||s&&d>h.residentTarget)return!0}return!1}occupied(e,i){const{x:s,y:o,z:r,level:l}=e;if(this.fixed!=null){const h=this.fixed-l;for(const d of this.domains.values())if(!(d.singleAdd&&!Un(d.singleAdd,i))){if(h<=0){if(d.roots.has(ve(s>>-h,o>>-h,r>>-h,this.fixed)))return!0}else for(const{b:p}of d.roots.values())if(p.x>>h===s&&p.y>>h===o&&p.z>>h===r)return!0}return!1}const u=this.rootOwners.get(ve(s>>l,o>>l,r>>l));if(u)for(const h of u){const d=this.domains.get(h);if(!(d.singleAdd&&!Un(d.singleAdd,i))&&Yn(d.roots,e))return!0}return!1}plan(e,i,s){const o=!e&&i?.sliceMs>0,r=o&&this.pendingIdle||this.buildPlan(e,i,s,o);this.pendingIdle=null;const l=o?performance.now()+i.sliceMs:1/0;for(;;){const u=r.next();if(u.done)return u.value;if(performance.now()>=l){this.pendingIdle=r;return}}}*buildPlan(e,i,s,o){let r=0;const l=i?.pos??this.eye,u=i?.farPitch,h=this.rings.reduce((F,_)=>F+_,0),d=i?.softTarget&&(!e||e.fixedDetail)&&[...this.domains.values()].every(F=>F.fixedOnly),p=d?Math.floor(this.capacity*.9):i?.softTarget??1/0,m=d?Math.floor(this.capacity*.8):i?.lowTarget??p,x=h>(this.pressure?m:p),S=!x&&h<m&&i?.refine!==!1,G=S&&i?.refine===!0;if(!e){if(this.fixed!=null||!l||this.eye&&Math.abs(l[0]-this.eye[0])<24&&Math.abs(l[1]-this.eye[1])<24&&Math.abs(l[2]-this.eye[2])<24)return;const F=x&&(d||h>this.capacity||[...this.domains.values()].some(_=>this.canReduce(_)));if(!this.paged&&!F&&!(yield*this.needsUpdate(l,u,S,G,o))){this.eye=l;return}}const C=new Map(this.domains),V=new Set,ce={ok:!1,depth:this.rings.findLastIndex(Boolean)};let qe=this.nextOwner,ke;if(e){for(const L of s??[])L.owner&&V.add(L.owner);const F=Nn(e,an(0),0,Q(e.level),e.blend+.5*Q(e.level));if(!F)return null;if(this.fixed!=null)for(const L of C.keys())V.add(L);else for(const L of F)for(const I of this.rootOwners.get(L.key)??[]){if(V.has(I))continue;const q=C.get(I);(q.singleAdd?Un(q.singleAdd,e):Gt(q.roots.get(L.key).node,L,e))&&V.add(I)}let _=V.size?Math.min(...V):qe++;const ee=L=>this.cuts.get(C.get(L))?.leaves.length??0;for(const L of V)ee(L)>ee(_)&&(_=L);const N=C.get(_);ce.shared=V.size===1?N.requests:null;const Z={owner:_,fixedOnly:!!(e.fixedDetail&&(!N||N.fixedOnly)),levels:N?.levels??0,roots:new Map(N?.roots),requests:ce.shared??new Map(N?.requests),fresh:!N,singleAdd:V.size===1?N.singleAdd:null};for(const L of V){if(L===_)continue;const I=C.get(L);Z.levels|=I.levels,Z.fixedOnly&&=I.fixedOnly;for(const[q,{b:T,node:H}]of I.roots)Z.roots.set(q,{b:T,node:Rt(Z.roots.get(q)?.node,H,T)});for(const[q,T]of I.requests)(Z.requests.get(q)?.residentTarget??-1)<T.residentTarget&&Z.requests.set(q,T);C.delete(L)}if(e.sequence=this.sequence+1,e.owner=_,ce.cut=this.cuts.get(N),ce.ok=this.fixed==null&&V.size===1&&ce.cut&&this.leaves.length<=this.capacity&&(N.levels&1<<e.level)!==0&&e.level>=31-Math.clz32(N.levels),!Ii(Z,e,this.fixed,ce))return null;if(!e.complex&&!e.blend&&!e.carve&&Z.levels===1<<e.level){const L=e.radius+Q(e.level)/32,I=[...e.from.map((q,T)=>Math.min(q,e.to[T])-L),...e.from.map((q,T)=>Math.max(q,e.to[T])+L)];Z.bounds=I;for(const q of V){const T=this.domains.get(q).bounds;if(!T){Z.bounds=null;break}V.size===1&&(ke={bounds:T,cmd:e});for(let H=0;H<3;H++)I[H]=Math.min(I[H],T[H]),I[H+3]=Math.max(I[H+3],T[H+3])}}e.levels=Z.levels,C.set(_,Z)}let fe=!1,k=!1,z=i?.lodRequests??1/0,B=e&&i?.pos&&this.fixed==null?this.strokeView:null;const U=e&&i?.pos&&this.fixed==null&&(!B||l.some((F,_)=>Math.abs(F-B.eye[_])>=24)||e.to.some((F,_)=>Math.abs(F-B.to[_])>=24));if((U||e&&i?.softTarget&&this.fixed==null)&&(B={eye:l,to:e.to}),!e||U&&!i.softTarget)for(const[F,_]of C){let ee;for(const[N,Z]of _.requests){o&&!(++r%128)&&(yield);let L=nt(Z,l,u,G);if(!(!e&&L>Z.residentTarget&&!S)&&!(e&&(L>=Z.residentTarget||Z.stamp===e.sequence||Ue(e,Z)||(L=Math.max(L,nt(Z,e.to)),L>=Z.residentTarget)))&&L!==Z.residentTarget){if(!e&&Number.isFinite(z)){if(!z){k=!0;break}z--}!e&&L<Z.residentTarget-2&&(L=Z.residentTarget-2,k=!0),fe=!0,ee??=new Map(_.requests),ee.set(N,{...Z,residentTarget:L})}}ee&&C.set(F,{..._,requests:ee})}if(ce.ok&&!fe){const F=ce.cut,_=[],ee=Q(e.level);if(!F.runs){F.runs=[];for(let I=0;I<F.leaves.length;I+=32){const q=[1/0,1/0,1/0],T=[-1/0,-1/0,-1/0],H=Math.min(I+32,F.leaves.length);for(let J=I;J<H;J++){const le=F.leaves[J],Le=8*le.pitch,Be=[le.x,le.y,le.z];for(let xe=0;xe<3;xe++)q[xe]=Math.min(q[xe],Be[xe]*Le-le.pads[xe]),T[xe]=Math.max(T[xe],(Be[xe]+1)*Le+le.pads[xe+3])}F.runs.push({lo:q,hi:T,i:I,end:H})}}const N=e.radius+e.blend+3*ee,Z=e.from.map((I,q)=>Math.min(I,e.to[q])-N),L=e.from.map((I,q)=>Math.max(I,e.to[q])+N);for(const{lo:I,hi:q,i:T,end:H}of F.runs)if(!(q[0]<Z[0]||q[1]<Z[1]||q[2]<Z[2]||I[0]>L[0]||I[1]>L[1]||I[2]>L[2]))for(let J=T;J<H;J++){const le=F.leaves[J];Ue(e,le,ee,le.pads)&&_.push(le)}return this.cuts.set(C.get(e.owner),F),{domains:C,joined:V,edited:e.owner,nextOwner:qe,sequence:e.sequence,leaves:this.leaves,changed:_,local:!0,strokeView:B,eye:null,rings:this.rings,interior:this.interior,coarsened:this.coarsened,paged:this.paged}}const K=[...C.values()],de=e?.to??l;let E,re,X,oe=0,en=0;const pe=this.capacity,ie=e&&i?.activeBudget,P=e&&i?.activeBudget!=null,$=x&&(!e||ie);let Y,ae=$?Math.min(m,pe):pe;for(let F=0;;F++){let ee=function(I){if(!_.has(I)){const q=K[I],T=new Map(q.requests);_.set(I,T),K[I]={...q,requests:T},C.set(q.owner,K[I])}return _.get(I)};E=[],re=0;for(const{owner:I,levels:q,requests:T,roots:H}of K){const J=C.get(I),le=(!F||I!==e?.owner)&&this.cuts.get(J);if(le){re+=le.interior;for(const he of le.leaves)E.push(he);continue}const Le=J===this.domains.get(I);Le&&(X??=new Map(this.leaves.map(he=>[he.key,he])));const Be=E.length,xe=re,Te=this.cuts.get(this.domains.get(I)),nn=!F&&e&&I===e.owner&&Te&&V.size===1&&!fe&&this.fixed==null&&!e.coversFineStroke?ce.affected:null,{masks:un,nodes:cn,branch:_n,branches:Mn,ancestors:tn}=yield*qi(T,this.fixed,H,Te,nn,o),fn=nn&&e.radius+e.blend+3*Q(e.level)+2*Q(0),dn=nn&&e.from.map((he,ge)=>Math.min(he,e.to[ge])-fn),sn=nn&&e.from.map((he,ge)=>Math.max(he,e.to[ge])+fn),Ee=[],Dn=(he,ge,Ie)=>{const{x:ne,y:ue,z:Pe,level:ze}=he,je=ve(ne,ue,Pe,ze);if(Ie||=tn.has(je),cn.has(je))for(let _e=7;_e>=0;_e--){const Se=kn(he,_e),be=ln(ge,Se,_e);be&&Ee.push(Se,be,Ie)}else if(ge===we)re++;else{ge.children&&(re+=Qn(ge));const _e=Le&&X.get(I+"/"+je);if(_e){E.push(_e.changed?{..._e,changed:!1}:_e);return}const Se=un(he,je,Ie);let be=Se.leaf;(!be||be.levels!==q)&&(be={...he,key:I+"/"+je,pitch:Q(ze),owner:I,levels:q,coarse:Se.coarse,fine:Se.fine,parents:Se.parents,dependencies:Se.dependencies,pads:Se.pads,changed:!1},Se.leaf=be),E.push(e&&I===e.owner&&Ue(e,he,Q(e.level),Se.pads)?{...be,changed:!0}:be)}};for(const[he,{b:ge,node:Ie}]of H){const ne=_n(he,q);if(ne){re+=ne.interior;const ue=an(0),Pe=(ge.x+1)*ue>=dn[0]&&(ge.y+1)*ue>=dn[1]&&(ge.z+1)*ue>=dn[2]&&ge.x*ue<=sn[0]&&ge.y*ue<=sn[1]&&ge.z*ue<=sn[2];for(const ze of ne.leaves)E.push(Pe&&Ue(e,ze,Q(e.level),ze.pads)?{...ze,changed:!0}:ze)}else{const ue=E.length,Pe=re;for(Ee.push(ge,Ie,!1);Ee.length;){o&&!(++r%32)&&(yield);const je=Ee.pop(),_e=Ee.pop();Dn(Ee.pop(),_e,je)}const ze=Mn.get(he);ze.interior=re-Pe,ze.leaves=E.slice(ue).map(je=>je.changed?{...je,changed:!1}:je)}}E.length<=pe&&this.cuts.set(J,{nodes:cn,branches:Mn,interior:re-xe,leaves:E.slice(Be).map(he=>he.changed?{...he,changed:!1}:he)})}if(this.fixed!=null){if(E.length>this.capacity)return null;break}if(ie&&F){let I=0;for(const q of E){if(q.changed)continue;const T=Y.get(q.key);(!T||Gn(T,q,ke))&&I++}if(I>ie)return Y.size>pe?null:this.plan(e,{...i,activeBudget:0},s)}if(!e&&S&&E.length>p){this.eye=l;return}if(E.length<=ae||ie&&!F&&E.length<=pe*.8)break;if(P&&!ie)return null;if(ie&&!F&&(Y=new Map(E.map(I=>[I.key,I]))),$&&F&&E.length<=pe){k=!0;break}if(F>=2&&E.length<=pe)break;if(F===3){if(E.length>pe)return null;break}$||(ae=Math.floor(pe*.8));const _=new Map,N=[];for(let I=0;I<K.length;I++)for(const q of K[I].requests.values()){if(o&&!(++r%128)&&(yield),q.fixedDetail&&!d&&E.length<=pe||!q.residentTarget||e&&(q.stamp===e.sequence||Ue(e,q)))continue;let T=tt(q,de);if($&&E.length<=pe){if(e?T=Math.min(T,tt(q,l)):this.strokeView&&(T=Math.min(T,tt(q,this.strokeView.to))),T<24**2)continue;T/=Q(q.residentTarget)**2}N.push({index:I,b:q,dist:T})}if(!N.length){if(E.length<=pe)break;return null}if(ie){const I=N.reduce((H,J)=>H.dist>=J.dist?H:J),q=H=>{const J=H.level-H.residentTarget+1;return ve(H.x>>J,H.y>>J,H.z>>J,H.residentTarget-1)},T=q(I.b);for(const{index:H,b:J}of N)H!==I.index||q(J)!==T||(ee(H).set(J.key,{...J,residentTarget:J.residentTarget-1,pressureLimit:J.residentTarget-1}),oe++);continue}o&&(yield),N.sort((I,q)=>q.dist-I.dist);const Z=Math.max(Math.ceil(N.length/4),Math.ceil((E.length-ae)*1.5)),L=$&&E.length<=pe?Math.min(N.length,i.lodRequests??1/0,256,Math.max(8,2*(E.length-ae))):F===2?N.length:Math.min(N.length,Z);for(let I=0;I<L;I++){const{index:q,b:T}=N[I],H=F===2?0:T.residentTarget-1;ee(q).set(T.key,{...T,residentTarget:H,pressureLimit:H})}oe+=L}const me=Array(bn+1).fill(0);for(const F of E)me[F.level]++;return{domains:C,joined:V,air:ke,edited:e?.owner,nextOwner:qe,sequence:e?.sequence??this.sequence,leaves:E,strokeView:e?B:this.strokeView,local:e&&!oe&&!fe&&V.size<=1,eye:k||e?null:l,pressure:E.length>(x?m:p),rings:me,interior:re,coarsened:this.coarsened+oe,paged:en}}commit({leaves:e,joined:i,air:s,edited:o,local:r,changed:l,...u}){if(o&&!l&&this.fixed==null){for(const h of i)for(const d of this.domains.get(h).roots.keys()){const p=this.rootOwners.get(d);p.delete(h),p.size||this.rootOwners.delete(d)}for(const h of u.domains.get(o).roots.keys())this.rootOwners.has(h)||this.rootOwners.set(h,new Set),this.rootOwners.get(h).add(o)}this.leaves=e,Object.assign(this,u)}}const _i=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,Di=`struct Snapshot {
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
`,Ci=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
`,se=512,rn=32,Li=10**3,Ht=16,it=Ht+2,at=304,lt=224,Xe=24576,In=768,Jn=256,Ti=24,Ei=32,Vi=new ot,qt=new Uint32Array([0,1,0,0,0]),$e=new WeakMap,Qe=4,Ve=8,Fi=16,It=32,Oi=64,Ae=128,Ri=256,ut=2800,Hn=Ce+on;function Pt(n){return n.dense||(n.palette?(2147483648|n.colors-1<<16|n.palette)>>>0:0)}function st(n){return n>>>31?Pn*on-(n&65535)*(on/2):(n-1)*on}const On=n=>n>>>31?on/2:on,wn=[["params",In*Jn,Oi|Ve],["table",vn*16,Ae|Ve],["pool",xn*Ce,Ae|Qe|Ve],["jobs",Xe*32,Ae|Ve],["scratch",Math.max(rn*17**3*8,xn*512),Ae|Qe|Ve],["vertices",se*at*Ti,Ae|It|Qe|Ve],["appearance",se*at*Ei,Ae|It|Qe|Ve],["quads",se*lt*8,Ae],["draws",(12*se+102)*8,Ae|Qe|Ve],["indices",se*lt*6*4,Ae|Fi|Qe],["merged",20,Ae|Ri|Ve|Qe],["cellIds",rn*Li*4,Ae],["rings",se*48,Ae|Ve],["history",ut*Hn,Ae|Qe|Ve],["paintPool",Pn*on,Ae|Qe|Ve,16]],Nt=new Set([5,6,7,8,9,10,12]),Gi=wn.reduce((n,[,e],i)=>n+(Nt.has(i)?e:0),0),Ui=wn.reduce((n,[,e])=>n+e,0),_t=wn[9][1]+wn[10][1],mn={reclaim:[0,8],resolve:[0,3,4,12],compact_glass:[0,3,6,7,8,9,10,14,15],brush:[0,1,2,3,13,4,16],resample:[0,1,2,3,4,8,12,16],dual:[0,3,4,5,6,8,11,12],edges:[0,3,4,7,8,11,12],compact:[0,3,7,8,9,10,12]};for(const n of["resample","dual","edges"])mn[n+"_interior"]=mn[n+"_flat"]=mn[n];const rt=[2197,2926,3269,3485,3701,3917,4133,4349];function ft(n){const e=n?.backend,i=e?.device;return!!(e?.isWebGPUBackend!==!1&&e?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function Xi(n){return ft(n)&&$e.has(n.backend.device)}function Wt(n){return!!(n.createBindGroupLayout&&n.createPipelineLayout)}function Qt(n){const e=r=>n.createShaderModule({code:_i+`
`+r}),i=e(Di),s=e(`const vertexLimit = ${at}u;
const quadLimit = ${lt}u;
`+Ci);function o(r){if(!Wt(n))return"auto";const l=mn[r].map(u=>({binding:u,visibility:4,buffer:u===0?{type:"uniform",hasDynamicOffset:!0,minBindingSize:Jn}:{type:[1,3,12].includes(u)?"read-only-storage":"storage"}}));return n.createPipelineLayout({bindGroupLayouts:[n.createBindGroupLayout({entries:l})]})}return Object.keys(mn).map(r=>({label:"Clay V2 "+r,layout:o(r),compute:{module:r==="brush"?i:s,entryPoint:r}}))}const Rn=new WeakMap;function $i(n){if(!ft(n))return Promise.resolve(!1);const{device:e}=n.backend;if($e.has(e))return Promise.resolve(!0);if(!Rn.has(e)){const i=Promise.resolve().then(async()=>{if($e.has(e))return!0;if(!e.createComputePipelineAsync)Yt(e);else{const s=await Promise.all(Qt(e).map(async o=>[o.compute.entryPoint,await e.createComputePipelineAsync(o)]));$e.has(e)||$e.set(e,Object.fromEntries(s))}return!0}).catch(()=>!1).finally(()=>Rn.delete(e));Rn.set(e,i)}return Rn.get(e)}function Yt(n){if($e.has(n))return $e.get(n);const e=Object.fromEntries(Qt(n).map(i=>[i.compute.entryPoint,n.createComputePipeline(i)]));return $e.set(n,e),e}function Dt(n,e,i){const s=new Ct,o=new Mt(new Float32Array(18),6),r=new Mt(new Float32Array(24),8),l=new hi(new Uint32Array(3),1),u=new pi(new Uint32Array(5),1),h=[[o,5],[r,6],[l,9],[u,10]];for(const[p,m]of h)n.get(p).buffer=e[m];s.setAttribute("position",new gn(o,3,0)),s.setAttribute("normal",new gn(o,3,3)),s.setAttribute("color",new gn(r,3,0)),s.setAttribute("aRoughMetal",new gn(r,2,3)),s.setAttribute("aFlatness",new gn(r,2,5)),s.setIndex(l),s.setIndirect(u,0),s.boundingBox=new Oe,s.boundingSphere=new gi,s.userData.hasFacetedVertices=!1;const d=new vi(s,i);return d.name="Clay V2 WebGPU surface",d.visible=d.frustumCulled=!1,d.raycast=()=>{},{mesh:d,release(){for(const[p]of h)n.get(p).buffer={destroy(){}};s.dispose();for(const[p]of h)n.delete?.(p)}}}function Zi({renderer:n,material:e,group:i,baseVoxelSize:s=.006,displayLevel:o,maxPages:r=1/0,maxPaintSlots:l=Pn}={}){if(!Number.isSafeInteger(l)||l<0||l>Pn)throw new RangeError("Invalid paint limit");if(r!==1/0&&(!Number.isSafeInteger(r)||r<1))throw new RangeError("Invalid page limit");if(!Number.isFinite(s)||s<=0||o!=null&&(!Number.isInteger(o)||o<-Ze||o>bn-Ze))throw new RangeError("Invalid Clay V2 grid");const u=new Pi(se,o),h=[],d=new Zn,p=new Zn,m=new di,x=new ot,S=new Oe,G=new Oe,C=new Zn;let V=null,ce=0,qe=0,ke=0,fe=null;m.name="Clay V2",i?.add(m);const k=new ji,z=new Map,B=new Set,U=[],K=[],de=new Set,E=new Set;let re=!1;const X=new Uint32Array(In*64),oe=new Float32Array(X.buffer),en=new Uint32Array(Xe*4),pe=new Int32Array(Xe*4),ie=[],P=[],$=[],Y=new ot,ae=[],me=new Oe,F={},_={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,lastApplyCpuMs:0,lastHashUploadBytes:0,totalHashUploadBytes:0,discardedLodBlocks:0,reusedLodBlocks:0,recycledBlocks:0,displayVoxelSize:s/2**(o??0),visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let ee,N,Z,L,I=!1,q=0,T=0,H=0,J=[],le=0,Le=null;function Be(t){return _.lastRefusal=t,_.refusals++,F[t]=(F[t]??0)+1,!1}function xe(){if(I||!e||!ft(n))return!1;if(L)return ee===n.backend.device;ee=n.backend.device,N=wi(ee);const t=N.getStats();if(t.liveBytes+t.retiredBytes+Ui>t.limitBytes)return!1;try{return Z=Yt(ee),cn()?(L=h[0],!0):!1}catch(a){for(const f of P.splice(0))N.retire(f);return _.initializationError=a.message,!1}}let Te=!1;function nn(t){if(t.glass)return;for(const v of[9,10]){const[g,b,A]=wn[v],D="Clay V2 glass"+g[0].toUpperCase()+g.slice(1)+t.suffix,j=N.allocate({label:D,size:b,usage:A});if(!j)throw new Error("Glass allocation refused");t.owned.push(j),t.buffers[v+5]=j}const a=t.buffers.slice();a[9]=a[14],a[10]=a[15],t.glass=Dt(n.backend,a,e.getGlassVariant());const{mesh:f}=t.glass;f.geometry.setAttribute("aTranslucency",new gn(f.geometry.attributes.color.data,1,7)),f.geometry.boundingBox=t.mesh.geometry.boundingBox,f.geometry.boundingSphere=t.mesh.geometry.boundingSphere,f.geometry.userData=t.mesh.geometry.userData,bi(f),t.mesh.add(f)}function un(t){if(!(Te===t||typeof e?.getGlassVariant!="function")){Te=t;for(const a of h)t&&nn(a),a.glass&&(a.glass.mesh.visible=t)}}function cn(){const t=h.length,a=P.slice(),f=[];try{for(const[g,[b,A,D,j=g]]of wn.entries()){if(t&&!Nt.has(g))continue;const y="Clay V2 "+b+(t?"/"+t:""),c=N.allocate({label:y,size:A,usage:D});if(!c)throw new Error("Allocation refused");f.push(c),a[j]=c}const v={...Dt(n.backend,a,e),buffers:a,owned:f,suffix:t?"/"+t:"",groups:new Map,previous:[],ringInfo:new Uint32Array(se*12)};return t||P.push(...a),Te&&nn(v),m.add(v.mesh),h.push(v),!0}catch(v){for(const g of f)N.retire(g);return _.initializationError=v.message,!1}}function _n(t){const{liveBytes:a,retiredBytes:f,limitBytes:v}=N.getStats(),g=t?h.filter(b=>!b.glass).length:0;return v-a-f-g*_t}function Mn(t,a,f,v){const g=Te||t?.op===0&&t.paint>>>30&&e.getGlassVariant,b=Math.floor(_n(g)/(Gi+(g?_t:0)));if(b<0)return null;u.capacity=se*Math.min(r,h.length+b);const A=u.plan(t,a,f);if(A&&v&&!v(A))return!1;for(;A&&A.leaves.length>h.length*se;)if(!cn())return u.capacity=h.length*se,u.plan(t,a,f);return A}xe();function tn(t,a=0,f){const v=T++*64;return X.set([t,k.slotLimit,a,f?.levels??0,f?.owner??0],v),oe[v+5]=s,X[v+17]=+(o==null),f&&(oe.set([f.brushRadius,f.strength,...f.from,f.blend,...f.delta],v+6),oe[v+35]=127/32*Q(f.level),X[v+15]=f.paint,X.set([f.carve===2?2:f.op,f.shape,f.mask],v+16),oe[v+19]=f.tube,oe.set(f.rotation,v+20),oe.set(f.scale,v+24),oe.set(f.point,v+28),oe.set(f.normal,v+32)),v*4}function fn({x:t,y:a,z:f,slot:v},g=!1,b=0){const A=v|b<<16,D=q++*4;pe[D]=t,pe[D+1]=a,pe[D+2]=f,pe[D+3]=g?~A:A}function dn(t,a,f){const v=t.uniform??0,g=Pt(t),b=f.get(t);b&&(b.indexed?k.indexPaint(t,b.word):b.mixed?k.promote(t):t.uniform=b.word,f.delete(t));const A=Pt(t);en.set([v,g,t.uniform??0,A],q*4),fn(t,a,Xt(t.slot,g,A))}function sn(t){const a=t.page.retired??=new Uint32Array(16);a[t.slot>>5]|=1<<(t.slot&31),U.push(t.globalSlot)}function Ee(t,a){if(u.commit(t),ge=t.leaves,t.changed){for(const g of t.changed)B.add(z.get(g.key));return}if(V=null,a)for(const[g,b]of a){const A=z.get(g);A&&sn(A),b.generation=ce,z.set(g,b)}const f=t.local;if(a||ce++,!a)for(const g of t.leaves){if(f&&g.owner!==t.edited)continue;const b=z.get(g.key);b&&(b.generation=ce)}for(const g of z.values())f&&g.owner!==t.edited||g.generation===ce||(z.delete(g.key),B.delete(g),sn(g),_.recycledBlocks++);const v=L.mesh.geometry.boundingBox.makeEmpty();for(const g of t.leaves){let b=z.get(g.key);if(!b){const A=new Oe,D=U.pop()??qe++;b={...g,generation:ce,globalSlot:D,page:h[Math.floor(D/se)],slot:D%se,box:A},z.set(g.key,b),B.add(b)}if(b.parents===g.parents&&!g.changed&&!B.has(b)&&b.levels===g.levels){v.union(b.box);continue}Dn(b,g,t.air),v.union(b.box)}for(const{mesh:g}of h)g.geometry.boundingBox.copy(v),v.getBoundingSphere(g.geometry.boundingSphere),g.geometry.userData.hasFacetedVertices=L.mesh.geometry.userData.hasFacetedVertices;_.displayVoxelSize=Q(Math.max(0,t.rings.findLastIndex(g=>g)))*s}function Dn(t,a,f){const{x:v,y:g,z:b,pitch:A,coarse:D,fine:j}=a,y=1<<a.parents.length,c=A*s;t.box.min.set(v*8-y,g*8-y,b*8-y).multiplyScalar(c),t.box.max.set(v*8+8+y,g*8+8+y,b*8+8+y).multiplyScalar(c),(a.changed||Gn(t,a,f))&&B.add(t),t.levels=a.levels,t.parents=a.parents,t.dependencies=a.dependencies,t.coarse=D,t.fine=j}function he(t){const{coarse:a,fine:f,parents:v,level:g,levels:b,owner:A,page:{ringInfo:D}}=t,j=se*4+t.slot*8;v.some((W,R)=>D[j+R]!==W>>>0)&&(D.set(v,j),t.page.parentLo=Math.min(t.page.parentLo??se,t.slot),t.page.parentHi=Math.max(t.page.parentHi??0,t.slot+1));const y=g|v.length<<9,c=A<<8|b,w=4*t.slot;(D[w]!==a||D[w+1]!==f||D[w+2]!==y||D[w+3]!==c)&&(D.set([a,f,y,c],w),t.page.ringLo=Math.min(t.page.ringLo??se,t.slot),t.page.ringHi=Math.max(t.page.ringHi??0,t.slot+1))}let ge=[],Ie=0,ne=null;const ue=[],Pe=[],ze=Array.from({length:ut},(t,a)=>a);function je(){const{domains:t,nextOwner:a,sequence:f,eye:v,rings:g,interior:b,coarsened:A,paged:D,pressure:j}=u;return{hasGlass:Te,domains:t,nextOwner:a,sequence:f,eye:v,rings:g,interior:b,coarsened:A,paged:D,pressure:j,leaves:ge,bricks:Array.from(k.entries.values(),y=>({...y})),bounds:S.clone(),faceted:L.mesh.geometry.userData.hasFacetedVertices,pitch:_.authoredVoxelSize}}const _e=24;function Se(){if(!k.tombstones.size||ne||Pe.length||ie.length)return;const t=ue[0]?.state.sequence??u.sequence,a=k.reclaim(t,_e);a&&(_.reclaimedBricks=(_.reclaimedBricks??0)+a,xt())}function be(t){for(const a of t.slots.values())ze.push(a)}let Me=null;function Jt(t=18e3){if(!Number.isSafeInteger(t)||t<1||t>1e5)throw RangeError("event limit");Me={version:1,baseVoxelSize:s,displayLevel:o,limit:t,events:[],needsBaseline:!!(k.entries.size||Ie),truncated:!1}}function Kt(){const t=Me;return Me=null,t}function hn(t,a){if(Me.events.length===Me.limit){Me.truncated=!0;return}Me.events.push({type:t,time:performance.now(),...a})}function dt(){Me&&hn("begin"),Ie++}function ht(){return Me&&hn("end"),!Ie||--Ie||!ne?!1:(ne.overflow||ue.push(ne),ne=null,!0)}function pt(t){if(ne?.overflow)return!0;const a=new Set(t.flatMap(v=>v.bricks));let f=ne?.slots.size??0;for(const v of a)ne?.slots.has(v.slot)||f++;if(!ne){for(const v of Pe.splice(0))be(v);ue.length>=32&&be(ue.shift()),ne={state:je(),slots:new Map,paints:new Map}}if(f>ut){for(const v of ue.splice(0))be(v);return be(ne),ne.slots.clear(),ne.overflow=!0,!0}for(;ze.length<f-ne.slots.size;)be(ue.shift());return!0}function Xt(t,a,f){if(f&&!ne.overflow){const b=ne.paints.get(t);b?b[1]=f:ne.paints.set(t,[a,f])}const v=de.has(t);if(de.add(t),ne.overflow||ne.slots.has(t))return 0;const g=ze.pop();return ne.slots.set(t,g),v||E.has(g)?(E.add(g),g+1):(K.push(t,g,a),0)}function gt(t,a){if(Ie||!t.length)return!1;zn(),(ie.length||B.size)&&bt(),Me&&hn(t===ue?"undo":"redo");const f=t.pop(),{bricks:v,bounds:g,faceted:b,pitch:A,hasGlass:D,...j}=f.state;f.state=je();const y=ee.createCommandEncoder();for(const[w,W]of f.slots){const R=w*Ce,M=W*Hn;y.copyBufferToBuffer(P[2],R,P[4],0,Ce),y.copyBufferToBuffer(P[13],M,P[2],R,Ce),y.copyBufferToBuffer(P[4],0,P[13],M,Ce);const O=f.paints.get(w);if(O){const[te,ye]=O;ye&&y.copyBufferToBuffer(P[16],st(ye),P[4],0,On(ye)),te&&y.copyBufferToBuffer(P[13],M+Ce,P[16],st(te),On(te)),ye&&y.copyBufferToBuffer(P[4],0,P[13],M+Ce,On(ye)),O.reverse()}}ee.queue.submit([y.finish()]),a.push(f),un(D);const c=ue[0]?.state.sequence??j.sequence;k.restore(v.filter(w=>!(w.buriedAt<=c))),S.copy(g),_.authoredVoxelSize=A,L.mesh.geometry.userData.hasFacetedVertices=b,u.clear();for(const[w,W]of j.domains)for(const R of W.roots.keys())u.rootOwners.has(R)||u.rootOwners.set(R,new Set),u.rootOwners.get(R).add(w);Ee(j);for(const w of z.values())B.add(w);if(!z.size){J=[];for(const w of h)w.previous=[],w.mesh.visible=!1,ee.queue.writeBuffer(w.buffers[10],0,new Uint32Array([0,1,0,0,0]))}return!0}let Cn=0;function $t(){const t=Cn;return Cn=0,t}function Zt(t){const a=performance.now(),f=!Ie;f&&dt();try{const v=ni(t);if(Me&&!Me.truncated&&v){const g=t.color,b={...t,color:g?.isColor?g.clone().convertLinearToSRGB().toArray():g};b.quaternion?.isQuaternion&&(b.quaternion=b.quaternion.toArray()),hn("segment",{segment:JSON.parse(JSON.stringify(b))})}return v}finally{f&&ht(),_.lastApplyCpuMs=performance.now()-a,Cn=Math.max(Cn,_.lastApplyCpuMs)}}function ei(t,a,f){for(let v=t.level-1;v>=0;--v){if(!(a&1<<v))continue;const g=t.level-v,b=1<<g;for(let A=t.z>>g;A<=Math.floor((t.z+1)/b);A++)for(let D=t.y>>g;D<=Math.floor((t.y+1)/b);D++)for(let j=t.x>>g;j<=Math.floor((t.x+1)/b);j++){const y=k.entries.get(ve(j,D,A,v));if(!y||y.buried||!f.has(y.owner))continue;const c=u.domains.get(y.owner)?.singleAdd;if(c&&!c.complex&&!c.blend&&c.level===v){const w=Q(t.level),W=[t.x*8*w,t.y*8*w,t.z*8*w];if(!Re(c,W,W.map(R=>R+8*w),c.radius+4*w+1.8*Q(v)))continue}return!0}}return!1}function ni(t){if(!xe())return Be("unavailable");const a=zi(t,s);if(!a)return Be("invalid segment");if(a.fixedDetail=!!t.fixedDetail,a.carve&&!z.size)return!1;if(a.op>=3){if(a.op===3&&!a.mask)return!1;const y=new Map;for(const M of k.entries.values()){if(M.buried)continue;const{x:O,y:te,z:ye,level:De,owner:Je}=M,Ge=8*Q(De),Ke=[O*Ge,te*Ge,ye*Ge];if(!Re(a,Ke,Ke.map(An=>An+Ge),a.radius))continue;const We=Je*8+De;y.has(We)||y.set(We,{owner:Je,level:De,bricks:[]}),y.get(We).bricks.push(M)}const c=[...y.values()],w=c.reduce((M,O)=>M+O.bricks.length,0);if(!w)return!1;if(q+w+2*z.size>Xe||T+c.length+Math.ceil(z.size/rn)+it*h.length-1>In)return Be("command capacity");if(a.op===3&&(a.mask&a.paint)>>>30&&e.getGlassVariant&&_n(!0)<0)return Be("display capacity");const W=k.planPaint(c,a,null,l);if(!W)return Be("dense paint capacity");if(!pt(c))return!1;Le??=le;for(const{owner:M,level:O,bricks:te}of c){const ye=q;for(const Je of te)dn(Je,!1,W);const De=u.domains.get(M).levels&(2<<O)-1;ie.push(["brush",tn(ye,O,{...a,owner:M,levels:De}),8,te.length])}if(a.op===7&&ie.push(M=>{for(const{bricks:O}of c)for(const{slot:te}of O)M.copyBufferToBuffer(P[4],te*512,P[2],te*Ce,512)}),a.op===3&&(a.mask&a.paint)>>>30&&un(!0),a.op===3&&a.mask&3<<28&&(a.paint>>>28&3)===2)for(const M of h)M.mesh.geometry.userData.hasFacetedVertices=!0;if(a.op===4||a.op===6){const M=Q(a.level)*s*1.5;S.expandByScalar(M).intersect(L.mesh.geometry.boundingBox)}const R=new Map;for(const{owner:M,level:O}of c)R.set(M,Math.max(R.get(M)??0,Q(O)));if(a.op!==3){const M=new Map(u.domains);for(const O of R.keys()){const te=M.get(O);(te.singleAdd||te.bounds)&&M.set(O,{...te,singleAdd:null,bounds:null})}u.domains=M}vt(a,Math.max(...R.values())),Kn(M=>R.has(M.owner));for(const M of z.values()){const O=R.get(M.owner);if(!O)continue;const te=8*M.pitch,ye=(2<<M.parents.length)*M.pitch+O,De=[M.x*te-ye,M.y*te-ye,M.z*te-ye];Re(a,De,De.map(Je=>Je+te+2*ye),a.radius)&&B.add(M)}return!0}const f=k.plan(a,y=>u.occupied(y,a));if(f?.length===0)return!1;if(!f)return Be("authored capacity");const v=u.coarsened,g=new Set;let b;const A=Mn(a,fe,f[0]?.bricks,y=>{for(const c of f)c.level>a.level&&(c.bricks=c.bricks.filter(w=>y.joined.has(w.owner)?(Tt(a,w)&&g.add(w),!0):!1));return b=k.planPaint(f,a,g,l),b!==null});if(A===!1)return Be("dense paint capacity");if(!A)return Be("display capacity");if(A.joined.size>1){const y=new Map;for(const c of A.joined)for(const w of k.owners.get(c)??[]){if(w.buried||g.has(w))continue;const W=w.level,R=a.levels&~u.domains.get(w.owner).levels&(1<<W)-1;if(!R||!ei(w,R,A.joined))continue;const M=W<<8|R;y.has(M)||y.set(M,{level:W,parents:R,bricks:[]}),y.get(M).bricks.push(w)}f.unshift(...[...y.values()].sort((c,w)=>c.level-w.level))}const D=A.leaves.length,j=f.reduce((y,c)=>y+c.bricks.length,0);if(q+j+2*D>Xe||T+f.length+Math.ceil(D/rn)+it*h.length-1>In)return Be("command capacity");if(!j||!pt(f))return!1;if(A.joined.size>1){for(const y of A.joined)if(y!==a.owner){for(const c of k.owners.get(y)??[])k.setOwner(c,a.owner);k.owners.delete(y)}for(let y=4;y<T*64;y+=64)A.joined.has(X[y])&&(X[y]=a.owner);H=0}Le??=le;for(const{level:y,bricks:c,parents:w}of f){if(!c.length)continue;const W=q;for(const M of c){const O=M.slot===void 0;O&&(k.insert(M),k.setOwner(M,a.owner)),k.setBurial(M,g.has(M)?a.sequence:void 0),dn(M,O||M.buried,b)}const R=w?{...a,carve:2,levels:w}:a;ie.push(["brush",tn(W,y,R),8,c.length])}if(a.op===0&&a.paint>>>30&&un(!0),_.authoredVoxelSize=Q(a.level)*s,(a.paint>>>28&3)===2&&(L.mesh.geometry.userData.hasFacetedVertices=!0),Kn(y=>A.joined.has(y.owner)&&(A.joined.size>1||Ue(a,y,Q(a.level),y.pads)),D),Ee(A),vt(a,Q(a.level)),fe?.activeBudget&&A.coarsened>v&&(fe.activeBudget=0),a.carve&&!A.domains.get(a.owner).roots.size)for(const y of k.owners.get(a.owner)??[])k.setBurial(y,a.sequence);return z.size?a.carve?S.intersect(L.mesh.geometry.boundingBox):(G.makeEmpty().expandByPoint(C.fromArray(a.from)).expandByPoint(C.fromArray(a.to)).expandByScalar(a.radius+1.5*Q(a.level)),G.min.multiplyScalar(s),G.max.multiplyScalar(s),S.union(G)):S.makeEmpty(),!0}const Ln=8192;let He=Ln,Fe=null;const Ye=24,ti=1700,Tn=2100;let Ne=new Map,En=null,Bn=0;function Kn(t,a=0){if(u.pendingIdle=null,!Fe&&!Ne.size)return;Fe&&(Ne=Fe.ready),Fe=null;const f=h.length*se-a;for(const[v,g]of Ne)Ne.size<=f&&!t(g)||(Ne.delete(v),sn(g),_.discardedLodBlocks++)}function zn(){Kn(()=>!0)}function ii(t){const a=fe.pos,f=Bn>=10;if(!En||a.some((D,j)=>Math.abs(D-En[j])>3)?(En=a,Bn=0):Bn++,(t||z.size>Ye)&&(fe.refine=Bn>=10,!f&&fe.refine&&(u.eye=null)),!Fe){const D=t||z.size>Tn,j=t&&z.size>1024?1:0,y=D?{...fe,lodRequests:He,sliceMs:j}:fe,c=Mn(null,y);if(u.pendingIdle)return;if(!c){zn();return}if(2*c.leaves.length>Xe||Math.ceil(c.leaves.length/rn)+it*h.length-1>In)return;if(!D&&c.leaves.length<=Tn)return zn(),Ee(c);const w=new Map;ce++;const W=c.leaves.filter(R=>{const M=z.get(R.key);if(M&&(M.generation=ce),M&&!Gn(M,R))return!1;const O=Ne.get(R.key);return!O||O.levels!==R.levels||Gn(O,R)?!0:(Ne.delete(R.key),w.set(R.key,O),!1)});if(zn(),_.reusedLodBlocks+=w.size,W.length<=Ye)return He=Math.min(Ln,He*2),Ee(c,w);for(;W.length+w.size-Ye>h.length*se-z.size&&h.length*se<u.capacity&&cn(););if(W.length+w.size-Ye>h.length*se-z.size){if(Ne=w,He>1){He=Math.floor(He/2);return}return}Fe={plan:c,pending:W,ready:w}}const{plan:v,pending:g,ready:b}=Fe;if(g.length<=Ye)return Fe=null,He=Math.min(Ln,He*2),Ee(v,b);const A=Math.min(Ye,g.length-Ye);for(let D=0;D<A;D++){const j=g.pop(),y=U.pop()??qe++,c={...j,globalSlot:y,page:h[Math.floor(y/se)],slot:y%se,box:new Oe};Dn(c,j),b.set(j.key,c),B.add(c)}}function vt(t,a){const f=t.radius+t.blend+.5*a,v=new Oe().expandByPoint(C.fromArray(t.from)).expandByPoint(C.fromArray(t.to)).expandByScalar(f+2*a);ae.push({cmd:t,box:v,radius:f,step:a})}function si(t){const a=8*t.pitch,f=(2<<t.parents.length)*t.pitch;me.min.set(t.x*a-f,t.y*a-f,t.z*a-f),me.max.copy(me.min).addScalar(a+2*f);for(const{cmd:v,box:g,radius:b,step:A}of ae){if(!g.intersectsBox(me))continue;const{min:D,max:j}=me,y=2*A,c=[D.x-y,D.y-y,D.z-y],w=[j.x+y,j.y+y,j.z+y];if(Re(v,c,w,b))return!0}return!1}let Vn,Fn,yt,jn=0,Sn=1/0;const Xn=[];function ri(t,a){const f=oi(t,a);return!fe||a||ie.length||B.size||_.visibilityFallback==="stereo all-miss"||(ii(t.isArrayCamera||t.cameras?.length>0),V)?f:mt(t,a)}function oi(t,a){m.updateWorldMatrix(!0,!0,!0),_.visibilityFallback=null;const f=t?.cameras?.[0]??t;x.equals(m.matrixWorld)?ke&&ke--:(zn(),x.copy(m.matrixWorld),ke=12),fe=null;const v=!ke&&o==null;if(f?.matrixWorld&&v){t.cameras?.length||f.updateWorldMatrix?.(!0,!1),d.setFromMatrixPosition(f.matrixWorld);const g=t.cameras?.[1]?.matrixWorld;if(g&&d.lerp(p.setFromMatrixPosition(g),.5),m.worldToLocal(d).divideScalar(s),Number.isFinite(d.lengthSq())&&m.matrixWorld.determinant()!==0){fe={pos:d.toArray(),softTarget:Tn,lowTarget:ti};const b=t.isArrayCamera||t.cameras?.length>0;b&&(fe.activeBudget=Ye),b&&!a&&z.size<=Tn&&(fe.farPitch=480)}}return mt(t,a)}function mt(t,a){const f=V??=[...z.values()];if(!t)return Vn=null,jn=0,f;const v=t.isArrayCamera||t.cameras?.length>0,g=v?t.cameras:[t];!v&&(ke||o!=null)&&t.updateWorldMatrix?.(!0,!1);let b=0,A=f===Vn&&le<Sn;function D(y,c=0){A&&!(Xn[b]===y||c&&Math.abs(Xn[b]-y)<=c)&&(A=!1),b++}function j(y){b=0;const c=y?w=>{Xn[b++]=w}:D;c(v),c(a),c(g?.length),c(v&&a&&ae.length?le:0);for(const w of m.matrixWorld.elements)c(w);for(const w of g??[]){c(w?.coordinateSystem??t.coordinateSystem),c(w?.reversedDepth??t.reversedDepth);for(const W of[w?.projectionMatrix,w?.matrixWorldInverse,w?.matrixWorld])if(c(W?.isMatrix4),W?.isMatrix4)for(const R of W.elements)c(R,1e-6)}}return j(!1),A?(_.visibilityFallback=yt,Fn):(j(!0),Vn=f,Fn=ai(f,t,a,v,g),yt=_.visibilityFallback,Fn)}function ai(t,a,f,v,g){const b=jn;jn=0,Sn=1/0;function A(j){return _.visibilityFallback=j,t}if(!g?.length)return A("waiting for eyes");for(let j=0;j<g.length;j++){const y=g[j],c=y?.projectionMatrix,w=y?.matrixWorldInverse,W=y?.coordinateSystem??a.coordinateSystem??Bt;if(!c?.isMatrix4||!w?.isMatrix4||c.equals(Vi)||W!==Bt&&W!==yi)return A("invalid eye");Y.multiplyMatrices(c,w).multiply(m.matrixWorld);const R=Y.determinant();if(!Number.isFinite(R)||R===0)return A("invalid transform");const M=$[j]??=new mi;if(M.setFromProjectionMatrix(Y,W,y.reversedDepth??a.reversedDepth),M.planes.some(O=>!Number.isFinite(O.constant+O.normal.lengthSq())))return A("invalid frustum")}function D(j){for(let y=0;y<g.length;y++)if($[y].intersectsBox(j.box))return!0;return!1}if(!f||!v){const j=t.filter(D);return v&&!j.length?A("stereo all-miss"):j}if(!t.some(D))return A("stereo all-miss");for(let j=0;j<g.length;j++)for(const y of $[j].planes)y.constant+=2*s;return jn=le,t.filter(j=>{if(D(j)||ae.length&&si(j))j.hideAt=1/0;else{if(j.visibleAt!==b||(j.hideAt=Math.min(j.hideAt,le+2),le>=j.hideAt))return!1;Sn=Math.min(Sn,j.hideAt)}return j.visibleAt=le,!0})}function $n(t,a,f,v,g,{buffers:b,groups:A,suffix:D}=L){const j=Z[a];let y=A.get(j);y||A.set(j,y=new Map);const c=Wt(ee),w=c?0:f;y.has(w)||y.set(w,ee.createBindGroup({label:"Clay V2 "+a+D,layout:j.getBindGroupLayout(0),entries:mn[a].map(W=>({binding:W,resource:W===0?{buffer:b[0],offset:w,size:Jn}:{buffer:b[W]}}))})),t.setPipeline(j),t.setBindGroup(0,y.get(w),c?[f]:void 0),t.dispatchWorkgroups(v,g,1)}function li(){if(!xe())return!1;if(re)return!0;const t=ee.createCommandEncoder(),a=new Uint32Array(128),f=new Float32Array(a.buffer);a.set([0,1,0,1,1]),f.set([s,32,1,64,64,64],5),a[15]=16746496,f[23]=1,f.set([1,1,1],24),f[35]=127/32*16,a.set([1,1],64),f[69]=s,a[81]=1;const v=ee.queue;v.writeBuffer(P[0],0,a),v.writeBuffer(P[1],0,new Uint32Array([0,0,0,32769])),v.writeBuffer(P[3],0,new Int32Array([0,0,0,-1,0,0,0,0])),v.writeBuffer(P[3],Xe*16,new Uint32Array([0,0,a[15],0])),v.writeBuffer(P[12],0,new Uint32Array([0,0,0,257])),v.writeBuffer(P[10],0,new Uint32Array([0,1,0,0,0]));const g=t.beginComputePass();$n(g,"brush",0,8,1);for(const[b,A]of[["resample_interior",27],["resolve",1],["dual_interior",12],["edges_interior",8],["compact",1]])$n(g,b,Jn,A,1);g.end();for(const[b,A]of[[0,512],[1,16],[2,Ce],[3,32],[8,8],[10,4],[12,16]])t.clearBuffer?.(P[b],0,A);return ee.queue.submit([t.finish()]),re=!0,!0}function xt(){const t=k.uploadHash(ee.queue,P[1]);_.lastHashUploadBytes+=t,_.totalHashUploadBytes+=t,H=k.revision}function bt(t,{strokeActive:a=!1}={}){le++,_.lastHashUploadBytes=0;const f=performance.now(),v=ie.length>0;if(!v&&L&&!I&&Se(),!z.size&&!v||!xe())return!1;const g=ri(t,a);if(ae.length=0,Me&&!Me.truncated){const c=t?.cameras??(t?[t]:[]);hn("frame",{strokeActive:a,world:m.matrixWorld.toArray(),stereo:!!t?.cameras,eyes:c.map(w=>({world:w.matrixWorld.toArray(),projection:w.projectionMatrix?.toArray(),coordinateSystem:w.coordinateSystem,reversedDepth:w.reversedDepth})),brushJobs:q,meshJobs:B.size,blocks:z.size})}if(!ie.length&&!B.size&&J.length===g.length&&(g===J||g.every((c,w)=>J[w]===c)))return J=g,_.lastComputeCpuMs=performance.now()-f,!1;_.lastBrushBricks=q,_.lastDisplayBlocks=B.size;const b=ee.queue,A=g===J;for(const c of h)c.shown=A?c.previous:[],(c.pending??=[]).length=0;const D=q;for(const c of B)he(c),c.page.pending.push(c);if(B.clear(),!A)for(const c of g)c.page.shown.push(c);for(const c of h){if(c.retired){const M=tn(0);X.set(c.retired,M/4+36),ie.push(["reclaim",M,se/64,1,c]),c.retired=null}const w=c.shown,W=A||w.length===c.previous.length&&w.every((M,O)=>M===c.previous[O]);if(!c.pending.length&&W)continue;const R=c.batches??=Array.from({length:Ht},()=>[]);for(const M of R)M.length=0;for(const M of c.pending){const O=M.parents.length,te=O&&M.parents.findIndex(Boolean)===O-1;R[M.coarse?(te?8:1)+O:0].push(M)}if(c.ringHi){const M=c.ringLo*4;b.writeBuffer(c.buffers[12],M*4,c.ringInfo,M,c.ringHi*4-M),c.ringLo=se,c.ringHi=0}if(c.parentHi){const M=se*4+c.parentLo*8;b.writeBuffer(c.buffers[12],M*4,c.ringInfo,M,(c.parentHi-c.parentLo)*8),c.parentLo=se,c.parentHi=0}for(const[M,O]of R.entries()){if(!O.length)continue;const te=M>8,ye=te?"_flat":M?"":"_interior",De=M-(te?8:1),Je=M?te?2197+rt[De]-rt[De-1]:rt[De]:1728;for(let Ge=0;Ge<O.length;Ge+=rn){const Ke=tn(q),We=Math.min(rn,O.length-Ge);o==null&&te&&(X[Ke/4+17]=2);for(let An=Ge;An<Ge+We;An++)fn(O[An]);ie.push(["resample"+ye,Ke,Math.ceil(Je/64),We,c]),o==null&&ie.push(["resolve",Ke,te?2:M?De+1:1,We,c]),ie.push(["dual"+ye,Ke,M?16:12,We,c],["edges"+ye,Ke,M?12:8,We,c])}}if(!(Fe&&W)){if(b.writeBuffer(c.buffers[10],0,qt),Te&&b.writeBuffer(c.buffers[15],0,qt),w.length){const M=tn(q);for(const O of w)fn(O);ie.push([Te?"compact_glass":"compact",M,w.length,1,c])}c.previous=w,c.mesh.visible=w.length>0,c.glass&&(c.glass.mesh.visible=Te)}}H!==k.revision&&xt(),T&&b.writeBuffer(P[0],0,X,0,T*64),D&&b.writeBuffer(P[3],Xe*16,en,0,D*4),q&&b.writeBuffer(P[3],0,pe,0,q*4);const j=ee.createCommandEncoder();if(j.copyBufferToBuffer)for(let c=0;c<K.length;c+=3){j.copyBufferToBuffer(P[2],K[c]*Ce,P[13],K[c+1]*Hn,Ce);const w=K[c+2];w&&j.copyBufferToBuffer(P[16],st(w),P[13],K[c+1]*Hn+Ce,On(w))}let y;for(const c of ie)if(typeof c=="function"){if(!j.copyBufferToBuffer)continue;y?.end(),y=null,c(j)}else y??=j.beginComputePass(),$n(y,...c);return y?.end(),b.submit([j.finish()]),re=!0,Le!==null&&(_.triggerToSubmitFrames=le-Le),Le=null,J=g,de.clear(),E.clear(),q=T=K.length=ie.length=0,v&&Se(),_.lastComputeCpuMs=performance.now()-f,!0}function wt(){fe=null,Vn=Fn=null,ae.length=jn=0,_.lastHashUploadBytes=0,Sn=1/0,ke=0,x.identity(),Me&&hn("clear"),un(!1);for(const t of[...ue,...Pe])be(t);ne&&be(ne),ne=null,ge=[],ue.length=Pe.length=Ie=0,S.makeEmpty(),k.clear(),V=null,z.clear(),Fe=En=null,Ne=new Map,qe=Bn=0,He=Ln,U.length=0,u.clear(),B.clear(),de.clear(),E.clear(),H=q=T=K.length=ie.length=0,Le=null,J=[],_.visibilityFallback=null;for(const t of h){t.retired=new Uint32Array(16).fill(4294967295),t.previous=t.shown=[],t.pending=[];const{mesh:a}=t;a.visible=!1,a.geometry.boundingBox.makeEmpty(),a.geometry.boundingSphere.makeEmpty(),a.geometry.userData.hasFacetedVertices=!1}}function ui(){if(I||(I=!0,wt(),m.removeFromParent(),!L))return;const t=ee.queue.onSubmittedWorkDone?.()??Promise.resolve();for(const a of h.splice(0)){a.mesh.removeFromParent(),a.glass&&t.then(a.glass.release,a.glass.release),t.then(a.release,a.release);for(const f of a.owned)N.retire(f,t);a.groups.clear()}P.length=0,L=null}function ci(t){t.lastApplyCpuMs=_.lastApplyCpuMs,t.lastComputeCpuMs=_.lastComputeCpuMs,t.displayBlocks=z.size,t.visibleBlocks=J.length,t.activeBricks=k.entries.size,t.densePaintBricks=k.paintLimit-k.freePaint.length,t.indexedPaintBricks=k.indexedCount,t.lastHashUploadBytes=_.lastHashUploadBytes,t.refusals=_.refusals}function kt(){const t=N?.getStats(),a=s*Q(Math.max(0,k.levels.findLastIndex(v=>v))),f=s*Q(Math.max(0,k.levels.findIndex(v=>v)));return{..._,refusalCounts:{...F},lastSubmittedBlocks:J.length,canUndo:!!ue.length,canRedo:!!Pe.length,historyDepth:ue.length,hasGlass:Te,tableRevision:k.revision,displayPages:h.length,displayCapacity:h.length*se,...k.getStats(),authoredCapacity:xn,densePaintBricks:k.paintLimit-k.freePaint.length,indexedPaintBricks:k.indexedCount,reservedPalettes:k.paletteLimit-k.freePalettes.length,densePaintCapacity:l-Math.ceil(k.paletteLimit/2),voxelSize:f,minVoxelSize:a,chunks:k.entries.size,meshChunks:z.size,triangles:z.size?null:0,meshBackend:"gpu",activeBricks:k.entries.size,displayBlocks:z.size,interiorBlocks:u.interior,coarsenedRequests:u.coarsened,pagedBlocks:u.paged,displayRings:u.rings.slice(),ringBias:0,pendingLodBlocks:Fe?.pending.length??0,lodSettling:!!u.pendingIdle||u.eye===null||fe?.refine===!1,pendingDisplayBlocks:B.size,visibleBlocks:J.length,gpuPeakBytes:t?.peakBytes??0,gpuLiveBytes:t?.liveBytes??0,gpuRetiredBytes:t?.retiredBytes??0,ready:!!L&&!I}}function fi(t=new Oe){return t.copy(S)}return{startRecording:Jt,stopRecording:Kt,beginStroke:dt,endStroke:ht,undo:()=>gt(ue,Pe),redo:()=>gt(Pe,ue),applyStrokeSegment:Zt,warmupGpu:li,flushCompute:bt,getBounds:fi,getMeshGroup:()=>m,clear:wt,dispose:ui,takeApplyPeak:$t,samplePerf:ci,getStats:kt,getTelemetry:kt}}function es(n,e){const i=new Oe,s=new Ct;s.boundingBox=new Oe;const o={visible:!0,geometry:s},r=new Map,l=new Map([["v2",o]]);function u(d=new Oe){return xi(n,d),e.v2Engine?d.union(e.v2Engine.getBounds(i)):d}function h(){const d=n.getStats(),p=e.v2Engine?.getStats();if(!p)return d;const m={canUndo:p.canUndo,canRedo:p.canRedo};return p.meshChunks?{...d,...m,chunks:d.chunks+p.chunks,meshChunks:d.meshChunks+p.meshChunks,vertices:null,triangles:null,renderedTriangles:null,meshBackend:"gpu",voxelSize:d.chunks?Math.max(d.voxelSize,p.voxelSize):p.voxelSize,minVoxelSize:d.chunks?Math.min(d.minVoxelSize,p.minVoxelSize):p.minVoxelSize}:{...d,...m}}return new Proxy(n,{set:(d,p,m)=>Reflect.set(d,p,m),get(d,p){if(p==="getStats")return h;if(p==="getBounds")return u;if((p==="meshBackend"||p==="chunkMeshes"||p==="hasInstalledSurface")&&e.v2Engine&&!e.v2Engine.getBounds(i).isEmpty())return p==="meshBackend"?"v2":p==="hasInstalledSurface"?!0:(d.meshBackend==="cpu"?s.boundingBox.copy(i):u(s.boundingBox),d.chunkMeshes.size?new Map(d.chunkMeshes).set("v2",o):l);const m=d[p];return typeof m!="function"?m:(r.has(m)||r.set(m,m.bind(d)),r.get(m))}})}export{Ei as APPEARANCE_BYTES,Ui as ARENA_BYTES,ji as AuthoredPool,zt as LIMIT_BYTES,se as PAGE_BLOCKS,Gi as PAGE_BYTES,lt as SLOT_QUADS,at as SLOT_VERTICES,ki as V2Allocator,Ti as VERTEX_BYTES,Xi as areClayV2PipelinesReady,Mi as brushLevel,Zi as createClayV2Engine,es as createV2LayerView,ft as isWebGPUReady,$i as prewarmClayV2Pipelines};
