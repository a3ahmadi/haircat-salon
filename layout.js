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
  </svg>
  <a class="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
  <header class="site-header">
    <div class="wrap header-inner">
      ${wordmark}
      <nav class="site-nav" id="site-nav" aria-label="منوی اصلی">
        <a href="./index.html" data-page-link="home">خانه</a>
        <a href="./services.html" data-page-link="services">خدمات</a>
        <a href="./about.html" data-page-link="about">درباره ما</a>
        <a href="./contact.html" data-page-link="contact">تماس با ما</a>
      </nav>
      <div class="header-actions">
        <button class="button button-header" type="button" data-book>${icon("calendar")}رزرو نوبت</button>
        <button class="icon-button menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="باز کردن منو">
          ${icon("menu-icon")}
        </button>
      </div>
    </div>
  </header>`);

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
        <a class="footer-link" href="./about.html">درباره ما</a>
        <a class="footer-link" href="./contact.html">تماس با ما</a>
        <a class="footer-link" href="./booking-rules.html">قوانین نوبت‌دهی</a>
      </nav>
    </div>
  </footer>

  <dialog class="booking-dialog" aria-labelledby="booking-title">
    <div class="dialog-inner">
      <div class="dialog-heading">
        <h2 id="booking-title" tabindex="-1">رزرو نوبت</h2>
        <button class="icon-button close-dialog" type="button" aria-label="بستن فرم نوبت">${icon("close")}</button>
      </div>
      <form id="booking-form">
        <div class="field">
          <label for="booking-service">خدمت</label>
          <select id="booking-service" name="service" required>
            <option value="">انتخاب خدمت</option>
          </select>
        </div>
        <fieldset class="booking-slot-field">
          <legend>روز مراجعه</legend>
          <div class="date-options" id="booking-dates"></div>
        </fieldset>
        <fieldset class="booking-slot-field" id="booking-time-field" hidden>
          <legend>ساعت مراجعه <span class="optional">(هر نوبت یک ساعت)</span></legend>
          <div id="booking-times"></div>
          <p class="booking-note" id="no-slots" hidden>زمان نوبت‌های امروز گذشته است. لطفاً روز دیگری را انتخاب کن.</p>
        </fieldset>
        <div class="field">
          <label for="booking-name">نام <span class="optional">(اختیاری)</span></label>
          <input id="booking-name" name="name" autocomplete="name" maxlength="60" placeholder="نام شما">
        </div>
        <div class="field">
          <label for="booking-phone">شماره تماس <span class="optional">(الزامی)</span></label>
          <input id="booking-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" maxlength="25" placeholder="09•• ••• ••••" required>
        </div>
        <p class="booking-deposit"><span>بیعانهٔ نوبت</span><strong id="booking-deposit"></strong></p>
        <div class="booking-agreement">
          <input id="accept-rules" type="checkbox" name="rules" aria-labelledby="booking-rules-label booking-accept-label" aria-describedby="booking-payment-hint" required>
          <a id="booking-rules-label" href="./booking-rules.html" target="_blank" rel="noopener">قوانین نوبت‌دهی</a>
          <label id="booking-accept-label" for="accept-rules">را قبول دارم.</label>
        </div>
        <p class="booking-note" id="booking-payment-hint">برای رفتن به پرداخت، قوانین نوبت‌دهی را تأیید کن.</p>
        <button class="button button-primary dialog-primary" type="submit" id="go-to-payment" disabled>رفتن به پرداخت${icon("arrow")}</button>
        <p class="payment-error" id="payment-error" role="alert" hidden></p>
      </form>
    </div>
  </dialog>`);
