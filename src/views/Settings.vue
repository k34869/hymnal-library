<template>
  <div class="container">
    <div class="settings-header">
      <mdui-button-icon
        icon="arrow_back"
        class="icon"
        @click="$router.back"
        title="返回( ESC )"
      ></mdui-button-icon>
      <div class="title font-bold-200">设置</div>
    </div>

    <mdui-list>
      <mdui-list-item>
        <div slot="custom" class="item">
          <div class="start">
            <mdui-icon name="dark_mode" class="icon"></mdui-icon>
            <div class="name font-bold-200">夜间模式</div>
          </div>
          <mdui-switch
            @change="isDark = $event.target.checked"
            :checked="isDark"
          ></mdui-switch>
        </div>
      </mdui-list-item>

      <mdui-list-item>
        <div slot="custom" class="item">
          <div class="start">
            <mdui-icon name="dark_mode" class="icon"></mdui-icon>
            <div class="name font-bold-200">夜间模式跟随系统</div>
          </div>
          <mdui-switch
            @change="isDarkWithSystem = $event.target.checked"
            :checked="isDarkWithSystem"
          ></mdui-switch>
        </div>
      </mdui-list-item>

      <mdui-list-item @click="openSelectColors">
        <div slot="custom" class="item">
          <div class="start">
            <mdui-icon name="color_lens" class="icon"></mdui-icon>
            <div class="name font-bold-200">主题配色</div>
          </div>
          <div class="text">{{ color.name }}</div>
        </div>
      </mdui-list-item>

      <mdui-list-item>
        <div slot="custom" class="item">
          <div class="start">
            <mdui-icon name="smartphone" class="icon"></mdui-icon>
            <div class="name font-bold-200">屏幕常亮</div>
          </div>
          <mdui-switch
            @change="isScreenAlways = $event.target.checked"
            :checked="isScreenAlways"
          ></mdui-switch>
        </div>
      </mdui-list-item>

      <mdui-list-item @click="openSelectSetupPage">
        <div slot="custom" class="item">
          <div class="start">
            <mdui-icon name="phonelink_setup" class="icon"></mdui-icon>
            <div class="name font-bold-200">启动页</div>
          </div>
          <div class="text">{{ setupPageName }}</div>
        </div>
      </mdui-list-item>

      <a href="https://t.me/+Jpqt5_HZNSNkZDY1" target="_blank">
        <mdui-list-item>
          <div slot="custom" class="item">
            <div class="start">
              <mdui-icon name="group_add" class="icon"></mdui-icon>
              <div class="name font-bold-200">TG交流群</div>
            </div>
          </div>
        </mdui-list-item>
      </a>

      <mdui-list-item @click="checkUpdate(0, true)">
        <div slot="custom" class="item">
          <div class="start">
            <mdui-icon name="browser_updated" class="icon"></mdui-icon>
            <div class="name font-bold-200">检查更新</div>
          </div>
        </div>
      </mdui-list-item>

      <mdui-list-item @click="showAboutDialog">
        <div slot="custom" class="item">
          <div class="start">
            <mdui-icon name="account_box" class="icon"></mdui-icon>
            <div class="name font-bold-200">关于</div>
          </div>
        </div>
      </mdui-list-item>
    </mdui-list>
  </div>
</template>

<script setup>
import 'mdui/components/list.js';
import 'mdui/components/list-item.js';
import 'mdui/components/switch.js';
import AboutDialog from '~/components/business/dialog/AboutDialog.vue';
import SelectSetupPageDialog from '~/components/business/dialog/SelectSetupPageDialog.vue';
import SelectColors from '~/components/business/dialog/SelectColors.vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useSettings } from '~/stores/settings';
import { dialogStore } from '~/stores/dialog';
import { useMousetrapBind } from '~/hooks/useMousetrapBind';
import { checkUpdate } from '~/stores/appInfo';

defineOptions({
  name: '设置',
});

const router = useRouter();
const { isDark, isDarkWithSystem, isScreenAlways, setupPageName, color } =
  storeToRefs(useSettings());

const openSelectSetupPage = () => {
  dialogStore.title = '选择启动页面?';
  dialogStore.open(SelectSetupPageDialog);
};

const openSelectColors = () => {
  dialogStore.title = '选择配色?';
  dialogStore.open(SelectColors);
};

const showAboutDialog = () => {
  dialogStore.title = '关于诗歌库';
  dialogStore.open(AboutDialog);
};

useMousetrapBind({
  esc: router.back,
});
</script>

<style scoped>
.container {
  @apply relative left-0 right-0 m-auto;
  max-width: 720px;

  .item {
    @apply flex justify-between items-center;
    height: 60px;
    padding: 10px 15px;
    color: rgb(var(--mdui-color-on-surface-variant));

    .start {
      @apply flex justify-start items-center;

      .icon {
        color: rgb(var(--mdui-color-primary));
      }

      .name {
        transform: translateY(-1px);
        margin-left: 10px;
      }
    }

    .text {
      margin-right: 5px;
      font-size: 15px;

      &.update {
        color: red;
      }
    }
  }

  .settings-header {
    @apply flex justify-start items-center;
    padding: 8px 15px;
    color: rgb(var(--mdui-color-on-surface-variant));

    .title {
      transform: translateY(-1px);
      margin-left: 10px;
      font-size: 20px;
    }
  }

  a {
    text-decoration: none;
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  }
}
</style>
