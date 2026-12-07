import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import { LayoutDashboard, Users, Mail, Zap, Search, Bell, Check, Globe, Send, ArrowRight } from "lucide-react";

const TABS = [
  { icon: LayoutDashboard, label: "Overview", sub: "Everything your business runs on, one screen." },
  { icon: Users, label: "CRM", sub: "Every lead tracked from first click to signed deal." },
  { icon: Mail, label: "Inbox", sub: "Website, email and WhatsApp enquiries in one place." },
  { icon: Zap, label: "Automations", sub: "The follow-ups happen. Without anyone chasing." },
];
const DURATION = 6000;

const PILLARS = [
  { label: "Digital presence", value: "Websites", delta: "Design, build and support" },
  { label: "Business operations", value: "Connected", delta: "CRM, workflows and automation" },
  { label: "Business growth", value: "Measurable", delta: "Marketing, insights and reporting" },
];
const STEPS = [
  { who: "Capture", what: "Website enquiries and lead forms", n: "01" },
  { who: "Organise", what: "CRM records and customer information", n: "02" },
  { who: "Automate", what: "Follow-ups and routine workflows", n: "03" },
  { who: "Improve", what: "Reporting, insights and optimisation", n: "04" },
];

function Overview() {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-5">
        {PILLARS.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }} className="liquid-glass rounded-xl p-3 sm:p-4">
            <p className="text-white/45 text-[9px] sm:text-[11px] uppercase tracking-wide mb-2 leading-tight break-words">{s.label}</p>
            <p className="text-white text-base sm:text-xl font-semibold">{s.value}</p>
            <p className="text-[#00d4e8] text-[10px] sm:text-[11px] mt-1 leading-tight">{s.delta}</p>
          </motion.div>
        ))}
      </div>
      <div className="liquid-glass rounded-xl p-4">
        <p className="text-white/45 text-[11px] uppercase tracking-wide mb-2">How it works</p>
        <div className="flex flex-col divide-y divide-white/5">
          {STEPS.map((a, i) => (
            <motion.div key={a.who} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.7, duration: 0.5 }} className="flex items-center justify-between gap-4 py-2">
              <div className="min-w-0">
                <span className="text-[#1a8fff] text-xs font-medium">{a.who}</span>
                <p className="text-white/70 text-sm truncate">{a.what}</p>
              </div>
              <span className="text-white/35 text-xs flex-shrink-0">{a.n}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

function CRM() {
  const cols = ["Enquiry", "Proposal", "Client"];
  const [moved, setMoved] = useState(0);
  useEffect(() => {
    const a = setTimeout(() => setMoved(1), 1800);
    const b = setTimeout(() => setMoved(2), 3600);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  const card = (n: string, v: string) => (
    <motion.div layout transition={{ type: "spring", stiffness: 260, damping: 28 }} className="rounded-lg bg-white/[0.06] border border-white/10 p-2 sm:p-2.5">
      <p className="text-white text-[11px] sm:text-xs font-medium leading-tight">{n}</p>
      <p className="text-white/40 text-[10px] sm:text-[11px] leading-tight mt-0.5">{v}</p>
    </motion.div>
  );
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {cols.map((c, ci) => (
        <div key={c} className="rounded-xl bg-white/[0.03] border border-white/10 p-2 sm:p-3 min-h-[200px] sm:min-h-[250px]">
          <p className="text-white/50 text-[10px] sm:text-[11px] uppercase tracking-wide mb-2 sm:mb-3 truncate">{c}</p>
          <div className="flex flex-col gap-2">
            {ci === 0 && <>{card("New enquiry", "From website form")}{moved === 0 && card("New enquiry", "From WhatsApp")}</>}
            {ci === 1 && moved === 1 && card("New enquiry", "Proposal sent")}
            {ci === 2 && moved === 2 && card("New enquiry", "Onboarded")}
          </div>
          {ci === 1 && moved === 1 && <p className="mt-2 sm:mt-3 text-[10px] sm:text-[11px] text-[#00d4e8] leading-tight">Follow-up scheduled automatically</p>}
        </div>
      ))}
    </div>
  );
}

function Inbox() {
  const [typed, setTyped] = useState(0);
  const reply = "Thanks for reaching out. Here is how we would start.";
  useEffect(() => {
    let c: { stop: () => void } | undefined;
    const t = setTimeout(() => {
      c = animate(0, reply.length, { duration: 2.2, ease: "linear", onUpdate: (x) => setTyped(Math.floor(x)) });
    }, 1200);
    return () => { clearTimeout(t); c?.stop(); };
  }, []);
  const done = typed >= reply.length;
  const rows = [["Website form", "New enquiry", "Need a website for our business"], ["WhatsApp", "New message", "Can we book a call this week?"], ["Email", "New enquiry", "Question about hosting and support"]];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
      <div className="sm:col-span-2 flex flex-col gap-2">
        {rows.map((r, i) => (
          <motion.div key={r[2]} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.2 }} className={`rounded-lg p-2.5 border ${i === 0 ? "bg-white/10 border-white/20" : "bg-white/[0.03] border-white/10"}`}>
            <p className="text-[#1a8fff] text-[10px] font-medium">{r[0]}</p>
            <p className="text-white text-xs font-medium">{r[1]}</p>
            <p className="text-white/45 text-[11px] truncate">{r[2]}</p>
          </motion.div>
        ))}
      </div>
      <div className="sm:col-span-3 liquid-glass rounded-xl p-4 flex flex-col">
        <p className="text-white/45 text-[11px] mb-2">Website form</p>
        <div className="rounded-lg bg-white/[0.06] p-3 text-sm text-white/80 mb-3 self-start max-w-[85%]">Need a website for our business. What does it take?</div>
        <div className="mt-auto rounded-lg border border-white/15 bg-black/30 p-3 text-sm text-white/80 min-h-[64px]">
          {reply.slice(0, typed)}
          {!done && <span className="inline-block w-px h-4 bg-white/70 align-middle ml-0.5 animate-pulse" />}
        </div>
        <div className="mt-2 flex justify-end">
          <motion.span animate={{ opacity: done ? 1 : 0.35, scale: done ? [1, 1.08, 1] : 1 }} className="inline-flex items-center gap-1.5 rounded-full bg-white text-black text-xs font-medium px-3 py-1.5">
            {done ? <><Check size={12} /> Sent</> : <><Send size={12} /> Send</>}
          </motion.span>
        </div>
      </div>
    </div>
  );
}

