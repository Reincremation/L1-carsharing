<script setup>
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import { useCatalogStore } from './stores/catalog.js';

const route = useRoute();
const { isLoading, error } = storeToRefs(useCatalogStore());
</script>

<template>
  <div class="page">
    <a class="skip-link" href="#main-content">Перейти к содержимому</a>
    <AppHeader />
    <main class="page__content content" :class="{ content_catalog: route.name === 'catalog' && !isLoading && !error, content_detail: route.name === 'detail' && !isLoading && !error }" id="main-content" tabindex="-1">
      <p v-if="isLoading" class="notice">Загрузка каталога...</p>
      <p v-else-if="error" class="notice">{{ error }}</p>
      <RouterView v-else />
    </main>
    <AppFooter />
  </div>
</template>
