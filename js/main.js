"use strict";

const defaultCars = [
  {
    "id": 1,
    "brand": "Hyundai",
    "model": "Solaris",
    "carClass": "эконом",
    "pricePerMinute": 12,
    "status": "свободен",
    "isAvailable": true,
    "image": "images/solaris.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Кондиционер",
      "Bluetooth"
    ],
    "description": "Экономичный городской седан для повседневных поездок."
  },
  {
    "id": 2,
    "brand": "Kia",
    "model": "Rio",
    "carClass": "эконом",
    "pricePerMinute": 13,
    "status": "занят",
    "isAvailable": false,
    "image": "images/rio.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Базовая",
      "included": true
    },
    "features": [
      "Кондиционер",
      "Подогрев сидений"
    ],
    "description": "Компактный автомобиль для комфортного передвижения по городу."
  },
  {
    "id": 3,
    "brand": "Volkswagen",
    "model": "Polo",
    "carClass": "эконом",
    "pricePerMinute": 14,
    "status": "свободен",
    "isAvailable": true,
    "image": "images/polo.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Климат-контроль",
      "Парктроник"
    ],
    "description": "Практичный седан с вместительным багажником."
  },
  {
    "id": 4,
    "brand": "Hyundai",
    "model": "Solaris",
    "carClass": "эконом",
    "pricePerMinute": 12.5,
    "status": "занят",
    "isAvailable": false,
    "image": "images/solaris.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Базовая",
      "included": true
    },
    "features": [
      "Кондиционер",
      "USB"
    ],
    "description": "Удобный вариант для коротких поездок по городу."
  },
  {
    "id": 5,
    "brand": "Kia",
    "model": "Rio",
    "carClass": "эконом",
    "pricePerMinute": 13.5,
    "status": "свободен",
    "isAvailable": true,
    "image": "images/rio.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Подогрев сидений",
      "Bluetooth"
    ],
    "description": "Маневренный седан для деловых и личных поездок."
  },
  {
    "id": 6,
    "brand": "Volkswagen",
    "model": "Polo",
    "carClass": "эконом",
    "pricePerMinute": 14.5,
    "status": "занят",
    "isAvailable": false,
    "image": "images/polo.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Базовая",
      "included": true
    },
    "features": [
      "Кондиционер",
      "USB"
    ],
    "description": "Надёжный автомобиль для ежедневных маршрутов."
  },
  {
    "id": 7,
    "brand": "Hyundai",
    "model": "Solaris",
    "carClass": "эконом",
    "pricePerMinute": 11.5,
    "status": "свободен",
    "isAvailable": true,
    "image": "images/solaris.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Базовая",
      "included": true
    },
    "features": [
      "Кондиционер",
      "USB"
    ],
    "description": "Доступный тариф для небольших городских поездок."
  },
  {
    "id": 8,
    "brand": "Kia",
    "model": "Rio",
    "carClass": "эконом",
    "pricePerMinute": 12.8,
    "status": "свободен",
    "isAvailable": true,
    "image": "images/rio.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Bluetooth",
      "Кондиционер"
    ],
    "description": "Удобный автомобиль с автоматической коробкой передач."
  },
  {
    "id": 9,
    "brand": "Volkswagen",
    "model": "Polo",
    "carClass": "эконом",
    "pricePerMinute": 14.2,
    "status": "занят",
    "isAvailable": false,
    "image": "images/polo.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Парктроник",
      "Климат-контроль"
    ],
    "description": "Просторный городской седан с удобным салоном."
  },
  {
    "id": 10,
    "brand": "Toyota",
    "model": "Camry",
    "carClass": "бизнес",
    "pricePerMinute": 22,
    "status": "свободен",
    "isAvailable": true,
    "image": "images/camry.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Климат-контроль",
      "Кожаный салон"
    ],
    "description": "Комфортный седан бизнес-класса для длительных поездок."
  },
  {
    "id": 11,
    "brand": "BMW",
    "model": "320i",
    "carClass": "бизнес",
    "pricePerMinute": 30,
    "status": "занят",
    "isAvailable": false,
    "image": "images/bmw.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Климат-контроль",
      "Камера заднего вида"
    ],
    "description": "Динамичный седан для комфортных деловых поездок."
  },
  {
    "id": 12,
    "brand": "Mercedes-Benz",
    "model": "C 180",
    "carClass": "бизнес",
    "pricePerMinute": 35,
    "status": "свободен",
    "isAvailable": true,
    "image": "images/mercedes.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Кожаный салон",
      "Парктроник"
    ],
    "description": "Премиальный уровень комфорта для важных маршрутов."
  },
  {
    "id": 13,
    "brand": "Toyota",
    "model": "Camry",
    "carClass": "бизнес",
    "pricePerMinute": 25,
    "status": "занят",
    "isAvailable": false,
    "image": "images/camry.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Базовая",
      "included": true
    },
    "features": [
      "Климат-контроль",
      "Подогрев сидений"
    ],
    "description": "Вместительный автомобиль для поездок с комфортом."
  },
  {
    "id": 14,
    "brand": "BMW",
    "model": "320i",
    "carClass": "бизнес",
    "pricePerMinute": 29,
    "status": "свободен",
    "isAvailable": true,
    "image": "images/bmw.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Камера заднего вида",
      "Климат-контроль"
    ],
    "description": "Автомобиль бизнес-класса с современным оснащением."
  },
  {
    "id": 15,
    "brand": "Mercedes-Benz",
    "model": "C 180",
    "carClass": "бизнес",
    "pricePerMinute": 31,
    "status": "занят",
    "isAvailable": false,
    "image": "images/mercedes.jpg",
    "seats": 5,
    "transmission": "Автомат",
    "insurance": {
      "type": "Расширенная",
      "included": true
    },
    "features": [
      "Парктроник",
      "Кожаный салон"
    ],
    "description": "Комфортабельный автомобиль для поездок по городу."
  }
];