function Automations() {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    const ts = [0, 1, 2, 3].map((i) => setTimeout(() => setStep(i), 700 + i * 1100));
    return () => ts.forEach(clearTimeout);
  }, []);
  const nodes = [
    { icon: Globe, t: "Form submitted", s: "Website" },
    { icon: Users, t: "Added to CRM", s: "Tagged as new lead" },
    { icon: Mail, t: "Welcome email", s: "Sent instantly" },
    { icon: Bell, t: "Team notified", s: "Follow-up task created" },
  ];
  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-2 items-stretch">
        {nodes.map((n, i) => (
          <div key={n.t} className="relative">
            <motion.div animate={{ borderColor: step >= i ? "rgba(0,212,232,0.7)" : "rgba(255,255,255,0.1)", backgroundColor: step >= i ? "rgba(0,212,232,0.08)" : "rgba(255,255,255,0.03)" }} className="rounded-xl border p-3 h-full">
              <n.icon size={16} className={step >= i ? "text-[#00d4e8]" : "text-white/40"} />
              <p className="text-white text-xs font-medium mt-2 leading-tight">{n.t}</p>
              <p className="text-white/40 text-[11px] mt-0.5 leading-tight">{n.s}</p>
              {step >= i && <Check size={12} className="text-[#28c840] mt-2" />}
            </motion.div>
            {i < 3 && <ArrowRight size={12} className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-white/30 z-10" />}
          </div>
        ))}
      </div>
      <p className="mt-5 text-white/50 text-sm">Routine follow-ups run on their own, so your team can focus on the work itself.</p>
    </div>
  );
}

