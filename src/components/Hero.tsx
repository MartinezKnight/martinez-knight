import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import HeroWave from "./HeroWave";
import HeroDashboard from "./HeroDashboard";
import SectionHeading from "./SectionHeading";

export default function Hero() {
  return (
    <section className="relative pt-32 md:pt-40 pb-16 md:pb-24 px-5 sm:px-8 overflow-hidden">
      {/* ambient glow, no stock footage — keeps things honest and on-brand */}
      <div
        className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1100px] h-[560px] rounded-full blur-[140px] opacity-[0.16] pointer-events-none"
        style={{ background: "linear-gradient(135deg, #00d4e8, #1a8fff)" }}
      />

      {/* the wave-like hero animation — layered, morphing, on-brand gradient */}
      <div
        className="absolute inset-x-0 bottom-0 h-[300px] sm:h-[380px] md:h-[440px] pointer-events-none"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 15%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%)",
        }}
      >
        <HeroWave />
      </div>

      <div className="relative max-w-[100rem] mx-auto grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        {/* text — left */}
        <div className="lg:col-span-5 text-center lg:text-left min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading>
              Digital systems.
              <br />
              <span className="shiny-text">Built around your business.</span>
            </SectionHeading>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 text-white/60 max-w-md mx-auto lg:mx-0 text-base lg:text-lg leading-[1.6]"
          >
            We bring your website, business technology, automation and digital marketing together. One team helps you build the systems you need, manage them and make them work better for your business.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-9 flex flex-col items-center lg:items-start gap-4"
          >
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link
                to="/contact?source=homepage-hero"
                className="inline-flex items-center gap-1.5 rounded-full bg-white text-black font-medium text-sm px-6 py-3.5 transition-all hover:bg-white/90 active:scale-[0.98]"
              >
                Discuss Your Project
                <ChevronRight size={16} />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center rounded-full border border-white/15 text-white text-sm font-medium px-6 py-3.5 hover:bg-white/5 transition-colors"
              >
                See Our Work
              </Link>
            </div>
            <span className="text-xs text-white/40">A practical technology partner for ambitious businesses</span>
          </motion.div>
        </div>

        {/* dashboard — auto-playing product tour */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 min-w-0"
        >
          <HeroDashboard />
        </motion.div>
      </div>
    </section>
  );
}