// Восстановление данных из локального хранилища.
const cars = JSON.parse(localStorage.getItem("drivenowCars")) || defaultCars;
const bookings = JSON.parse(localStorage.getItem("drivenowBookings")) || [];

function saveCars() {
  localStorage.setItem("drivenowCars", JSON.stringify(cars));
}

function saveBookings() {
  localStorage.setItem("drivenowBookings", JSON.stringify(bookings));
}

function getPrice(car) {
  let price = car.pricePerMinute;
  if (car.extraInsurance) price += 2;
  if (car.childSeat) price += 1;
  return price;
}

function findNodeById(root, requiredId) {
  if (root.id === requiredId) {
    return root;
  }

  for (const child of root.children) {
    const found = findNodeById(child, requiredId);
    if (found !== null) {
      return found;
    }
  }

  return null;
}

class ItemCard {
  constructor(data) {
    this.id = data.id;
  }

  createTextNode(tagName, bemClass, text) {
    const element = document.createElement(tagName);
    element.className = bemClass;
    element.textContent = text;
    return element;
  }
}

class Car extends ItemCard {
  constructor(data) {
    super(data);
    this.brand = data.brand;
    this.model = data.model;
    this.carClass = data.carClass;
    this.pricePerMinute = data.pricePerMinute;
    this.status = data.status;
    this.isAvailable = data.isAvailable;
    this.image = data.image;
    this.seats = data.seats;
    this.transmission = data.transmission;
    this.insurance = data.insurance;
    this.features = data.features;
    this.description = data.description;
    this.extraInsurance = Boolean(data.extraInsurance);
    this.childSeat = Boolean(data.childSeat);
  }

