<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useBookingStore } from '../stores/collection.js';
import { useCatalogStore } from '../stores/catalog.js';

const route = useRoute();
const catalog = useCatalogStore();
const { bookingCount, bookingTotal } = storeToRefs(useBookingStore());
const pages = {
  home: ['DriveNow — аренда автомобиля в пару кликов', 'Свобода передвижения по городу без лишних забот.'],
  catalog: ['Каталог автомобилей', 'Выберите автомобиль для своей поездки.'],
  detail: ['Об автомобиле', 'Подробная информация об автомобиле.'],
  collection: ['История поездок', 'Список поездок и расходов.'],
  checkout: ['Бронирование автомобиля', 'Заполните форму, чтобы запланировать поездку.'],
  'not-found': ['Страница не найдена', 'Проверьте адрес страницы.']
};
const title = computed(() => {
  const car = route.name === 'detail' ? catalog.getById(route.params.id) : null;
  return car ? car.brand + ' ' + car.model : (pages[route.name] || pages.home)[0];
});
const subtitle = computed(() => (pages[route.name] || pages.home)[1]);
const links = [
  { to: '/', title: 'Главная' },
  { to: '/catalog', title: 'Автомобили' },
  { to: '/collection', title: 'История поездок' },
  { to: '/checkout', title: 'Бронирование' }
];
</script>

<template>
  <header class="site-header">
    <RouterLink v-if="route.name !== 'home'" class="site-header__logo" to="/">DriveNow</RouterLink>
    <h1 class="site-header__title">{{ title }}</h1>
    <p class="site-header__subtitle">{{ subtitle }}</p>
    <p class="site-header__summary">Бронирований: {{ bookingCount }} · Общая стоимость: {{ bookingTotal.toFixed(2) }} ₽</p>
  </header>
  <nav class="nav" aria-label="Основная навигация">
    <ul class="nav__list">
      <li v-for="link in links" :key="link.to" class="nav__item">
        <RouterLink class="nav__link" :to="link.to" exact-active-class="nav__link_active">
          {{ link.title }}
        </RouterLink>
      </li>
      <li v-if="route.name === 'detail'" class="nav__item">
        <RouterLink class="nav__link" :to="route.path" exact-active-class="nav__link_active">Об автомобиле</RouterLink>
      </li>
    </ul>
  </nav>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.site-header {
  grid-area: header;
  padding: 24px 5%; background: $primary-dark; color: white;
  &__title { margin: 0; font-size: clamp(1.55rem, 4vw, 2.4rem); line-height: 1.25; }
  &__summary { margin: 8px 0 0; font-size: .95rem; }
  &__subtitle { margin: 10px 0 0; color: #deedf2; }
}

.nav {
  grid-area: navigation; padding: 10px 5%; background: #fff; border-bottom: 1px solid $border;
  &__list { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 5px 14px; margin: 0; padding: 0; list-style: none; }
  &__link { display: inline-block; padding: 7px 5px; color: $primary; text-decoration: none; font-weight: 700; border-radius: 5px; }
  &__link:hover { color: $primary-dark; text-decoration: underline; }
  &__link_active { color: $primary-dark; text-decoration: underline; text-underline-offset: 5px; }
}
@media (min-width: 768px) { .site-header { padding: 32px 5%; } .nav__list { gap: 8px 24px; } }
@media (min-width: 1200px) { .nav__list { gap: 28px; } }
.site-header__logo { color: white; font-weight: 700; text-decoration: none; }
</style>
