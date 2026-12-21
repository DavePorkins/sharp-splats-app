const CACHE_VERSION = 'sharp-splats-offline-840658cbd9f47834dc40';
const PRECACHE_URLS = ["./","./SharpSplats.ico","./app-icon.svg","./assets/GLTFExporter-CLuqMYWE.js","./assets/OrbitControls-B3DnL_jJ.js","./assets/companion-probe-worker-DMBUkDEM.js","./assets/encode-worker-D8jo7jgy.js","./assets/generation-queue-CPnKaahk.js","./assets/i18n-tpaz98V8.js","./assets/index-DWowTqkJ.js","./assets/main-BSPvRUxh.js","./assets/main-DIzGnuaG.css","./assets/manipulation-worker-BqP_NqWL.js","./assets/modulepreload-polyfill-B5Qt9EMX.js","./assets/mr-tracking-DhC0MoAi.js","./assets/mrLab-CyMPALtM.js","./assets/phone-transfer-dzJq8fOl.js","./assets/photo-depth-worker-4g8BIN7T.js","./assets/send-D66npfGe.js","./assets/share-SB83OBvi.js","./assets/spectator-jpeg-worker-BP5FPoS5.js","./assets/user-view-BAnNTUqs.js","./assets/voxel-gpu-clay-mesh-RmWjum2D.js","./assets/voxel-mesh-worker-BBMHyLAr.js","./controller-profiles/LICENSE.md","./controller-profiles/generic-trigger-squeeze-thumbstick/left.glb","./controller-profiles/generic-trigger-squeeze-thumbstick/none.glb","./controller-profiles/generic-trigger-squeeze-thumbstick/profile.json","./controller-profiles/generic-trigger-squeeze-thumbstick/right.glb","./controller-profiles/generic-trigger-squeeze-touchpad-thumbstick/left.glb","./controller-profiles/generic-trigger-squeeze-touchpad-thumbstick/none.glb","./controller-profiles/generic-trigger-squeeze-touchpad-thumbstick/profile.json","./controller-profiles/generic-trigger-squeeze-touchpad-thumbstick/right.glb","./controller-profiles/generic-trigger-squeeze-touchpad/left.glb","./controller-profiles/generic-trigger-squeeze-touchpad/none.glb","./controller-profiles/generic-trigger-squeeze-touchpad/profile.json","./controller-profiles/generic-trigger-squeeze-touchpad/right.glb","./controller-profiles/generic-trigger-squeeze/left.glb","./controller-profiles/generic-trigger-squeeze/none.glb","./controller-profiles/generic-trigger-squeeze/profile.json","./controller-profiles/generic-trigger-squeeze/right.glb","./controller-profiles/generic-trigger-thumbstick/left.glb","./controller-profiles/generic-trigger-thumbstick/none.glb","./controller-profiles/generic-trigger-thumbstick/profile.json","./controller-profiles/generic-trigger-thumbstick/right.glb","./controller-profiles/generic-trigger-touchpad-thumbstick/left.glb","./controller-profiles/generic-trigger-touchpad-thumbstick/none.glb","./controller-profiles/generic-trigger-touchpad-thumbstick/profile.json","./controller-profiles/generic-trigger-touchpad-thumbstick/right.glb","./controller-profiles/generic-trigger-touchpad/left.glb","./controller-profiles/generic-trigger-touchpad/none.glb","./controller-profiles/generic-trigger-touchpad/profile.json","./controller-profiles/generic-trigger-touchpad/right.glb","./controller-profiles/generic-trigger/left.glb","./controller-profiles/generic-trigger/none.glb","./controller-profiles/generic-trigger/profile.json","./controller-profiles/generic-trigger/right.glb","./controller-profiles/meta-quest-touch-plus-v2/left.glb","./controller-profiles/meta-quest-touch-plus-v2/profile.json","./controller-profiles/meta-quest-touch-plus-v2/right.glb","./controller-profiles/meta-quest-touch-plus/left.glb","./controller-profiles/meta-quest-touch-plus/profile.json","./controller-profiles/meta-quest-touch-plus/right.glb","./controller-profiles/meta-quest-touch-pro/left.glb","./controller-profiles/meta-quest-touch-pro/profile.json","./controller-profiles/meta-quest-touch-pro/right.glb","./controller-profiles/oculus-touch-v2/left.glb","./controller-profiles/oculus-touch-v2/profile.json","./controller-profiles/oculus-touch-v2/right.glb","./controller-profiles/oculus-touch-v3/left.glb","./controller-profiles/oculus-touch-v3/profile.json","./controller-profiles/oculus-touch-v3/right.glb","./controller-profiles/oculus-touch/left.glb","./controller-profiles/oculus-touch/profile.json","./controller-profiles/oculus-touch/right.glb","./controller-profiles/profilesList.json","./hand-profiles/LICENSE.md","./hand-profiles/generic-hand/left.glb","./hand-profiles/generic-hand/right.glb","./index.html","./manifest.webmanifest","./mr-lab.html","./quest3-icon.png","./send.html","./share.html"];
const PRECACHE_INTEGRITY = ["sha256-qjRYmko8EhvWOEJdRMVW2Sj+2euO8VTPsA4V/tTP03A=","sha256-IFmlYasXTCGK58J3wT8y5wWsdOUVtApBcqhe7/lE5TQ=","sha256-lHi6iF/okLRh58tq6aHR0ewglk9s64CvlTWsqJMyTEk=","sha256-sThEfePKXJj2vwfQEz8vbEJoY3Ldfsm6b0uK7OzVuug=","sha256-RuxQsSor97mx025IN6CyTQLhuUFdNdaoPdgyPWBqz0E=","sha256-/xZFV7DTRthXSCS9HCt3/4+sDzA8Qf/1K7+PSGZcYmc=","sha256-w1MRWdLFeZOnAyCEh7dygLgO8FCtn7UYUEd8gm2ZGsY=","sha256-ppuQ4B3a9i1OjXeOl9lL5PI62T104WdGB8P+73iC33I=","sha256-0GoYV5Ql2NtvWxO7Ayvm+M3bvJqa82vIfRgeJUqOz4I=","sha256-XowbcW7tkj52XNDznIvspFnhIf8h/UUUZu9uNWZDE0o=","sha256-wI6LULm4OVbyJhbY6Vd/HeV3hlipy/X8R4R/CL/by8s=","sha256-/J9S0qy2Qhy91Rm5O8Io0Fl802uWlHuE9qCSu93tXRI=","sha256-Pwb4MK0+4gjYPBcLXNnsmP2agWjHxrocZxavy8Hq/+4=","sha256-0qMoQEIUluhyreWRYY0vpcM3l2BdGuwEMBcX5akHV9A=","sha256-47hxXdqq6EycvNEIGxyPnSsDiRw1jDCnLk8spWqg/HU=","sha256-lQjzntBKu3iOyWNH/YIAKbQlZTbRG9XT7LfC3oF9g4s=","sha256-i6QYRlvRJsANkVSs8cWWrI8B7603uuKu4gWe4KYq1cI=","sha256-R3Fym8DHQxnaoySouhAPnhHcdLRVLpq51XXW/cvJw4M=","sha256-COHsDMG6ID67hpndrE/js68tI11AHaA7v7IZ4aWsrtI=","sha256-cxYwc6DQ/aeOU7kpHtEztRn/u3LyJRbRZY1urC42YvY=","sha256-frHmbKmsFmclJsaaQ+wyedHirsO3PENbYq5ndKtgbhU=","sha256-kouQT/4D+h1xbtVhtnQApRH6POFAB+aQ0Xrr4CBJgN8=","sha256-AaJLuCYRGrPMg4eeSRg3F2e13mDRdVgA2idLE0fzfhA=","sha256-VCwP3p32aPXkZF2f00pJzoiDVBYJcnUS4vEy78yEdAQ=","sha256-DvDIfo/90GgfMy3Ds58oTe4hZtH4U/q8OFOIT+gabzA=","sha256-Iqb3gkRnqi/lL+yK5eqmZfSvicpxGBC77QTz2+OUCjI=","sha256-bwzeEEic1WCTpxdRyvlp2IvM1AQEbyjrc9lHtvNrBME=","sha256-4YUYGQvsziturESKWx+/TWD71Wgi97IRc2BbYjPhTqs=","sha256-n4awi+5SyoaSmP0sDxVWl+/oHfNcn2tYx8rzQ7GFYj0=","sha256-8jgsh0I9g+b8jQfAKd69gJanW0vPYw1nNJhY9aYQoV0=","sha256-Lgz79OjfzWKdC79gzZNOi/74u4Bx52slYrieiF/zcqk=","sha256-BLjTMzP9j49PYMrT723+x1XO//hSW1HYsNjtJ2wk170=","sha256-e3QN+SX6ot1ael23ifnyRjLKp39VVWxNef7UJttL6Ns=","sha256-/RF4N0UYYV71aDGCn2D4LYzmHTEdNEtoc8kToOr3z2g=","sha256-F0DDS1yF+U7FUrrVxCjHFh4H77tEZo1AWTpXVwiRxNY=","sha256-SoSLHJktFLqEwtiiNGbzvfrCxGc1qe1hF02CeRd3GVc=","sha256-3ldYtaDjnA6BRC2fyImPnN0/IG8TKTXkSLebGelzFkQ=","sha256-PuG/rk0k4q0ewHrl6CIbejq110htTG9FzAFfo/YJl3c=","sha256-cWbyw3fOueuSTj755rcyu/8Hcg8ziavwphKdUsGGuyM=","sha256-n0gRTBhqRDwps2nka20lmTfuoH6JWzW5kqKu6tFvvCk=","sha256-CMHii6wlToP6M+gXxiUfZ1PCGd2eh9jC4J+uc20myJU=","sha256-zeocvtNsWZUvSDPTz7K1uBTtkGjAz6UCvClitd307ZA=","sha256-QzV6mslxGDWm9rlM6gJ2Dd/nmS7rovGXsc5JSP7QehY=","sha256-RX35ozTgimYq6nBoMdcuNWhC5aeGHOQV386dEP+xNME=","sha256-RJzjewGXn2qnm103DvvTN12X8A3AfRktuKjFMRtQFNc=","sha256-RnfDdBEUxMtyk++W6jVMTBT5ABYX1BwDgje+QWJdsaw=","sha256-MaroNQ34a3ka8dkvBHg7C2mGA4/hPQ9FLt0gomj860Y=","sha256-DrmMSeszY3kJ3Tzlw2+D4xjNcBi4RaMlsahjMHAy0To=","sha256-x32c3JIa6+p2/XjJYw3Ep8IYy8kM+MVxDC5usNKA7kU=","sha256-u5GkKLIpCcGNpxmQNgMn2p22vydVnbStyo2BPYpSYJE=","sha256-YX4r5gSNJLP69zG0L4RgghhorRdvup7sdAF4AO3XqHA=","sha256-DSmPzJrQZxaLyBDfzSn72duSGubBO9Fy7eJmr6UfzL4=","sha256-xL3CleFyW8nMauQUOEe5JOZ8grvcNSOIcCUvld96FgY=","sha256-/fq0Ef3KOujYOES7HhiUrG+Hr8yjQrsdwfmjD5Q7Aak=","sha256-v5ivxYtX97VtRAxzeVvImgYGSQOrQ+c0wuYX+b4C8Ik=","sha256-ubrW2cKSEs3wiCkyiA9mo1KdY/bR/4ugYmDGIW+gDR0=","sha256-Zyqh9Xu6YG4du5AU9hTB5OvwgrfbPYQSswkAzq4t9nU=","sha256-Lfb5RDnSPpvt2kxgtV0sRcR34lkLkzitT0UqK4H+J8c=","sha256-MDQn5091ETfqoIholc1nRg65mTJQ91VHUtLv1hawN10=","sha256-OAsab7gv7K92+KPCAqrapEHVjaZgIMaSuQrcDpSQpnI=","sha256-QaNbgCITmNNwKcv6qeOQhMzUPgIGvnKl6EYPUueILLQ=","sha256-9pBBdT9VX7kcNtl/1KWIhfPOs14ic7F59Zzt1GSuxog=","sha256-USbWOPsdA+BdFtjuw7MblYjfiOqotCzCG4V/rDvUSRY=","sha256-X2T/WFgVKSvX41rA22fiac0Q3Z8hX4pfFLKd5Mg4Gfk=","sha256-qvO5PgtU88AVS5zUP2NtLg4BAXOqy2HFpqpaIJ+WmQU=","sha256-3lCIYqwUYIFLkjZEGYLf4mEaxbEALUhQMYbjWgnTgnI=","sha256-E4W8jfQljPZ/vKtWZeUCwPqlstI3TVdHElIkq4UPan8=","sha256-ace9jroAw/nbDS6STbfBxlnSRg5x8GaelFq24chxQfc=","sha256-c8OUXmsAHbVQN0dRTJzDHQgE/vyi4Nnc/zettAnlWmE=","sha256-WjAVeS2sB0sxYH5j7rdXQ+rEeVQKNnOeX5S2UzWn+Io=","sha256-Q4rKvNs2CZjZ6P2XUmKS9d9b/IjekDPavlgXtdWynMg=","sha256-GKLmUTKLaE067u+fFsCDrx7qnB+Y94+dqUlgQyyKAhs=","sha256-lhXJAGVGYoORes265hmid4PN6oSvaXS6r+aKs9VLKwk=","sha256-fVz/8XwrmJTRiuZfQAS74WIJUhvU0R3Ev+n1dfTrBzw=","sha256-3gB+edxt1npFZqrcEaS829MmZ1fDRkPNtVXsprPX9hc=","sha256-07aub+ynp2gJyN+EmMFl2ooFT2eZTIWCHFsunCOYB5E=","sha256-DvDIfo/90GgfMy3Ds58oTe4hZtH4U/q8OFOIT+gabzA=","sha256-vGd4MUSUTqHNpU2SR4hYJepfudRlFGn+fQC+UXpcK4c=","sha256-KReQwU9/iKf5vTUzDEc5Ltjo05WuZyj0u3CJ8bwfK5Y=","sha256-qjRYmko8EhvWOEJdRMVW2Sj+2euO8VTPsA4V/tTP03A=","sha256-SxY3zdqi2xeOOn4jpYQtq1fPyGopld0if8+g4Od5l1U=","sha256-3MxvZ7EKd2JqJQ5xX32f0dBKeEh6htNAgnb/COIgLoU=","sha256-Rs3ulXytjfcndhSFZ6hDOBYXcqrPAV7C3p9wZbRQg54=","sha256-DuXFJSI/8Nwt3AnWP3ErTXeltrVA6W2lzgWyHqGiKE8=","sha256-n4wq6Byr6S3de3H15U2aEWx8zzqiAsU8kK2pRLGNFpU="];
const AI_CACHE = 'sharp-splats-ai-offline-v1';
(function offlineWorker() {
  const scope = new URL(self.registration.scope);
  const urls = PRECACHE_URLS.map((file) => new URL(file, scope).href);
  const bundled = new Map(urls.map((url, index) => [url, PRECACHE_INTEGRITY[index]]));
  const navigations = new Set(["./", ...PRECACHE_URLS.filter((file) => file.endsWith(".html"))].map((file) => new URL(file, scope).href));
  let precacheTask;
  async function precacheStatus() {
    const cache = await caches.open(CACHE_VERSION);
    const stored = new Set((await cache.keys()).map((request) => request.url));
    const missing = urls.filter((url) => !stored.has(url));
    return {
      appReady: missing.length === 0,
      cachedAssetCount: urls.length - missing.length,
      totalAssetCount: urls.length,
      missing
    };
  }
  function precache() {
    precacheTask ??= (async () => {
      const { missing } = await precacheStatus();
      if (missing.length) {
        const cache = await caches.open(CACHE_VERSION);
        await cache.addAll(missing.map((url) => new Request(url, {
          cache: "reload",
          integrity: bundled.get(url)
        })));
      }
    })().finally(() => {
      precacheTask = void 0;
    });
    return precacheTask;
  }
  self.addEventListener("install", (event) => event.waitUntil(precache()));
  self.addEventListener("activate", (event) => event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith("sharp-splats-offline-") && name !== CACHE_VERSION).map((name) => caches.delete(name)));
    await self.clients.claim();
  })()));
  async function networkFirst(request, url) {
    let response;
    try {
      response = await fetch(request, { cache: "no-cache", signal: AbortSignal.timeout(2200) });
      if (response.ok) return response;
    } catch {
    }
    const cached = await caches.match(url, { cacheName: CACHE_VERSION }).catch(() => void 0);
    return cached ?? response ?? Response.error();
  }
  function isAiAsset({ protocol, hostname, pathname }) {
    if (protocol !== "https:") return false;
    if (hostname === "cdn.jsdelivr.net") {
      return /^\/npm\/(?:@huggingface\/transformers|onnxruntime-web)@[^/]+\/dist\//.test(pathname);
    }
    return hostname === "huggingface.co" && /^\/onnx-community\/(?:depth-anything-v[23]-small|DepthPro-ONNX)\/resolve\/.+\.(?:json|onnx(?:_data(?:_\d+)?)?)$/.test(pathname);
  }
  function serveAiAsset(event) {
    const request = event.request;
    const cache = caches.open(AI_CACHE).catch(() => void 0);
    const cached = cache.then((storage) => storage?.match(request)).catch(() => void 0);
    const network = fetch(request);
    event.waitUntil(network.then((response) => {
      if (response.status !== 200 || response.type === "opaque") return;
      const copy = response.clone();
      return cache.then((storage) => storage?.put(request, copy));
    }).catch(() => {
    }));
    event.respondWith(cached.then((response) => response ?? network));
  }
  self.addEventListener("fetch", (event) => {
    const { request } = event;
    if (request.method !== "GET" || request.headers.has("range")) return;
    const url = new URL(request.url);
    if (/(?:^|\/)sharp-api(?:\/|$)/.test(url.pathname)) return;
    const bareUrl = url.origin + url.pathname;
    if (request.mode === "navigate" && navigations.has(bareUrl)) {
      event.respondWith(networkFirst(request, bareUrl));
    } else if (bundled.has(bareUrl) && !navigations.has(bareUrl)) {
      event.respondWith(caches.match(bareUrl, { cacheName: CACHE_VERSION }).catch(() => void 0).then((response) => response ?? fetch(request)));
    } else if (request.cache !== "no-store" && isAiAsset(url)) {
      serveAiAsset(event);
    }
  });
  self.addEventListener("message", (event) => {
    const type = event.data?.type;
    if (type === "SKIP_WAITING") {
      event.waitUntil(self.skipWaiting());
      return;
    }
    const reply = event.ports[0] ?? event.source;
    if (!reply || type !== "PRECACHE_STATUS" && type !== "PREPARE_OFFLINE") return;
    event.waitUntil((async () => {
      try {
        if (type === "PREPARE_OFFLINE") await precache();
        const { appReady, cachedAssetCount, totalAssetCount } = await precacheStatus();
        reply.postMessage({ appReady, cachedAssetCount, totalAssetCount });
      } catch (error) {
        reply.postMessage({ error: error.message });
      }
    })());
  });
})();
