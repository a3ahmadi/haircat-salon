# هیر کات

سایت فارسی آرایشگاه مردانه با HTML، CSS و جاوااسکریپت. برای پیش‌نمایش، `index.html` را در مرورگر باز کنید.

## تنظیم اطلاعات سالن

نام، اطلاعات تماس فرضی، منطقهٔ زمانی سالن و مبلغ نمونهٔ بیعانه در `config.js` قرار دارند. قبل از انتشار برای یک سالن واقعی، اطلاعات تماس و مبلغ را تنظیم کنید. فهرست کامل خدمات و توضیح هر خدمت در `services.js` است. دسته‌بندی و نام خدمات با الهام از [صفحهٔ خدمات لوکات](https://loucut.com/fa/services) تنظیم شده‌اند.

## نوبت‌دهی و پرداخت

فرم از امروز تا هفت روز بعد را بر اساس ساعت تهران نمایش می‌دهد. نوبت‌ها یک‌ساعته هستند و آخرین نوبت از ۲۲ تا ۲۳ است. شماره تماس و پذیرش قوانین الزامی‌اند. مبلغ بیعانه پیش از پرداخت نمایش داده می‌شود. در نسخهٔ استاتیک فعلی، فشردن دکمهٔ پرداخت پیام خطای سرویس را نشان می‌دهد. هیچ مبلغی دریافت یا نوبتی ثبت نمی‌شود و اطلاعات واردشده در فرم ذخیره نمی‌شود.

## انتشار روی GitHub Pages

فایل‌های پروژه را در ریشهٔ مخزن GitHub قرار دهید. در **Settings → Pages**، گزینهٔ **Deploy from a branch** را انتخاب کنید. شاخهٔ حاوی فایل‌ها و پوشهٔ **/(root)** را انتخاب و ذخیره کنید. [راهنمای GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## تصاویر

تصاویر نمونه با ابزار داخلی ImageGen ساخته شده‌اند. عکس‌های اصلی در `assets/barber.webp`، `assets/haircut.webp`، `assets/beard.webp`، `assets/styling.webp` و `assets/studio.webp` قرار دارند. تصاویر دسته‌های مراقبتی در `assets/hair-care.webp`، `assets/skin-care.webp` و `assets/nail-care.webp` ذخیره شده‌اند.

<details>
<summary>دستورهای ساخت تصاویر</summary>

- **صفحهٔ اصلی** — Photorealistic editorial photograph for an upscale Persian men's barbershop homepage hero, widescreen 3:2 landscape. Moody contemporary walnut-and-black barbershop, close-up profile of an elegant dark-haired masculine Middle Eastern customer with a precise textured taper fade and neat dark beard, draped in a black barber cape. He faces left with eyes lowered, barber's hands naturally tending the hair with a small black clipper from the upper left. Strong warm amber sidelight grazing skin and hair, espresso brown and deep black tones, dusty film softness, dark walnut shelving soft in the background, organic grain, authentic documentary moment. Main head centered slightly to the right, leave breathing room around the subject, medium close framing suitable for landscape crop. Premium fashion campaign, muted warm tones, natural skin. No text, no lettering, no logos, no collage, no graphic borders.
- **خدمات** — One ultra-wide 3:2 photo contact sheet composed of THREE equal side-by-side rectangular photo panels, each occupying exactly one third of width, full height, with clean exact abutting boundaries at 33% and 66%, no gutter no borders. Each panel is a separate premium realistic barbershop editorial image in warm caramel, black & muted cream tones, visually readable when cropped into horizontal slices around midheight. LEFT THIRD: close rear three-quarter shot of a man's freshly sculpted dark taper fade haircut, barber's black shirt unfocused, warm natural amber light. MIDDLE THIRD: side profile close-up of elegant adult Persian man's trimmed textured beard, barber's professional grooming trimmer by the cheek, coffee colored background. RIGHT THIRD: close-up of fingers combing dark thick hair with a black comb, barbershop styling, amber directional natural light. Keep all main action along the middle horizontal axis of the full sheet. Authentic documentary photography, soft background, realistic skin and hair. No text, no lettering, no logos, no frame.
- **فضای سالن** — Landscape realistic high-end editorial photograph of an intimate men's barber studio interior with two empty black leather barber chairs, walnut workstations, arched warm lit mirrors, warm taupe walls. Soft afternoon sunlight through tall windows on the left, clean minimal space, soft film grain, cinematic dark brown tonal curves, no people, no labels or writing. Wide 3:2 architecture composition.
- **دسته‌های مراقبتی** — A seamless three-column photographic contact sheet for a refined men's barbershop, wide 3:2 canvas, exactly equal independent vertical thirds for later crop, no gutters, no text. Left third: professional salon stylist applying a little hair color or conditioner with a flat tint brush to the textured dark hair of an adult male client, black cape, side close up. Middle third: professional salon facial for adult male client reclined with closed eyes, beige towel, beauty specialist's hands gently applying a facial product with a soft fan brush to his cheek, no devices. Right third: close-up professional manicure, grooming specialist's hands gently filing a seated adult male client's fingernail, linen towel underneath. Center each subject and key action vertically within the middle 45 percent of each panel, since each third will be cropped horizontally to landscape format. Consistent rich walnut, caramel, warm muted cream and espresso tones. Photorealistic editorial beauty photography, authentic tools, quiet soft directional light, natural skin, neutral expressions, no branding, no graphic layout, no words.

</details>
