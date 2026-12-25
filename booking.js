const booking = $(".booking-dialog");
const form = $("#booking-form");
const dates = $("#booking-dates");
const times = $("#booking-times");
const timeField = $("#booking-time-field");
const phone = $("#booking-phone");
const rules = $("#accept-rules");
const paymentButton = $("#go-to-payment");
const paymentHint = $("#booking-payment-hint");
const paymentError = $("#payment-error");
const serviceQuery = $("#service-query");
const bookingTabs = $("#booking-tabs");
const bookingServices = $("#booking-service");
const warning = $("#step-warning");
const salonClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: salon.timeZone, year: "numeric", month: "numeric", day: "numeric",
  hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23",
});
const dateFormat = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  timeZone: "UTC", weekday: "long", day: "numeric", month: "long",
});
const hourFormat = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });
const hourMs = 3600000;
const dayMs = 24 * hourMs;
const categories = [{ id: "all", name: "همه" }, ...services.map(group => ({
  id: group.id, name: group.name.replace(/^خدمات (?:مراقبتی )?/, ""),
}))];
const selectedServices = new Set();
let selectedCategory;
let days;

function dateParts(format, date) {
  return Object.fromEntries(format.formatToParts(date).map(({ type, value }) => [type, value]));
}

function salonTime() {
  const { year, month, day, hour, minute, second } = dateParts(salonClock, new Date());
  // Encode the salon wall clock as UTC for calendar arithmetic independent of the visitor's timezone.
  return Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
}

function servicePicker() {
  const items = services.filter(group => selectedCategory === "all" || group.id === selectedCategory)
    .flatMap(group => group.items.filter(item => matches(serviceQuery.value, item.name, group.name)));
  bookingTabs.innerHTML = tabButtons(categories, selectedCategory);
  bookingServices.innerHTML = items.map(service => `
    <button type="button" class="service-option" data-choice="${service.id}" aria-pressed="${selectedServices.has(service)}">
      <strong>${service.name}</strong><small>${money(service.price)}</small>${icon("check")}
    </button>`).join("") || '<p class="empty">این خدمت پیدا نشد.</p>';
  $("#service-count").textContent = number.format(items.length) + " خدمت";
  bookingServices.scrollTop = 0;
}

function updateSelection() {
  const count = selectedServices.size;
  $("#selected-items").innerHTML = Array.from(selectedServices, item => `
    <button type="button" data-remove="${item.id}" aria-label="حذف ${item.name}">${item.name}${icon("close")}</button>`).join("");
  $("#selected-items").hidden = !count;
  rules.checked = false;
  updatePaymentButton();
}

$("#selected-items").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  selectedServices.delete(getService(button.dataset.remove));
  servicePicker();
  updateSelection();
  serviceQuery.focus({ preventScroll: true });
});

serviceQuery.addEventListener("input", () => {
  selectedCategory = "all";
  servicePicker();
});
bookingTabs.addEventListener("click", event => {
  if (!event.target.dataset.tab) return;
  selectedCategory = event.target.dataset.tab;
  serviceQuery.value = "";
  servicePicker();
  bookingTabs.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
});

bookingServices.addEventListener("click", event => {
  const option = event.target.closest("[data-choice]");
  if (!option) return;
  const service = getService(option.dataset.choice);
  if (selectedServices.has(service)) selectedServices.delete(service);
  else selectedServices.add(service);
  option.setAttribute("aria-pressed", String(selectedServices.has(service)));
  updateSelection();
  warning.hidden = true;
});

function fillDates() {
  const now = salonTime();
  const firstDay = Math.floor(now / dayMs) * dayMs;
  days = Array.from({ length: 8 }, (_, offset) => {
    const value = firstDay + offset * dayMs;
    const { weekday, day, month } = dateParts(dateFormat, new Date(value));
    const blocked = salon.unavailable[offset] || [];
    const slots = Array.from({ length: 14 }, (_, i) => {
      const hour = 9 + i;
      const start = value + hour * hourMs;
      return { hour, start, disabled: start < now || blocked === "full" || blocked.includes(hour) };
    });
    return { label: `${weekday} ${day} ${month}`, weekday, day, month, slots };
  });
  dates.innerHTML = days.map(({ weekday, day, month, slots }, index) => {
    const full = slots.every(slot => slot.disabled);
    return `<label class="slot-choice">
      <input type="radio" name="booking-day" value="${index}" ${full ? "disabled" : ""}>
      <span class="date-slot"><strong>${index === 0 ? "امروز" : weekday}</strong><small>${day} ${month}</small>${full ? "<small>پر</small>" : ""}</span>
    </label>`;
  }).join("");
  timeField.hidden = true;
  times.replaceChildren();
}

