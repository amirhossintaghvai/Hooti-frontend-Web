import { NextResponse } from "next/server";

const blogPosts = [
  {
    id: 1,
    title: "چگونه چت بات می‌تواند فروش آنلاین شما را افزایش دهد",
    description:
      "در این مقاله به بررسی تاثیر استفاده از چت بات هوشمند در افزایش نرخ تبدیل و بهبود تجربه مشتری می‌پردازیم و راهکارهای عملی ارائه می‌دهیم.",
    content: `
      <h2>مقدمه</h2>
      <p>در دنیای دیجیتال امروز، چت بات‌ها به یکی از ابزارهای ضروری برای کسب‌وکارها تبدیل شده‌اند. این فناوری نه تنها هزینه‌های پشتیبانی را کاهش می‌دهد، بلکه می‌تواند به طور قابل توجهی فروش آنلاین شما را افزایش دهد.</p>
      
      <h2>مزایای استفاده از چت بات</h2>
      <p>چت بات‌های هوشمند مزایای متعددی برای کسب‌وکارها دارند:</p>
      <ul>
        <li><strong>پشتیبانی ۲۴ ساعته:</strong> چت بات‌ها می‌توانند در هر ساعت از شبانه‌روز به سوالات مشتریان پاسخ دهند</li>
        <li><strong>کاهش هزینه‌ها:</strong> نیاز به نیروی انسانی برای پشتیبانی کاهش می‌یابد</li>
        <li><strong>افزایش نرخ تبدیل:</strong> راهنمایی هوشمند مشتریان به سمت خرید</li>
      </ul>
    `,
    image: "https://picsum.photos/800/400?random=1",
    date: "۱۴۰۲/۱۰/۱۵",
    readTime: "۵ دقیقه",
    category: "فروش آنلاین",
    author: "امیرحسین",
    authorImage: "https://picsum.photos/100/100?random=10",
    tags: ["چت بات", "فروش", "هوش مصنوعی", "تجارت الکترونیک"],
  },
  {
    id: 2,
    title: "۱۰ ویژگی ضروری برای یک چت بات فروشگاهی",
    description:
      "با مهمترین ویژگی‌هایی که یک چت بات فروشگاهی باید داشته باشد آشنا شوید و کسب و کار خود را متحول کنید.",
    content: `
      <h2>مقدمه</h2>
      <p>انتخاب چت بات مناسب برای فروشگاه آنلاین می‌تواند چالش برانگیز باشد. در این مقاله به ۱۰ ویژگی ضروری می‌پردازیم که هر چت بات فروشگاهی باید داشته باشد.</p>
      
      <h2>ویژگی‌های ضروری</h2>
      <h3>۱. یکپارچه‌سازی با فروشگاه</h3>
      <p>چت بات باید بتواند به طور کامل با پلتفرم فروشگاه شما یکپارچه شود.</p>
    `,
    image: "https://picsum.photos/800/400?random=2",
    date: "۱۴۰۲/۱۰/۱۲",
    readTime: "۷ دقیقه",
    category: "امکانات",
    author: "سارا محمدی",
    authorImage: "https://picsum.photos/100/100?random=11",
    tags: ["چت بات", "فروشگاه", "ویژگی‌ها", "امکانات"],
  },
  {
    id: 3,
    title: "هوش مصنوعی و آینده تجارت الکترونیک",
    description:
      "نقش هوش مصنوعی در تحول صنعت تجارت الکترونیک و چگونه می‌توانید از این فناوری بهره ببرید.",
    content: `
      <h2>مقدمه</h2>
      <p>هوش مصنوعی در حال تغییر کامل صنعت تجارت الکترونیک است. از شخصی‌سازی تجربه خرید تا بهینه‌سازی زنجیره تامین.</p>
    `,
    image: "https://picsum.photos/800/400?random=3",
    date: "۱۴۰۲/۱۰/۱۰",
    readTime: "۸ دقیقه",
    category: "هوش مصنوعی",
    author: "رضا کریمی",
    authorImage: "https://picsum.photos/100/100?random=12",
    tags: ["هوش مصنوعی", "تجارت الکترونیک", "آینده"],
  },
  {
    id: 4,
    title: "راهنمای جامع انتخاب چت بات مناسب برای کسب و کار",
    description:
      "معیارهای مهم در انتخاب چت بات مناسب برای کسب و کار خود را بشناسید و بهترین تصمیم را بگیرید.",
    content: `
      <h2>مقدمه</h2>
      <p>انتخاب چت بات مناسب می‌تواند تفاوت بزرگی در موفقیت کسب‌وکار شما ایجاد کند.</p>
    `,
    image: "https://picsum.photos/800/400?random=4",
    date: "۱۴۰۲/۱۰/۰۸",
    readTime: "۶ دقیقه",
    category: "راهنمایی",
    author: "مریم حسینی",
    authorImage: "https://picsum.photos/100/100?random=13",
    tags: ["چت بات", "انتخاب", "راهنمایی", "کسب و کار"],
  },
  {
    id: 5,
    title: "تجربه کاربری بهتر با چت بات هوشمند",
    description:
      "چگونه چت بات می‌تواند تجربه کاربری را بهبود بخشد و رضایت مشتریان را افزایش دهد.",
    content: `
      <h2>مقدمه</h2>
      <p>تجربه کاربری عالی کلید موفقیت در دنیای دیجیتال است.</p>
    `,
    image: "https://picsum.photos/800/400?random=5",
    date: "۱۴۰۲/۱۰/۰۵",
    readTime: "۴ دقیقه",
    category: "تجربه کاربری",
    author: "علی نوری",
    authorImage: "https://picsum.photos/100/100?random=14",
    tags: ["تجربه کاربری", "UX", "مشتری مداری"],
  },
  {
    id: 6,
    title: "بهینه‌سازی چت بات برای موبایل",
    description:
      "راهکارهای بهینه‌سازی چت بات برای کاربران موبایل و افزایش تعامل در دستگاه‌های همراه.",
    content: `
      <h2>مقدمه</h2>
      <p>با رشد استفاده از موبایل، بهینه‌سازی چت بات برای این پلتفرم ضروری است.</p>
    `,
    image: "https://picsum.photos/800/400?random=6",
    date: "۱۴۰۲/۱۰/۰۳",
    readTime: "۵ دقیقه",
    category: "موبایل",
    author: "فاطمه زاهدی",
    authorImage: "https://picsum.photos/100/100?random=15",
    tags: ["موبایل", "بهینه‌سازی", "ریسپانسیو"],
  },
  {
    id: 7,
    title: "امنیت در چت بات‌های هوشمند",
    description:
      "راهکارهای امنیتی برای محافظت از داده‌های کاربران در چت بات‌های هوشمند.",
    content: `
      <h2>مقدمه</h2>
      <p>امنیت داده‌های کاربران اولویت اصلی در طراحی چت بات‌ها است.</p>
    `,
    image: "https://picsum.photos/800/400?random=7",
    date: "۱۴۰۲/۱۰/۰۱",
    readTime: "۶ دقیقه",
    category: "امنیت",
    author: "محمد رضایی",
    authorImage: "https://picsum.photos/100/100?random=16",
    tags: ["امنیت", "داده‌ها", "حریم خصوصی"],
  },
  {
    id: 8,
    title: "تحلیل عملکرد چت بات با هوش مصنوعی",
    description:
      "چگونه با استفاده از هوش مصنوعی عملکرد چت بات خود را تحلیل و بهبود دهید.",
    content: `
      <h2>مقدمه</h2>
      <p>تحلیل داده‌های چت بات می‌تواند بینش‌های ارزشمندی ارائه دهد.</p>
    `,
    image: "https://picsum.photos/800/400?random=8",
    date: "۱۴۰۲/۰۹/۲۸",
    readTime: "۷ دقیقه",
    category: "تحلیل داده",
    author: "نازنین جعفری",
    authorImage: "https://picsum.photos/100/100?random=17",
    tags: ["تحلیل داده", "هوش مصنوعی", "بهینه‌سازی"],
  },
  {
    id: 9,
    title: "پیاده‌سازی چت بات در وبسایت وردپرس",
    description:
      "آموزش کامل پیاده‌سازی چت بات هوشمند در وبسایت‌های وردپرسی با استفاده از پلاگین‌های رایگان.",
    content: `
      <h2>مقدمه</h2>
      <p>وردپرس محبوب‌ترین سیستم مدیریت محتوا است و پیاده‌سازی چت بات در آن آسان است.</p>
    `,
    image: "https://picsum.photos/800/400?random=9",
    date: "۱۴۰۲/۰۹/۲۵",
    readTime: "۵ دقیقه",
    category: "آموزش",
    author: "حسین احمدی",
    authorImage: "https://picsum.photos/100/100?random=18",
    tags: ["وردپرس", "آموزش", "پیاده‌سازی"],
  },
  {
    id: 10,
    title: "مقایسه چت بات‌های ایرانی و خارجی",
    description:
      "بررسی مزایا و معایب چت بات‌های داخلی در مقایسه با نمونه‌های خارجی و انتخاب بهترین گزینه.",
    content: `
      <h2>مقدمه</h2>
      <p>انتخاب بین چت بات داخلی و خارجی نیاز به بررسی دقیق دارد.</p>
    `,
    image: "https://picsum.photos/800/400?random=10",
    date: "۱۴۰۲/۰۹/۲۰",
    readTime: "۸ دقیقه",
    category: "مقایسه",
    author: "لیلا رضوی",
    authorImage: "https://picsum.photos/100/100?random=19",
    tags: ["مقایسه", "ایرانی", "خارجی"],
  },
  {
    id: 11,
    title: "چت بات و سئو: چگونه رتبه سایت را بهبود دهیم",
    description:
      "تاثیر استفاده از چت بات بر روی سئو سایت و راهکارهای بهینه‌سازی برای موتورهای جستجو.",
    content: `
      <h2>مقدمه</h2>
      <p>چت بات می‌تواند تاثیر مستقیمی بر سئو سایت داشته باشد.</p>
    `,
    image: "https://picsum.photos/800/400?random=11",
    date: "۱۴۰۲/۰۹/۱۵",
    readTime: "۶ دقیقه",
    category: "سئو",
    author: "محمدجواد",
    authorImage: "https://picsum.photos/100/100?random=20",
    tags: ["سئو", "بهینه‌سازی", "موتور جستجو"],
  },
  {
    id: 12,
    title: "طراحی مکالمه طبیعی برای چت بات",
    description:
      "راهکارهای طراحی مکالمات طبیعی و انسانی برای چت بات‌ها به منظور افزایش تعامل کاربر.",
    content: `
      <h2>مقدمه</h2>
      <p>مکالمه طبیعی کلید موفقیت چت بات است.</p>
    `,
    image: "https://picsum.photos/800/400?random=12",
    date: "۱۴۰۲/۰۹/۱۲",
    readTime: "۵ دقیقه",
    category: "طراحی",
    author: "سپیده قاسمی",
    authorImage: "https://picsum.photos/100/100?random=21",
    tags: ["طراحی", "مکالمه", "تعامل"],
  },
  {
    id: 13,
    title: "چت بات‌های چندزبانه برای بازارهای جهانی",
    description:
      "راهکارهای پیاده‌سازی چت بات‌های چندزبانه برای ورود به بازارهای بین‌المللی.",
    content: `
      <h2>مقدمه</h2>
      <p>چت بات چندزبانه می‌تواند دروازه ورود به بازارهای جهانی باشد.</p>
    `,
    image: "https://picsum.photos/800/400?random=13",
    date: "۱۴۰۲/۰۹/۱۰",
    readTime: "۷ دقیقه",
    category: "بین‌الملل",
    author: "امیرعباس",
    authorImage: "https://picsum.photos/100/100?random=22",
    tags: ["چندزبانه", "بین‌الملل", "ترجمه"],
  },
  {
    id: 14,
    title: "هزینه‌های پیاده‌سازی چت بات هوشمند",
    description:
      "بررسی کامل هزینه‌های پیاده‌سازی و نگهداری چت بات هوشمند برای کسب‌وکارهای مختلف.",
    content: `
      <h2>مقدمه</h2>
      <p>برآورد دقیق هزینه‌ها برای برنامه‌ریزی مالی ضروری است.</p>
    `,
    image: "https://picsum.photos/800/400?random=14",
    date: "۱۴۰۲/۰۹/۰۸",
    readTime: "۶ دقیقه",
    category: "مالی",
    author: "محمد مهدوی",
    authorImage: "https://picsum.photos/100/100?random=23",
    tags: ["هزینه", "مالی", "برآورد"],
  },
  {
    id: 15,
    title: "چت بات برای صنعت گردشگری",
    description:
      "کاربرد چت بات در صنعت گردشگری و هتلداری برای بهبود خدمات به مسافران.",
    content: `
      <h2>مقدمه</h2>
      <p>صنعت گردشگری از چت بات‌ها بهره زیادی می‌برد.</p>
    `,
    image: "https://picsum.photos/800/400?random=15",
    date: "۱۴۰۲/۰۹/۰۵",
    readTime: "۵ دقیقه",
    category: "گردشگری",
    author: "الناز رحیمی",
    authorImage: "https://picsum.photos/100/100?random=24",
    tags: ["گردشگری", "هتلداری", "مسافرت"],
  },
  {
    id: 16,
    title: "بهبود نرخ تبدیل با چت بات هوشمند",
    description:
      "راهکارهای افزایش نرخ تبدیل فروش با استفاده از چت بات‌های هوشمند و شخصی‌سازی شده.",
    content: `
      <h2>مقدمه</h2>
      <p>چت بات می‌تواند نرخ تبدیل را تا ۳۰٪ افزایش دهد.</p>
    `,
    image: "https://picsum.photos/800/400?random=16",
    date: "۱۴۰۲/۰۹/۰۳",
    readTime: "۴ دقیقه",
    category: "تبدیل",
    author: "حسام الدین",
    authorImage: "https://picsum.photos/100/100?random=25",
    tags: ["نرخ تبدیل", "فروش", "شخصی‌سازی"],
  },
  {
    id: 17,
    title: "چت بات در صنعت بانکداری",
    description: "کاربرد چت بات‌های هوشمند در صنعت بانکداری و خدمات مالی.",
    content: `
      <h2>مقدمه</h2>
      <p>بانک‌ها از پیشگامان استفاده از چت بات هستند.</p>
    `,
    image: "https://picsum.photos/800/400?random=17",
    date: "۱۴۰۲/۰۹/۰۱",
    readTime: "۶ دقیقه",
    category: "بانکداری",
    author: "فربد کریمی",
    authorImage: "https://picsum.photos/100/100?random=26",
    tags: ["بانکداری", "مالی", "خدمات"],
  },
  {
    id: 18,
    title: "آموزش ساخت چت بات ساده بدون کدنویسی",
    description:
      "راهنمای قدم به قدم ساخت چت بات ساده بدون نیاز به دانش برنامه‌نویسی.",
    content: `
      <h2>مقدمه</h2>
      <p>حتی بدون کدنویسی می‌توان چت بات ساخت.</p>
    `,
    image: "https://picsum.photos/800/400?random=18",
    date: "۱۴۰۲/۰۸/۲۸",
    readTime: "۸ دقیقه",
    category: "آموزش",
    author: "مینا نوروزی",
    authorImage: "https://picsum.photos/100/100?random=27",
    tags: ["آموزش", "بدون کدنویسی", "ساده"],
  },
  {
    id: 19,
    title: "چت بات برای خدمات پس از فروش",
    description:
      "نحوه استفاده از چت بات برای بهبود خدمات پس از فروش و افزایش رضایت مشتری.",
    content: `
      <h2>مقدمه</h2>
      <p>خدمات پس از فروش کیفیت برند شما را تعیین می‌کند.</p>
    `,
    image: "https://picsum.photos/800/400?random=19",
    date: "۱۴۰۲/۰۸/۲۵",
    readTime: "۵ دقیقه",
    category: "پشتیبانی",
    author: "کاوه محمدی",
    authorImage: "https://picsum.photos/100/100?random=28",
    tags: ["پشتیبانی", "خدمات", "مشتری"],
  },
  {
    id: 20,
    title: "معرفی بهترین پلتفرم‌های چت بات",
    description: "بررسی و مقایسه بهترین پلتفرم‌های ساخت چت بات در سال ۲۰۲۴.",
    content: `
      <h2>مقدمه</h2>
      <p>انتخاب پلتفرم مناسب نیمی از راه است.</p>
    `,
    image: "https://picsum.photos/800/400?random=20",
    date: "۱۴۰۲/۰۸/۲۲",
    readTime: "۷ دقیقه",
    category: "مقایسه",
    author: "آرمان جعفری",
    authorImage: "https://picsum.photos/100/100?random=29",
    tags: ["پلتفرم", "مقایسه", "ابزار"],
  },
  {
    id: 21,
    title: "چت بات و بازاریابی محتوایی",
    description:
      "نحوه یکپارچه‌سازی چت بات با استراتژی بازاریابی محتوایی برای جذب مشتری.",
    content: `
      <h2>مقدمه</h2>
      <p>چت بات می‌تواند بازاریابی محتوایی را متحول کند.</p>
    `,
    image: "https://picsum.photos/800/400?random=21",
    date: "۱۴۰۲/۰۸/۲۰",
    readTime: "۶ دقیقه",
    category: "بازاریابی",
    author: "نیما احمدی",
    authorImage: "https://picsum.photos/100/100?random=30",
    tags: ["بازاریابی", "محتوایی", "جذب"],
  },
  {
    id: 22,
    title: "تحلیل رقبا با استفاده از چت بات",
    description:
      "نحوه استفاده از چت بات برای تحلیل عملکرد رقبا و بهبود استراتژی کسب‌وکار.",
    content: `
      <h2>مقدمه</h2>
      <p>تحلیل رقبا کلید موفقیت در بازار رقابتی است.</p>
    `,
    image: "https://picsum.photos/800/400?random=22",
    date: "۱۴۰۲/۰۸/۱۸",
    readTime: "۵ دقیقه",
    category: "تحلیل",
    author: "پرهام رضایی",
    authorImage: "https://picsum.photos/100/100?random=31",
    tags: ["تحلیل", "رقابت", "استراتژی"],
  },
  {
    id: 23,
    title: "چت بات برای استارتاپ‌ها",
    description: "راهکارهای استفاده از چت بات برای استارتاپ‌ها با بودجه محدود.",
    content: `
      <h2>مقدمه</h2>
      <p>استارتاپ‌ها می‌توانند از چت بات بهره زیادی ببرند.</p>
    `,
    image: "https://picsum.photos/800/400?random=23",
    date: "۱۴۰۲/۰۸/۱۵",
    readTime: "۴ دقیقه",
    category: "استارتاپ",
    author: "سارینا محمودی",
    authorImage: "https://picsum.photos/100/100?random=32",
    tags: ["استارتاپ", "بودجه", "مقرون به صرفه"],
  },
  {
    id: 24,
    title: "شخصی‌سازی پیشرفته چت بات",
    description:
      "راهکارهای شخصی‌سازی پیشرفته چت بات بر اساس رفتار و علایق کاربران.",
    content: `
      <h2>مقدمه</h2>
      <p>شخصی‌سازی تجربه کاربری را کاملاً متحول می‌کند.</p>
    `,
    image: "https://picsum.photos/800/400?random=24",
    date: "۱۴۰۲/۰۸/۱۲",
    readTime: "۷ دقیقه",
    category: "شخصی‌سازی",
    author: "مهدی سلطانی",
    authorImage: "https://picsum.photos/100/100?random=33",
    tags: ["شخصی‌سازی", "پیشرفته", "رفتار کاربر"],
  },
  {
    id: 25,
    title: "چت بات و مدیریت ارتباط با مشتری (CRM)",
    description:
      "نحوه یکپارچه‌سازی چت بات با سیستم CRM برای مدیریت بهتر مشتریان.",
    content: `
      <h2>مقدمه</h2>
      <p>یکپارچه‌سازی با CRM ضروری است.</p>
    `,
    image: "https://picsum.photos/800/400?random=25",
    date: "۱۴۰۲/۰۸/۱۰",
    readTime: "۶ دقیقه",
    category: "CRM",
    author: "الناز کاظمی",
    authorImage: "https://picsum.photos/100/100?random=34",
    tags: ["CRM", "مدیریت", "مشتری"],
  },
  {
    id: 26,
    title: "چت بات برای صنعت بیمه",
    description: "کاربرد چت بات در صنعت بیمه برای خدمات سریع‌تر به مشتریان.",
    content: `
      <h2>مقدمه</h2>
      <p>صنعت بیمه از چت بات‌ها سود زیادی می‌برد.</p>
    `,
    image: "https://picsum.photos/800/400?random=26",
    date: "۱۴۰۲/۰۸/۰۸",
    readTime: "۵ دقیقه",
    category: "بیمه",
    author: "پارسا محمدی",
    authorImage: "https://picsum.photos/100/100?random=35",
    tags: ["بیمه", "خدمات", "صنعت"],
  },
  {
    id: 27,
    title: "آموزش NLP برای چت بات",
    description:
      "مقدمه‌ای بر پردازش زبان طبیعی و کاربرد آن در چت بات‌های هوشمند.",
    content: `
      <h2>مقدمه</h2>
      <p>NLP قلب تپنده چت بات‌های هوشمند است.</p>
    `,
    image: "https://picsum.photos/800/400?random=27",
    date: "۱۴۰۲/۰۸/۰۵",
    readTime: "۸ دقیقه",
    category: "فنی",
    author: "دانیال رحمانی",
    authorImage: "https://picsum.photos/100/100?random=36",
    tags: ["NLP", "فنی", "پردازش زبان"],
  },
  {
    id: 28,
    title: "چت بات برای رسانه‌های اجتماعی",
    description:
      "نحوه استفاده از چت بات در پلتفرم‌های اجتماعی مانند اینستاگرام و تلگرام.",
    content: `
      <h2>مقدمه</h2>
      <p>شبکه‌های اجتماعی بستر مناسبی برای چت بات هستند.</p>
    `,
    image: "https://picsum.photos/800/400?random=28",
    date: "۱۴۰۲/۰۸/۰۳",
    readTime: "۵ دقیقه",
    category: "شبکه‌های اجتماعی",
    author: "نگین یوسفی",
    authorImage: "https://picsum.photos/100/100?random=37",
    tags: ["شبکه اجتماعی", "اینستاگرام", "تلگرام"],
  },
  {
    id: 29,
    title: "مزایای چت بات برای کسب‌وکارهای کوچک",
    description:
      "بررسی مزایای استفاده از چت بات برای کسب‌وکارهای کوچک و متوسط.",
    content: `
      <h2>مقدمه</h2>
      <p>کسب‌وکارهای کوچک بیشترین سود را از چت بات می‌برند.</p>
    `,
    image: "https://picsum.photos/800/400?random=29",
    date: "۱۴۰۲/۰۸/۰۱",
    readTime: "۴ دقیقه",
    category: "کسب‌وکار کوچک",
    author: "امید جلالی",
    authorImage: "https://picsum.photos/100/100?random=38",
    tags: ["کسب‌وکار کوچک", "SME", "مزایا"],
  },
  {
    id: 30,
    title: "چت بات و جمع‌آوری نظرات مشتریان",
    description:
      "نحوه استفاده از چت بات برای جمع‌آوری نظرات و بازخورد مشتریان.",
    content: `
      <h2>مقدمه</h2>
      <p>نظرات مشتریان گنجینه‌ای ارزشمند است.</p>
    `,
    image: "https://picsum.photos/800/400?random=30",
    date: "۱۴۰۲/۰۷/۲۸",
    readTime: "۵ دقیقه",
    category: "نظرسنجی",
    author: "سمیرا علیزاده",
    authorImage: "https://picsum.photos/100/100?random=39",
    tags: ["نظرسنجی", "بازخورد", "مشتری"],
  },
  {
    id: 31,
    title: "چت بات برای صنعت سلامت",
    description: "کاربرد چت بات در صنعت سلامت و خدمات پزشکی.",
    content: `
      <h2>مقدمه</h2>
      <p>سلامتی حوزه‌ای است که چت بات می‌تواند در آن معجزه کند.</p>
    `,
    image: "https://picsum.photos/800/400?random=31",
    date: "۱۴۰۲/۰۷/۲۵",
    readTime: "۶ دقیقه",
    category: "سلامت",
    author: "دکتر مریم احمدی",
    authorImage: "https://picsum.photos/100/100?random=40",
    tags: ["سلامت", "پزشکی", "خدمات"],
  },
  {
    id: 32,
    title: "بهینه‌سازی سرعت پاسخگویی چت بات",
    description:
      "راهکارهای فنی برای افزایش سرعت پاسخگویی چت بات و بهبود تجربه کاربر.",
    content: `
      <h2>مقدمه</h2>
      <p>سرعت پاسخگویی معیار مهمی در موفقیت چت بات است.</p>
    `,
    image: "https://picsum.photos/800/400?random=32",
    date: "۱۴۰۲/۰۷/۲۲",
    readTime: "۵ دقیقه",
    category: "بهینه‌سازی",
    author: "پویا محمودی",
    authorImage: "https://picsum.photos/100/100?random=41",
    tags: ["سرعت", "بهینه‌سازی", "فنی"],
  },
  {
    id: 33,
    title: "چت بات و مدیریت بحران",
    description: "نقش چت بات در مدیریت بحران و ارتباطات اضطراری با مشتریان.",
    content: `
      <h2>مقدمه</h2>
      <p>در زمان بحران، چت بات می‌تواند نجات‌بخش باشد.</p>
    `,
    image: "https://picsum.photos/800/400?random=33",
    date: "۱۴۰۲/۰۷/۲۰",
    readTime: "۴ دقیقه",
    category: "مدیریت بحران",
    author: "امیرحسین نجفی",
    authorImage: "https://picsum.photos/100/100?random=42",
    tags: ["بحران", "اضطراری", "مدیریت"],
  },
  {
    id: 34,
    title: "آینده چت بات‌های صوتی",
    description: "بررسی آینده چت بات‌های صوتی و نقش آن در زندگی روزمره.",
    content: `
      <h2>مقدمه</h2>
      <p>چت بات‌های صوتی آینده تعامل با فناوری هستند.</p>
    `,
    image: "https://picsum.photos/800/400?random=34",
    date: "۱۴۰۲/۰۷/۱۸",
    readTime: "۷ دقیقه",
    category: "آینده",
    author: "سپهر رضوی",
    authorImage: "https://picsum.photos/100/100?random=43",
    tags: ["صوتی", "آینده", "تعامل"],
  },
  {
    id: 35,
    title: "چت بات برای آموزش آنلاین",
    description:
      "کاربرد چت بات در پلتفرم‌های آموزش آنلاین و کمک به دانش‌آموزان.",
    content: `
      <h2>مقدمه</h2>
      <p>آموزش آنلاین با چت بات متحول شده است.</p>
    `,
    image: "https://picsum.photos/800/400?random=35",
    date: "۱۴۰۲/۰۷/۱۵",
    readTime: "۶ دقیقه",
    category: "آموزش",
    author: "محمد معتمدی",
    authorImage: "https://picsum.photos/100/100?random=44",
    tags: ["آموزش", "آنلاین", "دانش‌آموز"],
  },
  {
    id: 36,
    title: "معماری سیستم‌های چت بات",
    description: "بررسی معماری فنی سیستم‌های چت بات و مولفه‌های اصلی آن.",
    content: `
      <h2>مقدمه</h2>
      <p>درک معماری فنی برای توسعه بهتر ضروری است.</p>
    `,
    image: "https://picsum.photos/800/400?random=36",
    date: "۱۴۰۲/۰۷/۱۲",
    readTime: "۸ دقیقه",
    category: "فنی",
    author: "کامیار جواهری",
    authorImage: "https://picsum.photos/100/100?random=45",
    tags: ["معماری", "فنی", "سیستم"],
  },
  {
    id: 37,
    title: "چت بات و اینترنت اشیا (IoT)",
    description:
      "یکپارچه‌سازی چت بات با دستگاه‌های اینترنت اشیا برای خانه‌های هوشمند.",
    content: `
      <h2>مقدمه</h2>
      <p>اینترنت اشیا و چت بات ترکیبی قدرتمند هستند.</p>
    `,
    image: "https://picsum.photos/800/400?random=37",
    date: "۱۴۰۲/۰۷/۱۰",
    readTime: "۵ دقیقه",
    category: "اینترنت اشیا",
    author: "آرزو کریمی",
    authorImage: "https://picsum.photos/100/100?random=46",
    tags: ["IoT", "خانه هوشمند", "یکپارچه‌سازی"],
  },
  {
    id: 38,
    title: "چت بات برای صنعت خرده‌فروشی",
    description: "کاربرد چت بات در صنعت خرده‌فروشی و فروشگاه‌های زنجیره‌ای.",
    content: `
      <h2>مقدمه</h2>
      <p>خرده‌فروشی یکی از اصلی‌ترین حوزه‌های استفاده از چت بات است.</p>
    `,
    image: "https://picsum.photos/800/400?random=38",
    date: "۱۴۰۲/۰۷/۰۸",
    readTime: "۴ دقیقه",
    category: "خرده‌فروشی",
    author: "پردیس احمدی",
    authorImage: "https://picsum.photos/100/100?random=47",
    tags: ["خرده‌فروشی", "فروشگاه", "زنجیره‌ای"],
  },
  {
    id: 39,
    title: "مقیاس‌پذیری چت بات",
    description: "راهکارهای طراحی چت بات مقیاس‌پذیر برای رشد کسب‌وکار.",
    content: `
      <h2>مقدمه</h2>
      <p>مقیاس‌پذیری چالش اصلی چت بات‌ها است.</p>
    `,
    image: "https://picsum.photos/800/400?random=39",
    date: "۱۴۰۲/۰۷/۰۵",
    readTime: "۶ دقیقه",
    category: "فنی",
    author: "مهران قاسمی",
    authorImage: "https://picsum.photos/100/100?random=48",
    tags: ["مقیاس‌پذیری", "رشد", "طراحی"],
  },
  {
    id: 40,
    title: "چت بات و واقعیت افزوده",
    description: "ترکیب چت بات با فناوری واقعیت افزوده برای تجربه‌های تعاملی.",
    content: `
      <h2>مقدمه</h2>
      <p>واقعیت افزوده مرزهای چت بات را گسترش می‌دهد.</p>
    `,
    image: "https://picsum.photos/800/400?random=40",
    date: "۱۴۰۲/۰۷/۰۳",
    readTime: "۷ دقیقه",
    category: "فناوری",
    author: "نیلوفر محمدی",
    authorImage: "https://picsum.photos/100/100?random=49",
    tags: ["واقعیت افزوده", "AR", "تعامل"],
  },
  {
    id: 41,
    title: "چت بات برای خدمات دولتی",
    description: "کاربرد چت بات در ارائه خدمات الکترونیک دولتی به شهروندان.",
    content: `
      <h2>مقدمه</h2>
      <p>دولت‌ها از چت بات برای خدمات بهتر استفاده می‌کنند.</p>
    `,
    image: "https://picsum.photos/800/400?random=41",
    date: "۱۴۰۲/۰۷/۰۱",
    readTime: "۵ دقیقه",
    category: "دولتی",
    author: "حمیدرضا حسینی",
    authorImage: "https://picsum.photos/100/100?random=50",
    tags: ["دولتی", "خدمات", "شهروند"],
  },
  {
    id: 42,
    title: "تحلیل احساسات در چت بات",
    description: "نحوه تحلیل احساسات کاربران در مکالمات چت بات و پاسخ مناسب.",
    content: `
      <h2>مقدمه</h2>
      <p>تحلیل احساسات کلید تعامل طبیعی است.</p>
    `,
    image: "https://picsum.photos/800/400?random=42",
    date: "۱۴۰۲/۰۶/۲۸",
    readTime: "۶ دقیقه",
    category: "تحلیل",
    author: "الهام سلیمانی",
    authorImage: "https://picsum.photos/100/100?random=51",
    tags: ["تحلیل احساسات", "هوشمند", "پاسخ"],
  },
  {
    id: 43,
    title: "چت بات و بازی‌های رایانه‌ای",
    description:
      "کاربرد چت بات در صنعت بازی‌های رایانه‌ای برای راهنمایی بازیکنان.",
    content: `
      <h2>مقدمه</h2>
      <p>بازی‌ها با چت بات جذاب‌تر شده‌اند.</p>
    `,
    image: "https://picsum.photos/800/400?random=43",
    date: "۱۴۰۲/۰۶/۲۵",
    readTime: "۴ دقیقه",
    category: "بازی",
    author: "پوریا احمدی",
    authorImage: "https://picsum.photos/100/100?random=52",
    tags: ["بازی", "رایانه‌ای", "سرگرمی"],
  },
  {
    id: 44,
    title: "چت بات برای صنعت غذا",
    description: "کاربرد چت بات در رستوران‌ها و خدمات تحویل غذا.",
    content: `
      <h2>مقدمه</h2>
      <p>صنعت غذا از چت بات سود زیادی می‌برد.</p>
    `,
    image: "https://picsum.photos/800/400?random=44",
    date: "۱۴۰۲/۰۶/۲۲",
    readTime: "۵ دقیقه",
    category: "غذا",
    author: "سامان رضایی",
    authorImage: "https://picsum.photos/100/100?random=53",
    tags: ["غذا", "رستوران", "تحویل"],
  },
  {
    id: 45,
    title: "چت بات و بلاکچین",
    description: "ترکیب چت بات با فناوری بلاکچین برای امنیت بیشتر.",
    content: `
      <h2>مقدمه</h2>
      <p>بلاکچین امنیت چت بات را تضمین می‌کند.</p>
    `,
    image: "https://picsum.photos/800/400?random=45",
    date: "۱۴۰۲/۰۶/۲۰",
    readTime: "۷ دقیقه",
    category: "بلاکچین",
    author: "مبینا محمودی",
    authorImage: "https://picsum.photos/100/100?random=54",
    tags: ["بلاکچین", "امنیت", "فناوری"],
  },
  {
    id: 46,
    title: "چت بات برای صنعت مد",
    description: "کاربرد چت بات در صنعت مد و فشن برای مشاوره خرید.",
    content: `
      <h2>مقدمه</h2>
      <p>مد با چت بات شخصی‌تر شده است.</p>
    `,
    image: "https://picsum.photos/800/400?random=46",
    date: "۱۴۰۲/۰۶/۱۸",
    readTime: "۴ دقیقه",
    category: "مد",
    author: "نگار کریمی",
    authorImage: "https://picsum.photos/100/100?random=55",
    tags: ["مد", "فشن", "مشاوره"],
  },
  {
    id: 47,
    title: "چت بات و روانشناسی",
    description: "کاربرد چت بات در ارائه خدمات روانشناسی و مشاوره.",
    content: `
      <h2>مقدمه</h2>
      <p>چت بات می‌تواند در سلامت روان موثر باشد.</p>
    `,
    image: "https://picsum.photos/800/400?random=47",
    date: "۱۴۰۲/۰۶/۱۵",
    readTime: "۶ دقیقه",
    category: "روانشناسی",
    author: "دکتر سارا نجفی",
    authorImage: "https://picsum.photos/100/100?random=56",
    tags: ["روانشناسی", "مشاوره", "سلامت روان"],
  },
  {
    id: 48,
    title: "چت بات برای صنعت خودرو",
    description: "کاربرد چت بات در صنعت خودرو برای خدمات پس از فروش.",
    content: `
      <h2>مقدمه</h2>
      <p>صنعت خودرو از چت بات استفاده می‌کند.</p>
    `,
    image: "https://picsum.photos/800/400?random=48",
    date: "۱۴۰۲/۰۶/۱۲",
    readTime: "۵ دقیقه",
    category: "خودرو",
    author: "امیرمحمد حسینی",
    authorImage: "https://picsum.photos/100/100?random=57",
    tags: ["خودرو", "صنعت", "خدمات"],
  },
  {
    id: 49,
    title: "چت بات و محیط زیست",
    description: "نقش چت بات در آگاهی‌بخشی محیط زیستی و توسعه پایدار.",
    content: `
      <h2>مقدمه</h2>
      <p>چت بات می‌تواند در حفظ محیط زیست کمک کند.</p>
    `,
    image: "https://picsum.photos/800/400?random=49",
    date: "۱۴۰۲/۰۶/۱۰",
    readTime: "۴ دقیقه",
    category: "محیط زیست",
    author: "سبحان رضوی",
    authorImage: "https://picsum.photos/100/100?random=58",
    tags: ["محیط زیست", "پایداری", "آگاهی"],
  },
  {
    id: 50,
    title: "چت بات و متاورس",
    description: "نقش چت بات در دنیای متاورس و واقعیت مجازی.",
    content: `
      <h2>مقدمه</h2>
      <p>متاورس آینده چت بات را تعریف می‌کند.</p>
    `,
    image: "https://picsum.photos/800/400?random=50",
    date: "۱۴۰۲/۰۶/۰۸",
    readTime: "۷ دقیقه",
    category: "متاورس",
    author: "کیمیا جعفری",
    authorImage: "https://picsum.photos/100/100?random=59",
    tags: ["متاورس", "واقعیت مجازی", "آینده"],
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const category = searchParams.get("category");

  let filteredPosts = blogPosts;

  if (category && category !== "همه مقالات") {
    filteredPosts = blogPosts.filter((post) => post.category === category);
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  return NextResponse.json({
    posts: paginatedPosts,
    total: filteredPosts.length,
    page,
    totalPages: Math.ceil(filteredPosts.length / limit),
    hasMore: endIndex < filteredPosts.length,
  });
}
