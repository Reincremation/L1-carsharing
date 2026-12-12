<script setup>
import BaseButton from '../components/BaseButton.vue';
const props = defineProps({ car: { type: Object, default: null } });
function bookCar() {
  window.location.href = 'checkout.html?id=' + props.car.id;
}
</script>

<template>
  <article v-if="car" class="car-details">
    <img class="car-details__image" :src="car.imageUrl" :alt="car.brand + ' ' + car.model">
    <section class="car-details__section">
      <h2 class="car-details__heading">Описание</h2>
      <p class="car-details__text">{{ car.description }}</p>
    </section>
    <section class="car-details__section">
      <h2 class="car-details__heading">Характеристики</h2>
      <ul class="car-details__list">
        <li class="car-details__item">Класс: {{ car.carClass }}</li>
        <li class="car-details__item">Тип кузова: седан</li>
        <li class="car-details__item">Количество мест: {{ car.seats }}</li>
        <li class="car-details__item">Коробка передач: {{ car.transmission }}</li>
        <li class="car-details__item">Топливо: {{ car.fuelLevel }}%</li>
        <li class="car-details__item">Стоимость: {{ car.ratePerMinute }} ₽/мин</li>
      </ul>
    </section>
    <p class="car-details__action">
      <BaseButton :disabled="!car.isAvailable" @click="bookCar">Забронировать автомобиль</BaseButton>
    </p>
  </article>
  <p v-else>Автомобиль не найден. <a href="catalog.html">Вернуться в каталог</a></p>
  <aside class="content__notice notice">
    <p>Перед началом поездки проверьте состояние автомобиля и уровень топлива.</p>
  </aside>
</template>
