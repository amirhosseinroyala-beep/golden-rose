"use client";

import { useState } from "react";
import Image from "next/image";

type ProductCardProps = {
  title?: string;
  price?: string;
};

export default function ProductCard({
  title = "لاک شاین دار نقره ای ۱۲ تایی",
  price = "۱۱۰.۰۰۰ تومان",
}: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="group flex w-full max-w-[295px] flex-1 flex-col border border-[#e6e6e6] bg-surface-alt transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[294/257] w-full overflow-hidden">
        <Image
          src="/assets/product-placeholder.png"
          alt={title}
          fill
          sizes="(min-width: 1024px) 295px, 45vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
      </div>

      <div className="flex flex-col items-center gap-4 bg-white px-4 py-4">
        <div className="flex flex-col items-center gap-2 text-center">
          <h3 className="font-body text-xl font-bold text-ink">{title}</h3>
          <p className="font-num text-lg font-light text-price">{price}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className="group/cart inline-flex h-[42px] min-w-[176px] items-center justify-center gap-2 border border-brand bg-white px-3 text-base text-brand transition-colors duration-200 hover:bg-brand hover:text-white active:scale-95"
          >
            <span
              aria-hidden
              className={`inline-block h-[22px] w-[22px] bg-brand transition-all duration-300 group-hover/cart:bg-white ${added ? "scale-125" : ""}`}
              style={{
                maskImage: "url(/assets/icon-cart.svg)",
                maskSize: "contain",
                maskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskImage: "url(/assets/icon-cart.svg)",
                WebkitMaskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
              }}
            />
            <span>{added ? "به سبد اضافه شد" : "افزودن به سبد خرید"}</span>
          </button>

          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            aria-pressed={liked}
            aria-label={liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
            className={`group/heart inline-flex h-[42px] w-[42px] items-center justify-center border border-brand transition-colors duration-200 ${
              liked ? "bg-brand" : "bg-white hover:bg-brand"
            }`}
          >
            <Image
              src="/assets/icon-heart.svg"
              alt=""
              width={22}
              height={22}
              aria-hidden
              className={`transition-transform duration-200 group-hover/heart:brightness-0 group-hover/heart:invert ${
                liked ? "scale-110 brightness-0 invert" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
