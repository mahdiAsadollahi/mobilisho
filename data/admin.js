import { products } from "@/data/products";

const P = (id) => products.find((p) => p.id === id);
const line = (id, qty, color = "") => {
  const p = P(id);
  return { productId: id, name: p.name, image: p.images[0], color, price: p.price, qty, total: p.price * qty };
};

export const adminUsers = [
  ["علی رضایی", "09123456789", "ali@example.com", "user", false, 4, 21850000, "۱۴۰۴/۰۳/۱۰"],
  ["سارا احمدی", "09351234567", "sara@example.com", "user", false, 7, 38200000, "۱۴۰۴/۰۴/۲۲"],
  ["محمد کریمی", "09121112233", "", "user", false, 1, 890000, "۱۴۰۵/۰۸/۰۱"],
  ["نگار صادقی", "09191234455", "negar@example.com", "user", false, 3, 5240000, "۱۴۰۴/۱۱/۰۵"],
  ["پیمان حسینی", "09366667788", "payman@example.com", "user", false, 9, 61400000, "۱۴۰۳/۱۲/۱۸"],
  ["الهام مرادی", "09128889900", "", "user", false, 2, 1450000, "۱۴۰۵/۰۲/۱۴"],
  ["رضا نوری", "09101234321", "reza@example.com", "user", true, 0, 0, "۱۴۰۵/۰۶/۳۰"],
  ["مریم قاسمی", "09357771122", "maryam@example.com", "user", false, 5, 12900000, "۱۴۰۴/۰۹/۰۹"],
  ["امیرحسین تقوی", "09124445566", "", "user", false, 1, 420000, "۱۴۰۵/۰۹/۱۰"],
  ["مدیر سیستم", "09120000000", "admin@mobilisho.ir", "admin", false, 0, 0, "۱۴۰۳/۰۱/۰۱"],
  ["هانیه فرجی", "09391230099", "haniyeh@example.com", "user", false, 6, 27300000, "۱۴۰۴/۰۵/۱۶"],
  ["کیان بهرامی", "09112223344", "", "user", false, 2, 2110000, "۱۴۰۵/۰۷/۲۵"],
].map(([name, phone, email, role, banned, orders, spent, joined], i) => ({
  id: i + 1,
  name,
  phone,
  email,
  role,
  banned,
  orders,
  spent,
  joined,
}));

const addr = (u) => ({
  name: adminUsers[u].name,
  phone: adminUsers[u].phone,
  province: "تهران",
  city: "تهران",
  address: "خیابان ولیعصر، کوچه نگین، پلاک ۱۲، واحد ۴",
  postalCode: "1991834567",
});

const mk = (n, u, status, pay, method, items, ship, discount, date, tracking) => {
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  return {
    id: n,
    number: `MB-${240900 + n}`,
    userId: adminUsers[u].id,
    customer: adminUsers[u].name,
    phone: adminUsers[u].phone,
    status,
    paymentStatus: pay,
    paymentMethod: method,
    items,
    subtotal,
    shipping: ship,
    discount,
    total: subtotal + ship - discount,
    address: addr(u),
    tracking: tracking || "",
    date,
    note: n % 4 === 0 ? "لطفا قبل از ارسال تماس بگیرید." : "",
  };
};

export const adminOrders = [
  mk(12, 0, "shipped", "paid", "online", [line(5, 1, "مشکی"), line(6, 2, "آبی")], 0, 0, "۱۴۰۵/۰۹/۲۴", "240012345678901"),
  mk(11, 1, "processing", "paid", "online", [line(14, 1, "سفید")], 0, 0, "۱۴۰۵/۰۹/۲۴"),
  mk(10, 2, "pending_payment", "pending", "online", [line(1, 1, "مشکی")], 65000, 0, "۱۴۰۵/۰۹/۲۳"),
  mk(9, 3, "delivered", "paid", "online", [line(10, 1, "سفید"), line(23, 1)], 0, 120000, "۱۴۰۵/۰۹/۲۱", "240045678901234"),
  mk(8, 4, "processing", "pending", "cod", [line(19, 1, "خاکستری"), line(20, 2, "مشکی")], 0, 0, "۱۴۰۵/۰۹/۲۰"),
  mk(7, 5, "delivered", "paid", "online", [line(18, 2)], 65000, 0, "۱۴۰۵/۰۹/۱۸", "240098765432101"),
  mk(6, 7, "cancelled", "refunded", "online", [line(9, 1)], 65000, 0, "۱۴۰۵/۰۹/۱۷"),
  mk(5, 10, "shipped", "paid", "online", [line(16, 1, "مشکی"), line(13, 1)], 0, 300000, "۱۴۰۵/۰۹/۱۶", "240011122233344"),
  mk(4, 1, "delivered", "paid", "card_to_card", [line(15, 1, "سفید")], 0, 0, "۱۴۰۵/۰۹/۱۴", "240055566677788"),
  mk(3, 4, "delivered", "paid", "online", [line(8, 1), line(5, 1, "سفید")], 0, 0, "۱۴۰۵/۰۹/۱۰", "240033344455566"),
  mk(2, 8, "processing", "pending", "cod", [line(2, 1)], 65000, 0, "۱۴۰۵/۰۹/۰۹"),
  mk(1, 0, "cancelled", "refunded", "online", [line(22, 1, "مشکی")], 0, 0, "۱۴۰۵/۰۹/۰۷"),
];

