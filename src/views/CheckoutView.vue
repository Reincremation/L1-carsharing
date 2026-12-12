<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useBookingStore } from '../stores/collection.js';
import CheckoutForm from '../components/CheckoutForm.vue';

const router = useRouter();
const booking = useBookingStore();
const message = ref('');
function submitBooking(contacts) {
  if (booking.confirmBooking(contacts)) {
    router.push({ name: 'home', query: { booked: '1' } });
  } else {
    message.value = 'Не удалось забронировать автомобиль.';
  }
}
</script>

<template>
  <p v-if="message" class="notice" role="status">{{ message }}</p>
  <CheckoutForm @submit-booking="submitBooking" />
  <p><RouterLink class="button" to="/collection">Мои бронирования</RouterLink></p>
</template>
