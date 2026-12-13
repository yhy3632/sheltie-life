/* 셀티 키우기 서비스 워커: 캐시 우선 (오프라인 플레이) */
const CACHE = "sheltie-b4eb457d";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./art/adult_carry_ball.webp", "./art/adult_carry_scrap.webp", "./art/bg_bed.webp", "./art/bg_house_in.webp", "./art/bg_room2.webp", "./art/junior_carry_ball.webp", "./art/junior_carry_scrap.webp", "./art/puppy_carry_ball.webp", "./art/puppy_carry_scrap.webp", "./art/puppy_wlk0.webp", "./art/puppy_wlk1.webp", "./art/puppy_wlk10.webp", "./art/puppy_wlk11.webp", "./art/puppy_wlk12.webp", "./art/puppy_wlk13.webp", "./art/puppy_wlk14.webp", "./art/puppy_wlk2.webp", "./art/puppy_wlk3.webp", "./art/puppy_wlk4.webp", "./art/puppy_wlk5.webp", "./art/puppy_wlk6.webp", "./art/puppy_wlk7.webp", "./art/puppy_wlk8.webp", "./art/puppy_wlk9.webp", "./art/senior_carry_ball.webp", "./art/senior_carry_scrap.webp", "./real-molly/molly1.webp", "./real-molly/molly2.webp", "./real-molly/molly3.webp", "./real-molly/molly4.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return res;
  })).catch(() => caches.match("./index.html")));
});
