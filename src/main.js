import 'mdui/mdui.css';
import '~/assets/css/global.css';
import '~/assets/css/colors.css';
import App from './App.vue';
import router from '~/router';

// #ifdef MOBILE
import 'capacitor-swipe-back-plugin';

if (!window.Capacitor.isNativePlatform()) {
  throw new Error('not native platform, Unable to initialize.');
}
try {
  if (Capacitor.getPlatform() === 'ios') {
    Capacitor.Plugins.SwipeBackPlugin.enableSwipeBack()
      .then(() => {
        alert('Swipe back enabled successfully');
      })
      .catch(error => {
        alert(error);
      });
  }
} catch (error) {
  alert(error.message);
}
// #endif

// #ifdef DESKTOP
if (!window.NL_TOKEN) {
  throw new Error("'NL_TOKEN' is not define, Unable to initialize.");
}
import AboutDialog from '~/components/business/dialog/AboutDialog.vue';
import { dialogStore } from '~/stores/dialog';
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
      return `<a class="skeleton" data-fancybox="gallery" data-src="${href}" ${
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
Neutralino.init();
Neutralino.os.setTray({
  icon: '/desktop/resources/resources/logo/icon-48.png',
  menuItems: [
    { id: 'about', text: '关于' },
    { text: '-' },
    { id: 'quit', text: '退出' },
  ],
});
Neutralino.events.on('trayMenuItemClicked', event => {
  if (event.detail.id === 'about') {
    Neutralino.window.show();
    dialogStore.title = '关于诗歌库';
    dialogStore.open(AboutDialog);
  } else if (event.detail.id === 'quit') {
    Neutralino.app.exit();
  }
});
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
