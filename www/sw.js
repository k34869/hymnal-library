const CACHE_NAME = 'dynamic-img-cache';
const MAX_CACHE_COUNT = 300;

self.addEventListener('fetch', event => {
  const request = event.request;
  const reqUrl = request.url;

  // 只处理指定图片接口的 GET 请求
  if (
    request.method !== 'GET' ||
    !reqUrl.includes('mfbt5siz.cn-nb1.rainapp.top/d')
  ) {
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      // 1. 使用原始接口 URL 查询缓存
      const cachedResponse = await cache.match(request);

      if (cachedResponse) {
        return cachedResponse;
      }

      // 2. 请求网络，浏览器自动跟随 302
      const networkResponse = await fetch(request);

      // 3. 普通成功响应和 opaque 响应都允许缓存
      if (networkResponse.ok || networkResponse.type === 'opaque') {
        await cache.put(request, networkResponse.clone());
        // 4. 限制最多缓存 300 条
        const keys = await cache.keys();

        if (keys.length > MAX_CACHE_COUNT) {
          const deleteCount = keys.length - MAX_CACHE_COUNT;

          for (const key of keys.slice(0, deleteCount)) {
            await cache.delete(key);
          }
        }
      }

      // 5. 返回图片响应
      return networkResponse;
    })(),
  );
});
