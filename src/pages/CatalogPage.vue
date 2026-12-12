<script setup>
import { reactive, computed } from 'vue';
import ItemList from '../components/ItemList.vue';
import FilterBar from '../components/FilterBar.vue';
import PageSection from '../components/PageSection.vue';

const props = defineProps({
  items: { type: Array, required: true },
  selectedId: Number,
  insuranceOption: String,
  childSeat: Boolean,
  message: String
});
const emit = defineEmits(['select-car', 'toggle-option']);
const filters = reactive({
  search: '', carClass: 'all', insurance: 'all', onlyAvailable: false, sort: 'default'
});

const filteredAndSortedItems = computed(() => {
  const query = filters.search.toLowerCase();
  const result = props.items.filter(car =>
    (car.brand + ' ' + car.model).toLowerCase().includes(query) &&
    (filters.carClass === 'all' || car.carClass === filters.carClass) &&
    (filters.insurance === 'all' || car.insurance.type === filters.insurance) &&
    (!filters.onlyAvailable || car.isAvailable)
  );
  const sorted = [...result];
  if (filters.sort === 'price-asc') sorted.sort((a, b) => a.ratePerMinute - b.ratePerMinute);
  if (filters.sort === 'price-desc') sorted.sort((a, b) => b.ratePerMinute - a.ratePerMinute);
  if (filters.sort === 'fuel-asc') sorted.sort((a, b) => a.fuelLevel - b.fuelLevel);
  if (filters.sort === 'fuel-desc') sorted.sort((a, b) => b.fuelLevel - a.fuelLevel);
  return sorted;
});

function resetFilters() {
  filters.search = '';
  filters.carClass = 'all';
  filters.insurance = 'all';
  filters.onlyAvailable = false;
  filters.sort = 'default';
}
</script>

<template>
  <FilterBar v-model:search="filters.search" v-model:car-class="filters.carClass"
    v-model:insurance="filters.insurance" v-model:only-available="filters.onlyAvailable"
    v-model:sort="filters.sort" @reset="resetFilters" />
  <PageSection>
    <template #header>Каталог автомобилей</template>
    <p v-show="message" class="notice" role="status">{{ message }}</p>
    <ItemList :items="filteredAndSortedItems" :selected-id="selectedId"
      :insurance-option="insuranceOption" :child-seat="childSeat"
      @select-car="emit('select-car', $event)" @toggle-option="(id, option) => emit('toggle-option', id, option)"
      @reset="resetFilters" />
    <template #footer>Всего автомобилей: {{ filteredAndSortedItems.length }}</template>
  </PageSection>
</template>
