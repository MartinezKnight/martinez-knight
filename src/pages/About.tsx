import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Users2, LineChart, Rocket, Code2 } from "lucide-react";
import FadeIn from "../components/FadeIn";
import SectionHeading from "../components/SectionHeading";
import { ContactButton } from "../components/Buttons";
import { PROJECTS } from "../data/projects";
import { SERVICES } from "../data/services";
import { TEAM } from "../data/team";
import { asset } from "../lib/assets";
import { useTitle } from "../hooks/useTitle";

const STORY =
  "Martinez Knight Limited started in 2018 as a Human Resources Management and Consultancy firm, formally commencing operations in 2019. What began as a mission to enhance business growth through skilled workforce management has grown into a group spanning HR, data research, technology, and venture capital.";

function AnimatedText() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.3"] });
  const chars = STORY.split("");
  return (
    <p
      ref={ref}
      className="text-white font-medium text-left leading-relaxed"
      style={{ fontSize: "clamp(1.15rem, 2.1vw, 1.85rem)" }}
    >
      {chars.map((c, i) => {
        const start = i / chars.length;
        const end = start + 1 / chars.length;
        const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
        return (
          <motion.span key={i} style={{ opacity }}>
            {c}
          </motion.span>
        );
      })}
    </p>
  );
}

const STATS = [
  { value: `${PROJECTS.length}`, label: "Real client projects (Technology division)" },
  { value: "70+", label: "Brands served since 2019" },
  { value: `${SERVICES.length}`, label: "Connected technology service lines" },
];

const DIVISIONS = [
  {
    icon: Users2,
    name: "Human Resources Management & Consultancy",
    tag: "Our founding line of business",
    desc: "Tailored HR solutions integrated with each client's business objectives, ensuring a workforce that's skilled, motivated, and aligned with strategic goals.",
    services: [
      "Recruitment & Talent Acquisition",
      "Employee Training & Development",
      "Performance Management",
      "Employee Engagement & Retention Strategies",
      "HR Audits & Compliance",
      "Payroll & Benefits Management",
    ],
  },
  {
    icon: LineChart,
    name: "Data & Research Services",
    tag: "Data-driven decision-making",
    desc: "Cutting-edge data and research services for startups, SMEs, and corporates who need real insight, not guesswork.",
    services: [
      "Market Research & Feasibility Studies",
      "Data Collection & Analytics",
      "Consumer & Business Insights",
      "Industry Reports & White Papers",
      "Custom Research Solutions",
    ],
  },
  {
    icon: Rocket,
    name: "Venture Capital & Investment Services",
    tag: "Proposed new business line",
    desc: "Funding solutions and investment opportunities for startups and SMEs across Nigeria and beyond.",
    services: [
      "Seed Funding & Angel Investments",
      "Venture Capital Advisory & Fundraising",
      "Business Strategy & Growth Consulting",
      "Investment Portfolio Management",
      "Startup & Entrepreneur Support Programs",
    ],
  },
  {
    icon: Code2,
    name: "Martinez Knight Technology & Designs",
    tag: "Technology division, established 2021",
    desc: "IT and digital transformation services based in Wuse 2, Abuja. The Services, Work and Training sections of this website are part of this division.",
    services: [
      "Web & Mobile App Development",
      "IT Infrastructure Management",
      "Digital Marketing & Branding Solutions",
      "Graphic Design & UX/UI Development",
      "Technology Consulting & Support",
    ],
    featured: true,
  },
];

const APPROACH = [
  {
    title: "Client-Centric Focus",
    desc: "Every project is customized to align with our clients' specific objectives, ensuring measurable impact and success.",
  },
  {
    title: "Innovative Solutions",
    desc: "We leverage the latest tools, technologies, and industry insights to offer cutting-edge solutions across all service lines.",
  },
  {
    title: "Global Best Practices",
    desc: "Our methods and operations adhere to global standards in HR management, data research, technology, and venture capital.",
  },
  {
    title: "Ethical Practices",
    desc: "Integrity and professionalism are at the core of everything we do, ensuring transparency and accountability in all client engagements.",
  },
];

function SideHeading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
      <FadeIn delay={0}>
        <p className="text-muted text-xs tracking-[0.3em] uppercase mb-4">{eyebrow}</p>
        <SectionHeading>{children}</SectionHeading>
      </FadeIn>
    </div>
  );
}

