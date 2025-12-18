import Header from "../components/ui/navigation/header";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/home/HeroSection";
import FlashSales from "../components/home/FlashSales";
import Categories from "../components/home/Categories";
import BestSelling from "../components/home/BestSelling";
import PromoBanner from "../components/home/PromoBanner";
import ExploreProducts from "../components/home/ExploreProducts";
import NewArrival from "../components/home/NewArrival";
import OurBenefits from "../components/home/OurBenefits";

function Home() {
  return (
    <div className="min-h-screen w-full">
      <Header />
      <main>
        <HeroSection />
        <FlashSales />
        <Categories />
        <BestSelling />
        <PromoBanner />
        <ExploreProducts />
        <NewArrival />
        <OurBenefits />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
