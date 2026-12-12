<script setup>
import { reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useCatalogStore } from '../stores/catalog.js';
import { useBookingStore } from '../stores/collection.js';
import ItemList from '../components/ItemList.vue';
import FilterBar from '../components/FilterBar.vue';
import PageSection from '../components/PageSection.vue';

const router = useRouter();
const { cars } = storeToRefs(useCatalogStore());
const booking = useBookingStore();
const { activeBooking } = storeToRefs(booking);

function selectCar(id) {
  booking.selectCar(id);
  router.push({ name: 'checkout' });
}
function toggleOption(id, option) {
  booking.selectCar(id);
  if (option === 'insurance') booking.updateOptions(id, { insurance: activeBooking.value.insurance === 'basic' ? 'extended' : 'basic' });
  if (option === 'childSeat') booking.updateOptions(id, { childSeat: !activeBooking.value.childSeat });
}
const filters = reactive({
  search: '', carClass: 'all', insurance: 'all', onlyAvailable: false, sort: 'default'
});

const filteredAndSortedItems = computed(() => {
  const query = filters.search.toLowerCase();
  const result = cars.value.filter(car =>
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
    <ItemList :items="filteredAndSortedItems" :selected-id="activeBooking.carId || 0"
      :insurance-option="activeBooking.insurance" :child-seat="activeBooking.childSeat"
      @select-car="selectCar" @toggle-option="toggleOption"
      @reset="resetFilters" />
    <template #footer>Всего автомобилей: {{ filteredAndSortedItems.length }}</template>
  </PageSection>
</template>
