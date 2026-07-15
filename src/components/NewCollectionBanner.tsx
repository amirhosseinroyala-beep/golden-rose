"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const INITIAL_SECONDS = 18 * 3600 + 15 * 60 + 20;

function toPersianDigits(n: number) {
  return String(n)
    .padStart(2, "0")
    .split("")
    .map((d) => PERSIAN_DIGITS[Number(d)])
    .join("");
}

function useCountdown(totalSeconds: number) {
  const [remaining, setRemaining] = useState(totalSeconds);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((s) => (s > 0 ? s - 1 : totalSeconds));
    }, 1000);
    return () => window.clearInterval(id);
  }, [totalSeconds]);

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;
  return { hours, minutes, seconds };
}

export default function NewCollectionBanner() {
  const { hours, minutes, seconds } = useCountdown(INITIAL_SECONDS);

  const countdown = [
    { value: toPersianDigits(seconds), label: "ثانیه" },
    { value: toPersianDigits(minutes), label: "دقیقه" },
    { value: toPersianDigits(hours), label: "ساعت" },
  ];

  return (
    <section className="mx-auto max-w-[1240px] px-4 py-8">
      <div className="relative aspect-[1240/431] w-full overflow-hidden bg-surface-alt">
        <Image
          src="/assets/new-collection-bg.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 1240px, 100vw"
          className="object-cover"
          aria-hidden
        />

        <div className="absolute left-[5.9%] top-1/2 flex w-[43.8%] min-w-[300px] -translate-y-1/2 flex-col items-start gap-6 bg-white px-9 py-5 text-start shadow-[0_0_13px_0_rgba(0,0,0,0.05)]">
          <div className="flex w-full flex-col items-start gap-8">
            <div className="flex flex-col items-start gap-3">
              <span className="font-num text-xs font-light tracking-wide text-brand">
                ــــــــ&nbsp;&nbsp;&nbsp;محصولات
              </span>
              <h2 className="font-heading text-2xl font-bold tracking-wide text-ink">کالکشن جدید</h2>
            </div>
            <p className="text-sm leading-[23px] text-muted">
              لورم ایپسوم متن ساختگی لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از
              صنعت چاپ، و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی لورم
            </p>

            <div className="flex items-center gap-2" role="timer" aria-label="زمان باقی‌مانده کالکشن جدید">
              {countdown.map((c) => (
                <div
                  key={c.label}
                  className="flex h-[38px] w-[38px] flex-col items-center justify-center gap-0 bg-[#e7e7e7] p-2.5 tabular-nums"
                >
                  <span className="font-num text-base font-medium leading-tight text-ink">{c.value}</span>
                  <span className="text-[10px] leading-tight text-brand">{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          <a
            href="/products"
            className="inline-flex h-[42px] items-center justify-center border border-brand bg-white px-4 text-base text-brand shadow-[3px_3px_0_0_#f46fa8] transition-colors duration-200 hover:bg-brand hover:text-white"
          >
            مشاهده محصولات
          </a>
        </div>
      </div>
    </section>
  );
}
