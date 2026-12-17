import { ref, computed, watchEffect, watch } from 'vue';
import { defineStore } from 'pinia';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { SafeArea } from '@capacitor-community/safe-area';

export const useSettings = defineStore(
  'settings',
  () => {
    const isDark = ref(false);
    const isDarkWithSystem = ref(true);
    const isScreenAlways = ref(true);
    const setupPageName = ref('资料库');
    const color = ref({
      name: '默认',
      hex: '#4A4458',
    });
    const mduiThemeName = computed(() =>
      isDarkWithSystem.value
        ? 'mdui-theme-auto'
        : isDark.value
          ? 'mdui-theme-dark'
          : 'mdui-theme-light',
    );

    async function setSafeArea(theme) {
      await SafeArea.enable({
        config: {
          customColorsForSystemBars: true,
          statusBarColor: '#00000000',
          statusBarContent: theme === 'dark' ? 'light' : 'dark',
          navigationBarColor: '#00000000',
        },
      });
    }

    function initSafeArea() {
      let inTheme = mduiThemeName.value.replace('mdui-theme-', '');
      inTheme =
        inTheme === 'auto'
          ? window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
          : inTheme;
      setSafeArea(inTheme);
    }

    watchEffect(() =>
      isScreenAlways.value ? KeepAwake.keepAwake() : KeepAwake.allowSleep(),
    );

    let prevMduiThemeName;
    watchEffect(() => {
      if (prevMduiThemeName) {
        document.documentElement.classList.remove(prevMduiThemeName);
      }
      document.documentElement.classList.add(mduiThemeName.value);
      prevMduiThemeName = mduiThemeName.value;
      initSafeArea();
    });

    let prevColorClass;
    watchEffect(() => {
      if (!color.value.class) {
        document.documentElement.classList.remove(prevColorClass);
        return;
      }
      if (prevColorClass) {
        document.documentElement.classList.remove(prevColorClass);
      }
      document.documentElement.classList.add(color.value.class);
      prevColorClass = color.value.class;
    });

    return {
      isDark,
      isDarkWithSystem,
      isScreenAlways,
      color,
      setupPageName,
      mduiThemeName,
    };
  },
  {
    persist: true,
  },
);
