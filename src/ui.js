export function getPrice(car) {
  let price = car.pricePerMinute;
  if (car.extraInsurance) price += 2;
  if (car.childSeat) price += 1;
  return price;
}

export function findNodeById(root, requiredId) {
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

export function renderCatalog(carData, catalogContainer) {
  catalogContainer.replaceChildren();
  for (const data of carData) {
    const car = new Car(data);
    catalogContainer.append(car.render());
  }
}

export function getAvailableBrands(carData) {
  return [...new Set(
    carData
      .filter((car) => car.status === "свободен")
      .map((car) => car.brand)
  )];
}

export function getCheapestBusinessCar(carData) {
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

export function setMessage(element, text, isError = false) {
  element.textContent = text;
  element.classList.toggle("request-message_error", isError);
}

export function renderDetail(selectedCar) {
  const detailTitle = findNodeById(document.body, "detail-title");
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

export function renderBookings(bookings, container) {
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

