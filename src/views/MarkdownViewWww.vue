<template>
  <div class="container">
    <div class="markdown-content" v-show="isLoading"></div>
    <div class="loading" v-if="!isLoading">
      <mdui-circular-progress></mdui-circular-progress>
    </div>
    <footer>
      <div class="download">
        <a href="https://hymnal.timeic.top/home.html" target="_blank"
          ><button>下载"诗歌库"App</button></a
        >
      </div>
      <p>
        联系邮箱:
        <a href="mailto:build17293@gmail.com" target="_parent"
          >build17293@gmail.com</a
        >
        | Telegram: <a href="https://t.me/+Jpqt5_HZNSNkZDY1">诗歌库</a>
      </p>
    </footer>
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

  footer {
    padding: 10px 0;

    a {
      text-decoration: none;
      color: #6db7f8;

      &:hover {
        color: #cdd5ff;
      }
    }

    p {
      color: rgb(var(--mdui-color-on-background));
      text-align: center;
    }

    .download {
      text-align: center;

      button {
        background-color: rgba(37, 99, 235, 1);
        border-radius: 0.375rem;
        font-weight: 700;
        font-size: 1.25rem;
        line-height: 1.75rem;
        padding: 0.5rem 0.75rem;
        color: rgba(248, 249, 250, 1);
        outline: none;
        border: none;
        min-width: 150px;
        cursor: pointer;
        transition: all 0.2s;
      }
    }
  }
}
</style>
