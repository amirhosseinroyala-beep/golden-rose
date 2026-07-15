import Image from "next/image";

const linkColumns = [
  {
    title: "لینک ها",
    links: ["تماس با ما", "کد پیگیری ارسالی ها", "لورم ایپسوم"],
  },
  {
    title: "لینک ها",
    links: ["محصولات", "وبلاگ", "لورم ایپسوم"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-footer py-10 text-footer-text">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-10 px-4 lg:flex-row">
        <div className="flex flex-col items-start gap-8">
          <Image src="/assets/logo.svg" alt="لاویا" width={135} height={33} />
          <div className="flex items-center gap-3 transition-opacity duration-200 hover:opacity-80">
            <Image src="/assets/footer-social.svg" alt="شبکه‌های اجتماعی لاویا" width={208} height={32} />
          </div>
        </div>

        <div className="flex flex-wrap gap-14">
          {[...linkColumns].reverse().map((col, i) => (
            <div key={i} className="flex flex-col items-start gap-4 text-start">
              <h3 className="font-body text-2xl font-bold text-white">{col.title}</h3>
              <ul className="flex flex-col items-start gap-0.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xl text-footer-text transition-colors duration-200 hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col items-start gap-4 text-start">
            <h3 className="font-body text-2xl font-bold text-white">ارتباط با ما</h3>
            <ul className="flex flex-col items-start gap-0.5">
              <li dir="ltr">
                <a href="tel:0413659874" className="text-xl text-footer-text transition-colors duration-200 hover:text-white">
                  041 365 9874
                </a>
              </li>
              <li dir="ltr">
                <a
                  href="mailto:info@luviaaa.com"
                  className="text-xl text-footer-text transition-colors duration-200 hover:text-white"
                >
                  info@luviaaa.com
                </a>
              </li>
              <li className="text-xl text-footer-text">تبریز ، پاساژ بهارستان ،پلاک ۲۳</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