function fillTimes(index) {
  const { slots } = days[index];
  times.innerHTML = [["صبح و ظهر", slots.slice(0, 6)], ["بعدازظهر و شب", slots.slice(6)]]
    .map(([label, group]) => `<div class="time-group" role="group" aria-label="${label}">
      <p>${label}</p>
      <div class="time-options">
        ${group.map(({ hour, start, disabled }) => `<label class="slot-choice">
          <input type="radio" name="booking-hour" value="${start}" ${disabled ? 'disabled' : ''}>
          <span class="time-slot" dir="ltr">${hourFormat.format(hour)}:۰۰</span>
        </label>`).join("")}
      </div>
    </div>`).join("");
  timeField.hidden = false;
}

function updatePaymentButton() {
  paymentButton.disabled = !rules.checked;
  paymentHint.hidden = rules.checked;
}

function showStep(step) {
  $("#choose-slot").hidden = step !== 1;
  $("#checkout").hidden = step !== 2;
  $(".steps").querySelectorAll("li").forEach((item, index) => {
    if (step === index + 1) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
  warning.hidden = true;
  paymentError.hidden = true;
  booking.scrollTop = 0;
  $("#booking-title").focus({ preventScroll: true });
}

function validSlot() {
  const day = dates.querySelector("input:checked");
  const hour = times.querySelector("input:checked");
  if (day && hour && Number(hour.value) < salonTime()) {
    fillDates();
    showStep(1);
    warning.textContent = "ساعت انتخاب‌شده گذشته است. زمان دیگری انتخاب کن.";
  } else if (!selectedServices.size) {
    warning.textContent = "یک خدمت انتخاب کن.";
    serviceQuery.focus();
  } else if (!day || !hour) {
    warning.textContent = day ? "یک ساعت آزاد انتخاب کن." : "روز مراجعه را انتخاب کن.";
    (day ? times : dates).querySelector("input:enabled")?.focus();
  } else {
    return true;
  }
  warning.hidden = false;
  return false;
}

function goToDetails() {
  if (!validSlot()) return;
  const day = days[dates.querySelector("input:checked").value];
  const hour = day.slots.find(slot => slot.start === Number(times.querySelector("input:checked").value)).hour;
  const chosen = Array.from(selectedServices);
  const total = chosen.reduce((sum, item) => sum + item.price, 0);
  $("#summary-name").textContent = chosen.map(item => item.name).join("، ");
  $("#summary-price").textContent = money(total);
  $("#summary-date").textContent = `${day.label}، ساعت ${number.format(hour)} تا ${number.format(hour + 1)}`;
  $("#booking-deposit").textContent = money(total / 2);
  rules.checked = false;
  updatePaymentButton();
  showStep(2);
}

function checkPhone() {
  const digits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";
  const value = phone.value.trim()
    .replace(/[۰-۹٠-٩]/g, digit => String(digits.indexOf(digit) % 10))
    .replace(/[\s()-]/g, "");
  phone.setCustomValidity(!/^\+?\d{10,15}$/.test(value) ? "شمارهٔ تماس را با ۱۰ تا ۱۵ رقم وارد کن." : "");
}

dates.addEventListener("change", event => fillTimes(Number(event.target.value)));
rules.addEventListener("change", updatePaymentButton);
phone.addEventListener("input", checkPhone);
form.addEventListener("input", () => {
  warning.hidden = true;
  paymentError.hidden = true;
});
$("#next-step").addEventListener("click", goToDetails);
$("#edit-slot").addEventListener("click", () => showStep(1));

document.addEventListener("click", event => {
  const trigger = event.target.closest("[data-book]");
  if (!trigger) return;
  trigger.closest("dialog")?.close();
  form.reset();
  checkPhone();
  const selectedService = getService(trigger.dataset.book);
  selectedServices.clear();
  if (selectedService) selectedServices.add(selectedService);
  updateSelection();
  selectedCategory = services.find(group => group.items.includes(selectedService))?.id || "all";
  servicePicker();
  fillDates();
  trigger.focus({ preventScroll: true });
  booking.showModal();
  showStep(1);
  bookingServices.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: "nearest" });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!$("#choose-slot").hidden) return goToDetails();
  if (!rules.checked || !validSlot()) return;
  checkPhone();
  if (!form.reportValidity()) return;
  paymentError.hidden = false;
  paymentError.scrollIntoView({ block: "nearest" });
});
