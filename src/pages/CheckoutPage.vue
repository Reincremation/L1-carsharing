<script setup>
import CheckoutForm from '../components/CheckoutForm.vue';

defineProps({
  items: { type: Array, required: true },
  selectedId: Number,
  message: String
});
const emit = defineEmits(['submit-booking']);
</script>

<template>
  <p v-show="message" class="notice" role="status">{{ message }}</p>
  <CheckoutForm :items="items" :selected-id="selectedId" @submit-booking="emit('submit-booking', $event)" />
  <p><a class="button" href="collection.html">Мои бронирования</a></p>
</template>
