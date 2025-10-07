self.addEventListener("install", event =>{
    event.waitUntil(
        caches.open("app-SuperbodyFit-cache").then(cache => {
            return cache.addAll([
                "index.html",
                "manifest.json",
                "icone-192 (2).png",
                "icone-512 (1).png",
                "a1.jpg",
                "a2.jpg",
                "a3.jpg",
                "academia1.jpg",
                "academia02.jpg",
                "academia04.jpg",
                "academia05.jpg",
                "academia06.jpg",
                "academia33.jpg",
                "acadenia01.jpg",
                "aee.jpg",
                "slide.js",
                "trainadors3.jpg",
                "treinador3.jpg",
                "treinador4.jpg",
                "treinadora01.jpg"

            ]);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response || fetch(event.request))

    );
});