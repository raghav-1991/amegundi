import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import HeroSection from "@/components/sections/home/HeroSection";
import AccommodationSection from "@/components/sections/home/AccommodationSection";
import AboutSection from "@/components/sections/home/AboutSection";
import PackagesSection from "@/components/sections/home/PackagesSection";
import GallerySection from "@/components/sections/home/GallerySection";
import ActivitiesSection from "@/components/sections/home/ActivitiesSection";
import FacilitiesSection from "@/components/sections/home/FacilitiesSection";
import OfferSection from "@/components/sections/home/OfferSection";
import TestimonialsSection from "@/components/sections/home/TestimonialsSection";
import usePageMeta from "@/hooks/usePageMeta";
import { home } from "@/data/pages";

// amegundi.com/
export default function Home() {
  usePageMeta({ title: "Resorts in Kanakapura Road | Resorts in Bangalore" });

  return (
    <>
      <Header variant="one" />
      <HeroSection />
      <AccommodationSection />
      <GallerySection />
      <AboutSection />
      <PackagesSection />
      <ActivitiesSection layout="expanding" limit={8} intro={home.teamOutingText} className="amg-home-activities" />
      <FacilitiesSection layout="stacked" />
      <TestimonialsSection />
      <OfferSection />
      <Footer />
    </>
  );
}
