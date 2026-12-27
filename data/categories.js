import { photo, img } from "./images";

export const categories = [
  {
    slug: "cases",
    name: "قاب و کاور",
    short: "قاب",
    blurb: "ضدضربه، مگ‌سیف و چرمی برای مدل‌های پرفروش",
    image: img(photo.phone.fourCases, 1200),
    children: ["قاب سیلیکونی", "قاب شفاف", "کیف چرمی", "قاب مگ‌سیف"],
  },
  {
    slug: "chargers",
    name: "شارژر و کابل",
    short: "شارژر",
    blurb: "شارژ سریع GaN، کابل بافته و شارژر بی‌سیم",
    image: img(photo.power.charger, 1000),
    children: ["شارژر دیواری", "کابل تایپ‌سی", "شارژر بی‌سیم", "شارژر فندکی"],
  },
  {
    slug: "powerbanks",
    name: "پاوربانک",
    short: "پاوربانک",
    blurb: "از جیبی تا لپ‌تاپی، با شارژ سریع ۶۵ وات",
    image: img(photo.power.whiteBank, 1000),
    children: ["جیبی", "مگنتی", "۲۰۰۰۰ به بالا"],
  },
  {
    slug: "audio",
    name: "هندزفری و هدفون",
    short: "صوتی",
    blurb: "ایرباد، هدفون روگوش و هندزفری سیمی",
    image: img(photo.audio.pods, 1000),
    children: ["ایرباد بی‌سیم", "هدفون روگوش", "هندزفری سیمی"],
  },
  {
    slug: "watches",
    name: "ساعت هوشمند و بند",
    short: "ساعت",
    blurb: "ساعت هوشمند و بندهای سیلیکونی و فلزی",
    image: img(photo.watch.gray, 1000),
    children: ["ساعت هوشمند", "بند سیلیکونی", "بند فلزی"],
  },
  {
    slug: "protectors",
    name: "محافظ صفحه",
    short: "گلس",
    blurb: "گلس نانو، حریم خصوصی و محافظ لنز",
    image: img(photo.phone.android, 1000),
    children: ["گلس شفاف", "گلس حریم خصوصی", "محافظ لنز"],
  },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
