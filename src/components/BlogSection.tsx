import Image from "next/image";

const posts = [
  {
    image: "blog-thumb-1.png",
    category: "راهنما و آموزش ها",
    title: "راهنمای انتخاب رنگ لاک بر اساس رنگ پوست",
  },
  {
    image: "blog-thumb-2.png",
    category: "ترفندها",
    title: "راهکارهای افزایش دوام لاک معمولی تا چند روز",
  },
  {
    image: "blog-thumb-3.png",
    category: "مراقبت و سلامت",
    title: "چرا TPO-Free مهم است",
  },
];

const excerpt = "نکاتی برای پیدا کردن رنگ‌هایی که با تون پوست روشن، گندمی یا سبزه بهترین هماهنگی را دارند.";

export default function BlogSection() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-10">
      <div className="mb-9 flex flex-col items-start gap-3 text-start">
        <span className="font-num text-xs font-light tracking-wide text-brand">
          ــــــــ&nbsp;&nbsp;&nbsp;وبلاگ
        </span>
        <h2 className="font-heading max-w-[600px] text-2xl font-bold tracking-wide text-ink">
          مطالب خواندنی درباره رنگ‌ها، مراقبت‌ها و ترندهای ناخن
        </h2>
        <p className="max-w-[766px] text-sm leading-[23px] text-muted">
          لورم ایپسوم متن ساختگی لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از
          صنعت چاپ، و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی لورم
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-5">
        {posts.map((post) => (
          <article key={post.title} className="group flex w-full max-w-[400px] flex-1 flex-col">
            <a href="#" className="flex flex-col">
              <div className="relative aspect-[400/267] w-full overflow-hidden">
                <Image
                  src={`/assets/${post.image}`}
                  alt={post.title}
                  fill
                  sizes="(min-width: 1024px) 400px, 90vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>

              <div className="flex flex-col items-start gap-2.5 bg-white px-6 py-3 text-start shadow-[0_0_13px_0_rgba(0,0,0,0.05)] transition-shadow duration-300 group-hover:shadow-lg">
                <div className="flex flex-col items-start gap-1.5">
                  <h3 className="font-body text-base font-bold text-ink transition-colors duration-200 group-hover:text-brand">
                    {post.title}
                  </h3>
                  <p className="text-sm leading-[23px] text-muted">{excerpt}</p>
                </div>

                <hr className="w-full border-t border-[#e7e7e7]" />

                <div className="flex w-full items-center justify-between gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <Image src="/assets/icon-alarm.svg" alt="" width={18} height={18} aria-hidden />
                    <span className="text-sm text-muted">۵ دقیقه</span>
                  </div>

                  <span className="inline-flex h-9 items-center border border-brand px-4 text-base text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
                    {post.category}
                  </span>
                </div>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
