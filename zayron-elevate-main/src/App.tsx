import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Academic from "./pages/Academic";
import WhyChooseUs from "./pages/WhyChooseUs";
import Contact from "./pages/Contact";
import Projects from "./pages/Projects";
import ZayroDocX from "./pages/ZayroDocX";
import ZayroConnect from "./pages/ZayroConnect";
import ZayroDeck from "./pages/ZayroDeck";
import ZayroInvoice from "./pages/ZayroInvoice";
import ZayroPlay from "./pages/ZayroPlay";
import ZayroAcademy from "./pages/ZayroAcademy";
import PharmaSolution from "./pages/PharmaSolution";
import NotFound from "./pages/NotFound";
import { SeoManager } from "./components/SeoManager";
import "./loader.css";

const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const finishLoading = () => setIsLoading(false);
    const fallback = window.setTimeout(finishLoading, 2000);

    if (document.readyState === "complete") {
      window.setTimeout(finishLoading, 350);
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("load", finishLoading);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {isLoading && (
          <div className="site-loader" role="status" aria-label="Loading website">
            <span className="site-loader__bar" aria-hidden="true" />
          </div>
        )}
        <BrowserRouter>
            <SeoManager />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/academic" element={<Academic />} />
              <Route path="/why-choose-us" element={<WhyChooseUs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/zayrodocx" element={<ZayroDocX />} />
              <Route path="/projects/zayroconnect" element={<ZayroConnect />} />
              <Route path="/projects/zayrodeck" element={<ZayroDeck />} />
              <Route path="/projects/zayroinvoice" element={<ZayroInvoice />} />
              <Route path="/projects/zayroplay" element={<ZayroPlay />} />
              <Route path="/projects/zayroacademy" element={<ZayroAcademy />} />
              <Route path="/projects/solutions/:slug" element={<PharmaSolution />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
import { useEffect, useState } from "react";



