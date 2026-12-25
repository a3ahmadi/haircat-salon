function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
}

const wordmark = `
  <a class="wordmark" href="./index.html">
    <span class="brand-mark">${icon("scissors")}</span>
    <span data-salon-name>هیر کات</span>
  </a>`;

document.body.insertAdjacentHTML("afterbegin", `
  <svg xmlns="http://www.w3.org/2000/svg" class="symbols" aria-hidden="true">
    <symbol id="scissors" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.1 8.1 12 12M8.1 15.9 20 4"/></symbol>
    <symbol id="calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-12 6 2 2 4-4"/></symbol>
    <symbol id="arrow" viewBox="0 0 24 24"><path d="M19 12H5m7 7-7-7 7-7"/></symbol>
    <symbol id="clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="pin" viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></symbol>
    <symbol id="phone" viewBox="0 0 24 24"><path d="M4 3h4l2 5-2.5 1.7a14 14 0 0 0 6.8 6.8L16 14l5 2v4c0 1-1 2-2.2 2A18 18 0 0 1 2 5.2C2 4 3 3 4 3Z"/></symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
    <symbol id="menu-icon" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
    <symbol id="search" viewBox="0 0 24 24"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></symbol>
    <symbol id="book" viewBox="0 0 24 24"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></symbol>
    <symbol id="next" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></symbol>
    <symbol id="plus" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></symbol>
    <symbol id="check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
    <symbol id="move" viewBox="0 0 24 24"><path d="M7 17V7h10"/><path d="M17 17 7 7"/></symbol>
    <symbol id="link" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></symbol>
    <symbol id="filter" viewBox="0 0 24 24"><path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/></symbol>
    <symbol id="back" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></symbol>
    <symbol id="up" viewBox="0 0 24 24"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></symbol>
    <symbol id="camera" viewBox="0 0 24 24"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/></symbol>
    <symbol id="message" viewBox="0 0 24 24"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></symbol>
    <symbol id="wallet" viewBox="0 0 24 24"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></symbol>
    <symbol id="user" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></symbol>
    <symbol id="heart" viewBox="0 0 24 24"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></symbol>
    <symbol id="down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
  </svg>
  <a class="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
  <header class="site-header">
    <div class="wrap header-inner">
      ${wordmark}
      <nav class="site-nav" id="site-nav" aria-label="منوی اصلی">
        <a href="./index.html" data-page-link="home">خانه</a>
        <a href="./services.html" data-page-link="services">خدمات</a>
        <a href="./articles.html" data-page-link="articles">مقالات</a>
        <a href="./about.html" data-page-link="about">درباره ما</a>
        <a href="./contact.html" data-page-link="contact">تماس با ما</a>
      </nav>
      <div class="header-actions">
        <button class="search-trigger" aria-haspopup="dialog" aria-label="جستجو در خدمات و مقالات">${icon("search")}<span>جستجو</span></button>
        <button class="button button-header" type="button" data-book>${icon("calendar")}رزرو نوبت</button>
        <button class="icon-button menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="باز کردن منو">
          ${icon("menu-icon")}
        </button>
      </div>
    </div>
  </header>

<nav id="navMenuMobile" class="mobile-dock" aria-label="منوی پایین موبایل">
  <div class="mobile-dock-items">
    <a href="./index.html" data-page-link="home" class="mobile-dock-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/></svg>
        <span class="mobile-dock-label">خانه</span>
    </a>

    <button type="button" class="mobile-dock-item search-trigger" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 4.5 4.5"/></svg>
        <span class="mobile-dock-label">جستجو</span>
    </button>

    <button type="button" class="mobile-dock-item mobile-dock-top" aria-label="بازگشت به بالای صفحه">
        <span class="mobile-dock-top-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>
        </span>
        <span class="mobile-dock-label">بالا</span>
    </button>

    <a href="./services.html" data-page-link="services" class="mobile-dock-item">
        ${icon("scissors")}
        <span class="mobile-dock-label">خدمات</span>
    </a>
    <button type="button" class="mobile-dock-item" data-book aria-haspopup="dialog">
        ${icon("calendar")}
        <span class="mobile-dock-label">رزرو نوبت</span>
    </button>
  </div>
</nav>`);

