<script setup>
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import HomePage from './pages/HomePage.vue';
import CatalogPage from './pages/CatalogPage.vue';
import DetailPage from './pages/DetailPage.vue';
import HistoryPage from './pages/HistoryPage.vue';
import CheckoutPage from './pages/CheckoutPage.vue';
import { cars } from './data/cars.js';

const pages = {
  "index": {
    "title": "DriveNow — аренда автомобиля в пару кликов",
    "subtitle": "Свобода передвижения по городу без лишних забот."
  },
  "catalog": {
    "title": "Каталог автомобилей",
    "subtitle": "Выберите автомобиль для своей поездки."
  },
  "detail": {
    "title": "Об автомобиле",
    "subtitle": "Подробная информация об автомобиле."
  },
  "collection": {
    "title": "История поездок",
    "subtitle": "Список совершённых поездок и расходов за период."
  },
  "checkout": {
    "title": "Бронирование автомобиля",
    "subtitle": "Заполните форму, чтобы запланировать поездку."
  }
};
const page = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
const current = pages[page] || pages.index;
const selectedId = Number(new URLSearchParams(window.location.search).get('id'));
const selectedCar = selectedId ? cars.find(car => car.id === selectedId) : cars.find(car => car.isAvailable);
const title = page === 'detail' && selectedCar ? selectedCar.brand + ' ' + selectedCar.model : current.title;
</script>

<template>
  <div class="page" :class="'page_' + page">
    <a class="skip-link" href="#main-content">Перейти к содержимому</a>
    <AppHeader :title="title" :subtitle="current.subtitle" :page="page" />
    <main class="page__content content" :class="{ content_catalog: page === 'catalog', content_detail: page === 'detail' }"
      id="main-content" tabindex="-1">
      <CatalogPage v-if="page === 'catalog'" :items="cars" />
      <DetailPage v-else-if="page === 'detail'" :car="selectedCar || null" />
      <HistoryPage v-else-if="page === 'collection'" />
      <CheckoutPage v-else-if="page === 'checkout'" :items="cars" :selected-id="selectedId" />
      <HomePage v-else />
    </main>
    <AppFooter />
  </div>
</template>
