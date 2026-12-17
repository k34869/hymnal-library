<template>
  <div class="layout">
    <div class="container">
      <main id="main">
        <router-view v-slot="{ Component }">
          <component :is="Component"></component>
        </router-view>
      </main>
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
  }
}
</style>
