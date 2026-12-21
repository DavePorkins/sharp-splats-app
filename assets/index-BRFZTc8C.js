import{G as Le,e as ze,g as Ae,B as Te,a3 as we,a as Re,e4 as De,a4 as O,a1 as Ge,d as Ne,W as ke,d_ as Ve,dt as We}from"./OrbitControls-B3DnL_jJ.js";const Be=160*1024*1024,ue=new WeakMap;function Ue(e){return ue.has(e)||ue.set(e,new Oe(e)),ue.get(e)}class Oe{#n=new Map;#e=0;#t=0;#r=0;constructor(t){this.device=t}allocate(t){const{size:s}=t,r=this.#e+this.#t+s;if(!Number.isSafeInteger(s)||s<=0||s%4||r>Be)return null;let i;try{i=this.device.createBuffer(t)}catch{return null}return i?(this.#n.set(i,s),this.#e+=s,this.#r=Math.max(r,this.#r),i):null}retire(t,s){const r=this.#n.get(t);if(!r)return;this.#n.delete(t),this.#e-=r,this.#t+=r;const i=()=>{t.destroy(),this.#t-=r};if(!s)i();else return s.then(i,i)}getStats(){return{liveBytes:this.#e,retiredBytes:this.#t,peakBytes:this.#r,limitBytes:Be}}}const te=4096,Ye=656*4,Z=te*2,ee=3;function Xe(e,t,s,r=0){return e+32768+65536*(t+32768+65536*(s+32768+65536*r))}const Y=e=>Math.max(0,Math.min(1,e)),Se=e=>e?.x!==void 0?[e.x,e.y,e.z]:[e?.[0],e?.[1],e?.[2]];function He(e){const t=e.color??[123,196,247],s=typeof t=="number"?[t>>16&255,t>>8&255,t&255]:t.isColor?t.clone().convertLinearToSRGB().toArray():t,r=Math.max(s[0],s[1],s[2])<=1&&typeof t!="number"?255:1,i=a=>Math.round(Y(s[a]*r/255)*255);return(i(0)|i(1)<<8|i(2)<<16|Math.round(3*Y(e.roughness??.65))<<24|Math.round(3*Y(e.metallic??0))<<26|(e.flatness==null?0:e.flatness?2:1)<<28|(e.glass?1<<30:0)|2147483648)>>>0}function Ke(e,t){if(!e)return null;const s=Se(e.from??e.to).map(g=>g/t),r=Se(e.to??e.from).map(g=>g/t),i=e.radius/t,a=e.detailLevel??0,n=Y(e.strength??1),l=Y(e.blend??0)*i;if(![...s,...r,i,n,l].every(Number.isFinite)||!(i>0&&n>0)||!Number.isInteger(a)||a<0||a>ee||!["add","carve"].includes(e.op??"add"))return null;const o=r.map((g,d)=>g-s[d]);return e.color!=null&&typeof e.color!="number"&&!e.color.isColor&&!(e.color.length>=3&&[e.color[0],e.color[1],e.color[2]].every(Number.isFinite))?null:{from:s,to:r,delta:o,radius:i,level:a,strength:n,blend:l,carve:e.op==="carve",paint:He(e)}}function $e({from:e,delta:t},s,r,i){const a=[0,1];for(let n=0;n<3;n++){if(!t[n])continue;const l=(s[n]-e[n])/t[n],o=(r[n]-e[n])/t[n];l>0&&l<1&&a.push(l),o>0&&o<1&&a.push(o)}a.length>2&&a.sort((n,l)=>n-l);for(let n=1;n<a.length;n++){const l=(a[n-1]+a[n])/2;let o=0,g=0,d=0;for(let b=0;b<3;b++){const C=e[b]+l*t[b];if(C>=s[b]&&C<=r[b])continue;const I=e[b]-(C<s[b]?s[b]:r[b]);o+=t[b]**2,g+=t[b]*I,d+=I*I}const w=o?Math.max(a[n-1],Math.min(a[n],-g/o)):0;if((o*w+2*g)*w+d<=i*i)return!0}return!1}function de(e,t,s,r=0,i=0){const a=e.radius+i,n=[],l=[];let o=1;for(let d=0;d<3;d++)if(n[d]=Math.floor((Math.min(e.from[d],e.to[d])-a-r)/t),l[d]=Math.floor((Math.max(e.from[d],e.to[d])+a+r)/t),o*=l[d]-n[d]+1,n[d]<-32768||l[d]>32767||o>te*8)return null;const g=[];for(let d=n[2];d<=l[2];d++)for(let w=n[1];w<=l[1];w++)for(let b=n[0];b<=l[0];b++){const C=[b*t-r,w*t-r,d*t-r],I=[C[0]+t+2*r,C[1]+t+2*r,C[2]+t+2*r];$e(e,C,I,a)&&g.push({x:b,y:w,z:d,level:s,key:Xe(b,w,d,s)})}return g}class Je{table=new Int32Array(Z*4);entries=new Map;levels=new Uint32Array(ee+1);clear(){this.entries.clear(),this.table.fill(0),this.levels.fill(0)}getStats(){return{authoredAllocations:this.entries.size,unrelatedSplits:0,untouchedParentMutations:0}}plan(t){const s=[];let r=0;for(let i=ee;i>=t.level;i--){if(i>t.level&&!this.levels[i])continue;const a=de(t,8/(1<<i),i);if(!a)return null;const n=[];for(const l of a){const o=this.entries.get(l.key);o?n.push(o):i===t.level&&(n.push(l),r++)}n.length&&s.push({level:i,bricks:n})}return this.entries.size+r<=te?s:null}insert(t){const{x:s,y:r,z:i,level:a}=t;t.slot=this.entries.size,this.entries.set(t.key,t),this.levels[a]++;let n=(Math.imul(s,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791)^Math.imul(a,2654435761))&Z-1;for(;this.table[n*4+3];)n=n+1&Z-1;this.table.set([s,r,i,a<<16|t.slot+1],n*4)}}const Qe=`// Distances and positions are in base voxel units. Only coverage bits make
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
`,Ze=`var<workgroup> bytes: array<u32, 64>;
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
`,et=`struct Vertex { position: array<f32, 3>, normal: array<f32, 3> }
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
  let cell = id.y * cells + id.x;
  cellIds[cell] = vertexLimit;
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
  let index = u32(job.w) * vertexLimit + local;
  vertices[index] = Vertex(array(position.x, position.y, position.z), array(n.x, n.y, n.z));
  writePaint(index, paint);
}

