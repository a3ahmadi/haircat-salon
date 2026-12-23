const salon = window.SALON;
const services = window.SERVICES;
const persianNumber = new Intl.NumberFormat("fa-IR");
document.title = document.title.replace("هیر کات", salon.name);

const salonDetails = { name: salon.name, address: salon.address, hours: salon.hours, phone: salon.phone };
Object.entries(salonDetails).forEach(([key, value]) => {
  document.querySelectorAll(`[data-salon-${key}]`).forEach((element) => {
    element.textContent = value;
    if (key === "phone") element.href = `tel:${value.replace(/[^+\d]/g, "")}`;
  });
});

document.querySelector(`[data-page-link="${document.body.dataset.page}"]`)?.setAttribute("aria-current", "page");

const catalogue = document.querySelector("#service-catalogue");
if (catalogue) {
  document.querySelector("#service-categories").innerHTML = services.map(({ id, name }) =>
    `<a href="#${id}">${name}</a>`,
  ).join("");

  catalogue.innerHTML = services.map(({ id, name, image, alt, items }) => `
    <section class="catalogue-section" id="${id}" aria-labelledby="title-${id}">
      <div class="catalogue-photo"><img src="./assets/${image}" alt="${alt}" width="600" height="390" loading="lazy"></div>
      <div class="catalogue-content">
        <h2 id="title-${id}">${name}</h2>
        <ul class="catalogue-items">
          ${items.map((service) => `
            <li>
              <div><h3>${service.name}</h3><p>${service.description}</p></div>
              <button class="text-link" type="button" data-book="${service.id}" aria-label="رزرو ${service.name}">رزرو نوبت${icon("arrow")}</button>
            </li>`).join("")}
        </ul>
      </div>
    </section>`).join("");
}

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const mobileLayout = window.matchMedia("(max-width: 730px)");
const menuIcon = menuToggle.querySelector("use");

function setMenu(open) {
  siteNav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "بستن منو" : "باز کردن منو");
  menuIcon.setAttribute("href", open ? "#close" : "#menu-icon");
}

document.documentElement.classList.add("menu-ready");
menuToggle.addEventListener("click", () => setMenu(!siteNav.classList.contains("is-open")));
mobileLayout.addEventListener("change", () => setMenu(false));
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header") || event.target.closest(".site-nav a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

const dialog = document.querySelector(".booking-dialog");
const form = document.querySelector("#booking-form");
const serviceSelect = document.querySelector("#booking-service");
const dates = document.querySelector("#booking-dates");
const times = document.querySelector("#booking-times");
const timeField = document.querySelector("#booking-time-field");
const noSlots = document.querySelector("#no-slots");
const phone = document.querySelector("#booking-phone");
const rules = document.querySelector("#accept-rules");
const paymentButton = document.querySelector("#go-to-payment");
const paymentHint = document.querySelector("#booking-payment-hint");
const paymentError = document.querySelector("#payment-error");
const salonClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: salon.timeZone, year: "numeric", month: "numeric", day: "numeric",
  hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23",
});
const dateFormat = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  timeZone: "UTC", weekday: "long", day: "numeric", month: "long",
});
const hourFormat = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });
const hourMs = 60 * 60 * 1000;
const timeGroups = [
  { name: "صبح و ظهر", start: 9, end: 15 },
  { name: "بعدازظهر و شب", start: 15, end: 23 },
];

document.querySelector("#booking-deposit").textContent = `${persianNumber.format(salon.deposit)} تومان`;
services.forEach(({ name, items }) => {
  const group = document.createElement("optgroup");
  group.label = name;
  items.forEach((service) => group.append(new Option(service.name, service.id)));
  serviceSelect.append(group);
});

function dateParts(format, date) {
  return Object.fromEntries(format.formatToParts(date).map(({ type, value }) => [type, value]));
}

function salonTime() {
  const { year, month, day, hour, minute, second } = dateParts(salonClock, new Date());
  // UTC calendar arithmetic represents the wall-clock date and time in the salon's timezone.
  return Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
}

function fillDates() {
  const dayMs = 24 * hourMs;
  const firstDay = Math.floor(salonTime() / dayMs) * dayMs;
  dates.innerHTML = Array.from({ length: 8 }, (_, offset) => {
    const value = firstDay + offset * dayMs;
    const { weekday, day, month } = dateParts(dateFormat, new Date(value));
    return `<label class="slot-choice">
      <input type="radio" name="booking-day" value="${value}" required>
      <span class="date-slot"><strong>${offset === 0 ? "امروز" : weekday}</strong><small>${day} ${month}</small></span>
    </label>`;
  }).join("");
}

function fillTimes(day) {
  const now = salonTime();
  times.innerHTML = timeGroups.map(({ name, start, end }) => `
    <div class="time-group" role="group" aria-label="${name}">
      <p>${name}</p>
      <div class="time-options">
        ${Array.from({ length: end - start }, (_, index) => {
          const hour = start + index;
          const value = day + hour * hourMs;
          return `<label class="slot-choice">
            <input type="radio" name="booking-hour" value="${value}" required ${value < now ? "disabled" : ""}>
            <span class="time-slot">${hourFormat.format(hour)}:۰۰</span>
          </label>`;
        }).join("")}
      </div>
    </div>`).join("");
  noSlots.hidden = Boolean(times.querySelector("input:enabled"));
  timeField.hidden = false;
}

function updatePaymentButton() {
  paymentButton.disabled = !rules.checked;
  paymentHint.hidden = rules.checked;
}

function checkPhone() {
  const digits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";
  const number = phone.value.trim()
    .replace(/[۰-۹٠-٩]/g, (digit) => String(digits.indexOf(digit) % 10))
    .replace(/[\s()-]/g, "");
  phone.setCustomValidity(number && !/^\+?\d{10,15}$/.test(number)
    ? "شمارهٔ تماس را با ۱۰ تا ۱۵ رقم وارد کن."
    : "");
}

dates.addEventListener("change", (event) => fillTimes(Number(event.target.value)));
rules.addEventListener("change", updatePaymentButton);
phone.addEventListener("input", checkPhone);
form.addEventListener("input", () => { paymentError.hidden = true; });

document.querySelectorAll("[data-book]").forEach((trigger) => {
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.addEventListener("click", () => {
    form.reset();
    times.replaceChildren();
    timeField.hidden = true;
    paymentError.hidden = true;
    checkPhone();
    fillDates();
    updatePaymentButton();
    serviceSelect.value = trigger.dataset.book || "";
    setMenu(false);
    trigger.focus({ preventScroll: true });
    dialog.showModal();
    dialog.scrollTop = 0;
    document.querySelector("#booking-title").focus();
  });
});

document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!rules.checked) return;

  const day = dates.querySelector("input:checked");
  const selectedTime = times.querySelector("input:checked");
  if (!selectedTime || Number(selectedTime.value) < salonTime()) {
    fillTimes(Number(day.value));
    paymentError.textContent = "زمان انتخاب‌شده در دسترس نیست. روز یا ساعت دیگری را انتخاب کن.";
  } else {
    paymentError.textContent = "مشکل در سرویس پرداخت. پرداخت انجام نشد و نوبتی ثبت نشد.";
  }
  paymentError.hidden = false;
  paymentError.scrollIntoView({ block: "nearest" });
});