export const orderStatusMeta = {
  pending_payment: { label: "در انتظار پرداخت", tone: "gray" },
  processing: { label: "در حال آماده‌سازی", tone: "amber" },
  shipped: { label: "ارسال شده", tone: "blue" },
  delivered: { label: "تحویل شده", tone: "green" },
  cancelled: { label: "لغو شده", tone: "red" },
};

export const paymentStatusMeta = {
  pending: { label: "پرداخت‌نشده", tone: "amber" },
  paid: { label: "پرداخت‌شده", tone: "green" },
  failed: { label: "ناموفق", tone: "red" },
  refunded: { label: "برگشت داده شد", tone: "gray" },
};

export const paymentMethodLabel = { online: "پرداخت آنلاین", cod: "پرداخت در محل", card_to_card: "کارت به کارت" };

export const salesSeries = Array.from({ length: 30 }, (_, i) => {
  const base = 14000000 + Math.sin(i / 2.2) * 5200000 + (i % 7 === 5 ? 6500000 : 0) + i * 160000;
  const d = 30 - i;
  const day = 8 + i;
  const label = day <= 30 ? `${day.toLocaleString("fa-IR")} آذر` : `${(day - 30).toLocaleString("fa-IR")} دی`;
  return { label, value: Math.round(base / 10000) * 10000, day: d };
});

export const adminReviews = [
  [5, 0, 5, "کیفیت ساخت عالیه و واقعاً سه تا دستگاه رو همزمان شارژ می‌کنه. پیشنهاد می‌کنم.", true, "pending", "۱۴۰۵/۰۹/۲۴"],
  [1, 1, 4, "قاب خوبیه ولی رنگ کرمش توی عکس روشن‌تر بود.", true, "pending", "۱۴۰۵/۰۹/۲۳"],
  [10, 4, 5, "لپ‌تاپ و گوشی رو هم‌زمان شارژ کرد. ارزش خرید داره.", true, "approved", "۱۴۰۵/۰۹/۲۲"],
  [14, 3, 5, "نویزگیرش واقعاً کار می‌کنه.", true, "approved", "۱۴۰۵/۰۹/۲۰"],
  [18, 5, 2, "بعد از دو هفته یک طرفش صدا نداد.", false, "pending", "۱۴۰۵/۰۹/۱۹"],
  [23, 2, 1, "فروشگاه فلان رو هم ببینید، ارزان‌تره! لینک: ...", false, "rejected", "۱۴۰۵/۰۹/۱۸"],
  [16, 10, 4, "صدا عالیه ولی کمی سنگینه.", true, "approved", "۱۴۰۵/۰۹/۱۵"],
  [20, 7, 3, "بند خوبیه ولی سایز ۴۱ کمی گشاده.", true, "pending", "۱۴۰۵/۰۹/۱۴"],
].map(([productId, userIdx, rating, text, verified, status, date], i) => ({
  id: i + 1,
  productId,
  product: P(productId).name,
  image: P(productId).images[0],
  user: adminUsers[userIdx].name,
  rating,
  text,
  verified,
  status,
  date,
}));

