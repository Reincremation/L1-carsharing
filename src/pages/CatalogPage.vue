<script setup>
import { ref, computed } from 'vue';
import ItemList from '../components/ItemList.vue';
import PageSection from '../components/PageSection.vue';

const props = defineProps({ items: { type: Array, required: true } });
const carClass = ref('all');
const insurance = ref('all');
const filteredCars = computed(() => props.items.filter(car =>
  (carClass.value === 'all' || car.carClass === carClass.value) &&
  (insurance.value === 'all' || car.insurance.type === insurance.value)
));
</script>

<template>
  <aside class="content__filters filters" aria-labelledby="filters-title">
    <h2 class="filters__title" id="filters-title">Фильтры автопарка</h2>
    <label class="filters__label" for="class-filter">Класс автомобиля</label>
    <select class="filters__select" id="class-filter" v-model="carClass">
      <option value="all">Все автомобили</option>
      <option value="эконом">Эконом</option>
      <option value="бизнес">Бизнес</option>
    </select>
    <label class="filters__label" for="insurance-filter">Страховка</label>
    <select class="filters__select" id="insurance-filter" v-model="insurance">
      <option value="all">Любая</option>
      <option value="Базовая">Базовая</option>
      <option value="Расширенная">Расширенная</option>
    </select>
  </aside>
  <PageSection>
    <template #header>Каталог автомобилей</template>
    <template #default>
      <ItemList :items="filteredCars" />
      <p v-if="filteredCars.length === 0">Автомобили не найдены.</p>
    </template>
    <template #footer>Всего автомобилей: {{ filteredCars.length }}</template>
  </PageSection>
</template>
