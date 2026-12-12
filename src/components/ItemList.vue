<script setup>
import CarCard from './CarCard.vue';

defineProps({
  items: { type: Array, required: true },
  selectedId: Number,
  insuranceOption: String,
  childSeat: Boolean
});
const emit = defineEmits(['select-car', 'toggle-option', 'reset']);
</script>

<template>
  <div v-if="items.length > 0" class="car-grid">
    <CarCard v-for="car in items" :key="car.id"
      :id="car.id" :brand="car.brand" :model="car.model"
      :car-class="car.carClass" :rate-per-minute="car.ratePerMinute"
      :fuel-level="car.fuelLevel" :is-available="car.isAvailable"
      :image-url="car.imageUrl" :insurance="car.insurance"
      :transmission="car.transmission" :seats="car.seats"
      :description="car.description" :extra-insurance="selectedId === car.id && insuranceOption !== 'basic'"
      :child-seat="selectedId === car.id && childSeat"
      @select-car="emit('select-car', $event)" @toggle-option="(id, option) => emit('toggle-option', id, option)" />
  </div>
  <div v-else class="notice">
    <p>По вашему запросу ничего не найдено</p>
    <button class="button" type="button" @click="emit('reset')">Сбросить фильтры</button>
  </div>
</template>

<style lang="scss" scoped>
.car-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
}
@media (min-width: 1200px) { .car-grid { grid-template-columns: repeat(auto-fit, minmax(245px, 1fr)); gap: 22px; } }
</style>
