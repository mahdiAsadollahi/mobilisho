"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from "react";
import { getProductById } from "@/data/products";
import { FREE_SHIPPING_FROM, SHIPPING_COST } from "@/lib/format";

const KEY = "mobilisho-demo-v1";
const COUPONS = { MOBILI10: 10, SALAM15: 15 };

const initial = {
  ready: false,
  cart: [],
  wishlist: [],
  coupon: null,
  drawer: false,
  toast: null,
};

const same = (a, b) => a.id === b.id && (a.color || "") === (b.color || "");

function reducer(state, action) {
  switch (action.type) {
    case "hydrate":
      return { ...state, ...action.data, ready: true };
    case "add": {
      const exists = state.cart.find((i) => same(i, action.item));
      const cart = exists
        ? state.cart.map((i) =>
            same(i, action.item)
              ? { ...i, qty: Math.min(i.qty + action.item.qty, 10) }
              : i
          )
        : [...state.cart, action.item];
      return { ...state, cart, drawer: true };
    }
    case "qty":
      return {
        ...state,
        cart: state.cart
          .map((i) => (same(i, action.item) ? { ...i, qty: action.qty } : i))
          .filter((i) => i.qty > 0),
      };
    case "remove":
      return {
        ...state,
        cart: state.cart.filter((i) => !same(i, action.item)),
      };
    case "clear":
      return { ...state, cart: [], coupon: null };
    case "wish":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((w) => w !== action.id)
          : [...state.wishlist, action.id],
      };
    case "coupon":
      return { ...state, coupon: action.code };
    case "drawer":
      return { ...state, drawer: action.open };
    case "toast":
      return { ...state, toast: action.toast };
    default:
      return state;
  }
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const timer = useRef();

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
      dispatch({
        type: "hydrate",
        data: {
          cart: saved.cart || [],
          wishlist: saved.wishlist || [],
          coupon: saved.coupon || null,
        },
      });
    } catch {
      dispatch({ type: "hydrate", data: {} });
    }
  }, []);

  useEffect(() => {
    if (!state.ready) return;
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          cart: state.cart,
          wishlist: state.wishlist,
          coupon: state.coupon,
        })
      );
    } catch {}
  }, [state.ready, state.cart, state.wishlist, state.coupon]);

  const notify = useCallback((message) => {
    clearTimeout(timer.current);
    dispatch({ type: "toast", toast: { message, key: Date.now() } });
    timer.current = setTimeout(
      () => dispatch({ type: "toast", toast: null }),
      2600
    );
  }, []);

  const value = useMemo(() => {
    const lines = state.cart
      .map((i) => ({ ...i, product: getProductById(i.id) }))
      .filter((l) => l.product);
    const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
    const saved = lines.reduce(
      (s, l) =>
        s +
        Math.max(0, (l.product.oldPrice || l.product.price) - l.product.price) *
          l.qty,
      0
    );
    const percent = state.coupon ? COUPONS[state.coupon] || 0 : 0;
    const couponOff = Math.round((subtotal * percent) / 100);
    const shipping =
      subtotal - couponOff >= FREE_SHIPPING_FROM || subtotal === 0
        ? 0
        : SHIPPING_COST;
    return {
      ready: state.ready,
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal,
      saved,
      percent,
      couponOff,
      shipping,
      total: subtotal - couponOff + shipping,
      coupon: state.coupon,
      wishlist: state.wishlist,
      drawer: state.drawer,
      toast: state.toast,
      add: (product, { qty = 1, color } = {}) => {
        dispatch({
          type: "add",
          item: {
            id: product.id,
            qty,
            color: color || product.colors?.[0]?.name || "",
          },
        });
      },
      setQty: (item, qty) =>
        dispatch({ type: "qty", item, qty: Math.min(qty, 10) }),
      remove: (item) => dispatch({ type: "remove", item }),
      clear: () => dispatch({ type: "clear" }),
      toggleWish: (id) => {
        const had = state.wishlist.includes(id);
        dispatch({ type: "wish", id });
        notify(had ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد");
      },
      applyCoupon: (code) => {
        const clean = code.trim().toUpperCase();
        if (COUPONS[clean]) {
          dispatch({ type: "coupon", code: clean });
          notify(
            `کد تخفیف ${COUPONS[clean].toLocaleString("fa-IR")}٪ اعمال شد`
          );
          return true;
        }
        return false;
      },
      removeCoupon: () => dispatch({ type: "coupon", code: null }),
      openDrawer: () => dispatch({ type: "drawer", open: true }),
      closeDrawer: () => dispatch({ type: "drawer", open: false }),
      notify,
    };
  }, [state, notify]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
};
