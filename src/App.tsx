import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Nav from "./components/Nav";
import NoiseFilter from "./components/NoiseFilter";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
import DemoHome from "./pages/DemoHome";
import About from "./pages/About";
import Work from "./pages/Work";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import ProjectDetail from "./pages/ProjectDetail";
import Blog from "./pages/Blog";
import Career from "./pages/Career";
import Contact from "./pages/Contact";
import BusinessDiscovery from "./pages/BusinessDiscovery";
import ProspectPipeline from "./pages/ProspectPipeline";
import Training from "./pages/Training";
import TrainingApply from "./pages/TrainingApply";
import Sitemap from "./pages/Sitemap";
import FAQ from "./pages/FAQ";
import NotFound from "./pages/NotFound";
import { SOCIALS } from "./data/socials";
import { FacebookIcon, InstagramIcon, XIcon, LinkedInIcon } from "./components/SocialIcons";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  X: XIcon,
  LinkedIn: LinkedInIcon,
};

function Footer() {
  return (
    <footer className="relative z-10 bg-bg text-center text-muted text-xs py-8 border-t border-white/5 flex flex-col items-center gap-4">
      <nav aria-label="Martinez Knight social media" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 px-4">
        {SOCIALS.map((s) => {
          const Icon = SOCIAL_ICONS[s.name];
          return (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}
              className="inline-flex items-center gap-2 text-muted hover:text-cyan transition-colors">
              <Icon size={15} />
              <span>{s.name === "X" ? "X (Twitter)" : s.name}</span>
            </a>
          );
        })}
      </nav>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4">
        <Link to="/work" className="hover:text-cyan transition-colors">Work</Link>
        <Link to="/faq" className="hover:text-cyan transition-colors">FAQs</Link>
        <Link to="/sitemap" className="hover:text-cyan transition-colors">Sitemap</Link>
      </div>
      <div className="px-4 text-center text-white/30">Martinez Knight. Digital Infrastructure &amp; Business Transformation.</div>
    </footer>
  );
}

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if ((location.pathname === "/" || location.pathname === "/demo") && location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 80);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  return null;
}

function AppContent() {
  const location = useLocation();
  const isDemo = location.pathname === "/demo";
  return (
    <div id="top" className={isDemo ? "min-h-screen" : "relative min-h-screen bg-bg"} style={{ overflowX: "clip" }}>
      {!isDemo && <><NoiseFilter /><Nav /></>}
      <ScrollManager />
      <main className={isDemo ? "" : "relative z-10"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demo" element={<DemoHome />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/business-discovery" element={<BusinessDiscovery />} />
          <Route path="/internal/prospects" element={<ProspectPipeline />} />
          <Route path="/training" element={<Training />} />
          <Route path="/training/apply" element={<TrainingApply />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isDemo && <><Footer /><WhatsAppButton /></>}
    </div>
  );
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}

export default App;
