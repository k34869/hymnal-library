import 'mdui/mdui.css';
import '~/assets/css/global.css';
import App from './AppWww.vue';
import router from '~/router/www.js';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { marked } from 'marked';

const app = createApp(App);
app.use(router);
app.use(createPinia().use(piniaPluginPersistedstate));
app.mount('#app');

// 自定义 marked 渲染
marked.use({
  renderer: {
    image({ href, text, title }) {
      return `<a class="skeleton" data-fancybox="gallery" data-src="${href}" ${
        title ? 'title="' + title + '"' : ''
      }><img data-src="${href}" src="" alt="${text}" class="image hidden" /></a>`;
    },
  },
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}