export const adminTickets = [
  {
    id: 1,
    number: "T-1042",
    user: "علی رضایی",
    subject: "تاخیر در ارسال سفارش",
    category: "ارسال",
    status: "open",
    date: "۱۴۰۵/۰۹/۲۴",
    messages: [
      { from: "user", text: "سلام، سفارش من دو روزه که در حال آماده‌سازی است. ممکنه پیگیری کنید؟", time: "۱۰:۱۲" },
    ],
  },
  {
    id: 2,
    number: "T-1041",
    user: "سارا احمدی",
    subject: "سازگاری قاب با گلکسی S24",
    category: "قبل از خرید",
    status: "answered",
    date: "۱۴۰۵/۰۹/۲۲",
    messages: [
      { from: "user", text: "این قاب با S24 معمولی هم سازگار است؟", time: "۰۹:۰۵" },
      { from: "support", text: "این مدل فقط برای اولترا است؛ قاب مات هیبریدی را پیشنهاد می‌کنیم.", time: "۰۹:۳۰" },
    ],
  },
  {
    id: 3,
    number: "T-1038",
    user: "پیمان حسینی",
    subject: "درخواست فاکتور رسمی",
    category: "مالی",
    status: "open",
    date: "۱۴۰۵/۰۹/۲۰",
    messages: [{ from: "user", text: "برای سفارش اخیر فاکتور رسمی با شناسه ملی شرکت نیاز دارم.", time: "۱۶:۲۰" }],
  },
  {
    id: 4,
    number: "T-1031",
    user: "الهام مرادی",
    subject: "مرجوعی بند ساعت",
    category: "مرجوعی و گارانتی",
    status: "closed",
    date: "۱۴۰۵/۰۹/۱۱",
    messages: [
      { from: "user", text: "بند ساعتی که گرفتم اندازه مچم نیست.", time: "۱۱:۰۰" },
      { from: "support", text: "پیک فردا برای تعویض مراجعه می‌کند.", time: "۱۱:۲۰" },
      { from: "user", text: "ممنون، تعویض شد.", time: "۱۸:۴۵" },
    ],
  },
];

export const ticketStatusMeta = {
  open: { label: "باز", tone: "amber" },
  answered: { label: "پاسخ داده شد", tone: "blue" },
  closed: { label: "بسته", tone: "gray" },
};

export const adminCoupons = [
  ["MOBILI10", "percent", 10, 500000, 0, 200, 143, true, "۱۴۰۵/۱۲/۲۹"],
  ["SALAM15", "percent", 15, 1000000, 800000, 100, 38, true, "۱۴۰۵/۱۰/۳۰"],
  ["FREESHIP", "fixed", 65000, 300000, 0, 500, 412, true, "۱۴۰۵/۰۹/۳۰"],
  ["YALDA", "percent", 20, 2000000, 1500000, 50, 50, false, "۱۴۰۵/۰۹/۳۰"],
  ["NEWUSER", "fixed", 100000, 400000, 0, 1000, 87, true, "۱۴۰۶/۰۳/۳۱"],
].map(([code, type, value, minOrder, maxDiscount, limit, used, active, expires], i) => ({
  id: i + 1,
  code,
  type,
  value,
  minOrder,
  maxDiscount,
  limit,
  used,
  active,
  expires,
}));

export const adminBundles = [
  { id: 1, title: "پک شروع آیفون", subtitle: "قاب، گلس و شارژر مناسب هر روز", discount: 8, active: true, items: [1, 23, 5] },
  { id: 2, title: "پک مسافرتی", subtitle: "شارژ لپ‌تاپ و گوشی در یک کیف", discount: 10, active: true, items: [10, 6, 15] },
  { id: 3, title: "پک ورزشی", subtitle: "ساعت هوشمند، بند اضافه و ایرباد", discount: 7, active: false, items: [22, 20, 15] },
];

export const adminMessages = [
  ["حامد زارعی", "09123334455", "پیگیری سفارش", "سلام، سفارش MB-240907 هنوز ارسال نشده. لطفا بررسی کنید.", "new", "۱۴۰۵/۰۹/۲۴ ۱۱:۰۵"],
  ["شیما اکبری", "09351112233", "سوال درباره محصول", "پاوربانک ۲۰۰۰۰ برای پرواز مجوز لازم دارد؟", "new", "۱۴۰۵/۰۹/۲۴ ۰۹:۴۰"],
  ["کامران یزدانی", "09192223344", "همکاری تجاری", "نماینده فروش لوازم جانبی در شیراز هستم و علاقه‌مند به همکاری‌ام.", "read", "۱۴۰۵/۰۹/۲۲ ۱۵:۲۰"],
  ["نسرین رحیمی", "09127776655", "گارانتی و مرجوعی", "شارژر ۶۵ وات بعد از یک ماه داغ می‌کند.", "replied", "۱۴۰۵/۰۹/۲۱ ۱۳:۱۰"],
  ["بهنام شاکری", "09361239988", "سوال درباره محصول", "بند میلانی برای اپل‌واچ ۴۵ هم موجود می‌شود؟", "read", "۱۴۰۵/۰۹/۲۰ ۱۷:۵۵"],
].map(([name, phone, subject, message, status, date], i) => ({ id: i + 1, name, phone, subject, message, status, date }));

export const adminSubscribers = [
  "ali.rezaei@gmail.com",
  "sara.ahmadi@example.com",
  "negar@example.com",
  "payman.h@example.com",
  "maryam.q@example.com",
  "reza.n@example.com",
  "kian@example.com",
  "haniyeh.f@example.com",
].map((email, i) => ({ id: i + 1, email, date: `۱۴۰۵/۰۹/${String(24 - i).padStart(2, "0")}` }));

