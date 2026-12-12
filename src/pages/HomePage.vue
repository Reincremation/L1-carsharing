<script setup>
import PageSection from '../components/PageSection.vue';
</script>

<template>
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
      <a class="button button_primary" href="catalog.html">Перейти к выбору автомобиля</a>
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
</template>
