import { defineStore } from 'pinia';
import { useCatalogStore } from './catalog.js';

function emptyBooking() {
  return { carId: '', duration: 30, unit: 'minutes', start: '', insurance: 'basic', childSeat: false };
}

const initialTrips = [
  { id: 1, route: 'Дом — офис', date: '03.10.2026', carName: 'Hyundai Solaris', duration: 35, total: 420 },
  { id: 2, route: 'Офис — вокзал', date: '08.10.2026', carName: 'Kia Rio', duration: 28, total: 364 },
  { id: 3, route: 'Вокзал — дом', date: '12.10.2026', carName: 'Volkswagen Polo', duration: 40, total: 560 },
  { id: 4, route: 'Дом — торговый центр', date: '17.10.2026', carName: 'Hyundai Solaris', duration: 25, total: 300 }
];

export const useBookingStore = defineStore('booking', {
  state: () => {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem('drivenow_lab9_booking') || '{}') || {};
    } catch { saved = {}; }
    return {
      activeBooking: { ...emptyBooking(), ...saved.activeBooking },
      bookings: saved.bookings || [],
      trips: initialTrips
    };
  },
  getters: {
    bookingCount: state => state.bookings.length,
    bookingTotal: state => state.bookings.reduce((sum, booking) => sum + booking.total, 0),
    tripTotal: state => state.trips.reduce((sum, trip) => sum + trip.total, 0),
    minutes: state => Number.isInteger(state.activeBooking.duration) && state.activeBooking.duration > 0
      ? state.activeBooking.duration * (state.activeBooking.unit === 'days' ? 1440 : 1) : 0,
    extraRate: state => (state.activeBooking.insurance === 'full' ? 3 : state.activeBooking.insurance === 'extended' ? 2 : 0)
      + (state.activeBooking.childSeat ? 1 : 0),
    total() {
      const car = useCatalogStore().getById(this.activeBooking.carId);
      return car && car.isAvailable
        ? Math.round((car.ratePerMinute + this.extraRate) * this.minutes * 100) / 100 : 0;
    }
  },
  actions: {
    selectCar(id) {
      const car = useCatalogStore().getById(id);
      const carId = car && car.isAvailable ? car.id : '';
      if (this.activeBooking.carId !== carId) {
        this.activeBooking = { ...this.activeBooking, carId, insurance: 'basic', childSeat: false };
      }
    },
    updateOptions(id, options) {
      this.selectCar(id);
      if (this.activeBooking.carId) Object.assign(this.activeBooking, options);
    },
    confirmBooking(contacts) {
      const catalog = useCatalogStore();
      const car = catalog.getById(this.activeBooking.carId);
      if (!car || !car.isAvailable || !this.minutes || !this.activeBooking.start) return false;
      this.bookings.push({
        ...this.activeBooking, ...contacts, id: Date.now(),
        carName: car.brand + ' ' + car.model, duration: this.minutes, total: this.total
      });
      catalog.setBusy(car.id);
      this.activeBooking = emptyBooking();
      return true;
    },
    removeBooking(id) {
      const booking = this.bookings.find(item => item.id === id);
      if (booking) {
        this.bookings = this.bookings.filter(item => item.id !== id);
        useCatalogStore().setFree(booking.carId);
      }
    },
    clearCollection() {
      this.bookings.forEach(booking => useCatalogStore().setFree(booking.carId));
      this.bookings = [];
      this.activeBooking = emptyBooking();
    }
  }
});

export function saveBookingStore(store) {
  store.$subscribe((mutation, state) => {
    localStorage.setItem('drivenow_lab9_booking', JSON.stringify({
      activeBooking: state.activeBooking, bookings: state.bookings
    }));
  }, { detached: true, flush: 'sync' });
}
