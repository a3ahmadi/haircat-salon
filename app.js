const salon = window.SALON;
const services = window.SERVICES;
const offerings = services.flatMap(group => group.items);
const articles = window.ARTICLES;
const page = document.body.dataset.page;
const $ = selector => document.querySelector(selector);
const number = new Intl.NumberFormat("fa-IR");
const money = price => `${number.format(price)} تومان`;
const getService = id => offerings.find(item => item.id === id);
const articleUrl = article => `./article.html?id=${article.id}`;

function photo(file, alt, loading = "lazy") {
  return `<img src="./assets/${file}.webp" alt="${alt}" loading="${loading}" decoding="async">`;
}

document.title = document.title.replace("هیر کات", salon.name);
for (const key of ["name", "address", "hours", "phone"]) {
  document.querySelectorAll(`[data-salon-${key}]`).forEach(element => {
    element.textContent = salon[key];
    if (key === "phone") element.href = `tel:${salon.phone.replace(/[^+\d]/g, "")}`;
  });
}
document.querySelectorAll("[data-instagram]").forEach(link => {
  link.href = `https://www.instagram.com/${salon.instagram}/`;
  link.querySelector("b").textContent = "@" + salon.instagram;
});
document.querySelectorAll(`[data-page-link="${page}"]`).forEach(link => link.setAttribute("aria-current", "page"));

$(".mobile-dock-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
});

const menuToggle = $(".menu-toggle");
const siteNav = $(".site-nav");
function setMenu(open) {
  siteNav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "بستن منو" : "باز کردن منو");
  menuToggle.querySelector("use").setAttribute("href", open ? "#close" : "#menu-icon");
}

menuToggle.addEventListener("click", () => setMenu(!siteNav.classList.contains("is-open")));
window.matchMedia("(max-width: 1023px)").addEventListener("change", () => setMenu(false));
document.addEventListener("click", event => {
  if (!event.target.closest(".menu-toggle")) setMenu(false);
  event.target.closest("[data-close]")?.closest("dialog").close();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

function normalize(text) {
  return text.toLowerCase().replace(/ي|ى/g, "ی").replace(/ك/g, "ک")
    .replace(/[آأإ]/g, "ا").replace(/[\s\u200c\u064b-\u065fـ]/g, "");
}

function matches(query, ...parts) {
  return normalize(parts.join(" ")).includes(normalize(query));
}

const searchPanel = $(".search-panel");
const queryInput = $("#site-query");
const searchResults = $("#search-results");
function searchSite() {
  const query = queryInput.value;
  const foundServices = offerings.filter(item => matches(query, item.name, item.description));
  const foundArticles = articles.filter(story => matches(query, story.title, story.category,
    story.intro, story.tip, ...story.sections.flat()));
  const serviceRows = foundServices.map(item => `
    <button type="button" class="result" data-book="${item.id}">${item.name}<small>${money(item.price)} · رزرو</small></button>`);
  const articleRows = foundArticles.map(story => `
    <a class="result" href="${articleUrl(story)}">${story.title}${icon("move")}</a>`);
  searchResults.innerHTML = (serviceRows.length ? `<h2>خدمات (${number.format(serviceRows.length)})</h2>${serviceRows.join("")}` : "")
    + (articleRows.length ? `<h2>مقالات (${number.format(articleRows.length)})</h2>${articleRows.join("")}` : "")
    || '<p class="empty">نتیجه‌ای پیدا نشد. یک عبارت کوتاه‌تر را امتحان کن.</p>';
}
queryInput.addEventListener("input", searchSite);
document.querySelectorAll(".search-trigger").forEach(button => button.addEventListener("click", () => {
  queryInput.value = "";
  searchSite();
  searchPanel.showModal();
  searchPanel.scrollTop = 0;
  queryInput.focus();
}));

function tabButtons(options, selected) {
  return options.map(({ id, name }) =>
    `<button type="button" data-tab="${id}" aria-pressed="${selected === id}">${name}</button>`,
  ).join("");
}

function setupCatalogue() {
  const categoryTabs = $("#service-categories");
  const catalogue = $("#service-catalogue");
  const filter = $("#filter-service");
  const categories = [{ id: "all", name: "همه" }, ...services];
  function render() {
    const hash = location.hash.slice(1);
    const category = categories.some(group => group.id === hash) ? hash : "all";
    categoryTabs.innerHTML = tabButtons(categories, category);
    catalogue.innerHTML = services.filter(group => category === "all" || category === group.id).map(group => {
      const items = group.items.filter(item => matches(filter.value, item.name, item.description, group.name));
      if (!items.length) return "";
      return `<section class="service-section">
        <div class="service-cover">${photo(group.photo, group.alt)}
          <h2>${group.name}</h2>
        </div>
        <div class="price-list">${items.map(item => `
          <div class="price-item">
            <details><summary>${item.name} ${icon("down")}</summary><p>${item.description}</p></details>
            <div class="price-action"><span>${money(item.price)}</span>
              <button type="button" class="mini-book" data-book="${item.id}" aria-label="رزرو ${item.name}">رزرو${icon("plus")}</button>
            </div>
          </div>`).join("")}</div>
      </section>`;
    }).join("") || '<p class="empty">خدمتی پیدا نشد. عبارت یا دسته را تغییر بده.</p>';
  }
  categoryTabs.addEventListener("click", event => {
    const tab = event.target.closest("button");
    if (!tab) return;
    filter.value = "";
    location.hash = tab.dataset.tab;
    render();
    categoryTabs.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    categoryTabs.scrollIntoView({ block: "nearest", behavior: "instant" });
  });
  window.addEventListener("hashchange", render);
  filter.addEventListener("input", render);
  render();
}

function readingTime(story) {
  const count = story.sections.flat().join(" ").split(/\s+/).length;
  return number.format(Math.ceil(count / 130)) + " دقیقه مطالعه";
}

function articleCard(story) {
  return `<a class="article-card" href="${articleUrl(story)}">
    <div class="crop">${photo(story.photo, story.alt)}</div>
    <div><small>${story.category} · ${readingTime(story)}</small><h3>${story.title} ${icon("move")}</h3></div>
  </a>`;
}

function magazine() {
  const categories = ["همه", ...new Set(articles.map(story => story.category))];
  const topics = $("#article-topics");
  function showCategory(category) {
    const stories = articles.filter(story => category === "همه" || story.category === category);
    const [main, ...more] = stories;
    $("#article-list").innerHTML = `<a class="feature-story" href="${articleUrl(main)}">
      <div class="crop">${photo(main.photo, main.alt, "eager")}</div>
      <div><small>${main.category} · ${readingTime(main)}</small><h2>${main.title}</h2>
        <p>${main.intro}</p><span class="text-link">خواندن مقاله ${icon("arrow")}</span>
      </div>
    </a><div class="article-grid">${more.map(articleCard).join("")}</div>`;
    topics.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.tab === category));
    });
  }
  topics.innerHTML = tabButtons(categories.map(name => ({ name, id: name })), "همه");
  topics.addEventListener("click", event => {
    if (event.target.dataset.tab) showCategory(event.target.dataset.tab);
  });
  showCategory("همه");
}