document.body.insertAdjacentHTML("beforeend", `
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div class="footer-brand">
        ${wordmark}
        <p>آرایشگاه مردانه و خدمات مراقبت مو، پوست و ناخن</p>
      </div>
      <div>
        <h2>اطلاعات تماس</h2>
        <address class="contact-details">
          <p>${icon("pin")}<span data-salon-address></span></p>
          <p>${icon("phone")}<a class="footer-link" data-salon-phone dir="ltr"></a></p>
          <p>${icon("clock")}<span data-salon-hours></span></p>
        </address>
      </div>
      <nav class="footer-nav" aria-label="پیوندهای فوتر">
        <h2>صفحه‌ها</h2>
        <a class="footer-link" href="./services.html">خدمات</a>
        <a class="footer-link" href="./articles.html">مقالات</a>
        <a class="footer-link" href="./about.html">درباره ما</a>
        <a class="footer-link" href="./contact.html">تماس با ما</a>
        <a class="footer-link" href="./booking-rules.html">قوانین نوبت‌دهی</a>
      </nav>
    </div>
    ${document.body.dataset.page === "home" ? "" : `<div class="footer-social wrap"><a data-instagram target="_blank" rel="noopener">ما را در اینستاگرام دنبال کنید <b dir="ltr"></b>${icon("move")}</a></div>`}
  </footer>

  <dialog class="search-panel" aria-label="جستجو در هیر کات">
    <div class="search-line">
      ${icon("search")}<input id="site-query" type="search" placeholder="جستجو در خدمات و مقالات" aria-label="جستجو در خدمات و مقالات" autofocus>
      <button class="icon-button" data-close aria-label="بستن جستجو">${icon("close")}</button>
    </div>
    <div id="search-results"></div>
  </dialog>
  <dialog class="booking-dialog" aria-labelledby="booking-title">
    <div class="dialog-heading">
      <h2 id="booking-title" tabindex="-1">رزرو نوبت</h2>
      <button class="icon-button" data-close aria-label="بستن فرم رزرو">${icon("close")}</button>
    </div>
    <ol class="steps">
      <li><b>۱</b>خدمت و زمان</li><li><b>۲</b>مشخصات و پرداخت</li>
    </ol>
    <form id="booking-form" novalidate>
      <div id="choose-slot">
        <div class="field">
          <label for="service-query">انتخاب یک یا چند خدمت <small id="service-count"></small></label>
          <div class="search-line">${icon("search")}<input type="search" id="service-query" placeholder="مثلاً اصلاح ریش" autocomplete="off"></div>
        </div>
        <div id="booking-tabs" class="tabs"></div>
        <div id="booking-service" role="group" aria-label="خدمات"></div>
        <div id="selected-items" aria-live="polite" hidden></div>
        <fieldset>
          <legend>روز مراجعه</legend>
          <div class="date-options" id="booking-dates"></div>
        </fieldset>
        <fieldset id="booking-time-field" hidden>
          <legend>ساعت مراجعه <small>هر نوبت یک ساعت</small></legend>
          <div id="booking-times"></div>
        </fieldset>
        <div class="next-bar">
          <p id="step-warning" class="payment-error" role="alert" hidden></p>
          <button class="button button-primary wide" type="button" id="next-step">ادامه${icon("arrow")}</button>
        </div>
      </div>
      <div id="checkout" hidden>
        <button type="button" class="text-link" id="edit-slot">${icon("next")}ویرایش خدمت و زمان</button>
        <div class="summary">
          <p><strong id="summary-name"></strong><b id="summary-price"></b></p>
          <p id="summary-date"></p>
          <p><span>بیعانه (۵۰٪)</span><strong id="booking-deposit"></strong></p>
        </div>
        <div class="field">
          <label for="booking-name">نام <small>(اختیاری)</small></label>
          <input id="booking-name" name="name" autocomplete="name" maxlength="60" placeholder="نام شما">
        </div>
        <div class="field">
          <label for="booking-phone">شماره تماس <small>(الزامی)</small></label>
          <input id="booking-phone" name="phone" type="tel" autocomplete="tel" dir="ltr" maxlength="25" placeholder="09•• ••• ••••" required>
        </div>
        <div class="booking-agreement">
          <input id="accept-rules" type="checkbox" aria-labelledby="booking-rules-label booking-accept-label" aria-describedby="booking-payment-hint" required>
          <a id="booking-rules-label" href="./booking-rules.html" target="_blank" rel="noopener">قوانین نوبت‌دهی</a>
          <label id="booking-accept-label" for="accept-rules">را قبول دارم.</label>
        </div>
        <p class="booking-note" id="booking-payment-hint">برای پرداخت باید قوانین نوبت‌دهی را تأیید کنی.</p>
        <button class="button button-primary wide" type="submit" id="go-to-payment" disabled>رفتن به پرداخت${icon("arrow")}</button>
        <p class="payment-error" id="payment-error" role="alert" hidden>مشکل در سرویس پرداخت. پرداخت انجام نشد و نوبتی ثبت نشد.</p>
      </div>
    </form>
  </dialog>`);
