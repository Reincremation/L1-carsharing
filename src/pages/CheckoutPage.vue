<script setup>
import { ref } from 'vue';
const props = defineProps({
  items: { type: Array, required: true },
  selectedId: { type: Number, default: 0 }
});
const availableCars = props.items.filter(car => car.isAvailable);
const selected = ref(availableCars.some(car => car.id === props.selectedId) ? props.selectedId : '');
</script>

<template>
  <form @submit.prevent aria-label="Заявка на бронирование автомобиля" class="booking-form">
   <fieldset class="booking-form__fieldset">
    <legend class="booking-form__legend">
     Данные бронирования
    </legend>
    <p class="booking-form__group">
     <label class="booking-form__label" for="car">
      Автомобиль:
     </label>
     <select class="booking-form__input" id="car" name="car" required="" v-model="selected">
      <option value="">
       Выберите автомобиль
      </option>
      <option :key="car.id" :value="car.id" v-for="car in availableCars">
       {{ car.brand }} {{ car.model }} (№{{ car.id }})
      </option>
     </select>
    </p>
    <p class="booking-form__group">
     <label class="booking-form__label" for="start">
      Дата и время начала аренды:
     </label>
     <input class="booking-form__input" id="start" name="start" required="" type="datetime-local"/>
    </p>
    <p class="booking-form__group">
     <label class="booking-form__label" for="end">
      Дата и время окончания аренды:
     </label>
     <input class="booking-form__input" id="end" name="end" required="" type="datetime-local"/>
    </p>
    <fieldset class="booking-form__fieldset">
     <legend class="booking-form__legend">
      Тип страховки
     </legend>
     <p class="booking-form__group">
      <input class="booking-form__choice" id="insurance-basic" name="insurance" required="" type="radio" value="basic"/>
      <label class="booking-form__label" for="insurance-basic">
       Базовая
      </label>
      <input class="booking-form__choice" id="insurance-extended" name="insurance" type="radio" value="extended"/>
      <label class="booking-form__label" for="insurance-extended">
       Расширенная (+2 ₽/мин)
      </label>
      <input class="booking-form__choice" id="insurance-full" name="insurance" type="radio" value="full"/>
      <label class="booking-form__label" for="insurance-full">
       Полная (+3 ₽/мин)
      </label>
     </p>
    </fieldset>
    <p class="booking-form__group">
     <input class="booking-form__choice" id="child-seat" name="child_seat" type="checkbox" value="yes"/>
     <label class="booking-form__label" for="child-seat">
      Требуется детское кресло (+1 ₽/мин)
     </label>
    </p>
    <p class="booking-form__group">
     <label class="booking-form__label" for="name">
      ФИО:
     </label>
     <input class="booking-form__input" id="name" maxlength="100" minlength="2" name="name" required="" type="text"/>
    </p>
    <p class="booking-form__group">
     <label class="booking-form__label" for="phone">
      Контактный телефон:
     </label>
     <input class="booking-form__input" id="phone" name="phone" pattern="[+0-9\(\) \-]{7,20}" required="" type="tel"/>
    </p>
    <p class="booking-form__group">
     <label class="booking-form__label" for="email">
      Электронная почта:
     </label>
     <input class="booking-form__input" id="email" name="email" required="" type="email"/>
    </p>
    <p class="booking-form__group">
     <label class="booking-form__label" for="comment">
      Комментарий:
     </label>
     <textarea class="booking-form__input" id="comment" maxlength="500" name="comment" rows="4"></textarea>
    </p>
    <p class="booking-form__group">
     <button class="button button_primary" disabled="" id="booking-submit" type="submit">
      Отправить заявку
     </button>
    </p>
   </fieldset>
   <p class="section__text" id="booking-message" role="status">
    В этой лабораторной работе форма представлена без отправки данных.
   </p>
   <p>
    <a class="button" href="collection.html">
     Мои бронирования
    </a>
   </p>
  </form>
</template>
