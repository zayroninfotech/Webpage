import { Admin } from "@/pages/Admin";
import { Contact } from "@/components/home/Contact";
import { Green } from "@/components/home/Green";
import { News } from "@/components/home/News";
import { Partners } from "@/components/home/Partners";
import { Projects } from "@/components/home/Projects";
import { Solutions } from "@/components/home/Solutions";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pages, solutions } from "@/data/site";
import { useSite } from "@/hooks/useSite";
import About from "@/pages/About";
import Index from "@/pages/Index";
import { Solution } from "@/pages/Solution";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { Link as L, Navigate, Route, Routes, useLocation } from "react-router-dom";
export default function App() {
  const { site, err, refresh } = useSite();
  const { pathname: p, search } = useLocation();
  const type = new URLSearchParams(search).get("type") || "Contact";
  useEffect(() => {
    scrollTo(0, 0);
    document.title =
      (pages[p]?.[0] ||
        (p === "/admin" ? "Administration" : "Page not found")) +
      " | Zayron Green Energy";
    window.gtag?.("event", "page_view", { page_location: location.href });
  }, [p, search]);
  return (
    <>
      <Navbar key={"nav:" + p + search} path={p} />
      {err && (
        <p className="wrap" role="alert">
          {err}
        </p>
      )}
      <motion.main key={p + search} initial={false} animate={{ opacity: 1 }}>
        <Routes>
          <Route path="/" element={<Index site={site} />} />
          <Route path="/about" element={<About />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/ev" element={<Navigate replace to="/solutions" />} />
          {solutions.map((sol) => (
            <Route
              key={sol[0]}
              path={"/solutions/" + sol[0]}
              element={<Solution sol={sol} />}
            />
          ))}
          <Route
            path="/projects"
            element={<Projects items={site.projects} />}
          />
          <Route path="/news" element={<News items={site.news} />} />
          <Route
            path="/contact"
            element={
              <Contact
                c={site.company}
                initial={
                  ["Investor", "Landowner", "Project", "Partnership"].includes(
                    type,
                  )
                    ? type
                    : "Contact"
                }
              />
            }
          />
          <Route path="/partners" element={<Partners />} />
          <Route path="/sustainability" element={<Green />} />
          <Route
            path="/admin"
            element={<Admin site={site} refresh={refresh} />}
          />
          <Route
            path="*"
            element={
              <section className="wrap section">
                <h1>Page not found.</h1>{" "}
                <L className="text-link" to="/">
                  Return home
                </L>
              </section>
            }
          />
        </Routes>
      </motion.main>
      {p !== "/admin" && <Footer />}
    </>
  );
}
