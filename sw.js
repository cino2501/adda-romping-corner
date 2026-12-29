// Adda Romping Corner service worker: play offline, keep voices on the phone, daily reward reminder.
const CORE = "adda-core-v3.0.5", VOICE = "adda-voice-v2", CDN = "adda-cdn-v1", ART = "adda-art-1", STATE = "adda-state";
const CORE_FILES = ["/", "/index.html", "/manifest.webmanifest", "/icon-chef-192.png", "/icon-chef-512.png", "/favicon-32.png", "/apple-touch-icon.png", "/chef-nasi.webp", "/privacy.html", "/terms.html"];
const CDN_FILES = ["/lib/three-149/three.min.js", "/lib/supabase-2454/supabase.js", "https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Caveat:wght@600;700&family=DM+Mono:wght@400;500&family=Rethink+Sans:wght@400;600;700;800&display=swap"];
const VOICE_FILES = ["/voice/c1_bad.mp3", "/voice/c1_bad2.mp3", "/voice/c1_happy1.mp3", "/voice/c1_happy2.mp3", "/voice/c1_happy3.mp3", "/voice/c1_ok.mp3", "/voice/c1_ok2.mp3", "/voice/c1_order0.mp3", "/voice/c1_order1.mp3", "/voice/c1_order2.mp3", "/voice/c1_order3.mp3", "/voice/c1_order4.mp3", "/voice/c1_walk.mp3", "/voice/c1_walk2.mp3", "/voice/c2_bad.mp3", "/voice/c2_bad2.mp3", "/voice/c2_happy1.mp3", "/voice/c2_happy2.mp3", "/voice/c2_happy3.mp3", "/voice/c2_ok.mp3", "/voice/c2_ok2.mp3", "/voice/c2_order1.mp3", "/voice/c2_order2.mp3", "/voice/c2_order3.mp3", "/voice/c2_order4.mp3", "/voice/c2_walk.mp3", "/voice/c2_walk2.mp3", "/voice/c3_bad.mp3", "/voice/c3_bad2.mp3", "/voice/c3_happy1.mp3", "/voice/c3_happy2.mp3", "/voice/c3_happy3.mp3", "/voice/c3_ok.mp3", "/voice/c3_ok2.mp3", "/voice/c3_order1.mp3", "/voice/c3_order2.mp3", "/voice/c3_order3.mp3", "/voice/c3_order4.mp3", "/voice/c3_walk.mp3", "/voice/c3_walk2.mp3", "/voice/c4_bad.mp3", "/voice/c4_bad2.mp3", "/voice/c4_happy1.mp3", "/voice/c4_happy2.mp3", "/voice/c4_happy3.mp3", "/voice/c4_ok.mp3", "/voice/c4_ok2.mp3", "/voice/c4_order1.mp3", "/voice/c4_order2.mp3", "/voice/c4_order3.mp3", "/voice/c4_order4.mp3", "/voice/c4_walk.mp3", "/voice/c4_walk2.mp3", "/voice/challenge.mp3", "/voice/deepavali.mp3", "/voice/kedai_close.mp3", "/voice/kedai_open.mp3", "/voice/krismas.mp3", "/voice/pay_card.mp3", "/voice/pay_cash.mp3", "/voice/pay_qr.mp3", "/voice/pay_scan.mp3", "/voice/reg_abu_bad.mp3", "/voice/reg_abu_good.mp3", "/voice/reg_abu_hi.mp3", "/voice/reg_azman_bad.mp3", "/voice/reg_azman_good.mp3", "/voice/reg_azman_hi.mp3", "/voice/reg_farah_bad.mp3", "/voice/reg_farah_good.mp3", "/voice/reg_farah_hi.mp3", "/voice/reg_james_bad.mp3", "/voice/reg_james_good.mp3", "/voice/reg_james_hi.mp3", "/voice/reg_meiling_bad.mp3", "/voice/reg_meiling_good.mp3", "/voice/reg_meiling_hi.mp3", "/voice/reg_raju_bad.mp3", "/voice/reg_raju_good.mp3", "/voice/reg_raju_hi.mp3", "/voice/reg_wei_bad.mp3", "/voice/reg_wei_good.mp3", "/voice/reg_wei_hi.mp3", "/voice/reg_yati_bad.mp3", "/voice/reg_yati_good.mp3", "/voice/reg_yati_hi.mp3", "/voice/reviewer_bad.mp3", "/voice/reviewer_good.mp3", "/voice/reviewer_hello.mp3", "/voice/rider_arrive1.mp3", "/voice/rider_arrive2.mp3", "/voice/rider_arrive3.mp3", "/voice/rider_arrive4.mp3", "/voice/rider_cancel.mp3", "/voice/rider_cancel2.mp3", "/voice/rider_happy1.mp3", "/voice/rider_happy2.mp3", "/voice/rider_happy3.mp3", "/voice/riv_ahhock_lose.mp3", "/voice/riv_ahhock_take.mp3", "/voice/riv_ahhock_win.mp3", "/voice/riv_danial_lose.mp3", "/voice/riv_danial_take.mp3", "/voice/riv_danial_win.mp3", "/voice/riv_makjah_lose.mp3", "/voice/riv_makjah_take.mp3", "/voice/riv_makjah_win.mp3", "/voice/riv_raju_lose.mp3", "/voice/riv_raju_take.mp3", "/voice/riv_raju_win.mp3", "/voice/soundbox.mp3", "/voice/staff_amir.mp3", "/voice/staff_muthu.mp3", "/voice/staff_ros.mp3", "/voice/staff_zul.mp3", "/voice/tahunbaru.mp3", "/voice/vip_datuk_happy.mp3", "/voice/vip_datuk_hello.mp3", "/voice/vip_datuk_sad.mp3", "/voice/vip_menteri_happy.mp3", "/voice/vip_menteri_hello.mp3", "/voice/vip_menteri_sad.mp3", "/voice/vip_sultan_happy.mp3", "/voice/vip_sultan_hello.mp3", "/voice/vip_sultan_sad.mp3"];
// Cooking pictures. The folder number goes up when the pictures change, so old ones never mix with new ones.
const ART_FILES = ["/art/kedai/lagi-1.webp", "/art/kedai/ikan-1.webp", "/art/kedai/tangki-1.webp", "/art/kedai/ikon-1.webp", "/art/kedai/dapur-1.webp", "/art/kedai/tool-1.webp", "/art/kedai/kedai-1.webp", "/art/kedai/staff-1.webp", "/art/kedai/epos-1.webp", "/art/kedai/decor-1.webp", "/art/kedai/outfit-1.webp", "/art/kedai/boost-1.webp", "/art/1/abc.webp", "/art/1/ais.webp", "/art/1/apam.webp", "/art/1/ayam-rebus.webp", "/art/1/bahan.webp", "/art/1/bahan2.webp", "/art/1/bakar-chicken.webp", "/art/1/bakar-chop.webp", "/art/1/bakar-fish.webp", "/art/1/bakar-lamb.webp", "/art/1/bakar-patty.webp", "/art/1/bakar-rotijohn.webp", "/art/1/balang.webp", "/art/1/bara.webp", "/art/1/besen-adunan.webp", "/art/1/besen-kayu.webp", "/art/1/buluh.webp", "/art/1/bungkus.webp", "/art/1/burger.webp", "/art/1/cincang-garlic.webp", "/art/1/cincang-onion.webp", "/art/1/cincang-serai.webp", "/art/1/cincang-ulam.webp", "/art/1/cucuk.webp", "/art/1/daging.webp", "/art/1/daunlebar.webp", "/art/1/daunpisang.webp", "/art/1/dimsum.webp", "/art/1/doh-bola.webp", "/art/1/doh.webp", "/art/1/goreng-banana.webp", "/art/1/goreng-bilis.webp", "/art/1/goreng-chicken.webp", "/art/1/goreng-fillet.webp", "/art/1/goreng-fries.webp", "/art/1/goreng-murukku.webp", "/art/1/goreng-sotong.webp", "/art/1/hidang.webp", "/art/1/hinava.webp", "/art/1/isi-abc.webp", "/art/1/jala.webp", "/art/1/jaring.webp", "/art/1/kaca.webp", "/art/1/kapit.webp", "/art/1/kaunter.webp", "/art/1/kaya.webp", "/art/1/kek.webp", "/art/1/ketuk.webp", "/art/1/kuali.webp", "/art/1/kualileper.webp", "/art/1/kukus.webp", "/art/1/lempeng.webp", "/art/1/lesung.webp", "/art/1/lidah.webp", "/art/1/lipat.webp", "/art/1/mangkukbesar.webp", "/art/1/marmar.webp", "/art/1/meja.webp", "/art/1/minyak-naik.webp", "/art/1/minyak.webp", "/art/1/murtabak.webp", "/art/1/murukku.webp", "/art/1/nasi.webp", "/art/1/onde.webp", "/art/1/panas.webp", "/art/1/papan.webp", "/art/1/pelat.webp", "/art/1/pengisar.webp", "/art/1/periuk-dum.webp", "/art/1/periuk.webp", "/art/1/pinggan.webp", "/art/1/potong-ayam.webp", "/art/1/potong-ayammentah.webp", "/art/1/potong-banana.webp", "/art/1/potong-cendawan.webp", "/art/1/potong-charsiu.webp", "/art/1/potong-kentang.webp", "/art/1/potong-mango.webp", "/art/1/potong-serai.webp", "/art/1/potong-sotong.webp", "/art/1/potong-tofu.webp", "/art/1/raga.webp", "/art/1/rebusan.webp", "/art/1/rendang.webp", "/art/1/roti.webp", "/art/1/rotijohn.webp", "/art/1/salut-ikan.webp", "/art/1/salut-pisang.webp", "/art/1/salut-sotong.webp", "/art/1/sambal-isi.webp", "/art/1/sambal.webp", "/art/1/sapu.webp", "/art/1/satay.webp", "/art/1/serai.webp", "/art/1/serok.webp", "/art/1/sisi.webp", "/art/1/sudip.webp", "/art/1/talam.webp", "/art/1/tangan.webp", "/art/1/teh.webp", "/art/1/telur.webp", "/art/1/tepuk.webp", "/art/1/thosai.webp", "/art/1/yeesang.webp", "/art/1/zink.webp"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CORE); await c.addAll(CORE_FILES);
    const d = await caches.open(CDN);
    await Promise.all(CDN_FILES.map(async u => { try { if (!(await d.match(u))) { const r = await fetch(u, { mode: "cors" }); if (r.ok) await d.put(u, r); } } catch (err) {} }));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if ((k.startsWith("adda-core-") && k !== CORE) || (k.startsWith("adda-art-") && k !== ART) || (k.startsWith("adda-voice-") && k !== VOICE)) await caches.delete(k);
    // the 3D and login files now come from the game's own address; the old outside copies are not needed
    const d = await caches.open(CDN); for (const r of await d.keys()) if (/^https:\/\/cdn\.jsdelivr\.net\/npm\/(three@|@supabase)/.test(r.url)) await d.delete(r);
    await self.clients.claim();
  })());
});
// the page asks for the pictures and voice clips once it is idle, so the first load stays fast
self.addEventListener("message", e => {
  if (e.data === "warm-voice") e.waitUntil((async () => {
    const p = await caches.open(ART);
    for (const u of ART_FILES) { try { if (!(await p.match(u))) { const r = await fetch(u); if (r.ok) await p.put(u, r); } } catch (err) { break; } }
    const c = await caches.open(VOICE);
    for (const u of VOICE_FILES) { try { if (!(await c.match(u))) { const r = await fetch(u + "?v=2"); if (r.status === 404) return; if (r.ok) await c.put(u, r); } } catch (err) { return; } }
  })());
});

