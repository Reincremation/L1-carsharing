<script setup>
const search = defineModel('search', { type: String });
const carClass = defineModel('carClass', { type: String });
const insurance = defineModel('insurance', { type: String });
const onlyAvailable = defineModel('onlyAvailable', { type: Boolean });
const sort = defineModel('sort', { type: String });
const emit = defineEmits(['reset']);
</script>

<template>
  <aside class="content__filters filters" aria-labelledby="filters-title">
    <h2 class="filters__title" id="filters-title">Фильтры автопарка</h2>
    <label class="filters__label" for="search">Поиск по марке или модели</label>
    <input class="filters__select" id="search" v-model.trim="search" placeholder="Например, Kia">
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
    <label class="filters__label" for="sort">Сортировка</label>
    <select class="filters__select" id="sort" v-model="sort">
      <option value="default">По умолчанию</option>
      <option value="price-asc">Тариф: по возрастанию</option>
      <option value="price-desc">Тариф: по убыванию</option>
      <option value="fuel-asc">Топливо: по возрастанию</option>
      <option value="fuel-desc">Топливо: по убыванию</option>
    </select>
    <label class="filters__label"><input type="checkbox" v-model="onlyAvailable"> Только свободные</label>
    <button class="button" type="button" @click="emit('reset')">Сбросить фильтры</button>
  </aside>
</template>
