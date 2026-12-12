<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useCatalogStore } from '../stores/catalog.js';
import { useBookingStore } from '../stores/collection.js';
import BaseButton from '../components/BaseButton.vue';

const route = useRoute();
const router = useRouter();
const catalog = useCatalogStore();
const booking = useBookingStore();
const { activeBooking } = storeToRefs(booking);
const car = computed(() => catalog.getById(route.params.id));
const insurance = computed({
  get: () => activeBooking.value.carId === car.value?.id ? activeBooking.value.insurance : 'basic',
  set: value => booking.updateOptions(car.value.id, { insurance: value })
});
const childSeat = computed({
  get: () => activeBooking.value.carId === car.value?.id && activeBooking.value.childSeat,
  set: value => booking.updateOptions(car.value.id, { childSeat: value })
});
function bookCar() {
  booking.selectCar(car.value.id);
  router.push({ name: 'checkout' });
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
        <li class="car-details__item">Статус: {{ car.isAvailable ? 'Свободен' : 'Занят' }}</li>
        <li class="car-details__item">Страховка: {{ car.insurance.type }}</li>
        <li class="car-details__item">Оснащение: {{ car.features.join(', ') }}</li>
      </ul>
    </section>
    <section class="car-details__section">
      <h2 class="car-details__heading">Тарифы</h2>
      <ul class="car-details__list">
        <li>1 минута — {{ car.ratePerMinute }} ₽</li>
        <li>1 час — {{ (car.ratePerMinute * 60).toFixed(2) }} ₽</li>
        <li>1 день — {{ (car.ratePerMinute * 1440).toFixed(2) }} ₽</li>
      </ul>
      <fieldset v-if="car.isAvailable" class="booking-form__fieldset">
        <legend>Дополнительные опции</legend>
        <label><input type="radio" v-model="insurance" value="basic"> Базовая страховка</label><br>
        <label><input type="radio" v-model="insurance" value="extended"> Расширенная (+2 ₽/мин)</label><br>
        <label><input type="radio" v-model="insurance" value="full"> Полная (+3 ₽/мин)</label><br>
        <label><input type="checkbox" v-model="childSeat"> Детское кресло (+1 ₽/мин)</label>
      </fieldset>
    </section>
    <p class="car-details__action">
      <BaseButton :disabled="!car.isAvailable" @click="bookCar">Забронировать автомобиль</BaseButton>
    </p>
  </article>
  <p v-else>Автомобиль не найден. <RouterLink to="/catalog">Вернуться в каталог</RouterLink></p>
  <aside class="content__notice notice">
    <p>Перед началом поездки проверьте состояние автомобиля и уровень топлива.</p>
  </aside>
</template>
