import{G as Ce,e as _e,g as we,B as Ee,a3 as ge,a as Ie,e4 as Pe,a4 as N,a1 as Fe,d as Re,dt as Te}from"./OrbitControls-B3DnL_jJ.js";const be=160*1024*1024,ie=new WeakMap;function qe(e){return ie.has(e)||ie.set(e,new De(e)),ie.get(e)}class De{#t=new Map;#e=0;#n=0;#r=0;constructor(n){this.device=n}allocate(n){const{size:i}=n,t=this.#e+this.#n+i;if(!Number.isSafeInteger(i)||i<=0||i%4||t>be)return null;let a;try{a=this.device.createBuffer(n)}catch{return null}return a?(this.#t.set(a,i),this.#e+=i,this.#r=Math.max(t,this.#r),a):null}retire(n,i){const t=this.#t.get(n);if(!t)return;this.#t.delete(n),this.#e-=t,this.#n+=t;const a=()=>{n.destroy(),this.#n-=t};if(!i)a();else return i.then(a,a)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#n,peakBytes:this.#r,limitBytes:be}}}const J=4096,Ve=656*4,H=J*2,U=3;function Ge(e,n,i,t=0){return e+32768+65536*(n+32768+65536*(i+32768+65536*t))}const W=e=>Math.max(0,Math.min(1,e)),ve=e=>e?.x!==void 0?[e.x,e.y,e.z]:[e?.[0],e?.[1],e?.[2]];function Ne(e){const n=e.color??[123,196,247],i=typeof n=="number"?[n>>16&255,n>>8&255,n&255]:n.isColor?n.clone().convertLinearToSRGB().toArray():n,t=Math.max(i[0],i[1],i[2])<=1&&typeof n!="number"?255:1,a=s=>Math.round(W(i[s]*t/255)*255);return(a(0)|a(1)<<8|a(2)<<16|Math.round(3*W(e.roughness??.65))<<24|Math.round(3*W(e.metallic??0))<<26|(e.flatness==null?0:e.flatness?2:1)<<28|(e.glass?1<<30:0)|2147483648)>>>0}function We(e,n){if(!e)return null;const i=ve(e.from??e.to).map(g=>g/n),t=ve(e.to??e.from).map(g=>g/n),a=e.radius/n,s=e.detailLevel??0,r=W(e.strength??1),c=W(e.blend??0)*a;if(![...i,...t,a,r,c].every(Number.isFinite)||!(a>0&&r>0)||!Number.isInteger(s)||s<0||s>U||!["add","carve"].includes(e.op??"add"))return null;const f=t.map((g,u)=>g-i[u]);return e.color!=null&&typeof e.color!="number"&&!e.color.isColor&&!(e.color.length>=3&&[e.color[0],e.color[1],e.color[2]].every(Number.isFinite))?null:{from:i,to:t,delta:f,radius:a,level:s,strength:r,blend:c,carve:e.op==="carve",paint:Ne(e)}}function Ue({from:e,delta:n},i,t,a){const s=[0,1];for(let r=0;r<3;r++){if(!n[r])continue;const c=(i[r]-e[r])/n[r],f=(t[r]-e[r])/n[r];c>0&&c<1&&s.push(c),f>0&&f<1&&s.push(f)}s.length>2&&s.sort((r,c)=>r-c);for(let r=1;r<s.length;r++){const c=(s[r-1]+s[r])/2;let f=0,g=0,u=0;for(let b=0;b<3;b++){const m=e[b]+c*n[b];if(m>=i[b]&&m<=t[b])continue;const h=e[b]-(m<i[b]?i[b]:t[b]);f+=n[b]**2,g+=n[b]*h,u+=h*h}const w=f?Math.max(s[r-1],Math.min(s[r],-g/f)):0;if((f*w+2*g)*w+u<=a*a)return!0}return!1}function se(e,n,i,t=0,a=0){const s=e.radius+a,r=[],c=[];let f=1;for(let u=0;u<3;u++)if(r[u]=Math.floor((Math.min(e.from[u],e.to[u])-s-t)/n),c[u]=Math.floor((Math.max(e.from[u],e.to[u])+s+t)/n),f*=c[u]-r[u]+1,r[u]<-32768||c[u]>32767||f>J*8)return null;const g=[];for(let u=r[2];u<=c[2];u++)for(let w=r[1];w<=c[1];w++)for(let b=r[0];b<=c[0];b++){const m=[b*n-t,w*n-t,u*n-t],h=[m[0]+n+2*t,m[1]+n+2*t,m[2]+n+2*t];Ue(e,m,h,s)&&g.push({x:b,y:w,z:u,level:i,key:Ge(b,w,u,i)})}return g}class Le{table=new Int32Array(H*4);entries=new Map;levels=new Uint32Array(U+1);clear(){this.entries.clear(),this.table.fill(0),this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(n){const i=[];let t=0;for(let a=U;a>=n.level;a--){if(a>n.level&&!this.levels[a])continue;const s=se(n,8/(1<<a),a);if(!s)return null;const r=[];for(const c of s){const f=this.entries.get(c.key);f?r.push(f):a===n.level&&(r.push(c),t++)}r.length&&i.push({level:a,bricks:r})}return this.entries.size+t<=J?i:null}insert(n){const{x:i,y:t,z:a,level:s}=n;n.slot=this.entries.size,this.entries.set(n.key,n),this.levels[s]++;let r=(Math.imul(i,73856093)^Math.imul(t,19349663)^Math.imul(a,83492791)^Math.imul(s,2654435761))&H-1;for(;this.table[r*4+3];)r=r+1&H-1;this.table.set([i,t,a,s<<16|n.slot+1],r*4)}}const Oe=`// Distances and positions are in base voxel units. Only coverage bits make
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
  pitch: f32,
  size: f32,
  radius: f32,
  strength: f32,
  start: vec3f,
  blend: f32,
  delta: vec3f,
  paint: u32,
  carve: u32,
}
struct Sample { d: f32, paint: u32 }
@group(0) @binding(0) var<uniform> cfg: Params;
@group(0) @binding(1) var<storage, read> table: array<vec4i>;
@group(0) @binding(2) var<storage, read_write> pool: array<Brick>;
@group(0) @binding(3) var<storage, read> jobs: array<vec4i>;

