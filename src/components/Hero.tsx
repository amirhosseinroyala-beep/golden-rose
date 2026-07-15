import Image from "next/image";
import Header from "./Header";

export default function Hero() {
  return (
    <section className="relative">
      <Header />

      {/* Desktop: absolutely-positioned layered composition, matching the Figma
          canvas 1:1 via percentages of a 1440x624 aspect-ratio box. */}
      <div className="relative hidden aspect-[1440/624] w-full overflow-hidden bg-white lg:block">
        <div className="absolute left-0 top-0 h-full w-[58.125%]">
          <Image
            src="/assets/hero-bg-panel.png"
            alt="محصولات لاویا"
            fill
            priority
            sizes="60vw"
            className="object-cover"
          />
        </div>

        <div className="absolute right-[2.57%] top-[15.54%] h-[84.13%] w-[38.96%] opacity-80" aria-hidden>
          <Image src="/assets/hero-pattern-bg.png" alt="" fill sizes="40vw" className="object-contain" />
        </div>

        <Image
          src="/assets/hero-divider-dots.svg"
          alt=""
          width={10}
          height={90}
          aria-hidden
          className="absolute left-[2.57%] top-[54.49%]"
        />

        <div
          className="absolute right-[10.9%] top-[31.89%] flex h-[45.19%] w-[37.71%] flex-col items-start justify-center gap-2.5 bg-white px-9 py-5 text-start shadow-[0_0_13px_0_rgba(0,0,0,0.05)]"
        >
          <div className="flex w-full flex-col items-start gap-6">
            <div className="flex flex-col items-start gap-3">
              <span className="font-num text-xs font-light tracking-wide text-brand">
                ــــــــ&nbsp;&nbsp;&nbsp;محصولات
              </span>
              <h1 className="font-heading text-2xl font-bold tracking-wide text-ink">
                لورم ایپسوم متن ساختگی
              </h1>
            </div>
            <p className="text-sm leading-[23px] text-muted">
              لورم ایپسوم متن ساختگی لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از
              صنعت چاپ، و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی لورم
            </p>
          </div>

          <a
            href="/products"
            className="inline-flex h-[42px] items-center justify-center border border-brand bg-white px-4 text-base text-brand shadow-[3px_3px_0_0_#f46fa8] transition-colors duration-200 hover:bg-brand hover:text-white"
          >
            مشاهده محصولات
          </a>
        </div>
      </div>

      {/* Mobile / tablet: simple stacked flow -- no source design exists below 1024px. */}
      <div className="flex flex-col lg:hidden">
        <div className="relative h-[320px] w-full sm:h-[420px]">
          <Image
            src="/assets/hero-bg-panel.png"
            alt="محصولات لاویا"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-start gap-4 bg-white px-6 py-8 text-start">
          <span className="font-num text-xs font-light tracking-wide text-brand">
            ــــــــ&nbsp;&nbsp;&nbsp;محصولات
          </span>
          <h1 className="font-heading text-2xl font-bold tracking-wide text-ink">
            لورم ایپسوم متن ساختگی
          </h1>
          <p className="text-sm leading-[23px] text-muted">
            لورم ایپسوم متن ساختگی لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از
            صنعت چاپ، و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی لورم
          </p>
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
