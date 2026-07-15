import Image from "next/image";
import ProductCard from "./ProductCard";

type ProductSectionProps = {
  tag: string;
  title: string;
  description: string;
};

export default function ProductSection({ tag, title, description }: ProductSectionProps) {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-8">
      <div className="mb-10 flex items-start justify-between gap-6">
        <div className="flex max-w-[766px] flex-col items-start gap-3 text-start">
          <div className="flex flex-col items-start gap-6">
            <span className="font-num text-xs font-light tracking-wide text-brand">{tag}</span>
            <h2 className="font-heading text-2xl font-bold tracking-wide text-ink">{title}</h2>
          </div>
          <p className="text-sm leading-[23px] text-muted">{description}</p>
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            aria-label="اسلاید بعدی"
            className="h-[38px] w-[38px] shrink-0 transition-transform duration-200 hover:scale-110"
          >
            <Image src="/assets/icon-arrow-solid.svg" alt="" width={38} height={38} />
          </button>
          <button
            type="button"
            aria-label="اسلاید قبلی"
            className="h-[38px] w-[38px] shrink-0 opacity-70 transition-all duration-200 hover:opacity-100"
          >
            <Image src="/assets/icon-arrow-outline.svg" alt="" width={38} height={38} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-5">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </section>
  );
}
