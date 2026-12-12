<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import HomePage from './pages/HomePage.vue';
import CatalogPage from './pages/CatalogPage.vue';
import DetailPage from './pages/DetailPage.vue';
import HistoryPage from './pages/HistoryPage.vue';
import CheckoutPage from './pages/CheckoutPage.vue';
import { cars as initialCars } from './data/cars.js';
import BaseModal from './components/BaseModal.vue';
import CheckoutForm from './components/CheckoutForm.vue';

const pages = {
  "index": {
    "title": "DriveNow — аренда автомобиля в пару кликов",
    "subtitle": "Свобода передвижения по городу без лишних забот."
  },
  "catalog": {
    "title": "Каталог автомобилей",
    "subtitle": "Выберите автомобиль для своей поездки."
  },
  "detail": {
    "title": "Об автомобиле",
    "subtitle": "Подробная информация об автомобиле."
  },
  "collection": {
    "title": "История поездок",
    "subtitle": "Список совершённых поездок и расходов за период."
  },
  "checkout": {
    "title": "Бронирование автомобиля",
    "subtitle": "Заполните форму, чтобы запланировать поездку."
  }
};
const page = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
const current = pages[page] || pages.index;
const selectedId = ref(Number(new URLSearchParams(window.location.search).get('id')));
const cars = ref([]);
const bookings = ref([]);
const ready = ref(false);
const showModal = ref(false);
const message = ref('');
const options = reactive({ insurance: 'basic', childSeat: false });

onMounted(() => {
  const savedCars = localStorage.getItem('drivenow_lab8_cars');
  const savedBookings = localStorage.getItem('drivenow_lab8_bookings');
  cars.value = savedCars ? JSON.parse(savedCars) : initialCars;
  bookings.value = savedBookings ? JSON.parse(savedBookings) : [];
  ready.value = true;
});
watch(cars, value => localStorage.setItem('drivenow_lab8_cars', JSON.stringify(value)), { deep: true });
watch(bookings, value => localStorage.setItem('drivenow_lab8_bookings', JSON.stringify(value)), { deep: true });

const selectedCar = computed(() => selectedId.value
  ? cars.value.find(car => car.id === selectedId.value) : cars.value.find(car => car.isAvailable));
const title = computed(() => page === 'detail' && selectedCar.value
  ? selectedCar.value.brand + ' ' + selectedCar.value.model : current.title);
const bookingCount = computed(() => bookings.value.length);
const bookingTotal = computed(() => bookings.value.reduce((sum, booking) => sum + booking.total, 0));

function chooseCar(id) {
  if (selectedId.value !== id) {
    selectedId.value = id;
    options.insurance = 'basic';
    options.childSeat = false;
  }
}
function selectCar(id) {
  chooseCar(id);
  showModal.value = true;
  message.value = '';
}
function toggleOption(id, option) {
  chooseCar(id);
  if (option === 'insurance') options.insurance = options.insurance === 'basic' ? 'extended' : 'basic';
  if (option === 'childSeat') options.childSeat = !options.childSeat;
}
function addBooking(booking) {
  bookings.value.push({ ...booking, id: Date.now() });
  showModal.value = false;
  message.value = 'Заявка на бронирование оформлена. Посмотреть её можно в истории поездок.';
  selectedId.value = 0;
  options.insurance = 'basic';
  options.childSeat = false;
}
function removeBooking(id) {
  bookings.value = bookings.value.filter(booking => booking.id !== id);
}
</script>

<template>
  <div class="page" :class="'page_' + page">
    <a class="skip-link" href="#main-content">Перейти к содержимому</a>
    <AppHeader :title="title" :subtitle="current.subtitle" :page="page" :booking-count="bookingCount" :booking-total="bookingTotal" />
    <main v-if="ready" class="page__content content" :class="{ content_catalog: page === 'catalog', content_detail: page === 'detail' }"
      id="main-content" tabindex="-1">
      <CatalogPage v-if="page === 'catalog'" :items="cars" :selected-id="selectedId"
        :insurance-option="options.insurance" :child-seat="options.childSeat" :message="message"
        @select-car="selectCar" @toggle-option="toggleOption" />
      <DetailPage v-else-if="page === 'detail'" :car="selectedCar || null" />
      <HistoryPage v-else-if="page === 'collection'" :bookings="bookings" :booking-count="bookingCount"
        :booking-total="bookingTotal" @remove-booking="removeBooking" />
      <CheckoutPage v-else-if="page === 'checkout'" :items="cars" :selected-id="selectedId" :message="message" @submit-booking="addBooking" />
      <HomePage v-else />
    </main>
    <BaseModal v-if="showModal" @close="showModal = false">
      <CheckoutForm :items="cars" :selected-id="selectedId" :insurance-option="options.insurance"
        :child-seat="options.childSeat" @submit-booking="addBooking" />
    </BaseModal>
    <AppFooter />
  </div>
</template>