  render() {
    const card = document.createElement("article");
    card.className = "section__card car-card";
    card.dataset.id = String(this.id);
    card.dataset.carClass = this.carClass;

    if (!this.isAvailable) {
      card.classList.add("car-card_unavailable");
    }

    const title = this.createTextNode("h3", "car-card__title", `${this.brand} ${this.model}`);
    const info = document.createElement("div");
    info.className = "car-card__info";
    info.append(
      this.createTextNode("span", "car-card__category", `Класс: ${this.carClass}`),
      this.createTextNode(
        "span",
        `car-card__status car-card__status_${this.isAvailable ? "free" : "busy"}`,
        this.status === "свободен" ? "● Свободен" : "● Занят"
      )
    );

    const photo = document.createElement("div");
    photo.className = "car-card__photo";
    const image = document.createElement("img");
    image.className = "car-card__image";
    image.setAttribute("src", this.image);
    image.setAttribute(
      "alt",
      this.image.endsWith(".svg")
        ? "Иллюстрация автомобиля бизнес-класса"
        : `Фотография автомобиля ${this.brand} ${this.model}`
    );
    image.setAttribute("loading", "lazy");
    image.setAttribute("decoding", "async");
    const insurance = this.createTextNode(
      "span", "car-card__insurance", `✓ ${this.insurance.type} страховка`
    );
    photo.append(image, insurance);

    const specs = document.createElement("ul");
    specs.className = "car-card__specs";
    specs.setAttribute("aria-label", "Характеристики автомобиля");
    const gearbox = this.createTextNode("li", "car-card__spec", `⚙ ${this.transmission}`);
    const seats = this.createTextNode("li", "car-card__spec", `♙ ${this.seats} мест`);
    specs.append(gearbox, seats);

    const description = this.createTextNode("p", "car-card__description", this.description);
    const price = this.createTextNode(
      "p", "car-card__price", `Стоимость: ${getPrice(this)} ₽/мин`
    );
    const action = document.createElement("p");
    action.className = "car-card__action";

    if (this.isAvailable) {
      const link = this.createTextNode("a", "button button_primary", "Подробнее об автомобиле");
      link.setAttribute("href", `detail.html?id=${this.id}`);
      link.setAttribute("aria-label", `Перейти на страницу информации об автомобилях (выбран ${this.brand} ${this.model})`);
      action.append(link);
    } else {
      action.append(this.createTextNode("span", "car-card__busy-label", "Сейчас недоступен"));
    }

    const options = document.createElement("div");
    options.className = "car-card__options";

    if (this.isAvailable) {
      const insuranceButton = this.createTextNode("button", "button",
        `Доп. страховка (+2 ₽/мин): ${this.extraInsurance ? "да" : "нет"}`);
      insuranceButton.type = "button";
      insuranceButton.dataset.option = "extraInsurance";
      insuranceButton.dataset.id = String(this.id);
      insuranceButton.setAttribute("aria-pressed", String(this.extraInsurance));

      const seatButton = this.createTextNode("button", "button",
        `Детское кресло (+1 ₽/мин): ${this.childSeat ? "да" : "нет"}`);
      seatButton.type = "button";
      seatButton.dataset.option = "childSeat";
      seatButton.dataset.id = String(this.id);
      seatButton.setAttribute("aria-pressed", String(this.childSeat));
      options.append(insuranceButton, seatButton);
    }

    card.append(title, info, photo, specs, description, price, options, action);
    return card;
  }
}

function renderCatalog(carData, catalogContainer) {
  catalogContainer.replaceChildren();
  for (const data of carData) {
    const car = new Car(data);
    catalogContainer.append(car.render());
  }
}

function getAvailableBrands(carData) {
  return [...new Set(
    carData
      .filter((car) => car.status === "свободен")
      .map((car) => car.brand)
  )];
}

function getCheapestBusinessCar(carData) {
  return carData
    .filter((car) => car.carClass === "бизнес")
    .reduce(
      (cheapest, car) =>
        cheapest === null || car.pricePerMinute < cheapest.pricePerMinute
          ? car
          : cheapest,
      null
    );
}

const catalogContainer = findNodeById(document.body, "catalog-container");

if (catalogContainer !== null) {
  renderCatalog(cars, catalogContainer);

  // Один обработчик для всех кнопок каталога.
  catalogContainer.addEventListener("click", function (event) {
    let button = event.target;
    while (button !== catalogContainer && !button.dataset.option) {
      button = button.parentElement;
    }
    if (button === catalogContainer) return;

    const car = cars.find((item) => item.id === Number(button.dataset.id));
    if (!car || !car.isAvailable) return;

    if (button.dataset.option === "extraInsurance") {
      car.extraInsurance = !car.extraInsurance;
    } else if (button.dataset.option === "childSeat") {
      car.childSeat = !car.childSeat;
    }
    saveCars();
    renderCatalog(cars, catalogContainer);
  });

  console.log("Лабораторная №5 — вариант 6 (DriveNow)");
  console.log("Всего автомобилей в каталоге:", cars.length);
  console.log("Марки свободных автомобилей (без повторений):", getAvailableBrands(cars));

  const cheapestBusiness = getCheapestBusinessCar(cars);
  console.log("Автомобиль бизнес-класса с минимальным тарифом:", cheapestBusiness);
  if (cheapestBusiness !== null) {
    console.log(
      "Самый дешёвый бизнес-класс:",
      `${cheapestBusiness.brand} ${cheapestBusiness.model} — ${cheapestBusiness.pricePerMinute} ₽/мин`
    );
  }
}

