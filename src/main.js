import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router/index.js';
import { useCatalogStore } from './stores/catalog.js';
import { useBookingStore, saveBookingStore } from './stores/collection.js';
import './assets/scss/style.scss';

const app = createApp(App);
app.use(createPinia());
app.use(router);

const bookingStore = useBookingStore();
saveBookingStore(bookingStore);
useCatalogStore().loadCars(bookingStore.bookings);
router.isReady().then(() => app.mount(document.body.firstElementChild));
