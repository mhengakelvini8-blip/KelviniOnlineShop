self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open("shop-cache").then(function(cache) {
      return cache.addAll([
        "index.html",
        "style.css",
        "script.js"
      ]);
    })
  );
});