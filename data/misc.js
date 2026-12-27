import { products } from "./products";

export const faqs = [
  {
    group: "سفارش و پرداخت",
    items: [
      {
        q: "چطور سفارش بدهم؟",
        a: "محصول را به سبد اضافه کنید، آدرس و روش ارسال را انتخاب کنید و پرداخت را انجام دهید. بعد از ثبت، پیامک تایید برایتان ارسال می‌شود.",
      },
      {
        q: "پرداخت در محل دارید؟",
        a: "برای تهران و کرج پرداخت در محل فعال است. در سایر شهرها پرداخت آنلاین انجام می‌شود.",
      },
      {
        q: "کد تخفیف را کجا وارد کنم؟",
        a: "در صفحه سبد خرید، کادر کد تخفیف زیر خلاصه سفارش است. برای تست می‌توانید MOBILI10 را وارد کنید.",
      },
    ],
  },
  {
    group: "ارسال",
    items: [
      {
        q: "ارسال چقدر زمان می‌برد؟",
        a: "سفارش‌های ثبت‌شده تا ساعت ۱۴ در تهران همان روز با پیک ارسال می‌شود. سایر شهرها بین ۲ تا ۴ روز کاری.",
      },
      {
        q: "هزینه ارسال چقدر است؟",
        a: "ارسال برای سفارش‌های بالای ۱,۵۰۰,۰۰۰ تومان رایگان است. زیر این مبلغ ۶۵,۰۰۰ تومان محاسبه می‌شود.",
      },
    ],
  },
  {
    group: "گارانتی و بازگشت",
    items: [
      {
        q: "کالاها اصل هستند؟",
        a: "همه محصولات از نمایندگی رسمی یا واردکننده معتبر تهیه می‌شوند و کد اصالت دارند.",
      },
      {
        q: "اگر کالا مشکل داشت چه کنم؟",
        a: "تا ۷ روز بعد از دریافت می‌توانید کالا را بدون دلیل مرجوع کنید، به شرط سالم بودن بسته‌بندی. برای خرابی فنی گارانتی فعال است.",
      },
    ],
  },
];

export const reviewsSample = [
  {
    name: "سینا ک.",
    date: "۱۴۰۵/۰۹/۲۰",
    rating: 5,
    text: "کیفیت ساخت عالی بود و دقیقاً مثل عکس‌ها. بسته‌بندی هم تمیز و محکم رسید.",
    verified: true,
  },
  {
    name: "مینا ر.",
    date: "۱۴۰۵/۰۹/۱۴",
    rating: 4,
    text: "برای قیمتش خیلی خوبه. فقط کاش رنگ‌های بیشتری داشت.",
    verified: true,
  },
  {
    name: "امیرحسین ت.",
    date: "۱۴۰۵/۰۹/۰۲",
    rating: 5,
    text: "از دوستم توصیه شد و پشیمون نشدم. ارسال همون روز انجام شد.",
    verified: false,
  },
];

export const testimonials = [
  {
    name: "نگار صادقی",
    role: "طراح گرافیک",
    text: "شارژر و کابلی که گرفتم از اون چیزایی بود که توی بازار معمولاً تقلبیشو می‌دن. اینجا کد اصالت رو چک کردم و درست بود.",
  },
  {
    name: "پیمان حسینی",
    role: "برنامه‌نویس",
    text: "پاوربانک ۶۵ واتی لپ‌تاپ منو هم شارژ می‌کنه. سفارش صبح دادم، عصر دستم بود.",
  },
  {
    name: "الهام مرادی",
    role: "دانشجو",
    text: "پشتیبانی بدون هیچ بحثی بند ساعتی که اندازه‌ش نبود رو عوض کرد.",
  },
];

export const user = {
  name: "علی رضایی",
  phone: "۰۹۱۲۳۴۵۶۷۸۹",
  username: "ali.rezaei",
  email: "ali@example.com",
  joined: "۱۴۰۴/۰۳/۱۰",
};

export const addresses = [
  {
    id: 1,
    title: "خانه",
    fullName: "علی رضایی",
    phone: "۰۹۱۲۳۴۵۶۷۸۹",
    province: "تهران",
    city: "تهران",
    address: "خیابان ولیعصر، بالاتر از میدان ونک، کوچه نگین، پلاک ۱۲، واحد ۴",
    postalCode: "۱۹۹۱۸۳۴۵۶۷",
    isDefault: true,
  },
  {
    id: 2,
    title: "محل کار",
    fullName: "علی رضایی",
    phone: "۰۹۱۲۳۴۵۶۷۸۹",
    province: "تهران",
    city: "تهران",
    address: "سعادت‌آباد، بلوار فرحزادی، برج آسمان، طبقه ۷",
    postalCode: "۱۹۹۸۷۶۵۴۳۲",
    isDefault: false,
  },
];

