<script setup>
import PageSection from '../components/PageSection.vue';
</script>

<template>
<PageSection>
    <template #header>Мои бронирования</template>
    <p>Бронирований пока нет.</p>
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
