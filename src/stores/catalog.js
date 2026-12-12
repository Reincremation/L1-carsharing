import { defineStore } from 'pinia';

export const useCatalogStore = defineStore('catalog', {
  state: () => ({ cars: [], isLoading: true, error: '' }),
  getters: {
    getById: state => id => state.cars.find(car => car.id === Number(id))
  },
  actions: {
    async loadCars(bookings) {
      this.isLoading = true;
      this.error = '';
      try {
        const { cars } = await import('../data/cars.js');
        this.cars = cars.map(car => ({ ...car }));
        bookings.forEach(booking => this.setBusy(booking.carId));
      } catch {
        this.error = 'Не удалось загрузить каталог.';
      } finally {
        this.isLoading = false;
      }
    },
    setBusy(id) {
      const car = this.getById(id);
      if (car) {
        car.isAvailable = false;
        car.status = 'занят';
      }
    },
    setFree(id) {
      const car = this.getById(id);
      if (car) {
        car.isAvailable = true;
        car.status = 'свободен';
      }
    }
  }
});
