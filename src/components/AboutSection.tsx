import Image from "next/image";

const points = [
  {
    icon: "icon-about-price.svg",
    title: "تضمین قیمت",
    body: "قیمت‌ها بر پایه شفافیت و معیارهای منصفانه ارائه شده‌اند",
  },
  {
    icon: "icon-about-refund.svg",
    title: "بازگشت وجه",
    body: "در صورت عدم رضایت از محصول، وجه شما به طور کامل بازگردانده می‌شود",
  },
  {
    icon: "icon-about-delivery.svg",
    title: "ارسال سریع",
    body: "سفارش شما در کوتاه‌ترین زمان ممکن به دستتان می‌رسد.",
  },
  {
    icon: "icon-about-support.svg",
    title: "پشتیبانی ۲۴ ساعته",
    body: "در هر زمان، آماده پاسخگویی به شما هستیم.",
  },
  {
    icon: "icon-about-quality.svg",
    title: "تضمین کیفیت",
    body: "کیفیت محصولات ما به بالاترین استانداردها پایبند است و شما می‌توانید با اطمینان خرید کنید.",
  },
];

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-10">
      <div className="mx-auto mb-10 flex max-w-[600px] flex-col items-center gap-3 text-center">
        <span className="font-num text-xs font-light tracking-wide text-brand">
          ــــــــ&nbsp;&nbsp;&nbsp;درباره ما
        </span>
        <h2 className="font-heading text-2xl font-bold tracking-wide text-ink">چرا لاویا؟</h2>
        <p className="text-sm leading-[23px] text-muted">
          لورم ایپسوم متن ساختگی لورم ایپسوم متن ساختگی با تولید سادگی
        </p>
      </div>

      <div className="relative">
        <Image
          src="/assets/about-pattern-bg.png"
          alt=""
          width={1225}
          height={288}
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-full w-full object-cover opacity-70"
        />

        <div className="flex flex-wrap justify-center gap-x-[46px] gap-y-8 py-10">
          {points.map((p) => (
            <div key={p.title} className="group flex w-[200px] flex-col items-center gap-4 text-center">
              <Image
                src={`/assets/${p.icon}`}
                alt=""
                width={56}
                height={56}
                aria-hidden
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
              />
              <div className="flex flex-col items-center gap-1">
                <h3 className="font-body text-xl font-bold text-ink">{p.title}</h3>
                <p className="text-sm leading-[23px] text-muted">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
