import 'mdui/mdui.css';
import '~/assets/css/global.css';
import '~/assets/css/colors.css';
import App from './App.vue';
import router from '~/router';

// #ifdef MOBILE
import { CapacitorSwipeBackPlugin } from 'capacitor-swipe-back-plugin';

if (!window.Capacitor.isNativePlatform()) {
  throw new Error('not native platform, Unable to initialize.');
}
window.__Platform__ = window.Capacitor.getPlatform();
if (window.__Platform__ === 'ios') {
  CapacitorSwipeBackPlugin.enable();
}
// #endif

// #ifdef DESKTOP
if (!window.NL_TOKEN) {
  throw new Error("'NL_TOKEN' is not define, Unable to initialize.");
}
// #endif

import { createApp } from 'vue';
import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import { checkUpdate } from './stores/appInfo.js';
import { marked } from 'marked';
import Mousetrap from 'mousetrap';

const app = createApp(App);
app.use(router);
app.use(createPinia().use(piniaPluginPersistedstate));
app.mount('#app');

// 自定义 marked 渲染
marked.use({
  renderer: {
    image({ href, text, title }) {
      return `<a class="skeleton" data-glightbox="gallery" href="${href}" ${
        title ? 'title="' + title + '"' : ''
      }><img data-src="${href}" src="" alt="${text}" class="image hidden" /></a>`;
    },
  },
});

Mousetrap.bind('enter', e => {
  if (
    e.target.nodeName === 'MDUI-BUTTON-ICON' ||
    e.target.nodeName === 'MDUI-BUTTON'
  ) {
    return;
  }
  document.activeElement.click();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}

// #ifdef MOBILE
const ua = navigator.userAgent;
if (/Android/i.test(ua)) {
  window.platformEndName = '.apk';
} else if (/iPhone|iPad|iPod/i.test(ua)) {
  window.platformEndName = '.ipa';
} else if (/Macintosh|Mac OS X/i.test(ua)) {
  if (navigator.maxTouchPoints > 1) window.platformEndName = '.ipa';
} else {
  window.platformEndName = '.apk';
}
checkUpdate();
// #endif

// #ifdef DESKTOP
document.addEventListener(
  'keydown',
  event => {
    if (
      (event.altKey &&
        (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) ||
      event.key === 'Backspace'
    ) {
      const target = event.target;

      // 输入框、文本域允许正常删除
      const isEditable =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest('[contenteditable="true"]') ||
          (target.tagName === 'INPUT' &&
            ![
              'button',
              'checkbox',
              'radio',
              'submit',
              'reset',
              'file',
              'image',
              'color',
              'range',
              'hidden',
            ].includes(target.type)) ||
          target.tagName === 'TEXTAREA');

      if (!isEditable) {
        event.preventDefault();
        event.stopPropagation();
      }
    }
  },
  true,
);

Neutralino.init();
Neutralino.computer.getArch().then(arch => {
  if (NL_OS === 'Linux' && arch === 'x64') {
    window.platformEndName = '-linux_x64';
  } else if (NL_OS === 'Linux' && arch === 'arm64') {
    window.platformEndName = '-linux_arm64';
  } else if (NL_OS === 'Linux' && arch === 'arm') {
    window.platformEndName = '-linux_armhf';
  } else if (NL_OS === 'Darwin' && arch === 'arm64') {
    window.platformEndName = '-mac_arm64.dmg';
  } else if (NL_OS === 'Darwin' && arch === 'x64') {
    window.platformEndName = '-mac_x64.dmg';
  } else if (NL_OS === 'Windows' && arch === 'x64') {
    window.platformEndName = '-win_x64-setup.exe';
  } else {
    window.platformEndName = `-${NL_OS}_${arch}`;
  }
  checkUpdate();
});
// #endif
