import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// Template stylesheets – same order as the original HTML <head>
import "@/assets/css/bootstrap.min.css";
import "@/assets/css/all.min.css";
import "@/assets/css/swiper-bundle.min.css";
import "@/assets/css/animation-text.css";
import "@/assets/css/animate.css";
import "@/assets/css/magnific-popup.css";
import "@/assets/css/meanmenu.min.css";
import "@/assets/css/odometer-theme.css";
import "@/assets/css/custom.css";
import "@/assets/css/style.css";
import "@/assets/css/responsive.css";
import "@/assets/css/coustom-animation.css";
import "@/assets/css/scroll-up.css";
// Amegundi additions (image frames, FAQ, WhatsApp button, 21st.dev-style effects)
import "@/assets/css/amegundi.css";
// Frosted glass UI layer (tokens, glass-* classes, template mappings) – keep last
import "@/assets/css/glass.css";

import App from "./App";
import { installImageFallback } from "@/utils/imageFallback";

installImageFallback();

// StrictMode is intentionally not used: the template's DOM plugins
// (Swiper, GSAP SplitText, Vanilla Tilt) mutate the DOM and should only
// be initialised once per page render.
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