export default function HeroDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = inView && !reduce && !paused;
  const navRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cursorY, setCursorY] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => { setTab((t) => (t + 1) % TABS.length); setCycle((c) => c + 1); }, DURATION);
    return () => clearTimeout(id);
  }, [playing, tab]);

  useEffect(() => {
    const el = navRefs.current[tab];
    if (el) setCursorY(el.offsetTop + el.offsetHeight / 2);
  }, [tab]);

  const T = TABS[tab];
  const select = (i: number) => { setTab(i); setCycle((c) => c + 1); };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-2xl overflow-hidden border border-white/10 bg-[#0a0c10]/90 backdrop-blur-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.7)]"
    >
      <div className="h-11 flex items-center gap-3 px-5 border-b border-white/10 bg-black/30">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" /><span className="w-3 h-3 rounded-full bg-[#febc2e]" /><span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="text-xs text-white/50 mx-auto -translate-x-3">app.martinezknight.com/{T.label.toLowerCase()}</span>
      </div>

      <div className="grid grid-cols-12 min-h-[440px]">
        <div className="hidden sm:block col-span-4 lg:col-span-3 border-r border-white/10 bg-black/20 p-4 relative">
          <div className="rounded-lg bg-white text-black text-xs font-semibold px-3 py-2.5 flex items-center gap-2 mb-5">
            <Zap size={14} /> One system, live
          </div>
          <nav className="flex flex-col gap-1 relative">
            {TABS.map((item, i) => (
              <div
                key={item.label}
                ref={(el) => { navRefs.current[i] = el; }}
                onClick={() => select(i)}
                className={`relative cursor-pointer flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${tab === i ? "bg-white/10 text-white" : "text-white/55 hover:bg-white/5"}`}
              >
                <span className="flex items-center gap-2.5"><item.icon size={15} />{item.label}</span>
              </div>
            ))}
            {/* animated cursor travelling the menu */}
            <motion.svg
              width="18" height="18" viewBox="0 0 24 24" className="absolute left-[70%] pointer-events-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] z-20"
              animate={{ top: cursorY - 4 }} transition={{ type: "spring", stiffness: 120, damping: 18 }}
            >
              <path d="M5 3l14 8-6 2-3 6z" fill="#fff" stroke="#000" strokeWidth="1.2" strokeLinejoin="round" />
            </motion.svg>
          </nav>
          <p className="absolute bottom-4 left-4 right-4 text-[10px] text-white/30">Hover to pause · click to explore</p>
        </div>

        <div className="col-span-12 sm:col-span-8 lg:col-span-9 p-5 md:p-7 flex flex-col">
          {/* mobile tab pills */}
          <div className="flex sm:hidden gap-2 mb-4 overflow-x-auto">
            {TABS.map((t, i) => (
              <button key={t.label} onClick={() => select(i)} className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap ${tab === i ? "bg-white text-black" : "bg-white/5 text-white/60"}`}>{t.label}</button>
            ))}
          </div>
          <div className="flex items-center justify-between mb-5">
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <p className="text-white text-sm font-semibold">{T.label}</p>
                <p className="text-white/40 text-xs mt-0.5">{T.sub}</p>
              </motion.div>
            </AnimatePresence>
            <div className="hidden sm:flex items-center gap-3 text-white/40"><Search size={16} /><Bell size={16} /></div>
          </div>

          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div key={`${tab}-${cycle}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                {tab === 0 && <Overview />}
                {tab === 1 && <CRM />}
                {tab === 2 && <Inbox />}
                {tab === 3 && <Automations />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* progress dots */}
          <div className="mt-5 flex gap-2">
            {TABS.map((t, i) => (
              <div key={t.label} className="h-0.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                {i === tab && playing && <motion.div key={`p${cycle}`} className="h-full bg-gradient-to-r from-[#00d4e8] to-[#1a8fff]" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: DURATION / 1000, ease: "linear" }} />}
                {i === tab && !playing && <div className="h-full w-full bg-white/30" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