function renderStory() {
  const id = new URLSearchParams(location.search).get("id");
  const story = articles.find(item => item.id === id);
  if (!story) {
    $("#story").innerHTML = '<h1>مقاله پیدا نشد</h1><a class="text-link" href="./articles.html">بازگشت به مجله</a>';
    return;
  }
  document.title = story.title + " | " + salon.name;
  document.querySelector('meta[name="description"]').content = story.intro;
  const related = articles.filter(other => other !== story)
    .sort((a, b) => Number(b.category === story.category) - Number(a.category === story.category)).slice(0, 3);
  $("#story").innerHTML = `
    <div class="story-opener">
      <div><a class="text-link" href="./articles.html">${icon("next")} مجله هیر کات</a>
        <p class="eyebrow">${story.category} · ${readingTime(story)}</p>
        <h1>${story.title}</h1><p>${story.intro}</p>
      </div>
      <div class="crop">${photo(story.photo, story.alt, "eager")}</div>
    </div>
    <div class="reading-layout">
      <nav class="chapter-nav" aria-label="بخش‌های مقاله">
        <h2>در این مقاله</h2>
        ${story.sections.map(([heading], i) => `<a href="#part-${i}">${number.format(i + 1)}. ${heading}</a>`).join("")}
      </nav>
      <div class="prose">${story.sections.map(([heading, body], i) => `
        <section id="part-${i}"><h2>${heading}</h2><p>${body}</p></section>
        ${i === 0 ? `<aside><strong>پیشنهاد آرایشگر</strong><p>${story.tip}</p></aside>` : ""}`).join("")}
      </div>
      <aside class="article-appointment"><h2>خدمت مرتبط</h2><p>${getService(story.service).name}</p>
        <button class="button button-primary" data-book="${story.service}">رزرو نوبت ${icon("arrow")}</button>
      </aside>
    </div>
    <h2 class="related-title">پیشنهاد برای مطالعه</h2>
    <div class="article-grid">${related.map(articleCard).join("")}</div>`;
  const progress = $(".reading-progress");
  function updateProgress() {
    const end = $(".related-title").getBoundingClientRect().top + scrollY - innerHeight;
    progress.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, end))})`;
  }
  addEventListener("scroll", updateProgress, { passive: true });
  addEventListener("resize", updateProgress);
  updateProgress();
}

if (page === "services") setupCatalogue();
if (page === "articles") {
  if ($("#article-list")) magazine();
  else renderStory();
}
