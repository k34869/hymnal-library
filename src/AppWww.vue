<template>
  <div class="layout">
    <div class="container">
      <main id="main">
        <router-view v-slot="{ Component }">
          <component :is="Component"></component>
        </router-view>
      </main>
      <div class="download">
        <a href="https://hymnal.timeic.top/home.html" target="_blank"
          ><button>下载"诗歌库"App</button></a
        >
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.layout {
  height: 100vh;

  .container {
    main {
      @apply overflow-y-auto;
      height: 100vh;
      padding-bottom: calc(var(--safe-area-inset-bottom) + 5rem);
    }
    .download {
      @apply text-center;
      padding-bottom: 10px;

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
