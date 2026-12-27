export const fa = (value) => Number(value).toLocaleString("fa-IR");

export const percentOff = (price, oldPrice) =>
  oldPrice && oldPrice > price
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : 0;

export const FREE_SHIPPING_FROM = 1500000;
export const SHIPPING_COST = 65000;
