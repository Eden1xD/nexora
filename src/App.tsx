import { lazy, Suspense, useCallback, useEffect, useRef } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ThemeProvider } from "@/lib/theme";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Solutions from "@/pages/Solutions";
import Infrastructure from "@/pages/Infrastructure";
import Technology from "@/pages/Technology";
import Contact from "@/pages/Contact";

const AIPage = lazy(() => import("@/pages/AIPage"));

const TITLES: Record<string, string> = {
  "/": "Nexora Logistics — Conectando operações. Transformando resultados.",
  "/sobre": "Sobre a Nexora — Nexora Logistics",
  "/solucoes": "Nossas soluções — Nexora Logistics",
  "/infraestrutura": "Infraestrutura — Nexora Logistics",
  "/tecnologia": "Tecnologia e inovação — Nexora Logistics",
  "/inteligencia-artificial": "Inteligência Artificial na logística — Nexora Logistics",
  "/contato": "Contato — Nexora Logistics",
};

function scrollToHash(hash: string, attempt = 0) {
  const el = document.getElementById(decodeURIComponent(hash.replace("#", "")));
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  } else if (attempt < 12) {
    window.setTimeout(() => scrollToHash(hash, attempt + 1), 120);
  }
}

function AnimatedRoutes() {
  const location = useLocation();
  const lastPath = useRef(location.pathname);

  useEffect(() => {
    document.title = TITLES[location.pathname] ?? TITLES["/"];
  }, [location.pathname]);

  const onExitComplete = useCallback(() => {
    if (location.hash) {
      window.scrollTo({ top: 0 });
      window.setTimeout(() => scrollToHash(location.hash), 350);
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.hash]);

  // Âncoras na mesma página (ou no primeiro carregamento)
  useEffect(() => {
    const samePage = lastPath.current === location.pathname;
    lastPath.current = location.pathname;
    if (!samePage) return;
    if (location.hash) scrollToHash(location.hash);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.hash, location.key, location.pathname]);

  return (
    <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.4, 0, 1, 1] } }}
      >
        <Suspense fallback={<div className="min-h-screen bg-navy-950" />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/solucoes" element={<Solutions />} />
            <Route path="/infraestrutura" element={<Infrastructure />} />
            <Route path="/tecnologia" element={<Technology />} />
            <Route path="/inteligencia-artificial" element={<AIPage />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <HashRouter>
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-navy-950"
          >
            Pular para o conteúdo
          </a>
          <Header />
          <div id="conteudo">
            <AnimatedRoutes />
          </div>
          <Footer />
        </HashRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
