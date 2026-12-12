<script setup>
import BaseButton from './BaseButton.vue';

const props = defineProps({
  id: { type: Number, required: true },
  brand: { type: String, required: true },
  model: { type: String, required: true },
  carClass: { type: String, required: true },
  ratePerMinute: { type: Number, required: true },
  fuelLevel: { type: Number, required: true },
  isAvailable: { type: Boolean, required: true },
  imageUrl: { type: String, required: true },
  insurance: { type: Object, required: true },
  transmission: { type: String, required: true },
  seats: { type: Number, required: true },
  description: { type: String, required: true },
  extraInsurance: Boolean,
  childSeat: Boolean
});

const emit = defineEmits(['select-car', 'toggle-option']);

function bookCar() {
  emit('select-car', props.id);
}
</script>

<template>
  <article class="car-card" :class="{ 'car-card_unavailable': !isAvailable }">
    <h3 class="car-card__title">{{ brand }} {{ model }}</h3>
    <div class="car-card__info">
      <span class="car-card__category">Класс: {{ carClass }}</span>
      <span class="car-card__status"
        :class="isAvailable ? 'car-card__status_free' : 'car-card__status_busy'">
        {{ isAvailable ? '● Свободен' : '● Занят' }}
      </span>
    </div>
    <div class="car-card__photo">
      <img class="car-card__image" :src="imageUrl" :alt="brand + ' ' + model" loading="lazy">
      <span class="car-card__insurance">✓ {{ insurance.type }} страховка</span>
    </div>
    <ul class="car-card__specs" aria-label="Характеристики автомобиля">
      <li>⚙ {{ transmission }}</li>
      <li>♙ {{ seats }} мест</li>
    </ul>
    <p class="car-card__fuel">Топливо: {{ fuelLevel }}%</p>
    <p class="car-card__description">{{ description }}</p>
    <p class="car-card__price">Стоимость: {{ ratePerMinute }} ₽/мин</p>
    <RouterLink class="car-card__details" :to="{ name: 'detail', params: { id } }">Подробнее об автомобиле</RouterLink>
    <div v-if="isAvailable" class="car-card__options">
      <label><input type="checkbox" :checked="extraInsurance"
        @change="emit('toggle-option', id, 'insurance')"> Доп. страховка (+2 ₽/мин)</label>
      <label><input type="checkbox" :checked="childSeat"
        @change="emit('toggle-option', id, 'childSeat')"> Детское кресло (+1 ₽/мин)</label>
    </div>
    <div class="car-card__action">
      <BaseButton class="car-card__booking" variant="primary" :disabled="!isAvailable" @click="bookCar">
        {{ isAvailable ? 'Рассчитать поездку' : 'Сейчас недоступен' }}
      </BaseButton>
    </div>
  </article>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.car-card {
  display: flex; flex-direction: column; min-width: 0;
  padding: 16px; border: 1px solid $border; border-radius: 14px; background: #f9fcfd;
  &__title { margin: 0 0 8px; font-size: 1.3rem; }
  &__info { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 6px 10px; margin-bottom: 12px; }
  &__category { color: $muted; font-size: .9rem; }
  &__status { padding: 3px 9px; border-radius: 999px; font-size: .78rem; font-weight: 700; }
  &__status_free { color: #0c603b; background: #d8f2e2; }
  &__status_busy { color: #8c3a21; background: #fbe3d9; }
  &__photo { position: relative; }
  &__image { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 12px; }
  &__insurance { position: absolute; top: 9px; right: 9px; max-width: calc(100% - 18px); padding: 5px 8px; background: $accent; color: #17603c; border: 1px solid #9bdeba; border-radius: 8px; font-size: .75rem; font-weight: 700; }
  &__specs { display: flex; justify-content: space-around; align-items: center; flex-wrap: wrap; gap: 6px 10px; margin: 10px 0 0; padding: 10px 6px; list-style: none; border-radius: 8px; background: #e7f2f6; transition: background-color .2s ease; }
  &:hover &__specs { background: #cfe9f2; }
  &__description { margin: 13px 0 9px; flex-grow: 1; }
  &__price { margin: 0; font-size: 1.1rem; font-weight: 700; }
  &__options { display: grid; gap: 4px; margin-top: 10px; font-size: .9rem; }
  &__action { display: flex; margin: 12px 0 0; }
  &__booking { width: 100%; }
  &_unavailable { background: #f4f7f8; }
}
.car-card__details { color: $primary; font-weight: 700; }
.car-card__fuel { margin: 8px 0; }
</style>
