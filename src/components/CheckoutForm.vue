<script setup>
import { computed, reactive, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useCatalogStore } from '../stores/catalog.js';
import { useBookingStore } from '../stores/collection.js';

const emit = defineEmits(['submit-booking']);
const catalog = useCatalogStore();
const booking = useBookingStore();
const { cars } = storeToRefs(catalog);
const { activeBooking, minutes, extraRate, total } = storeToRefs(booking);
const availableCars = computed(() => cars.value.filter(car => car.isAvailable));
const selectedCar = computed(() => availableCars.value.find(car => car.id === activeBooking.value.carId));
const selectedId = computed({
  get: () => selectedCar.value ? selectedCar.value.id : '',
  set: id => booking.selectCar(id)
});
const form = reactive({ name: '', phone: '', email: '', comment: '' });
const submitted = ref(false);
const errors = computed(() => ({
  car: !selectedCar.value ? 'Выберите свободный автомобиль.' : '',
  duration: !minutes.value ? 'Укажите целое положительное число.' : '',
  start: !activeBooking.value.start || !Number.isFinite(Date.parse(activeBooking.value.start)) ? 'Укажите дату и время начала.' : '',
  name: form.name.length < 2 ? 'Введите ФИО.' : '',
  phone: !/^[+\d ()-]+$/.test(form.phone) || form.phone.replace(/\D/g, '').length < 7 ? 'Введите корректный телефон.' : '',
  email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? 'Введите корректную электронную почту.' : ''
}));
function submitForm() {
  submitted.value = true;
  if (Object.values(errors.value).some(error => error)) return;
  emit('submit-booking', { ...form });
}
</script>

<template>
  <form class="booking-form" aria-label="Заявка на бронирование автомобиля" novalidate @submit.prevent="submitForm">
    <fieldset class="booking-form__fieldset">
      <legend class="booking-form__legend">Данные бронирования</legend>
      <label class="booking-form__label" for="car">Автомобиль:</label>
      <select class="booking-form__input" id="car" v-model.number="selectedId" required>
        <option value="">Выберите автомобиль</option>
        <option v-for="car in availableCars" :key="car.id" :value="car.id">
          {{ car.brand }} {{ car.model }} (№{{ car.id }}) — {{ car.ratePerMinute }} ₽/мин
        </option>
      </select>
      <p v-if="submitted && errors.car" class="booking-form__error">{{ errors.car }}</p>
      <div class="booking-form__group">
        <label class="booking-form__label" for="start">Дата и время начала аренды:</label>
        <input class="booking-form__input" id="start" type="datetime-local" v-model="activeBooking.start" required>
        <p v-if="submitted && errors.start" class="booking-form__error">{{ errors.start }}</p>
      </div>
      <div class="booking-form__duration">
        <div>
          <label class="booking-form__label" for="duration">Продолжительность аренды:</label>
          <input class="booking-form__input" id="duration" type="number" min="1" step="1" v-model.number="activeBooking.duration" required>
        </div>
        <div>
          <label class="booking-form__label" for="unit">Единица времени:</label>
          <select class="booking-form__input" id="unit" v-model="activeBooking.unit">
            <option value="minutes">Минуты</option>
            <option value="days">Дни</option>
          </select>
        </div>
      </div>
      <p v-if="submitted && errors.duration" class="booking-form__error">{{ errors.duration }}</p>
      <fieldset class="booking-form__fieldset booking-form__options">
        <legend class="booking-form__legend">Тип страховки</legend>
        <label><input type="radio" name="insurance" value="basic" v-model="activeBooking.insurance"> Базовая</label>
        <label><input type="radio" name="insurance" value="extended" v-model="activeBooking.insurance"> Расширенная (+2 ₽/мин)</label>
        <label><input type="radio" name="insurance" value="full" v-model="activeBooking.insurance"> Полная (+3 ₽/мин)</label>
        <label><input type="checkbox" id="child-seat" v-model="activeBooking.childSeat"> Детское кресло (+1 ₽/мин)</label>
      </fieldset>
      <div class="notice" aria-live="polite">
        <div v-if="selectedCar">Тариф с опциями: {{ selectedCar.ratePerMinute + extraRate }} ₽/мин</div>
        <strong>Итоговая стоимость: {{ total.toFixed(2) }} ₽</strong>
      </div>
    </fieldset>
    <fieldset class="booking-form__fieldset">
      <legend class="booking-form__legend">Контактные данные</legend>
      <div class="booking-form__group">
        <label class="booking-form__label" for="name">ФИО:</label>
        <input class="booking-form__input" id="name" type="text" maxlength="100" v-model.trim="form.name" required>
        <p v-if="submitted && errors.name" class="booking-form__error">{{ errors.name }}</p>
      </div>
      <div class="booking-form__group">
        <label class="booking-form__label" for="phone">Контактный телефон:</label>
        <input class="booking-form__input" id="phone" type="tel" maxlength="20" v-model.trim="form.phone" required>
        <p v-if="submitted && errors.phone" class="booking-form__error">{{ errors.phone }}</p>
      </div>
      <div class="booking-form__group">
        <label class="booking-form__label" for="email">Электронная почта:</label>
        <input class="booking-form__input" id="email" type="email" v-model.trim="form.email" required>
        <p v-if="submitted && errors.email" class="booking-form__error">{{ errors.email }}</p>
      </div>
      <div class="booking-form__group">
        <label class="booking-form__label" for="comment">Комментарий:</label>
        <textarea class="booking-form__input" id="comment" maxlength="500" rows="3" v-model.trim="form.comment"></textarea>
      </div>
      <button class="button button_primary" type="submit">Отправить заявку</button>
    </fieldset>
  </form>
</template>

<style scoped lang="scss">
.booking-form {
  &__duration { display: flex; flex-wrap: wrap; gap: 12px; margin: 14px 0; }
  &__duration > div { flex: 1 1 160px; }
  &__options { display: grid; gap: 5px; }
  &__error { color: #a32121; margin: 3px 0; }
}
</style>
