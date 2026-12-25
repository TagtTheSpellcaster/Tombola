// Aumentare il numero a ogni modifica dell'elenco dei file
const CACHE = 'tombola-v1';
const LOCAL = [
    './',
    'index.html',
    'Tombola_Steampunk_con_Smorfia.html',
    'Cartelle_Tombola.html',
    'manifest.json',
    'icon-192.png',
    'icon-512.png'
];
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Playfair+Display:ital,wght@0,600;1,600&display=swap';
const SCRIPTS = [
    'https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js',
    'https://cdn.tailwindcss.com/'
];
const CDN_HOSTS = ['cdnjs.cloudflare.com', 'cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

// Risorse esterne: un errore non blocca l'installazione, verranno salvate al primo uso
async function cacheExternal(cache) {
    const jobs = SCRIPTS.map(async url => {
        await cache.put(url, await fetch(url, { mode: 'no-cors' }));
    });
    jobs.push((async () => {
        const res = await fetch(FONT_CSS);
        if (!res.ok) return;
        const css = await res.clone().text();
        await cache.put(FONT_CSS, res);
        await cache.addAll([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]));
    })());
    await Promise.allSettled(jobs);
}

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        await cache.addAll(LOCAL);
        await cacheExternal(cache);
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter(k => k.startsWith('tombola-') && k !== CACHE).map(k => caches.delete(k)));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    const local = url.origin === self.location.origin;
    if (!local && !CDN_HOSTS.includes(url.hostname)) return;

    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const cached = () => cache.match(request, { ignoreSearch: local, ignoreVary: true });
        // File dell'app: prima la rete (aggiornamenti), poi la copia salvata
        // File esterni a versione fissa: prima la copia salvata
        if (!local) {
            const hit = await cached();
            if (hit) return hit;
        }
        try {
            const res = await fetch(request);
            if (res.ok || res.type === 'opaque') await cache.put(request, res.clone());
            return res;
        } catch (e) {
            const hit = await cached();
            if (hit) return hit;
            throw e;
        }
    })());
});
