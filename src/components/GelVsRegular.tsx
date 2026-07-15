import Image from "next/image";

const points = [
  {
    title: "سبک و ایمن برای ناخن (TPO-Free)",
    body: "فرمول این لاک‌ها بدون مواد حساسیت‌زا مثل TPO است,\nبافت سبک آن اجازه می‌دهد ناخن نفس بکشد و ضعیف یا شکننده نشود.",
  },
  {
    title: "پاک شدن آسان و بدون آسیب",
    body: "با یک پَد استون معمولی پاک می‌شود و ناخن را تحت فشار قرار نمی‌دهد.برخلاف ژل که نیاز به سوهان کشی و ژل دارد، ساختار ناخن کاملا سالم می ماند.",
  },
  {
    title: "بدون نیاز به UV / LED",
    body: "لاک معمولی راحت و سریع استفاده می‌شود و در هر شرایطی قابل خشک شدن است.\nهیچ دستگاهی لازم ندارد و تجربه‌ای روزمره‌تر به شما می‌دهد.",
  },
];

export default function GelVsRegular() {
  return (
    <section className="relative mx-auto max-w-[1240px] overflow-hidden px-4 py-10">
      <Image
        src="/assets/gel-vs-regular-bg.png"
        alt=""
        fill
        sizes="(min-width: 1024px) 1240px, 100vw"
        aria-hidden
        className="-z-10 object-cover"
      />

      <div className="mx-auto mb-9 flex max-w-[766px] flex-col items-center gap-3 text-center">
        <span className="font-num text-xs font-light tracking-wide text-brand">
          ــــــــ&nbsp;&nbsp;&nbsp;محصولات
        </span>
        <h2 className="font-body text-2xl font-bold tracking-wide text-ink">
          تفاوت لاک ژل و لاک معمولی
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {points.map((p) => (
          <div
            key={p.title}
            className="flex w-[339px] flex-col items-start gap-2.5 bg-white px-6 py-5 text-start shadow-[0_0_13px_0_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="font-body text-base font-bold text-ink">{p.title}</h3>
            <p className="whitespace-pre-line text-sm leading-[23px] text-muted">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
