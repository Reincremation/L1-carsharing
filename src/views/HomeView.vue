<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useCatalogStore } from '../stores/catalog.js';
import PageSection from '../components/PageSection.vue';
const route = useRoute();
const { cars } = storeToRefs(useCatalogStore());
const popularCars = computed(() => cars.value.filter(car => car.isAvailable).slice(0, 3));
</script>

<template>
  <p v-if="route.query.booked === '1'" class="notice" role="status">Бронирование оформлено. <RouterLink to="/collection">Посмотреть историю поездок</RouterLink></p>
  <PageSection>
    <template #header>Город — ваш маршрут</template>
    <template #default>
      <p class="section__text">DriveNow — сервис аренды автомобилей. Выберите автомобиль, изучите характеристики и оформите бронирование.</p>
      <h3 class="section__subtitle">Как это работает</h3>
      <ol class="section__list">
        <li class="section__list-item">Выберите подходящий автомобиль в каталоге.</li>
        <li class="section__list-item">Откройте карточку, чтобы посмотреть характеристики.</li>
        <li class="section__list-item">Укажите время начала аренды и параметры бронирования.</li>
      </ol>
    </template>
    <template #footer>
      <RouterLink class="button button_primary" to="/catalog">Перейти к выбору автомобиля</RouterLink>
    </template>
  </PageSection>
  <PageSection>
    <template #header>Преимущества</template>
    <ul class="section__list">
      <li class="section__list-item">Почасовая аренда.</li>
      <li class="section__list-item">Понятная стоимость поездки.</li>
      <li class="section__list-item">Выбор дополнительной страховки.</li>
    </ul>
  </PageSection>
  <PageSection>
    <template #header>Популярные автомобили</template>
    <div class="popular-cars">
      <article v-for="car in popularCars" :key="car.id" class="section">
        <img :src="car.imageUrl" :alt="car.brand + ' ' + car.model">
        <h3>{{ car.brand }} {{ car.model }}</h3>
        <p>{{ car.ratePerMinute }} ₽/мин</p>
        <RouterLink class="button" :to="{ name: 'detail', params: { id: car.id } }">Подробнее</RouterLink>
      </article>
    </div>
  </PageSection>
</template>

<style scoped>
.popular-cars { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.popular-cars img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 8px; }
</style>