export default function About() {
  useTitle("About");
  return (
    <div className="min-h-screen pt-32 pb-24 px-5 sm:px-8 md:px-10">
      <div className="max-w-[100rem] mx-auto">
        {/* intro: title left, story right */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <FadeIn delay={0}>
              <p className="text-muted text-xs tracking-[0.3em] uppercase mb-4">Our Story</p>
              <SectionHeading as="h1" className="mb-4">About Us</SectionHeading>
              <p className="text-white/40 text-xs">RC Number: 2732692 · Registered with the CAC of Nigeria</p>
            </FadeIn>
          </div>
          <div className="lg:col-span-7">
            <AnimatedText />
          </div>
        </div>

        {/* stats, full width */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-y border-white/10 mt-20">
          {STATS.map((s, i) => (
            <FadeIn key={s.label} delay={0.1 + i * 0.08}>
              <div className="px-0 sm:px-10 py-8 first:sm:pl-0">
                <div
                  className="font-bold bg-clip-text text-transparent leading-none"
                  style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)", backgroundImage: "linear-gradient(120deg, #00d4e8, #1a8fff)" }}
                >
                  {s.value}
                </div>
                <div className="mt-3 text-white/50 text-xs uppercase tracking-wide leading-snug max-w-[16rem]">{s.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* vision & mission */}
        <div className="mt-24 sm:mt-32 grid md:grid-cols-2 gap-6">
          <FadeIn delay={0}>
            <div className="liquid-glass rounded-2xl p-8 sm:p-10 h-full">
              <p className="text-cyan text-xs uppercase tracking-widest mb-4">Vision</p>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                To be a globally recognized, client-centric firm that partners with organizations to build
                sustainable human capital, drive data-based business insights, and foster innovative ventures
                across industries.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="liquid-glass rounded-2xl p-8 sm:p-10 h-full">
              <p className="text-cyan text-xs uppercase tracking-widest mb-4">Mission</p>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                To provide comprehensive and professional services in Human Resources, Data Research, Technology
                Solutions, and Venture Capital, delivering measurable value and impact through innovative
                approaches and operational excellence.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* four business lines */}
        <div className="mt-24 sm:mt-32 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <SideHeading eyebrow="What We Do">Four business lines, one group.</SideHeading>
          <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
            {DIVISIONS.map((d, i) => (
              <FadeIn key={d.name} delay={i * 0.06} y={24} className="h-full">
                <div className={`rounded-2xl p-6 sm:p-8 h-full ${d.featured ? "liquid-glass border border-cyan/25" : "border border-white/10"}`}>
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center mb-5">
                    <d.icon size={20} className="text-cyan" />
                  </div>
                  <p className="text-cyan text-[11px] uppercase tracking-widest mb-1">{d.tag}</p>
                  <h3 className="text-white text-lg font-semibold mb-2">{d.name}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">{d.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {d.services.map((s) => (
                      <span key={s} className="text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">{s}</span>
                    ))}
                  </div>
                  {d.featured && (
                    <Link to="/services" className="inline-block mt-4 text-sm text-cyan hover:underline">
                      Explore our technology services →
                    </Link>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* approach */}
        <div className="mt-24 sm:mt-32 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <SideHeading eyebrow="Our Approach">Results, delivered the right way.</SideHeading>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {APPROACH.map((a, i) => (
              <FadeIn key={a.title} delay={i * 0.06} y={20}>
                <div className="border-t border-white/10 pt-5">
                  <h3 className="text-white font-semibold text-base mb-2">{a.title}</h3>
                  <p className="text-white/55 text-sm sm:text-base leading-relaxed">{a.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* team */}
        <div className="mt-24 sm:mt-32 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <SideHeading eyebrow="The Team">One team, every discipline.</SideHeading>
          <div className="lg:col-span-8">
            {TEAM.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {TEAM.map((m, i) => (
                  <FadeIn key={m.name} delay={0.1 + i * 0.06}>
                    <div className="liquid-glass rounded-2xl p-6 text-center">
                      {m.photo ? (
                        <img src={asset(m.photo)} alt={m.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border border-white/10" />
                      ) : (
                        <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 mx-auto mb-4 flex items-center justify-center text-white/40 text-lg font-semibold">
                          {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                        </div>
                      )}
                      <p className="text-white font-semibold text-sm">{m.name}</p>
                      <p className="text-cyan text-xs mt-1">{m.role}</p>
                      {m.bio && <p className="text-white/45 text-xs mt-3 leading-relaxed">{m.bio}</p>}
                    </div>
                  </FadeIn>
                ))}
              </div>
            ) : (
              <FadeIn delay={0.15}>
                <p className="text-white/55 text-base sm:text-lg leading-relaxed max-w-2xl">
                  Our team consists of qualified professionals across HR, data analytics, technology, and
                  venture capital, committed to continuous professional development. Individual team
                  profiles are on their way here.
                </p>
              </FadeIn>
            )}
          </div>
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-20">
            <ContactButton label="Talk To Us" href="/contact?source=about-page" />
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
