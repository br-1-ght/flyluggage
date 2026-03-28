import { StoreProvider } from "@/context/StoreContext";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import FeaturesBar from "@/components/FeaturesBar";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import FavsDrawer from "@/components/FavsDrawer";

const Index = () => (
  <StoreProvider>
    <div className="min-h-screen">
      <TopBar />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <FeaturesBar />
      <NewsletterSection />
      <Footer />
      <CartDrawer />
      <FavsDrawer />
    </div>
  </StoreProvider>
);

export default Index;
