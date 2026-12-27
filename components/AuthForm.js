"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import Img from "./Img";
import { btnPrimary, inputCls } from "./ui";
import { photo, img } from "@/data/images";

function Otp({ value, onChange }) {
  const refs = useRef([]);
  const digits = Array.from({ length: 5 }, (_, i) => value[i] || "");

  const set = (i, v) => {
    const d = v.replace(/\D/g, "").slice(-1);
    const next = digits.map((x, j) => (j === i ? d : x)).join("");
    onChange(next);
    if (d && i < 4) refs.current[i + 1]?.focus();
  };

  return (
    <div className="flex justify-center gap-2.5" dir="ltr">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={d}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`رقم ${i + 1}`}
          onChange={(e) => set(i, e.target.value)}
          onKeyDown={(e) =>
            e.key === "Backspace" && !d && i > 0 && refs.current[i - 1]?.focus()
          }
          onPaste={(e) => {
            const t = e.clipboardData
              .getData("text")
              .replace(/\D/g, "")
              .slice(0, 5);
            if (t) {
              e.preventDefault();
              onChange(t);
              refs.current[Math.min(t.length, 4)]?.focus();
            }
          }}
          className="size-14 rounded-2xl border border-line bg-white text-center text-2xl font-extrabold outline-none transition focus:border-signal focus:ring-4 focus:ring-signal/10"
        />
      ))}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}

export default function AuthForm({ mode }) {
  const router = useRouter();
  const isLogin = mode === "login";
  const [method, setMethod] = useState("otp");
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);

  const finish = () => {
    setBusy(true);
    setTimeout(() => router.push("/dashboard"), 700);
  };

  const submit = (e) => {
    e.preventDefault();
    if (isLogin && method === "password") return finish();
    if (step === 1) return setStep(2);
    finish();
  };

  const title = isLogin ? "ورود به حساب" : "ساخت حساب کاربری";

  return (
    <div className="grid min-h-[calc(100vh-108px)] lg:grid-cols-2">
      <div className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-100">
          <div className="mb-10 lg:hidden">
            <Logo />
          </div>
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="mb-6 flex items-center gap-1.5 text-sm text-mute hover:text-ink"
            >
              <ArrowRight className="size-4" /> ویرایش شماره
            </button>
          ) : null}
          <h1 className="text-3xl font-extrabold">
            {step === 2 ? "کد تایید را وارد کنید" : title}
          </h1>
          <p className="mt-2 text-[15px] text-mute">
            {step === 2 ? (
              <>
                کد پنج‌رقمی به{" "}
                <b dir="ltr" className="text-ink">
                  {phone || "۰۹۱۲۳۴۵۶۷۸۹"}
                </b>{" "}
                ارسال شد. (برای تست هر کدی بزنید)
              </>
            ) : isLogin ? (
              "شماره موبایل خود را وارد کنید."
            ) : (
              "با شماره موبایل ثبت‌نام کنید؛ کمتر از یک دقیقه."
            )}
          </p>

          {isLogin && step === 1 ? (
            <div
              className="mt-7 grid grid-cols-2 rounded-full bg-fog p-1 text-sm font-semibold"
              role="tablist"
            >
              {[
                ["otp", "کد پیامکی"],
                ["password", "رمز عبور"],
              ].map(([id, l]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={method === id}
                  onClick={() => setMethod(id)}
                  className={`rounded-full py-2.5 transition ${
                    method === id ? "bg-white shadow-sm" : "text-mute"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          ) : null}

          <form onSubmit={submit} className="mt-7 space-y-5">
            {step === 1 ? (
              <>
                {!isLogin ? (
                  <Field label="نام کاربری">
                    <input
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      placeholder="مثلا ali_rezaei"
                      dir="ltr"
                      className={`${inputCls} text-start`}
                    />
                  </Field>
                ) : null}
                <Field label="شماره موبایل">
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    inputMode="tel"
                    placeholder="09123456789"
                    dir="ltr"
                    className={`${inputCls} text-start`}
                  />
                </Field>
                {isLogin && method === "password" ? (
                  <Field label="رمز عبور">
                    <div className="relative">
                      <input
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        required
                        type={show ? "text" : "password"}
                        placeholder="••••••••"
                        dir="ltr"
                        className={`${inputCls} text-start`}
                      />
                      <button
                        type="button"
                        onClick={() => setShow((v) => !v)}
                        aria-label={show ? "پنهان کردن رمز" : "نمایش رمز"}
                        className="absolute inset-e-3 top-1/2 -translate-y-1/2 text-mute hover:text-ink"
                      >
                        {show ? (
                          <EyeOff className="size-5" />
                        ) : (
                          <Eye className="size-5" />
                        )}
                      </button>
                    </div>
                  </Field>
                ) : null}
              </>
            ) : (
              <>
                <Otp value={code} onChange={setCode} />
                {!isLogin ? (
                  <Field label="رمز عبور دلخواه">
                    <div className="relative">
                      <input
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        required
                        minLength={6}
                        type={show ? "text" : "password"}
                        placeholder="حداقل ۶ کاراکتر"
                        dir="ltr"
                        className={`${inputCls} text-start`}
                      />
                      <button
                        type="button"
                        onClick={() => setShow((v) => !v)}
                        aria-label={show ? "پنهان کردن رمز" : "نمایش رمز"}
                        className="absolute inset-e-3 top-1/2 -translate-y-1/2 text-mute hover:text-ink"
                      >
                        {show ? (
                          <EyeOff className="size-5" />
                        ) : (
                          <Eye className="size-5" />
                        )}
                      </button>
                    </div>
                  </Field>
                ) : null}
              </>
            )}
            <button
              type="submit"
              disabled={busy || (step === 2 && code.length < 5)}
              className={`${btnPrimary} h-13 w-full`}
            >
              {busy
                ? "لحظه‌ای صبر کنید…"
                : step === 1
                ? isLogin && method === "password"
                  ? "ورود"
                  : "دریافت کد تایید"
                : isLogin
                ? "ورود"
                : "ساخت حساب"}
            </button>
          </form>

          <p className="mt-8 text-center text-[15px] text-mute">
            {isLogin ? "حساب ندارید؟" : "قبلاً ثبت‌نام کرده‌اید؟"}{" "}
            <Link
              href={isLogin ? "/register" : "/login"}
              className="font-bold text-signal hover:text-signal-dark"
            >
              {isLogin ? "ثبت‌نام کنید" : "وارد شوید"}
            </Link>
          </p>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-night lg:block">
        <Img
          src={img(photo.power.charger, 1400)}
          alt=""
          className="absolute inset-0 size-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-linear-to-t from-night via-night/60 to-night/30" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Logo />
          <div>
            <p className="max-w-sm text-3xl font-extrabold leading-[1.6]">
              با حساب کاربری، سفارش‌هایت را لحظه‌به‌لحظه ببین.
            </p>
            <ul className="mt-6 space-y-2 text-[15px] text-white/70">
              <li>پیگیری سفارش و کد رهگیری</li>
              <li>ذخیره آدرس‌ها برای خرید سریع‌تر</li>
              <li>علاقه‌مندی‌ها و کدهای تخفیف اختصاصی</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
