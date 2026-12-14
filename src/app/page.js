// src/app/page.js
import Navbar from "@/components/Navbar";
import HeroIntro from "@/components/HeroIntro";
import About from "@/components/About";
import BrandStory from "@/components/BrandStory";
import AppSection from "@/components/AppSection";
import VideoFeedback from "@/components/video";
// import SkinType from "@/components/SkinType";
import ProductShowcase from "@/components/ProductShowcase";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#1C1C1A]">
      <Navbar />
      <HeroIntro />
     
      {/* <SkinType /> */}
      <About />
      <BrandStory />
      <AppSection />
      <VideoFeedback />
      <ProductShowcase />
      <Footer />
    </main>
  );
}
