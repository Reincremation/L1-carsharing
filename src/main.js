import "./scss/style.scss";
import { getCars, createBooking, getBookings } from "./api.js";
import {
  findNodeById, renderCatalog, renderDetail, renderBookings,
  getAvailableBrands, getCheapestBusinessCar, setMessage
} from "./ui.js";

// В localStorage хранятся только выбранные опции автомобилей.
const options = JSON.parse(localStorage.getItem("drivenowOptions")) || {};
const selectedId = Number(new URLSearchParams(window.location.search).get("id"));

function initCatalog(cars, container) {
  const classFilter = findNodeById(document.body, "class-filter");
  const insuranceFilter = findNodeById(document.body, "insurance-filter");

  function updateCatalog() {
    const filtered = cars.filter((car) => {
      const classMatches = classFilter.value === "all" ||
        car.carClass === (classFilter.value === "economy" ? "эконом" : "бизнес");
      const insuranceMatches = insuranceFilter.value === "all" ||
        car.insurance.type === (insuranceFilter.value === "basic" ? "Базовая" : "Расширенная");
      return classMatches && insuranceMatches;
    });
    renderCatalog(filtered, container);
    if (filtered.length === 0) container.textContent = "Автомобили не найдены.";
  }

  updateCatalog();
  classFilter.addEventListener("change", updateCatalog);
  insuranceFilter.addEventListener("change", updateCatalog);

  // Один обработчик для всех кнопок каталога.
  container.addEventListener("click", function (event) {
    let button = event.target;
    while (button !== container && !button.dataset.option) {
      button = button.parentElement;
    }
    if (button === container) return;

    const car = cars.find((item) => item.id === Number(button.dataset.id));
    if (!car || !car.isAvailable) return;

    if (button.dataset.option === "extraInsurance") {
      car.extraInsurance = !car.extraInsurance;
    } else if (button.dataset.option === "childSeat") {
      car.childSeat = !car.childSeat;
    }
    options[car.id] = {
      extraInsurance: car.extraInsurance,
      childSeat: car.childSeat
    };
    localStorage.setItem("drivenowOptions", JSON.stringify(options));
    updateCatalog();
  });

  console.log("Лабораторная №6 — вариант 6 (DriveNow)");
  console.log("Всего автомобилей в каталоге:", cars.length);
  console.log("Марки свободных автомобилей (без повторений):", getAvailableBrands(cars));
  const cheapest = getCheapestBusinessCar(cars);
  if (cheapest) {
    console.log("Самый дешёвый бизнес-класс:",
      `${cheapest.brand} ${cheapest.model} — ${cheapest.pricePerMinute} ₽/мин`);
  }
}

function initBooking(cars, form) {
  const fields = form.elements;
  const carSelect = fields.car;
  const message = findNodeById(document.body, "booking-message");
  const submitButton = findNodeById(document.body, "booking-submit");

  for (const car of cars) {
    if (car.isAvailable) {
      const option = document.createElement("option");
      option.value = String(car.id);
      option.textContent = `${car.brand} ${car.model} (№${car.id})`;
      carSelect.append(option);
    }
  }

  function setOptions() {
    const car = cars.find((item) => item.id === Number(carSelect.value));
    fields.insurance.value = car && car.extraInsurance ? "extended" : "basic";
    fields.child_seat.checked = Boolean(car && car.childSeat);
  }

  if (cars.some((car) => car.id === selectedId && car.isAvailable)) {
    carSelect.value = String(selectedId);
  }
  setOptions();
  carSelect.addEventListener("change", setOptions);
  submitButton.disabled = !cars.some((car) => car.isAvailable);
  if (submitButton.disabled) setMessage(message, "Нет свободных автомобилей.", true);

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const car = cars.find((item) => item.id === Number(carSelect.value));
    const start = new Date(fields.start.value);
    const end = new Date(fields.end.value);
    if (!car || !car.isAvailable) return;
    if (end <= start) {
      setMessage(message, "Дата окончания должна быть позже даты начала.", true);
      return;
    }

    const minutes = (end - start) / 60000;
    let price = car.pricePerMinute;
    if (fields.insurance.value === "extended") price += 2;
    if (fields.insurance.value === "full") price += 3;
    if (fields.child_seat.checked) price += 1;

    const booking = {
      carId: car.id,
      carName: `${car.brand} ${car.model}`,
      start: fields.start.value,
      end: fields.end.value,
      insurance: fields.insurance.value,
      childSeat: fields.child_seat.checked,
      name: fields.namedItem("name").value,
      phone: fields.phone.value,
      email: fields.email.value,
      comment: fields.comment.value,
      total: Math.round(price * minutes * 100) / 100
    };

    submitButton.disabled = true;
    setMessage(message, "Отправка заявки...");
    try {
      const result = await createBooking(booking);
      console.log("Бронирование создано:", result.id);
      form.reset();
      setOptions();
      setMessage(message, "Бронирование сохранено. Посмотреть его можно в истории поездок.");
    } catch (error) {
      setMessage(message, `Не удалось отправить заявку. ${error.message}`, true);
      console.error(error);
    } finally {
      submitButton.disabled = false;
    }
  });
}

async function init() {
  const catalog = findNodeById(document.body, "catalog-container");
  const detail = findNodeById(document.body, "detail-content");
  const form = findNodeById(document.body, "booking-form");
  const history = findNodeById(document.body, "bookings-container");
  const message = findNodeById(document.body, "loading-message");
  if (!message) return;

  setMessage(message, "Загрузка данных...");
  try {
    if (history) {
      const bookings = await getBookings();
      renderBookings(bookings, history);
      console.log("Загружено бронирований:", bookings.length);
    } else {
      const cars = await getCars();
      for (const car of cars) {
        car.extraInsurance = Boolean(options[car.id]?.extraInsurance);
        car.childSeat = Boolean(options[car.id]?.childSeat);
      }
      if (catalog) initCatalog(cars, catalog);
      if (detail) {
        const car = selectedId ? cars.find((item) => item.id === selectedId) :
          cars.find((item) => item.isAvailable);
        if (!car) throw new Error("Автомобиль не найден.");
        renderDetail(car);
        detail.hidden = false;
      }
      if (form) initBooking(cars, form);
    }
    setMessage(message, "");
  } catch (error) {
    setMessage(message, `Не удалось загрузить данные. ${error.message}`, true);
    console.error(error);
  }
}

init();
