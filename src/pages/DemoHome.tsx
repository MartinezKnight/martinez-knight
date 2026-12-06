import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Layers3, Network, Workflow, Menu, X, ChevronDown, MoveUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../lib/assets";
import "./DemoHome.css";

const capabilities = [
  { number: "01", icon: Layers3, title: "Digital infrastructure", copy: "The platforms, architecture and technical foundations your organisation depends on.", tags: ["Web & platforms", "Cloud & hosting", "IT support"] },
  { number: "02", icon: Network, title: "Business systems & intelligence", copy: "Connected workflows, useful data and intelligent operations that help teams work better.", tags: ["CRM & automation", "Data & research", "Process systems"] },
  { number: "03", icon: Workflow, title: "Growth & transformation", copy: "Digital experiences and practical strategies that turn business priorities into progress.", tags: ["Digital growth", "Brand & media", "Transformation"] },
];
const steps = [
  ["01", "Understand", "We start with your operating reality, priorities and the outcomes that matter."],
  ["02", "Architect", "We map the right combination of technology, people and processes."],
  ["03", "Build", "We design and implement systems around the way your organisation works."],
  ["04", "Improve", "We support, measure and refine as your business evolves."],
];

function SystemSculpture() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="demo-sculpture" aria-label="Abstract three-dimensional visual representing connected digital systems" role="img">
      <div className="demo-sculpture-grid" />
      <motion.div className="demo-orbit demo-orbit-a" animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }} />
      <motion.div className="demo-orbit demo-orbit-b" animate={reduceMotion ? undefined : { rotate: -360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }} />
      <motion.div className="demo-core" animate={reduceMotion ? undefined : { y: [0, -13, 0], rotateX: [0, 5, 0], rotateY: [-8, 8, -8] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
        <div className="demo-core-face demo-core-face-top" />
        <div className="demo-core-face demo-core-face-front">
          <span className="demo-core-line line-one" /><span className="demo-core-line line-two" /><span className="demo-core-line line-three" />
          <span className="demo-core-node node-one" /><span className="demo-core-node node-two" /><span className="demo-core-node node-three" />
        </div>
        <div className="demo-core-face demo-core-face-side" />
      </motion.div>
      <motion.div className="demo-float-card float-card-one" animate={reduceMotion ? undefined : { y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
        <span className="float-card-kicker">01 / INFRASTRUCTURE</span><span className="float-card-value">Connected</span><span className="float-card-rule" />
      </motion.div>
      <motion.div className="demo-float-card float-card-two" animate={reduceMotion ? undefined : { y: [0, 9, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
        <span className="float-card-kicker">02 / INTELLIGENCE</span><span className="float-card-value">In motion<span className="demo-pulse-dot" /></span><span className="float-card-rule" />
      </motion.div>
      <span className="demo-sculpture-coordinate coordinate-one">06° 27' N / 03° 23' E</span>
      <span className="demo-sculpture-coordinate coordinate-two">SYSTEMS / 001</span>
      <div className="demo-sculpture-glow" />
    </div>
  );
}

export default function DemoHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  return (
    <div className="demo-site">
      <header className="demo-header">
        <Link to="/" className="demo-brand" aria-label="Martinez Knight home">
          <img src={asset("/media/logo.png")} alt="Martinez Knight" />
          <span className="demo-brand-divider" />
          <span className="demo-brand-name">MARTINEZ KNIGHT<small>LIMITED</small></span>
        </Link>
        <nav className={"demo-nav " + (menuOpen ? "is-open" : "")} aria-label="Demo navigation">
          <a href="#capabilities" onClick={() => setMenuOpen(false)}>Capabilities <ChevronDown size={13} /></a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a>
          <a href="#perspective" onClick={() => setMenuOpen(false)}>Perspective</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <Link to="/contact?source=3d-demo" className="demo-nav-contact" onClick={() => setMenuOpen(false)}>Start a conversation <ArrowUpRight size={15} /></Link>
        </nav>
        <button className="demo-menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>
      <main>
        <section className="demo-hero">
          <div className="demo-hero-copy">
            <motion.div className="demo-eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <span className="demo-eyebrow-line" /> DIGITAL INFRASTRUCTURE · BUSINESS TRANSFORMATION
            </motion.div>
            <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.12 }}>
              The systems behind <em>what comes next.</em>
            </motion.h1>
            <motion.p initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }}>
              We design, connect and optimise the digital foundations that help ambitious organisations operate with clarity and move forward with confidence.
            </motion.p>
            <motion.div className="demo-hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.38 }}>
              <Link to="/contact?source=3d-demo-hero" className="demo-button-primary">Discuss a project <ArrowUpRight size={17} /></Link>
              <a href="#capabilities" className="demo-button-text">Explore our capabilities <ArrowDownRight size={17} /></a>
            </motion.div>
            <div className="demo-hero-footnote"><span /> BUILT FOR COMPLEXITY. DESIGNED FOR PROGRESS.</div>
          </div>
          <div className="demo-hero-art"><SystemSculpture /></div>
          <div className="demo-hero-index"><span>01</span><span className="demo-index-line" /><span>04</span></div>
        </section>
        <section className="demo-intro-strip" id="about">
          <p>Technology should do more than exist.</p>
          <p>It should work together — for your people, your operations and your next stage of growth.</p>
          <span className="demo-strip-mark">MK / 2026</span>
        </section>
        <section className="demo-capabilities section-pad" id="capabilities">
          <div className="demo-section-heading">
            <div><div className="demo-eyebrow"><span className="demo-eyebrow-line" /> WHAT WE BRING TO THE TABLE</div><h2>One connected view.<br /><em>Three areas of impact.</em></h2></div>
            <p>We bring the right disciplines together to solve the right problems — without treating your business like a collection of disconnected projects.</p>
          </div>
          <div className="demo-capability-grid">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article className="demo-capability-card" key={item.number} initial={reduceMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: index * 0.12 }}>
                  <div className="demo-card-top"><span>{item.number} / 03</span><Icon size={23} strokeWidth={1.25} /></div>
                  <div className={"demo-card-art card-art-" + (index + 1)}>
                    {index === 0 && <div className="art-stack"><i /><i /><i /><i /></div>}
                    {index === 1 && <div className="art-network"><i /><i /><i /><i /><i /><i /></div>}
                    {index === 2 && <div className="art-growth"><i /><i /><i /><i /><b /></div>}
                  </div>
                  <h3>{item.title}</h3><p>{item.copy}</p>
                  <div className="demo-card-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <Link to="/services" className="demo-card-link" aria-label={"Explore " + item.title}>Explore capability <ArrowUpRight size={16} /></Link>
                </motion.article>
              );
            })}
          </div>
        </section>
        <section className="demo-approach section-pad" id="approach">
          <div className="demo-approach-visual">
            <div className="demo-approach-ring ring-one" /><div className="demo-approach-ring ring-two" /><div className="demo-approach-ring ring-three" />
            <div className="demo-approach-center"><span>MK</span><small>METHOD / 04</small></div>
            <span className="demo-approach-label label-a">DISCOVER</span><span className="demo-approach-label label-b">DESIGN</span><span className="demo-approach-label label-c">DELIVER</span><span className="demo-approach-label label-d">EVOLVE</span>
          </div>
          <div className="demo-approach-copy">
            <div className="demo-eyebrow"><span className="demo-eyebrow-line" /> A PRACTICAL WAY FORWARD</div>
            <h2>Good work starts with <em>understanding.</em></h2>
            <p className="demo-approach-lead">The right solution is rarely just a tool. It is the result of understanding how your organisation works — and what needs to work better.</p>
            <div className="demo-steps">
              {steps.map(([number, title, copy]) => <div className="demo-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight size={16} /></div>)}
            </div>
          </div>
        </section>
        <section className="demo-perspective section-pad" id="perspective">
          <div className="demo-perspective-panel">
            <div className="demo-perspective-orb" />
            <div className="demo-perspective-content">
              <div className="demo-eyebrow"><span className="demo-eyebrow-line" /> A DIFFERENT KIND OF PARTNER</div>
              <h2>Clarity in the complex.<br /><em>Momentum in the possible.</em></h2>
              <p>Whether you are strengthening your digital foundations, improving operations or preparing for a new stage of growth, we help you make the pieces work as one.</p>
              <Link to="/about" className="demo-button-text">Get to know Martinez Knight <ArrowUpRight size={17} /></Link>
            </div>
            <div className="demo-perspective-coordinate">STRATEGY / TECHNOLOGY / EXECUTION</div>
          </div>
        </section>
        <section className="demo-cta section-pad">
          <div className="demo-cta-top"><span>READY WHEN YOU ARE</span><span>LET'S MAKE PROGRESS / 01—01</span></div>
          <h2>Let's make your next move <em>count.</em></h2>
          <div className="demo-cta-bottom"><p>Tell us what you are working towards. We will help you find a practical way to move it forward.</p><Link to="/contact?source=3d-demo-footer" className="demo-button-primary">Start a conversation <MoveUpRight size={17} /></Link></div>
        </section>
      </main>
      <footer className="demo-footer">
        <Link to="/" className="demo-footer-brand"><img src={asset("/media/logo.png")} alt="" /> MARTINEZ KNIGHT <span>LIMITED</span></Link>
        <span>Digital infrastructure & business transformation.</span><span>© {new Date().getFullYear()} Martinez Knight Limited</span>
      </footer>
    </div>
  );
}
