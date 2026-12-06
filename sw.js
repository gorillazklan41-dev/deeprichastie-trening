self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('college-tour-cache').then((cache) => {
      return cache.addAll([
        './',
        './index.html',
        './launcher.html',
        './Деепричастие_виртуальный_тур_(14)_1.html',
        './Никита Хрущёв — виртуальный тур (финал).html',
        './Кредит на образование — виртуальный тур (финал) (2).html'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