const pick = (...ids) =>
  ids.map(([id, qty]) => ({ product: products.find((p) => p.id === id), qty }));

export const orders = [
  {
    id: "MB-240912",
    date: "۱۴۰۵/۰۹/۲۴",
    status: "shipped",
    items: pick([5, 1], [6, 2]),
    shipping: 0,
    discount: 0,
    tracking: "۲۴۰۰۱۲۳۴۵۶۷۸۹۰۱۲",
    payment: "پرداخت آنلاین",
    addressId: 1,
  },
  {
    id: "MB-240877",
    date: "۱۴۰۵/۰۹/۱۱",
    status: "delivered",
    items: pick([13, 1]),
    shipping: 0,
    discount: 0,
    tracking: "۲۳۰۰۴۵۶۷۸۹۰۱۲۳۴۵",
    payment: "پرداخت آنلاین",
    addressId: 1,
  },
  {
    id: "MB-240811",
    date: "۱۴۰۵/۰۸/۲۹",
    status: "processing",
    items: pick([1, 1], [22, 1]),
    shipping: 65000,
    discount: 0,
    tracking: null,
    payment: "پرداخت در محل",
    addressId: 2,
  },
  {
    id: "MB-240702",
    date: "۱۴۰۵/۰۸/۰۳",
    status: "cancelled",
    items: pick([9, 1]),
    shipping: 0,
    discount: 0,
    tracking: null,
    payment: "پرداخت آنلاین",
    addressId: 1,
  },
];

export const orderStatus = {
  processing: { label: "در حال آماده‌سازی", tone: "bg-amber-50 text-amber-700" },
  shipped: { label: "ارسال شده", tone: "bg-signal-soft text-signal-dark" },
  delivered: { label: "تحویل شد", tone: "bg-emerald-50 text-emerald-700" },
  cancelled: { label: "لغو شده", tone: "bg-red-50 text-red-600" },
};

export const tickets = [
  {
    id: "T-1042",
    subject: "تاخیر در ارسال سفارش",
    category: "ارسال",
    status: "answered",
    date: "۱۴۰۵/۰۹/۲۲",
    messages: [
      { from: "user", text: "سلام، سفارش من دو روزه که در حال آماده‌سازی است. ممکنه پیگیری کنید؟", time: "۱۰:۱۲" },
      { from: "support", text: "سلام علی عزیز؛ سفارش شما امروز تحویل پست شد و کد رهگیری در پنل ثبت شده است.", time: "۱۱:۴۰" },
    ],
  },
  {
    id: "T-1031",
    subject: "سازگاری قاب با گلکسی S24",
    category: "قبل از خرید",
    status: "closed",
    date: "۱۴۰۵/۰۹/۰۳",
    messages: [
      { from: "user", text: "این قاب با S24 معمولی هم سازگار است یا فقط اولترا؟", time: "۰۹:۰۵" },
      { from: "support", text: "این مدل فقط برای اولترا است؛ برای S24 معمولی قاب مات هیبریدی را پیشنهاد می‌کنیم.", time: "۰۹:۳۰" },
    ],
  },
  {
    id: "T-1018",
    subject: "درخواست فاکتور رسمی",
    category: "مالی",
    status: "open",
    date: "۱۴۰۵/۰۸/۲۶",
    messages: [
      { from: "user", text: "برای سفارش اخیر فاکتور رسمی با شناسه ملی شرکت نیاز دارم.", time: "۱۶:۲۰" },
    ],
  },
];

export const ticketStatus = {
  open: { label: "باز", tone: "bg-amber-50 text-amber-700" },
  answered: { label: "پاسخ داده شد", tone: "bg-signal-soft text-signal-dark" },
  closed: { label: "بسته", tone: "bg-fog text-mute" },
};

export const provinces = ["تهران", "البرز", "اصفهان", "خراسان رضوی", "فارس", "آذربایجان شرقی", "گیلان", "مازندران", "خوزستان", "کرمان"];

export const navLinks = [
  { href: "/shop", label: "فروشگاه" },
  { href: "/special-offers", label: "پیشنهاد ویژه" },
  { href: "/blog", label: "مجله" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact-us", label: "تماس با ما" },
];