async function fromCache(cacheName, req, opts) {
  const c = await caches.open(cacheName), hit = await c.match(req, opts);
  if (hit) return hit;
  const r = await fetch(req); if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone()); return r;
}
// Voice files are kept by plain path. "?v=2" goes up when the clips change, so the browser does not reuse old ones.
// audio elements may ask for a byte range; answer it from the cached file
async function ranged(req, res) {
  const range = req.headers.get("range"); if (!range || res.status !== 200) return res;
  const buf = await res.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range); if (!m) return res;
  const start = m[1] ? +m[1] : 0, end = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: { "Content-Type": res.headers.get("Content-Type") || "audio/mpeg", "Content-Range": `bytes ${start}-${end}/${buf.byteLength}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
}
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (/supabase\.co$/.test(url.hostname) || url.pathname.startsWith("/.netlify")) return; // saves, ranking, stats: always live
  if (req.mode === "navigate" || (url.origin === location.origin && (url.pathname === "/" || url.pathname === "/index.html"))) {
    e.respondWith((async () => {
      try { const r = await fetch(req); if (r.ok && (url.pathname === "/" || url.pathname === "/index.html")) { const c = await caches.open(CORE); c.put("/index.html", r.clone()); } return r; }
      catch (err) { const c = await caches.open(CORE); return (await c.match(url.pathname === "/" ? "/index.html" : /^\/(privacy|terms)$/.test(url.pathname) ? url.pathname + ".html" : req)) || (await c.match("/index.html")) || Response.error(); }
    })());
    return;
  }
  if (url.origin === location.origin && url.pathname.startsWith("/voice/")) {
    e.respondWith((async () => { try { const c = await caches.open(VOICE); let r = await c.match(url.pathname); if (!r) { r = await fetch(url.pathname + "?v=2"); if (r.ok) await c.put(url.pathname, r.clone()); } return ranged(req, r); } catch (err) { return Response.error(); } })());
    return;
  }
  if (url.origin === location.origin && url.pathname.startsWith("/art/")) {
    e.respondWith(fromCache(ART, url.pathname).catch(() => Response.error()));
    return;
  }
  if (url.origin === location.origin && url.pathname.startsWith("/lib/")) {
    e.respondWith(fromCache(CDN, url.pathname).catch(() => Response.error()));
    return;
  }
  if (/^(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname)) {
    e.respondWith(fromCache(CDN, req).catch(() => Response.error()));
    return;
  }
  if (url.origin === location.origin) e.respondWith(fromCache(CORE, req, { ignoreSearch: true }).catch(() => Response.error()));
});

// ---- daily reward reminder (Chrome on Android, installed app) ----
const dayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
async function readState() { try { const c = await caches.open(STATE), r = await c.match("/__adda_state.json"); return r ? await r.json() : {}; } catch (err) { return {}; } }
async function remind() {
  const st = await readState(), today = dayKey();
  if (!st.remind || st.lastBox === today || st.notified === today || new Date().getHours() < 9) return;
  const en = st.lang === "en";
  const j = st.janji && st.janji.k <= today ? st.janji : null; // a table booked for today comes first
  await self.registration.showNotification(j ? (en ? `${j.n} is waiting` : `${j.n} dah tunggu`) : en ? "Your daily reward is ready" : "Hadiah harian dah sedia", {
    body: j ? (en ? `A table for ${j.b} is booked at your kedai today.` : `Meja untuk ${j.b} orang ditempah di kedai kamu hari ni.`) : en ? "Open the kedai and claim today's box." : "Buka kedai dan tuntut kotak hari ni.", icon: "/icon-chef-192.png", badge: "/icon-chef-192.png", tag: "adda-daily", data: { url: "/" } });
  st.notified = today; const c = await caches.open(STATE); await c.put("/__adda_state.json", new Response(JSON.stringify(st), { headers: { "Content-Type": "application/json" } }));
}
self.addEventListener("periodicsync", e => { if (e.tag === "adda-daily") e.waitUntil(remind()); });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil((async () => { const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true }); for (const c of all) if ("focus" in c) return c.focus(); return self.clients.openWindow("/"); })());
});