export const adminFaqGroups = [
  {
    id: 1,
    title: "سفارش و پرداخت",
    items: [
      { id: 11, q: "چطور سفارش بدهم؟", a: "محصول را به سبد اضافه کنید، آدرس و روش ارسال را انتخاب کنید و پرداخت را انجام دهید." },
      { id: 12, q: "پرداخت در محل دارید؟", a: "برای تهران و کرج پرداخت در محل فعال است." },
    ],
  },
  {
    id: 2,
    title: "ارسال",
    items: [
      { id: 21, q: "ارسال چقدر زمان می‌برد؟", a: "تهران همان روز با پیک، سایر شهرها ۲ تا ۴ روز کاری." },
      { id: 22, q: "هزینه ارسال چقدر است؟", a: "بالای ۱٬۵۰۰٬۰۰۰ تومان رایگان است." },
    ],
  },
  {
    id: 3,
    title: "گارانتی و بازگشت",
    items: [{ id: 31, q: "کالاها اصل هستند؟", a: "همه محصولات از نمایندگی رسمی تهیه می‌شوند." }],
  },
];

export const adminTestimonials = [
  { id: 1, name: "نگار صادقی", role: "طراح گرافیک", text: "شارژر و کابلی که گرفتم اصل بود و کد اصالتش قابل استعلام.", active: true },
  { id: 2, name: "پیمان حسینی", role: "برنامه‌نویس", text: "پاوربانک ۶۵ واتی لپ‌تاپ منو هم شارژ می‌کنه. همون روز دستم بود.", active: true },
  { id: 3, name: "الهام مرادی", role: "دانشجو", text: "پشتیبانی بدون هیچ بحثی بند ساعتی که اندازه‌ام نبود رو عوض کرد.", active: false },
];

export const adminPages = [
  { id: "terms", title: "قوانین و مقررات", intro: "استفاده از موبایلی شو به معنی پذیرش موارد زیر است.", body: "ثبت سفارش: سفارش زمانی نهایی می‌شود که پرداخت تایید شده باشد.\n\nقیمت و موجودی: قیمت‌ها به تومان و با احتساب مالیات است." },
  { id: "privacy", title: "حریم خصوصی", intro: "اطلاعات شما فقط برای انجام سفارش و بهبود خدمات استفاده می‌شود.", body: "اطلاعاتی که جمع می‌کنیم: نام، موبایل، آدرس تحویل و سابقه سفارش‌ها." },
  { id: "returns", title: "رویه بازگشت کالا", intro: "تا ۷ روز بعد از تحویل می‌توانید کالا را مرجوع کنید.", body: "شرایط مرجوعی: کالا باید استفاده نشده و در بسته‌بندی اصلی باشد." },
];

export const adminShipping = [
  { id: 1, code: "standard", title: "ارسال عادی", desc: "تحویل ۲ تا ۴ روز کاری", cost: 65000, freeOver: 1500000, cities: "همه شهرها", active: true },
  { id: 2, code: "express", title: "پیک سریع تهران", desc: "همان روز، تا ساعت ۲۲", cost: 90000, freeOver: 0, cities: "تهران", active: true },
];

export const adminCategories = [
  { id: 1, slug: "cases", name: "قاب و کاور", active: true, children: ["قاب سیلیکونی", "قاب شفاف", "کیف چرمی", "قاب مگ‌سیف"] },
  { id: 2, slug: "chargers", name: "شارژر و کابل", active: true, children: ["شارژر دیواری", "کابل تایپ‌سی", "شارژر بی‌سیم", "شارژر فندکی"] },
  { id: 3, slug: "powerbanks", name: "پاوربانک", active: true, children: ["جیبی", "مگنتی", "۲۰۰۰۰ به بالا"] },
  { id: 4, slug: "audio", name: "هندزفری و هدفون", active: true, children: ["ایرباد بی‌سیم", "هدفون روگوش", "هندزفری سیمی"] },
  { id: 5, slug: "watches", name: "ساعت هوشمند و بند", active: true, children: ["ساعت هوشمند", "بند سیلیکونی", "بند فلزی"] },
  { id: 6, slug: "protectors", name: "محافظ صفحه", active: false, children: ["گلس شفاف", "گلس حریم خصوصی", "محافظ لنز"] },
];

export const adminNotifications = [
  { id: 1, text: "سفارش جدید MB-240912 ثبت شد", time: "۵ دقیقه پیش", tone: "blue" },
  { id: 2, text: "موجودی «پاوربانک ۳۰۰۰۰ میلی‌آمپر» کم است", time: "۱ ساعت پیش", tone: "amber" },
  { id: 3, text: "۳ نظر جدید منتظر تایید است", time: "۳ ساعت پیش", tone: "gray" },
  { id: 4, text: "تیکت T-1042 پاسخ داده نشده", time: "دیروز", tone: "red" },
];
