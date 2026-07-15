import Image from "next/image";

const features = [
  { icon: "icon-feature-colors.svg", title: "۲۰۰+ تنوع رنگی" },
  { icon: "icon-feature-shine.svg", title: "۲۴+ ساعت جلوه شاین" },
  { icon: "icon-feature-nontoxic.svg", title: "۰٪ مواد سرطانزا" },
  { icon: "icon-feature-durability.svg", title: "+۵ روز ماندگاری" },
];

export default function FeatureStrip() {
  return (
    <section className="bg-surface-alt py-9">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-start justify-center gap-x-[108px] gap-y-8 px-4">
        {features.map((f) => (
          <div key={f.title} className="group flex w-[169px] flex-col items-start gap-4">
            <Image
              src={`/assets/${f.icon}`}
              alt=""
              width={48}
              height={48}
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
            />
            <div className="flex flex-col items-start gap-0.5 text-start">
              <h3 className="font-body text-2xl font-bold tracking-wide text-ink">{f.title}</h3>
              <p className="text-sm leading-[23px] text-muted">
                لورم ایپسوم متن ساختگی لورم ایپسوم
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
