import Image from "next/image";

const banners = [
  {
    image: "banner-trend-colors-bg.png",
    overlayImage: "banner-trend-colors-overlay.png",
    title: "رنگ های ترند سال",
  },
  {
    image: "banner-season-colors.png",
    title: "رنگ های مناسب فصل",
  },
];

export default function ColorBanners() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-8">
      <div className="flex flex-wrap justify-center gap-6">
        {banners.map((b) => (
          <div
            key={b.title}
            className="group relative h-[248px] w-full max-w-[610px] flex-1 overflow-hidden bg-surface-alt"
          >
            <Image
              src={`/assets/${b.image}`}
              alt=""
              fill
              sizes="(min-width: 1024px) 610px, 90vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              aria-hidden
            />
            {b.overlayImage && (
              <Image
                src={`/assets/${b.overlayImage}`}
                alt=""
                fill
                sizes="(min-width: 1024px) 610px, 90vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                aria-hidden
              />
            )}

            <div className="absolute bottom-[12px] left-[48px] flex w-[226px] flex-col items-start gap-5 bg-white px-6 py-3 transition-shadow duration-300 group-hover:shadow-lg">
              <h3 className="font-heading text-2xl font-bold tracking-wide text-ink">{b.title}</h3>
              <a
                href="/products"
                className="flex items-center gap-1.5 text-base text-ink transition-all duration-200 hover:gap-3 hover:text-brand"
              >
                <span>مشاهده محصولات</span>
                <Image src="/assets/icon-arrow-up-right.svg" alt="" width={16} height={16} aria-hidden />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
