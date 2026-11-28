import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Preloader from "@/components/common/Preloader";
import ScrollProgress from "@/components/common/ScrollProgress";
import MediaPopup from "@/components/common/MediaPopup";
import TemplateEffects from "@/components/common/TemplateEffects";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import GlassBackground from "@/components/ui/GlassBackground";

/**
 * Shell shared by every route.
 * Each page renders its own <Header /> and <Footer /> because some demos
 * (e.g. Yacht) place the header inside a ".boxed" wrapper.
 */
export default function MainLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <GlassBackground />
      <Preloader />
      <Suspense fallback={<Preloader forceVisible />}>
        <Outlet />
        {/* Mounted together with the page, so plugins (Swiper, GSAP, WOW…) init after the page DOM exists */}
        <TemplateEffects key={pathname} />
      </Suspense>
      <ScrollProgress />
      <MediaPopup />
      <WhatsAppButton />
    </>
  );
}
