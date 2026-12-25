const scenes = [
  [["barber-marco-vidal", "پرترهٔ مرد با موی حالت‌دار"], ["work-beard", "اصلاح خط ریش و دور گوش"]],
  [["fresh-cut", "مدل موی کلاسیک"], ["gallery-04", "کوتاهی با قیچی"]],
  [["work-styling", "کوتاهی با قیچی"], ["founder-chair", "اصلاح صورت در سالن"]],
];
let activeSlide = 0;
const slideNumber = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });
const frames = document.querySelectorAll(".frame");
document.querySelectorAll("[data-slide]").forEach(button => button.addEventListener("click", () => {
  activeSlide = (activeSlide + Number(button.dataset.slide) + scenes.length) % scenes.length;
  scenes[activeSlide].forEach(([id, alt], index) => {
    frames[index].innerHTML = photo(id, alt, "eager");
  });
  $(".frame-controls span").textContent = `${slideNumber.format(activeSlide + 1)} / ${slideNumber.format(scenes.length)}`;
}));

const popular = [["haircut", "cut-photo"], ["beard", "shave-photo"], ["styling", "salon-photo"], ["facial-classic", "service-facial"]];
$("#popular").innerHTML = popular.map(([id, image]) => {
  const item = getService(id);
  return `<button type="button" class="quick-service" data-book="${id}" aria-label="رزرو ${item.name}">
    <span class="crop">${photo(image, item.name)}</span>
    <span><strong>${item.name}</strong><small>${money(item.price)}</small></span>
    ${icon("move")}
  </button>`;
}).join("");

const models = [
  ["fresh-cut", "کوتاهی مدرن", "haircut"], ["barber-idris-bello", "کوتاهی یکدست", "styling"],
  ["barber-jonah-pike", "ته‌ریش", "beard"], ["barber-marco-vidal", "کلاسیک", "styling"],
  ["barber-sasha-ren", "فرق کج", "haircut"], ["gallery-fade-mid", "فید کنار سر", "haircut"],
];
const rail = $("#looks");
rail.innerHTML = models.map(([id, title, service]) => `
  <button class="look" type="button" data-book="${service}" aria-label="رزرو ${getService(service).name} برای مدل ${title}">
    ${photo(id, title)}<span>${title} ${icon("move")}</span>
  </button>`).join("");
const railButtons = document.querySelectorAll("[data-rail]");
function updateRail() {
  railButtons[0].disabled = Math.abs(rail.scrollLeft) < 2;
  railButtons[1].disabled = Math.abs(rail.scrollLeft) + rail.clientWidth >= rail.scrollWidth - 2;
}
railButtons.forEach(button => button.addEventListener("click", () => {
  const distance = rail.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
  rail.scrollBy({ left: -Number(button.dataset.rail) * distance });
}));
rail.addEventListener("scroll", updateRail, { passive: true });
new ResizeObserver(updateRail).observe(rail);

const clips = [
  { id: "RwLRV9NZac0", title: "چرخاندن قیچی بین انگشتان", cover: "gallery-tools-barber" },
  { id: "DV90HNiZqVA", title: "حرکات نمایشی و کنترل قیچی", cover: "work-shears" },
];
const filmDialog = $(".media-view");
$("#films").innerHTML = clips.map(({ title, cover }, i) => `
  <button class="film" data-clip="${i}" aria-haspopup="dialog">
    ${photo(cover, "")}
    <span>${icon("play")}${title}</span>
  </button>`).join("");
$("#films").addEventListener("click", event => {
  const button = event.target.closest("[data-clip]");
  if (!button) return;
  const { id, title } = clips[button.dataset.clip];
  $("#film-title").textContent = title;
  $("#player").innerHTML = `<iframe title="${title}" referrerpolicy="strict-origin-when-cross-origin"
    src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&mute=1"
    allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  $("#watch-link").href = `https://www.youtube.com/watch?v=${id}`;
  filmDialog.showModal();
});
filmDialog.addEventListener("close", () => $("#player").replaceChildren());
$("#home-articles").innerHTML = articles.slice(0, 3).map(articleCard).join("");
