export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    if (u.pathname === '/.well-known/assetlinks.json') {
      return new Response(JSON.stringify([{
        relation: ["delegate_permission/common.handle_all_urls"],
        target: { namespace: "android_app", package_name: "io.github.gostyyyyyfryk_web.twa",
          sha256_cert_fingerprints: [
            "60:7F:3E:16:0C:BE:DB:31:D9:B0:9F:57:34:E6:BA:56:F0:6A:40:55:31:AB:F6:C5:F2:D3:89:E8:CE:B6:12:3F",
            "FD:DB:39:A6:93:E3:25:59:7B:4E:8E:64:22:01:6D:DD:6B:89:C9:7F:5A:61:9E:07:C5:E7:10:A8:B8:FB:A2:3E"] }
      }]), { headers: { "content-type": "application/json" } });
    }
    if (u.pathname.startsWith('/__/')) {
      return fetch(new Request('https://arab-war-18174.firebaseapp.com' + u.pathname + u.search, request));
    }
    return env.ASSETS.fetch(request);
  }
};