// Выбранный автомобиль передаётся в адресе страницы.
const selectedId = Number(new URLSearchParams(window.location.search).get("id")) || 1;
const selectedCar = cars.find((car) => car.id === selectedId);
const detailTitle = findNodeById(document.body, "detail-title");
if (detailTitle !== null && selectedCar) {
  detailTitle.textContent = `${selectedCar.brand} ${selectedCar.model}`;
  document.title = `${selectedCar.brand} ${selectedCar.model} — DriveNow`;
  const photo = findNodeById(document.body, "detail-photo");
  photo.src = selectedCar.image;
  photo.alt = detailTitle.textContent;
  findNodeById(document.body, "detail-description").textContent = selectedCar.description;
  findNodeById(document.body, "detail-class").textContent = `Класс: ${selectedCar.carClass}`;
  findNodeById(document.body, "detail-seats").textContent = `Количество мест: ${selectedCar.seats}`;
  findNodeById(document.body, "detail-transmission").textContent = `Коробка передач: ${selectedCar.transmission}`;
  findNodeById(document.body, "detail-price").textContent = `Стоимость аренды: ${getPrice(selectedCar)} ₽/мин`;
  const bookingLink = findNodeById(document.body, "booking-link");
  if (selectedCar.isAvailable) {
    bookingLink.href = `checkout.html?id=${selectedCar.id}`;
  } else {
    bookingLink.textContent = "Сейчас недоступен";
    bookingLink.removeAttribute("href");
  }
}

const bookingForm = findNodeById(document.body, "booking-form");
if (bookingForm !== null) {
  const fields = bookingForm.elements;
  const carSelect = fields.car;
  const message = findNodeById(document.body, "booking-message");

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

  if (selectedCar && selectedCar.isAvailable && window.location.search) {
    carSelect.value = String(selectedId);
  }
  setOptions();
  carSelect.addEventListener("change", setOptions);

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const car = cars.find((item) => item.id === Number(carSelect.value));
    const start = new Date(fields.start.value);
    const end = new Date(fields.end.value);
    if (!car || !car.isAvailable) return;
    if (end <= start) {
      message.textContent = "Дата окончания должна быть позже даты начала.";
      return;
    }

    const minutes = (end - start) / 60000;
    let price = car.pricePerMinute;
    if (fields.insurance.value === "extended") price += 2;
    if (fields.insurance.value === "full") price += 3;
    if (fields.child_seat.checked) price += 1;

    const booking = {
      id: Date.now(),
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
    bookings.push(booking);
    saveBookings();
    bookingForm.reset();
    setOptions();
    message.textContent = "Бронирование сохранено. Посмотреть его можно в истории поездок.";
  });
}

function renderBookings(container) {
  container.replaceChildren();
  if (bookings.length === 0) {
    container.textContent = "Пока нет бронирований.";
    return;
  }
  for (const booking of bookings) {
    const item = document.createElement("p");
    item.className = "notice";
    const insuranceNames = { basic: "Базовая", extended: "Расширенная", full: "Полная" };
    item.textContent = `${booking.carName} (№${booking.carId}) — ` +
      `${booking.start.replace("T", " ")} — ${booking.end.replace("T", " ")}; ` +
      `страховка: ${insuranceNames[booking.insurance]}, кресло: ${booking.childSeat ? "да" : "нет"}; ` +
      `стоимость: ${booking.total} ₽`;
    container.append(item);
  }
}

const bookingsContainer = findNodeById(document.body, "bookings-container");
if (bookingsContainer !== null) {
  renderBookings(bookingsContainer);
}