fn lookup(b: vec3i, level: u32) -> u32 {
  let p = vec3u(b);
  var h = ((p.x * 73856093u) ^ (p.y * 19349663u) ^ (p.z * 83492791u) ^ (level * 2654435761u)) & 8191u;
  for (var i = 0u; i < 8192u; i++) {
    let entry = table[h];
    if (entry.w == 0) { break; }
    if ((u32(entry.w) >> 16u) == level && all(entry.xyz == b)) {
      return (u32(entry.w) & 65535u) - 1u;
    }
    h = (h + 1u) & 8191u;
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

fn field(pos: vec3f, levels: u32) -> Sample {
  var result = Sample(0.0, 0u);
  var remaining = 1.0;
  var best = 0.0;
  for (var l = 3i; l >= 0; l--) {
    let bit = 1u << u32(l);
    if ((levels & bit) == 0u) { continue; }
    let scale = f32(bit);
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
        slot = lookup(b, u32(l));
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
  result.d += remaining;
  return result;
}
`,Ye=`var<workgroup> bytes: array<u32, 64>;
var<workgroup> masks: array<u32, 64>;

@compute @workgroup_size(64)
fn brush(@builtin(workgroup_id) g: vec3u, @builtin(local_invocation_index) lane: u32) {
  let job = jobs[cfg.first + g.y];
  let fresh = job.w < 0;
  let slot = select(u32(job.w), u32(~job.w), fresh);
  let i = g.x * 64u + lane;
  let scale = f32(1u << cfg.level);
  let p = vec3f(job.xyz * 8 + xyz(i, 8u)) / scale;
  let v = p - cfg.start;
  let t = clamp(dot(v, cfg.delta) / max(dot(cfg.delta, cfg.delta), 1e-20), 0.0, 1.0);
  let d = length(v - cfg.delta * t) - cfg.radius;
  var covered = false;
  if (!fresh) {
    covered = (pool[slot].coverage[i / 32u] & (1u << (i % 32u))) != 0u;
  }
  var old: Sample;
  if (covered) {
    old = Sample(distanceAt(slot, i, scale), pool[slot].paint[i]);
  } else {
    old = field(p, cfg.levels & ((1u << cfg.level) - 1u));
  }
  var value = old.d;
  var color = old.paint;
  if (d <= 0.5 / scale) {
    let sign = select(1.0, -1.0, cfg.carve != 0u);
    let a = old.d * sign;
    let h = max(cfg.blend - abs(a - d), 0.0);
    let united = min(a, d) - h * h / max(4.0 * cfg.blend, 1e-20);
    if (united < a) {
      value = mix(value, sign * united, cfg.strength);
      color = cfg.paint;
      covered = true;
    }
  }
  pool[slot].paint[i] = color;
  bytes[lane] = u32(i32(round(clamp(value * 32.0 * scale, -127.0, 127.0)))) & 255u;
  masks[lane] = u32(covered);
  // Every packed word belongs to exactly one workgroup.
  storageBarrier();
  workgroupBarrier();
  if (lane < 16u) {
    let j = lane * 4u;
    pool[slot].sdf[g.x * 16u + lane] = bytes[j] | (bytes[j+1u] << 8u) |
      (bytes[j+2u] << 16u) | (bytes[j+3u] << 24u);
  }
  if (lane < 2u) {
    var mask = 0u;
    for (var k = 0u; k < 32u; k++) { mask |= masks[lane * 32u + k] << k; }
    pool[slot].coverage[g.x * 2u + lane] = mask;
  }
}\r
`,Xe=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
struct Draw {
  indexCount: atomic<u32>, instanceCount: u32, firstIndex: u32, baseVertex: i32, firstInstance: u32,
}
@group(0) @binding(4) var<storage, read_write> scratch: array<Sample>;
@group(0) @binding(5) var<storage, read_write> vertices: array<Vertex>;
@group(0) @binding(6) var<storage, read_write> appearance: array<f32>;
@group(0) @binding(7) var<storage, read_write> quads: array<u32>;
@group(0) @binding(8) var<storage, read_write> draws: array<Draw>;
@group(0) @binding(9) var<storage, read_write> indices: array<u32>;
@group(0) @binding(10) var<storage, read_write> merged: Draw;

const cells = 4913u;
const strides = array<u32, 3>(1u, 17u, 289u);
fn linear(p: vec3i, n: i32) -> u32 {
  return u32(p.x + n * (p.y + n * p.z));
}
fn at(batch: u32, p: vec3i) -> Sample {
  return scratch[batch * 6859u + linear(p + vec3i(1), 19)];
}

@compute @workgroup_size(64)
fn resample(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= 6859u) { return; }
  let job = jobs[cfg.first + id.y];
  let p = job.xyz * 16 + xyz(id.x, 19u) - vec3i(1);
  scratch[id.y * 6859u + id.x] = field(vec3f(p) * cfg.pitch, cfg.levels);
  if (id.x == 0u) {
    atomicStore(&draws[job.w].indexCount, 0u);
    draws[job.w].instanceCount = 1u;
    draws[job.w].firstIndex = u32(job.w) * 73728u;
    draws[job.w].baseVertex = job.w * 4913;
    draws[job.w].firstInstance = 0u;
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
  let p = xyz(id.x, 17u) - vec3i(1);
  var d: array<f32, 8>;
  var inside = 0u;
  var paint = 0u;
  var nearest = 1e9;
  for (var c = 0u; c < 8u; c++) {
    let s = at(id.y, p + xyz(c, 2u));
    d[c] = s.d;
    inside += u32(s.d < 0.0);
    if (s.paint != 0u && abs(s.d) < nearest) {
      nearest = abs(s.d);
      paint = s.paint;
    }
  }
  if (inside == 0u || inside == 8u) { return; }
  var sum = vec3f(0);
  var n = vec3f(0);
  var count = 0.0;
  for (var c = 0u; c < 8u; c++) {
    for (var a = 0u; a < 3u; a++) {
      let bit = 1u << a;
      if ((c & bit) != 0u) { continue; }
      let b = d[c + bit];
      n[a] += b - d[c];
      if ((d[c] < 0.0) != (b < 0.0)) {
        var q = vec3f(xyz(c, 2u));
        q[a] = d[c] / (d[c] - b);
        sum += q;
        count += 1.0;
      }
    }
  }
  // Identical integer origins on both sides of a block boundary.
  let position = (vec3f(job.xyz * 16 + p) + clamp(sum / count, vec3f(.001), vec3f(.999))) * (cfg.pitch * cfg.size);
  if (dot(n,n) < 1e-16) { n = vec3f(0,1,0); }
  n = normalize(n);
  let index = u32(job.w) * cells + id.x;
  vertices[index] = Vertex(array(position.x, position.y, position.z), array(n.x, n.y, n.z));
  writePaint(index, paint);
}

// Each lower endpoint owns three positive edges. A quad's four local indices
// are losslessly encoded as the first cell, axis and winding until compaction.
@compute @workgroup_size(64)
fn edges(@builtin(global_invocation_id) id: vec3u) {
  let slot = u32(jobs[cfg.first + id.y].w);
  let p = xyz(id.x, 16u);
  let negative = at(id.y, p).d < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    var end = p;
    end[axis]++;
    if (negative == (at(id.y, end).d < 0.0)) { continue; }
    let first = atomicAdd(&draws[slot].indexCount, 6u);
    quads[slot * 12288u + first / 6u] = linear(p + vec3i(1), 17) |
      (axis << 13u) | (u32(negative) << 15u);
  }
}

var<workgroup> offset: u32;
@compute @workgroup_size(64)
fn compact(@builtin(workgroup_id) g: vec3u, @builtin(local_invocation_index) lane: u32) {
  let slot = u32(jobs[cfg.first + g.x].w);
  let count = atomicLoad(&draws[slot].indexCount);
  if (lane == 0u) { offset = atomicAdd(&merged.indexCount, count); }
  workgroupBarrier();
  for (var i = lane; i < count / 6u; i += 64u) {
    let code = quads[slot * 12288u + i];
    let axis = (code >> 13u) & 3u;
    let u = strides[(axis + 1u) % 3u];
    let v = strides[(axis + 2u) % 3u];
    let forward = (code & 32768u) != 0u;
    let a = slot * cells + (code & 8191u);
    let dst = offset + i * 6u;
    indices[dst] = a;
    indices[dst+1u] = a - select(v, u, forward);
    indices[dst+2u] = a - u - v;
    indices[dst+3u] = a;
    indices[dst+4u] = a - u - v;
    indices[dst+5u] = a - select(u, v, forward);
  }
}\r
`,I=256,K=8,he=17**3,me=3*16**3,oe=16384,ue=256,xe=256,He=24,Ke=28,ae=new WeakMap,q=4,X=8,Je=16,ye=32,Qe=64,j=128,Ze=256,Be=[["params",ue*xe,Qe|X],["table",H*16,j|X],["pool",J*Ve,j|q],["jobs",oe*16,j|X],["scratch",K*19**3*8,j],["vertices",I*he*He,j|ye|q],["appearance",I*he*Ke,j|ye|q],["quads",I*me*4,j],["draws",I*20,j|q],["indices",I*me*6*4,j|Je|q],["merged",20,j|Ze|X|q]],$e=Be.reduce((e,[,n])=>e+n,0),ke={brush:[0,1,2,3],resample:[0,1,2,3,4,8],dual:[0,3,4,5,6],edges:[0,3,4,7,8],compact:[0,3,7,8,9,10]};function en(e){const n=e?.backend,i=n?.device;return!!(n?.isWebGPUBackend!==!1&&n?.get&&i?.createBuffer&&i.createShaderModule&&i.createComputePipeline&&i.createBindGroup&&i.createCommandEncoder&&i.queue?.writeBuffer&&i.queue.submit)}function nn(e){if(ae.has(e))return ae.get(e);const n=s=>e.createShaderModule({code:Oe+`
`+s}),i=n(Ye),t=n(Xe),a={};for(const s of Object.keys(ke))a[s]=e.createComputePipeline({label:"Clay V2 "+s,layout:"auto",compute:{module:s==="brush"?i:t,entryPoint:s}});return ae.set(e,a),a}function tn(e,n,i){const t=new Ee,a=new ge(new Float32Array(18),6),s=new ge(new Float32Array(21),7),r=new Ie(new Uint32Array(3),1),c=new Pe(new Uint32Array(5),1),f=[[a,5],[s,6],[r,9],[c,10]];for(const[u,w]of f)e.get(u).buffer=n[w];t.setAttribute("position",new N(a,3,0)),t.setAttribute("normal",new N(a,3,3)),t.setAttribute("color",new N(s,3,0)),t.setAttribute("aRoughMetal",new N(s,2,3)),t.setAttribute("aFlatness",new N(s,2,5)),t.setIndex(r),t.setIndirect(c,0),t.boundingBox=new we,t.boundingSphere=new Fe,t.userData.hasFacetedVertices=!1;const g=new Re(t,i);return g.name="Clay V2 WebGPU surface",g.visible=g.frustumCulled=!1,g.raycast=()=>{},{mesh:g,release(){for(const[u]of f)e.get(u).buffer={destroy(){}};t.dispose();for(const[u]of f)e.delete?.(u)}}}function an({renderer:e,material:n,group:i,baseVoxelSize:t=.006,displayLevel:a=U}={}){if(!Number.isFinite(t)||t<=0||!Number.isInteger(a)||a<0||a>U)throw new RangeError("Invalid Clay V2 grid");const s=1/(1<<a),r=new Ce;r.name="Clay V2",i?.add(r);const c=new Le,f=new Map,g=new Set,u=new Uint32Array(ue*64),w=new Float32Array(u.buffer),b=new Int32Array(oe*4),m=[],h=[],Q=new Map,le=[],ce=new _e,_={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let E,F,fe,x,L=!1,k=0,R=0,Z=0,$=0,D=[],ee=0,V=null;function P(l){return _.lastRefusal=l,_.refusals++,!1}function ne(){if(L||!n||!en(e))return!1;if(x)return E===e.backend.device;E=e.backend.device,F=qe(E);const l=F.getStats();if(l.liveBytes+l.retiredBytes+$e>l.limitBytes)return!1;try{fe=nn(E);for(const[p,o,d]of Be){const v=F.allocate({label:"Clay V2 "+p,size:o,usage:d});if(!v)throw new Error("Allocation refused");h.push(v)}return x=tn(e.backend,h,n),r.add(x.mesh),!0}catch(p){for(const o of h.splice(0))F.retire(o);return _.initializationError=p.message,!1}}ne();function te(l,p=0,o){const d=R++*64;return u.set([l,c.entries.size,p,$],d),w.set([s,t],d+4),o&&(w.set([o.radius,o.strength,...o.from,o.blend,...o.delta],d+6),u[d+15]=o.paint,u[d+16]=Number(o.carve)),d*4}function re({x:l,y:p,z:o,slot:d},v=!1){b.set([l,p,o,v?~d:d],k++*4)}function ze(l){if(!ne())return P("unavailable");const p=We(l,t);if(!p)return P("invalid segment");const o=c.plan(p);if(!o)return P("authored capacity");const d=1/(1<<p.level),v=se(p,16*s,0,d,p.blend||p.carve?.5*d:0);if(!v)return P("display extent");const M=f.size?se(p,16*s,0,d+s,.5*d):[];if(!M)return P("display extent");let A=0;for(const B of v)f.has(B.key)||A++;if(f.size+A>I)return P("display capacity");const C=o.reduce((B,z)=>B+z.bricks.length,0);if(k+C+2*I>oe||R+o.length+I/K+1>ue)return P("command capacity");V??=ee;for(const{level:B,bricks:z}of o){const O=k;for(const T of z){const G=T.slot===void 0;G&&c.insert(T),re(T,G)}$|=1<<B,m.push(["brush",te(O,B,p),8,z.length])}for(const B of M){const z=f.get(B.key);z&&g.add(z)}const y=x.mesh.geometry;(p.paint>>>28&3)===2&&(y.userData.hasFacetedVertices=!0);const S=s*t;for(const B of v){let z=f.get(B.key);if(!z){const{x:O,y:T,z:G}=B,Y=new we;Y.min.set(O*16-1,T*16-1,G*16-1).multiplyScalar(S),Y.max.set(O+1,T+1,G+1).multiplyScalar(16*S),y.boundingBox.union(Y),z={...B,slot:f.size,box:Y},f.set(B.key,z)}g.add(z)}return!0}function Ae(l){const p=l?.isArrayCamera?l.cameras:l?.projectionMatrix?[l]:[];if(!p.length)return[...f.values()];r.updateWorldMatrix(!0,!1);for(let o=0;o<p.length;o++){const d=p[o];d.updateWorldMatrix(!0,!1),ce.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse).multiply(r.matrixWorld),(le[o]??=new Te).setFromProjectionMatrix(ce,d.coordinateSystem,d.reversedDepth)}return[...f.values()].filter(o=>p.some((d,v)=>le[v].intersectsBox(o.box)))}function Me(l,p,o,d,v){const M=fe[p];let A=Q.get(M);A||Q.set(M,A=new Map),A.has(o)||A.set(o,E.createBindGroup({layout:M.getBindGroupLayout(0),entries:ke[p].map(C=>({binding:C,resource:C===0?{buffer:h[0],offset:o,size:xe}:{buffer:h[C]}}))})),l.setPipeline(M),l.setBindGroup(0,A.get(o)),l.dispatchWorkgroups(d,v,1)}function Se(l){if(ee++,!f.size||!ne())return!1;const p=performance.now(),o=Ae(l);if(!g.size&&D.length===o.length&&o.every((y,S)=>D[S]===y))return!1;_.lastBrushBricks=k,_.lastDisplayBlocks=g.size;let d=k;for(const y of g)re(y);for(;d<k;d+=K){const y=te(d),S=Math.min(K,k-d);m.push(["resample",y,108,S],["dual",y,77,S],["edges",y,64,S])}if(o.length){const y=te(k);for(const S of o)re(S);m.push(["compact",y,o.length,1])}const v=E.queue;Z!==c.entries.size&&(v.writeBuffer(h[1],0,c.table),Z=c.entries.size),R&&v.writeBuffer(h[0],0,u,0,R*64),k&&v.writeBuffer(h[3],0,b,0,k*4),v.writeBuffer(h[10],0,new Uint32Array([0,1,0,0,0]));const M=E.createCommandEncoder(),A=M.beginComputePass();for(const y of m)Me(A,...y);A.end(),v.submit([M.finish()]),V!==null&&(_.triggerToSubmitFrames=ee-V),V=null;const{mesh:C}=x;return C.geometry.boundingBox.getBoundingSphere(C.geometry.boundingSphere),C.visible=o.length>0,D=o,g.clear(),k=R=m.length=0,_.lastComputeCpuMs=performance.now()-p,!0}function de(){if(c.clear(),f.clear(),g.clear(),Z=$=k=R=m.length=0,V=null,D=[],x){const{mesh:l}=x;l.visible=!1,l.geometry.boundingBox.makeEmpty(),l.geometry.boundingSphere.makeEmpty(),l.geometry.userData.hasFacetedVertices=!1}}function je(){if(L||(L=!0,de(),r.removeFromParent(),!x))return;x.mesh.removeFromParent();const l=E.queue.onSubmittedWorkDone?.()??Promise.resolve();l.then(x.release,x.release);for(const p of h.splice(0))F.retire(p,l);Q.clear(),x=null}function pe(){const l=F?.getStats();return{..._,...c.getStats(),activeBricks:c.entries.size,displayBlocks:f.size,visibleBlocks:D.length,gpuPeakBytes:l?.peakBytes??0,gpuLiveBytes:l?.liveBytes??0,gpuRetiredBytes:l?.retiredBytes??0,ready:!!x&&!L}}return{applyStrokeSegment:ze,flushCompute:Se,getMeshGroup:()=>r,clear:de,dispose:je,getStats:pe,getTelemetry:pe}}export{Ke as APPEARANCE_BYTES,$e as ARENA_BYTES,Le as AuthoredPool,be as LIMIT_BYTES,De as V2Allocator,He as VERTEX_BYTES,an as createClayV2Engine,en as isWebGPUReady};