// Store four 16-bit slot-local vertex IDs in winding order. A saturated
// block may drop faces but must never reference a stale or adjacent slot.
@compute @workgroup_size(64)
fn edges(@builtin(global_invocation_id) id: vec3u) {
  let slot = u32(jobs[cfg.first + id.y].w);
  let p = xyz(id.x, 16u);
  let negative = at(id.y, p).d < 0.0;
  for (var axis = 0u; axis < 3u; axis++) {
    var end = p;
    end[axis]++;
    if (negative == (at(id.y, end).d < 0.0)) { continue; }
    let a = id.y * cells + linear(p + vec3i(1), 17);
    let u = strides[(axis + 1u) % 3u];
    let v = strides[(axis + 2u) % 3u];
    let ids = vec4u(cellIds[a], cellIds[a - select(v, u, negative)],
                    cellIds[a - u - v], cellIds[a - select(u, v, negative)]);
    if (any(ids >= vec4u(vertexLimit))) { continue; }
    let q = atomicAdd(&counts[slot].quads, 1u);
    if (q < quadLimit) {
      quads[slot * quadLimit + q] = ids.xz | (ids.yw << vec2u(16u));
    }
  }
}

var<workgroup> offset: u32;
@compute @workgroup_size(64)
fn compact(@builtin(workgroup_id) g: vec3u, @builtin(local_invocation_index) lane: u32) {
  let slot = u32(jobs[cfg.first + g.x].w);
  let count = min(atomicLoad(&counts[slot].quads), quadLimit) * 6u;
  if (lane == 0u) { offset = atomicAdd(&merged.indexCount, count); }
  workgroupBarrier();
  for (var i = lane; i < count / 6u; i += 64u) {
    let packed = quads[slot * quadLimit + i];
    let lo = (packed & vec2u(65535u)) + vec2u(slot * vertexLimit);
    let hi = (packed >> vec2u(16u)) + vec2u(slot * vertexLimit);
    let dst = offset + i * 6u;
    indices[dst] = lo.x;
    indices[dst+1u] = hi.x;
    indices[dst+2u] = lo.y;
    indices[dst+3u] = lo.x;
    indices[dst+4u] = lo.y;
    indices[dst+5u] = hi.y;
  }
}\r
`,F=1024,X=8,tt=17**3,pe=1472,ge=1536,ve=16384,be=256,Ce=256,nt=24,rt=28,it=new ze,ce=new WeakMap,G=4,Q=8,st=16,Me=32,at=64,_=128,ot=256,_e=[["params",be*Ce,at|Q],["table",Z*16,_|Q],["pool",te*Ye,_|G],["jobs",ve*16,_|Q],["scratch",X*19**3*8,_],["vertices",F*pe*nt,_|Me|G],["appearance",F*pe*rt,_|Me|G],["quads",F*ge*8,_],["draws",F*8,_|G],["indices",F*ge*6*4,_|st|G],["merged",20,_|ot|Q|G],["cellIds",X*tt*4,_]],lt=_e.reduce((e,[,t])=>e+t,0),je={brush:[0,1,2,3],resample:[0,1,2,3,4,8],dual:[0,3,4,5,6,8,11],edges:[0,3,4,7,8,11],compact:[0,3,7,8,9,10]};function ut(e){const t=e?.backend,s=t?.device;return!!(t?.isWebGPUBackend!==!1&&t?.get&&s?.createBuffer&&s.createShaderModule&&s.createComputePipeline&&s.createBindGroup&&s.createCommandEncoder&&s.queue?.writeBuffer&&s.queue.submit)}function ct(e){if(ce.has(e))return ce.get(e);const t=a=>e.createShaderModule({code:Qe+`
`+a}),s=t(Ze),r=t(`const vertexLimit = ${pe}u;
const quadLimit = ${ge}u;
`+et),i={};for(const a of Object.keys(je))i[a]=e.createComputePipeline({label:"Clay V2 "+a,layout:"auto",compute:{module:a==="brush"?s:r,entryPoint:a}});return ce.set(e,i),i}function ft(e,t,s){const r=new Te,i=new we(new Float32Array(18),6),a=new we(new Float32Array(21),7),n=new Re(new Uint32Array(3),1),l=new De(new Uint32Array(5),1),o=[[i,5],[a,6],[n,9],[l,10]];for(const[d,w]of o)e.get(d).buffer=t[w];r.setAttribute("position",new O(i,3,0)),r.setAttribute("normal",new O(i,3,3)),r.setAttribute("color",new O(a,3,0)),r.setAttribute("aRoughMetal",new O(a,2,3)),r.setAttribute("aFlatness",new O(a,2,5)),r.setIndex(n),r.setIndirect(l,0),r.boundingBox=new Ae,r.boundingSphere=new Ge,r.userData.hasFacetedVertices=!1;const g=new Ne(r,s);return g.name="Clay V2 WebGPU surface",g.visible=g.frustumCulled=!1,g.raycast=()=>{},{mesh:g,release(){for(const[d]of o)e.get(d).buffer={destroy(){}};r.dispose();for(const[d]of o)e.delete?.(d)}}}function fe(e,t,s,r,i){const[a,n,l]=e.delta;t-=e.from[0],s-=e.from[1],r-=e.from[2];const o=Math.max(0,Math.min(1,(t*a+s*n+r*l)/(a*a+n*n+l*l||1)));return Math.hypot(t-a*o,s-n*o,r-l*o)+i<e.radius}function dt(e,t,s,r){if(t.level||t.strength!==1)return!1;const i=e.add;if(t.carve&&r===1&&i){if(!i.blend&&i.radius===t.radius&&i.from.every((l,o)=>l===t.from[o]&&i.to[o]===t.to[o]))return!0;const n=i.radius+(i.blend?.5:0)+.001;if(fe(t,...i.from,n)&&fe(t,...i.to,n))return!0}const a=Math.sqrt(3)+1/16;if(t.radius<=a+8*s)return!1;for(let n=0;n<8;n++)if(!fe(t,(e.x+(n&1))*16*s,(e.y+(n>>1&1))*16*s,(e.z+(n>>2))*16*s,a))return!1;return!0}function gt({renderer:e,material:t,group:s,baseVoxelSize:r=.006,displayLevel:i=1}={}){if(!Number.isFinite(r)||r<=0||!Number.isInteger(i)||i<0||i>ee)throw new RangeError("Invalid Clay V2 grid");const a=1/(1<<i),n=new Le;n.name="Clay V2",s?.add(n);const l=new Je,o=new Map,g=new Set,d=[],w=new Set,b=new Uint32Array(be*64),C=new Float32Array(b.buffer),I=new Int32Array(ve*4),E=[],j=[],ne=new Map,me=[],re=new ze,M={engine:"v2",cpuFallbacks:0,mapAsyncInXr:0,lastComputeCpuMs:0,recycledBlocks:0,displayCapacity:F,displayVoxelSize:a*r,visibilityFallback:null,lastBrushBricks:0,lastDisplayBlocks:0,triggerToSubmitFrames:0,refusals:0,lastRefusal:null};let q,L,ye,B,H=!1,z=0,T=0,ie=0,K=0,N=[],se=0,V=null;function P(c){return M.lastRefusal=c,M.refusals++,!1}function ae(){if(H||!t||!ut(e))return!1;if(B)return q===e.backend.device;q=e.backend.device,L=Ue(q);const c=L.getStats();if(c.liveBytes+c.retiredBytes+lt>c.limitBytes)return!1;try{ye=ct(q);for(const[f,u,v]of _e){const h=L.allocate({label:"Clay V2 "+f,size:u,usage:v});if(!h)throw new Error("Allocation refused");j.push(h)}return B=ft(e.backend,j,t),n.add(B.mesh),!0}catch(f){for(const u of j.splice(0))L.retire(u);return M.initializationError=f.message,!1}}ae();function oe(c,f=0,u){const v=T++*64;return b.set([c,l.entries.size,f,K],v),C.set([a,r],v+4),u&&(C.set([u.radius,u.strength,...u.from,u.blend,...u.delta],v+6),b[v+15]=u.paint,b[v+16]=Number(u.carve)),v*4}function le({x:c,y:f,z:u,slot:v},h=!1){I.set([c,f,u,h?~v:v],z++*4)}function Ie(c){if(!ae())return P("unavailable");const f=Ke(c,r);if(!f)return P("invalid segment");const u=l.plan(f);if(!u)return P("authored capacity");const v=1/(1<<f.level),h=de(f,16*a,0,v,f.blend||f.carve?.5*v:0);if(!h)return P("display extent");const S=o.size?de(f,16*a,0,v+a,.5*v):[];if(!S)return P("display extent");const x=[],k=[];let m=o.size;for(const p of h){const y=o.get(p.key);!y&&(f.carve?!w.has(p.key):w.has(p.key))||(dt(y??p,f,a,K)?(x.push(y??p),y&&m--):(k.push(p),y||m++))}if(m>F)return P("display capacity");const A=u.reduce((p,y)=>p+y.bricks.length,0);if(z+A+2*m>ve||T+u.length+Math.ceil(m/X)+1>be)return P("command capacity");V??=se;for(const{level:p,bricks:y}of u){const $=z;for(const D of y){const U=D.slot===void 0;U&&l.insert(D),le(D,U)}K|=1<<p,E.push(["brush",oe($,p,f),8,y.length])}for(const p of S){const y=o.get(p.key);y&&g.add(y)}const R=B.mesh.geometry;(f.paint>>>28&3)===2&&(R.userData.hasFacetedVertices=!0);const W=a*r;for(const p of x)f.carve?w.delete(p.key):w.add(p.key),p.slot!==void 0&&(g.delete(p),o.delete(p.key),d.push(p.slot),M.recycledBlocks++);for(const p of k){let y=o.get(p.key);if(y)f.carve||(y.add=null);else{w.delete(p.key);const{x:$,y:D,z:U}=p,J=new Ae;J.min.set($*16-1,D*16-1,U*16-1).multiplyScalar(W),J.max.set($+1,D+1,U+1).multiplyScalar(16*W),R.boundingBox.union(J),y={...p,slot:d.pop()??o.size,box:J,add:f.carve?null:f},o.set(p.key,y)}g.add(y)}return!0}function Ee(c){n.updateWorldMatrix(!0,!0,!0),M.visibilityFallback=null;const f=[...o.values()];if(!c)return f;function u(x){return M.visibilityFallback=x,f}const v=c.isArrayCamera||c.cameras?.length>0,h=v?c.cameras:[c];if(!h?.length)return u("waiting for eyes");for(let x=0;x<h.length;x++){const k=h[x];v||k.updateWorldMatrix?.(!0,!1);const m=k?.projectionMatrix,A=k?.matrixWorldInverse,R=k?.coordinateSystem??c.coordinateSystem??ke;if(!m?.isMatrix4||!A?.isMatrix4||m.equals(it)||R!==ke&&R!==Ve)return u("invalid eye");re.multiplyMatrices(m,A).multiply(n.matrixWorld);const W=re.determinant();if(!Number.isFinite(W)||W===0)return u("invalid transform");const p=me[x]??=new We;if(p.setFromProjectionMatrix(re,R,k.reversedDepth??c.reversedDepth),p.planes.some(y=>!Number.isFinite(y.constant+y.normal.lengthSq())))return u("invalid frustum")}const S=f.filter(x=>h.some((k,m)=>me[m].intersectsBox(x.box)));return v&&!S.length?u("stereo all-miss"):S}function qe(c,f,u,v,h){const S=ye[f];let x=ne.get(S);x||ne.set(S,x=new Map),x.has(u)||x.set(u,q.createBindGroup({layout:S.getBindGroupLayout(0),entries:je[f].map(k=>({binding:k,resource:k===0?{buffer:j[0],offset:u,size:Ce}:{buffer:j[k]}}))})),c.setPipeline(S),c.setBindGroup(0,x.get(u)),c.dispatchWorkgroups(v,h,1)}function Pe(c){if(se++,!o.size&&!E.length||!ae())return!1;const f=performance.now(),u=Ee(c);if(!E.length&&!g.size&&N.length===u.length&&u.every((m,A)=>N[A]===m))return!1;M.lastBrushBricks=z,M.lastDisplayBlocks=g.size;let v=z;for(const m of g)le(m);for(;v<z;v+=X){const m=oe(v),A=Math.min(X,z-v);E.push(["resample",m,108,A],["dual",m,77,A],["edges",m,64,A])}if(u.length){const m=oe(z);for(const A of u)le(A);E.push(["compact",m,u.length,1])}const h=q.queue;ie!==l.entries.size&&(h.writeBuffer(j[1],0,l.table),ie=l.entries.size),T&&h.writeBuffer(j[0],0,b,0,T*64),z&&h.writeBuffer(j[3],0,I,0,z*4),h.writeBuffer(j[10],0,new Uint32Array([0,1,0,0,0]));const S=q.createCommandEncoder(),x=S.beginComputePass();for(const m of E)qe(x,...m);x.end(),h.submit([S.finish()]),V!==null&&(M.triggerToSubmitFrames=se-V),V=null;const{mesh:k}=B;return o.size||k.geometry.boundingBox.makeEmpty(),k.geometry.boundingBox.getBoundingSphere(k.geometry.boundingSphere),k.visible=u.length>0,N=u,g.clear(),z=T=E.length=0,M.lastComputeCpuMs=performance.now()-f,!0}function he(){if(l.clear(),o.clear(),d.length=0,w.clear(),g.clear(),ie=K=z=T=E.length=0,V=null,N=[],M.visibilityFallback=null,B){const{mesh:c}=B;c.visible=!1,c.geometry.boundingBox.makeEmpty(),c.geometry.boundingSphere.makeEmpty(),c.geometry.userData.hasFacetedVertices=!1}}function Fe(){if(H||(H=!0,he(),n.removeFromParent(),!B))return;B.mesh.removeFromParent();const c=q.queue.onSubmittedWorkDone?.()??Promise.resolve();c.then(B.release,B.release);for(const f of j.splice(0))L.retire(f,c);ne.clear(),B=null}function xe(){const c=L?.getStats();return{...M,...l.getStats(),activeBricks:l.entries.size,displayBlocks:o.size,interiorBlocks:w.size,visibleBlocks:N.length,gpuPeakBytes:c?.peakBytes??0,gpuLiveBytes:c?.liveBytes??0,gpuRetiredBytes:c?.retiredBytes??0,ready:!!B&&!H}}return{applyStrokeSegment:Ie,flushCompute:Pe,getMeshGroup:()=>n,clear:he,dispose:Fe,getStats:xe,getTelemetry:xe}}export{rt as APPEARANCE_BYTES,lt as ARENA_BYTES,Je as AuthoredPool,Be as LIMIT_BYTES,ge as SLOT_QUADS,pe as SLOT_VERTICES,Oe as V2Allocator,nt as VERTEX_BYTES,gt as createClayV2Engine,ut as isWebGPUReady};
