<template>
  <div class="container">
    <mdui-menu
      selects="single"
      :value="color.name"
      class="select-setup-page-dialog-menu"
      v-once
    >
      <mdui-menu-item
        v-for="color in colors"
        :value="color.name"
        :style="{ backgroundColor: color.hex }"
        @click="changeColor(color)"
      >
        {{ color.name }}
      </mdui-menu-item>
    </mdui-menu>
  </div>
</template>

<script setup>
import 'mdui/components/menu.js';
import 'mdui/components/menu-item.js';
import { storeToRefs } from 'pinia';
import { dialogStore } from '~/stores/dialog';
import { useSettings } from '~/stores/settings';

const colors = [
  {
    name: '默认',
    hex: '#4A4458',
  },
  {
    name: '红色',
    class: 'mdui-custom-color-scheme-4290450964-362',
    hex: '#bb1614',
  },
  {
    name: '紫色',
    class: 'mdui-custom-color-scheme-4288292270-363',
    hex: '#9a25ae',
  },
  {
    name: '蓝色',
    class: 'mdui-custom-color-scheme-4278215076-364',
    hex: '#0061a4',
  },
  {
    name: '绿色',
    class: 'mdui-custom-color-scheme-4278218268-365',
    hex: '#006e1c',
  },
  {
    name: '黄色',
    class: 'mdui-custom-color-scheme-4285095680-366',
    hex: '#695f00',
  },
  {
    name: '灰色',
    class: 'mdui-custom-color-scheme-4278216820-367',
    hex: '#006874',
  },
];

const { color } = storeToRefs(useSettings());

const changeColor = colorItem => {
  color.value = colorItem;
  dialogStore.close();
};
</script>

<style scoped>
mdui-menu-item::part(label),
mdui-menu-item::part(icon),
mdui-menu-item::part(end-icon),
mdui-menu-item::part(end-text),
mdui-menu-item::part(selected-icon) {
  color: #e7d6d9 !important;
}
</style>
