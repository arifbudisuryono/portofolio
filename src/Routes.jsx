import { lazy, Suspense, useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Project from "./pages/Project";
import Contact from "./pages/Contact";
import Notfound from "./pages/Notfound404";
import { pages, notFoundPage } from "./site";

// Undangan dan Firebase hanya diunduh saat halamannya dibuka.
const WeddingUnduhMantu = lazy(() => import("./pages/WeddingUnduhMantu"));
const WEDDING = "/arif-indri-wedding";

const AppRoutes = () => {
  const { pathname } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    if (path !== WEDDING) document.title = (pages[path] ?? notFoundPage).title;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
        <Route path={WEDDING} element={<WeddingUnduhMantu />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
