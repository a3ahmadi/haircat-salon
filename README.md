# هیر کات

سایت ایستای آرایشگاه مردانه با مسیرهای نسبی برای GitHub Pages. برای پیش‌نمایش، `index.html` را در مرورگر باز کنید.

## اطلاعات سالن و محتوا

شماره، نشانی، شناسهٔ اینستاگرام و ساعت کار در `config.js` نمونه هستند. شناسهٔ اینستاگرام را بدون @ وارد کنید. خدمات و قیمت‌های نمونه به تومان در `services.js` قرار دارند. نام و دسته‌بندی خدمات با استفاده از [فهرست لوکات](https://loucut.com/fa/services) تنظیم شده‌اند. برای ویرایش نوشته‌های مجله، `articles.js` را تغییر دهید. شناسهٔ یکتای هر مقاله در نشانی صفحهٔ جزئیات به کار می‌رود. کلید خدمت مرتبط باید در فهرست خدمات موجود باشد.

## رزرو و پرداخت

کاربر در مرحلهٔ اول یک یا چند خدمت، سپس روز و ساعت را انتخاب می‌کند. در مرحلهٔ دوم، نام اختیاری است و شمارهٔ تماس و پذیرش قوانین لازم‌اند. بیعانه ۵۰ درصد جمع قیمت خدمات انتخاب‌شده است.

هر نوبت یک ساعت است. هشت روز از امروز به وقت تهران نمایش داده می‌شود. در `config.js`، کلیدهای `unavailable` تعداد روزهای فاصله از امروز هستند. مقدار هر کلید ساعت شروع نوبت‌های پر را تعیین می‌کند. برای بستن کل روز، مقدار روز دوم را به‌عنوان الگو ببینید.

ظرفیت‌های نمایشی بین مرورگرهای مختلف هماهنگ نمی‌شوند. کاربر پس از انتخاب پرداخت پیام خطای سرویس را می‌بیند. سایت وجهی دریافت نمی‌کند، نوبتی ثبت نمی‌کند و اطلاعات فرم را به سرور نمی‌فرستد.

## انتشار روی GitHub Pages

در **Settings → Pages** گزینهٔ **Deploy from a branch**، شاخهٔ اصلی و پوشهٔ **/(root)** را انتخاب کنید. [راهنمای انتشار](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## منابع تصاویر و ویدیوها

عکس‌های نمونه در پوشهٔ `assets` از مجموعه‌های عمومیِ تصاویر استوک تهیه شده‌اند. عکس‌های گالری برای انتخاب مدل مو هستند. مشخصات مجوزها و منبع عکس‌ها در پیوندهای زیر آمده است.

- تصاویر اصلاح مو، مراقبت ناخن و کوتاهی ریش، تحت [مجوز Unsplash](https://unsplash.com/license) و [مجوز Pexels](https://www.pexels.com/license/). [booking-platform](https://github.com/Pachara2332/booking-platform/blob/HEAD/scripts/demo-photos/CREDITS.md)، [kabsi-canvas](https://github.com/itskaysyoga-gif/kabsi-canvas/blob/HEAD/public/photos/CREDITS.md)
- عکس‌های آرایشگاه و ابزار، پرتره‌ها و خدمات نمونه. [drift-barber](https://github.com/IHANsaja/drift-barber/blob/HEAD/public/media/photos/CREDITS.md)، [hairsaloon](https://github.com/M-AmirLatif/hairsaloon/blob/HEAD/ATTRIBUTION.md)، [Mini_Project_Barbershop](https://github.com/Yntzie/Mini_Project_Barbershop/blob/HEAD/public/images/CREDITS.md)، [portfolio](https://github.com/AntczakJ/portfolio/blob/HEAD/projects/razors-edge/web/public/images/CREDITS.md)
- ویدیوهای نمایشی از طریق پخش‌کنندهٔ یوتیوب، پس از انتخاب کاربر بارگذاری می‌شوند. [حرکت قیچی بین انگشتان](https://www.youtube.com/watch?v=RwLRV9NZac0) و [کنترل قیچی](https://www.youtube.com/watch?v=DV90HNiZqVA)
- فونت وزیرمتن و آیکون‌های Lucide به همراه مجوزهایشان در `assets` قرار دارند.
