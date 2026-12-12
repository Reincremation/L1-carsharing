<script setup>
import { storeToRefs } from 'pinia';
import { useBookingStore } from '../stores/collection.js';
import PageSection from '../components/PageSection.vue';

const bookingStore = useBookingStore();
const { bookings, bookingCount, bookingTotal, trips, tripTotal } = storeToRefs(bookingStore);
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
            <td class="trip-table__cell"><button type="button" class="button" @click="bookingStore.removeBooking(booking.id)">Отменить</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else>Бронирований пока нет.</p>
    <template #footer>
      <button v-if="bookings.length" class="button" type="button" @click="bookingStore.clearCollection()">Очистить бронирования</button>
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
   <tr v-for="trip in trips" :key="trip.id" class="trip-table__row">
    <td class="trip-table__cell">{{ trip.route }}</td>
    <td class="trip-table__cell">{{ trip.date }}</td>
    <td class="trip-table__cell">{{ trip.carName }}</td>
    <td class="trip-table__cell">{{ trip.duration }} мин</td>
    <td class="trip-table__cell">{{ trip.total }} ₽</td>
   </tr>
  </tbody>
  <tfoot>
   <tr class="trip-table__row">
    <th class="trip-table__head" colspan="4">
     Суммарные траты за период
    </th>
    <td class="trip-table__cell">
     <strong>
      {{ tripTotal }} ₽
     </strong>
    </td>
   </tr>
  </tfoot>
 </table>
</div>
  </PageSection>
</template>
