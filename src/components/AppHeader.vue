<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  page: { type: String, required: true },
  bookingCount: { type: Number, required: true },
  bookingTotal: { type: Number, required: true }
});

const links = [
  { page: 'index', title: 'Главная' },
  { page: 'catalog', title: 'Автомобили' },
  { page: 'detail', title: 'Об автомобиле' },
  { page: 'collection', title: 'История поездок' },
  { page: 'checkout', title: 'Бронирование' }
];
</script>

<template>
  <header class="site-header">
    <a v-if="page !== 'index'" class="site-header__logo" href="index.html">DriveNow</a>
    <h1 class="site-header__title">{{ title }}</h1>
    <p class="site-header__subtitle">{{ subtitle }}</p>
    <p class="site-header__summary">Бронирований: {{ bookingCount }} · Общая стоимость: {{ bookingTotal.toFixed(2) }} ₽</p>
  </header>
  <nav class="nav" aria-label="Основная навигация">
    <ul class="nav__list">
      <li v-for="link in links" :key="link.page" class="nav__item">
        <a class="nav__link" :class="{ nav__link_active: page === link.page }"
          :href="link.page + '.html'" :aria-current="page === link.page ? 'page' : null">
          {{ link.title }}
        </a>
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
