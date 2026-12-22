import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import { MotionConfig } from "framer-motion";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
const ga =
  document.querySelector<HTMLMetaElement>("[name=analytics]")?.content ?? "";
if (/^G-[A-Z0-9]+$/.test(ga)) {
  const s = document.createElement("script");
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ga;
  document.head.append(s);
  window.dataLayer = [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", ga, { send_page_view: false });
}
createRoot(document.querySelector("#root")!).render(
  <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </MotionConfig>,
);
