<template>
  <div class="container">
    <div class="markdown-content" v-show="isLoading"></div>
    <div class="loading" v-if="!isLoading">
      <mdui-circular-progress></mdui-circular-progress>
    </div>
  </div>
</template>

<script setup>
import '~/assets/css/markedWww.css';
import 'glightbox/dist/css/glightbox.css';
import 'mdui/components/button-icon.js';
import { useRenderMarkdown } from '~/hooks/useRenderMarkdown';

defineOptions({
  name: 'markdown视图',
});

const { isLoading } = useRenderMarkdown('.container .markdown-content');
</script>

<style scoped>
.container {
  padding: 0px 10px;

  .markdown-content {
    @apply relative left-0 right-0 m-auto select-text;
    padding: calc(var(--safe-area-inset-top) + var(--safe-area-content-top)) 8px
      0 8px;
    max-width: 720px;
  }

  .loading {
    @apply text-center;
    padding: 120px 0;
  }
}
</style>
