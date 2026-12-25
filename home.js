const scenes = [
  [["barber-marco-vidal", "پرترهٔ مرد با موی حالت‌دار"], ["work-beard", "اصلاح خط ریش و دور گوش"]],
  [["fresh-cut", "مدل موی کلاسیک"], ["work-shears", "کوتاهی مو با شانه و قیچی"]],
  [["work-styling", "کوتاهی با قیچی"], ["founder-chair", "اصلاح صورت در سالن"]],
];
let activeSlide = 0;
const slideNumber = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });
const frames = document.querySelectorAll(".frame");
const popular = [["haircut", "cut-photo"], ["beard", "shave-photo"], ["styling", "salon-photo"], ["facial-classic", "service-facial"]];
const models = [
  ["fresh-cut", "کوتاهی مدرن", "haircut"], ["barber-idris-bello", "کوتاهی یکدست", "styling"],
  ["barber-jonah-pike", "ته‌ریش", "beard"], ["barber-marco-vidal", "کلاسیک", "styling"],
  ["barber-sasha-ren", "فرق کج", "haircut"], ["gallery-fade-mid", "فید کنار سر", "haircut"],
];

// Prepare the next pair behind the current images so switching never exposes the background.
frames.forEach((frame, side) => {
  scenes.slice(1).forEach(scene => {
    frame.insertAdjacentHTML("beforeend", photo(...scene[side], "eager"));
  });
});

function moveBanner(direction) {
  activeSlide = (activeSlide + direction + scenes.length) % scenes.length;
  frames.forEach(frame => {
    Array.from(frame.children).forEach((img, i) => {
      img.classList.toggle("is-active", i === activeSlide);
      img.setAttribute("aria-hidden", String(i !== activeSlide));
    });
  });
  $(".frame-controls span").textContent = `${slideNumber.format(activeSlide + 1)} / ${slideNumber.format(scenes.length)}`;
}

moveBanner(0);
document.querySelectorAll("[data-slide]").forEach(button => {
  button.addEventListener("click", () => moveBanner(Number(button.dataset.slide)));
});

$("#popular").innerHTML = popular.map(([id, image]) => {
  const item = getService(id);
  return `<button type="button" class="quick-service" data-book="${id}" aria-label="رزرو ${item.name}، ${money(item.price)}">
    <span class="crop">${photo(image, "")}</span>
    <strong>${item.name}</strong>
    <span class="quick-action"><span>${money(item.price)}</span><b>رزرو ${icon("move")}</b></span>
  </button>`;
}).join("");

const cards = models.map(([id, title, service]) => `
  <button class="look" type="button" data-book="${service}" aria-label="رزرو ${getService(service).name} برای مدل ${title}">
    ${photo(id, title)}<span>${title} ${icon("move")}</span>
  </button>`);

function setupRail(rail, cards) {
  const count = cards.length;
  // The neighbouring sets supply the next cards while scrolling or swiping past either end.
  rail.innerHTML = cards.join("").repeat(3);
  let stride;
  let dragging = false;
  let settleTimer;
  function alignRail() {
    const width = rail.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
    const position = stride ? Math.round(-rail.scrollLeft / stride) % count : 0;
    stride = width;
    rail.scrollLeft = -(count + position) * stride;
    updateVisibleCards();
  }

  function updateVisibleCards() {
    const first = Math.round(-rail.scrollLeft / stride);
    Array.from(rail.children).forEach((card, index) => {
      const duplicate = index < first || index >= first + count;
      card.tabIndex = duplicate ? -1 : 0;
      card.setAttribute("aria-hidden", String(duplicate));
    });
  }

  function settleRail() {
    if (dragging) return;
    // scrollLeft is rounded to device pixels. Wrap whole cards, not fractional offsets.
    const index = Math.round(-rail.scrollLeft / stride);
    if (index >= count * 2 || index < count) {
      rail.scrollLeft = -(count + index % count) * stride;
    }
    updateVisibleCards();
  }

  function moveCards(direction) {
    if (dragging) return;
    const position = Math.round(-rail.scrollLeft / stride);
    rail.scrollTo({ left: -(position + direction) * stride, behavior: "smooth" });
  }

  rail.addEventListener("scroll", () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settleRail, 120);
  }, { passive: true });
  rail.addEventListener("pointerdown", () => { dragging = true; });
  for (const type of ["pointerup", "pointercancel"]) {
    window.addEventListener(type, () => {
      if (!dragging) return;
      dragging = false;
      settleRail();
    });
  }

  alignRail();
  new ResizeObserver(alignRail).observe(rail);
  return moveCards;
}

const moveModels = setupRail($("#looks"), cards);
const moveArticles = setupRail($("#home-articles"), articles.map(articleCard));
document.querySelectorAll("[data-rail]").forEach(button => {
  button.addEventListener("click", () => moveModels(Number(button.dataset.rail)));
});

setInterval(() => {
  if (document.hidden || $("dialog[open]")) return;
  moveBanner(1);
  moveModels(1);
  moveArticles(1);
}, 2000);
