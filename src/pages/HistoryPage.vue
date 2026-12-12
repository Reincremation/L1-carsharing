<script setup>
import PageSection from '../components/PageSection.vue';

defineProps({ bookings: Array, bookingCount: Number, bookingTotal: Number });
const emit = defineEmits(['remove-booking']);
</script>

<template>
<PageSection>
    <template #header>Мои бронирования</template>
    <div v-if="bookings.length > 0" class="table-scroll">
      <table class="trip-table">
        <thead><tr>
          <th class="trip-table__head">Автомобиль</th>
          <th class="trip-table__head">Начало аренды</th>
          <th class="trip-table__head">Время</th>
          <th class="trip-table__head">Опции</th>
          <th class="trip-table__head">Стоимость</th>
          <th class="trip-table__head">Действие</th>
        </tr></thead>
        <tbody>
          <tr v-for="booking in bookings" :key="booking.id">
            <td class="trip-table__cell">{{ booking.carName }} (№{{ booking.carId }})</td>
            <td class="trip-table__cell">{{ booking.start.replace('T', ' ') }}</td>
            <td class="trip-table__cell">{{ booking.duration }} мин</td>
            <td class="trip-table__cell">
              {{ booking.insurance === 'full' ? 'Полная' : booking.insurance === 'extended' ? 'Расширенная' : 'Базовая' }} страховка
              <span v-if="booking.childSeat">, детское кресло</span>
            </td>
            <td class="trip-table__cell">{{ booking.total.toFixed(2) }} ₽</td>
            <td class="trip-table__cell"><button type="button" class="button" @click="emit('remove-booking', booking.id)">Отменить</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else>Бронирований пока нет.</p>
    <template #footer>
      <p>Количество бронирований: {{ bookingCount }}</p>
      <strong>Общая стоимость: {{ bookingTotal.toFixed(2) }} ₽</strong>
    </template>
  </PageSection>
  <PageSection>
    <template #header>Поездки за октябрь 2026 года</template>
<div aria-label="Таблица истории поездок, прокручиваемая по горизонтали" class="table-scroll" role="region" tabindex="0">
 <table class="trip-table">
  <caption class="trip-table__caption">
   История поездок пользователя
  </caption>
  <thead>
   <tr class="trip-table__row">
    <th class="trip-table__head" rowspan="2" scope="col">
     Маршрут
    </th>
    <th class="trip-table__head" rowspan="2" scope="col">
     Дата
    </th>
    <th class="trip-table__head" colspan="2" scope="colgroup">
     Поездка
    </th>
    <th class="trip-table__head" rowspan="2" scope="col">
     Стоимость
    </th>
   </tr>
   <tr class="trip-table__row">
    <th class="trip-table__head" scope="col">
     Автомобиль
    </th>
    <th class="trip-table__head" scope="col">
     Время в пути
    </th>
   </tr>
  </thead>
  <tbody>
   <tr class="trip-table__row">
    <td class="trip-table__cell">
     Дом — офис
    </td>
    <td class="trip-table__cell">
     03.10.2026
    </td>
    <td class="trip-table__cell">
     Hyundai Solaris
    </td>
    <td class="trip-table__cell">
     35 мин
    </td>
    <td class="trip-table__cell">
     420 ₽
    </td>
   </tr>
   <tr class="trip-table__row">
    <td class="trip-table__cell">
     Офис — вокзал
    </td>
    <td class="trip-table__cell">
     08.10.2026
    </td>
    <td class="trip-table__cell">
     Kia Rio
    </td>
    <td class="trip-table__cell">
     28 мин
    </td>
    <td class="trip-table__cell">
     364 ₽
    </td>
   </tr>
   <tr class="trip-table__row">
    <td class="trip-table__cell">
     Вокзал — дом
    </td>
    <td class="trip-table__cell">
     12.10.2026
    </td>
    <td class="trip-table__cell">
     Volkswagen Polo
    </td>
    <td class="trip-table__cell">
     40 мин
    </td>
    <td class="trip-table__cell">
     560 ₽
    </td>
   </tr>
   <tr class="trip-table__row">
    <td class="trip-table__cell">
     Дом — торговый центр
    </td>
    <td class="trip-table__cell">
     17.10.2026
    </td>
    <td class="trip-table__cell">
     Hyundai Solaris
    </td>
    <td class="trip-table__cell">
     25 мин
    </td>
    <td class="trip-table__cell">
     300 ₽
    </td>
   </tr>
  </tbody>
  <tfoot>
   <tr class="trip-table__row">
    <th class="trip-table__head" colspan="4">
     Суммарные траты за период
    </th>
    <td class="trip-table__cell">
     <strong>
      1 644 ₽
     </strong>
    </td>
   </tr>
  </tfoot>
 </table>
</div>
  </PageSection>
</template>
