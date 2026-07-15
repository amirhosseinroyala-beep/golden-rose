import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";
import ProductSection from "@/components/ProductSection";
import ColorBanners from "@/components/ColorBanners";
import NewCollectionBanner from "@/components/NewCollectionBanner";
import GelVsRegular from "@/components/GelVsRegular";
import BlogSection from "@/components/BlogSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const lorem =
  "لورم ایپسوم متن ساختگی لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی لورم";

export default function Home() {
  return (
    <>
      <main className="flex flex-1 flex-col">
        <Hero />

        <Reveal>
          <FeatureStrip />
        </Reveal>

        <Reveal>
          <ProductSection tag="ــــــــ   محصولات" title="جدیدترین محصولات" description={lorem} />
        </Reveal>

        <Reveal>
          <ColorBanners />
        </Reveal>

        <Reveal>
          <ProductSection tag="ــــــــ   محصولات" title="پرتخفیف ترین محصولات" description={lorem} />
        </Reveal>

        <Reveal>
          <NewCollectionBanner />
        </Reveal>

        <Reveal>
          <ProductSection tag="ــــــــ   محصولات" title="پرفروش ترین محصولات" description={lorem} />
        </Reveal>

        <Reveal>
          <GelVsRegular />
        </Reveal>

        <Reveal>
          <BlogSection />
        </Reveal>

        <Reveal>
          <AboutSection />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
