import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, Brain, Code2, ExternalLink, FileDown,
  Github, Shield, Trophy, Sparkles, Mail, Linkedin,
  User, Pause, Play, Copy, Check, Send, Globe,
  Clock, ArrowUpRight, MapPin, ArrowUp
} from "lucide-react";
import { TextRotate } from "../components/ui/text-rotate";
import { CollectionSurfer } from "../components/ui/collection-surfer";
import { BlurText } from "../components/ui/portfolio-hero";
import { ConnoisseurStackInteractor, MenuItem } from "../components/ui/connoisseur-stack-interactor";
import FlipGallery, { FlipImageItem } from "../components/ui/flip-gallery";
import { LiquidMetalButton } from "../components/ui/liquid-metal-button";
import { cn } from "@/lib/utils";
import { TelemetryDock } from "@/components/TelemetryDock";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { PullCordLamp } from "@/components/ui/pull-cord-lamp";
import { Carousel_003 } from "@/components/ui/skiper49";
import ImgStack from "@/components/ui/image-stack";
import { LiquidGlass, LiquidGlassButton } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { FrostedFolderLookbook } from "@/components/ui/frosted-folder-lookbook";
import SphereImageGrid, { ImageData as SphereImageData } from "@/components/ui/img-sphere";
import { playChime, playThunk, playTick } from "@/lib/sfx";

/* ─────────────────────────────────────────
   Types & Interfaces
───────────────────────────────────────── */
type Project = {
  id: string;
  title: string;
  category: string;
  badge: string;
  problem: string;
  approach: string;
  whatIBuilt: string;
  outcome: string;
  techStack: string[];
  link?: string;
  github?: string;
  image: string;
};

type ContactLink = {
  name: string;
  url: string;
  download?: boolean;
  icon: React.ReactNode;
};

export default function Portfolio() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showHeroText, setShowHeroText] = useState(false);
  const [activeMediaProject, setActiveMediaProject] = useState<"iot" | "drone" | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const projectsSectionRef = useRef<HTMLDivElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  /* Video playback & timeupdate sync so text reliably shows in every loop and on scroll */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.play().catch(() => {});

    const checkTime = () => {
      if (!video) return;
      const t = video.currentTime;
      const shouldShow = t >= 3.0 && t <= 7.2;
      setShowHeroText((prev) => (prev !== shouldShow ? shouldShow : prev));
    };

    video.addEventListener("timeupdate", checkTime);
    video.addEventListener("seeked", checkTime);

    // Fallback: check interval every 200ms to ensure smooth updates even on background tabs
    const interval = setInterval(checkTime, 200);

    return () => {
      video.removeEventListener("timeupdate", checkTime);
      video.removeEventListener("seeked", checkTime);
      clearInterval(interval);
    };
  }, []);

  /* ── Data ── */
  const projects: Project[] = [
    {
      id: "01",
      title: "CYZEN AI — AI Security & Threat Automation Platform",
      category: "AI Security & Automation",
      badge: "Multi-Agent Security",
      problem:
        "Teams and endpoints lack automated, developer-friendly security workflows that combine rapid threat analysis with actionable remediation.",
      approach:
        "Engineered a unified AI security automation platform combining Python-driven threat analysis, multi-agent security workflows, and high-throughput LLM orchestration (LLaMA 3.3 via Groq).",
      whatIBuilt:
        "Built 6 integrated security automation modules: Automated Phishing Analyzer, Password Posture Auditor, Incident Response Playbook Generator, 24/7 AI Security Advisor, Web Posture Analyzer, and Security Education Hub.",
      outcome:
        "Shipped a production AI security platform delivering automated threat classification and sub-second remediation guidance.",
      techStack: ["Python", "LLaMA 3.3", "Groq", "FastAPI", "React", "Supabase"],
      link: "https://cyzenai.netlify.app",
      image: "/projects/project-cyzen.jpg",
    },
    {
      id: "02",
      title: "Security Header & Web Posture Inspector",
      category: "Application Security (AppSec)",
      badge: "OWASP AppSec Scanner",
      problem:
        "Web applications frequently ship with misconfigured HTTP security headers, leaving APIs and frontends exposed to XSS, clickjacking, and downgrade attacks.",
      approach:
        "Constructed an automated Application Security (AppSec) scanner auditing HTTP response headers and web posture against OWASP baselines.",
      whatIBuilt:
        "Designed security header scoring logic, CSP directive parsing, HSTS validation, and developer-friendly remediation reports.",
      outcome:
        "Enables engineers to rapidly audit web posture weaknesses and enforce production browser security controls.",
      techStack: ["Python", "AppSec", "OWASP", "REST API", "React"],
      image: "/projects/project-security-header.jpg",
    },
    {
      id: "03",
      title: "NIVORA — Privacy-First AI Wellness Companion",
      category: "Full-Stack GenAI SaaS",
      badge: "Privacy-First AI",
      problem:
        "Personal wellness tools often compromise user privacy or produce unstructured, unreliable LLM outputs.",
      approach:
        "Built an end-to-end AI SaaS product with Python, FastAPI, Next.js, and LLMs structured around a log, understand, personalize, act, review, and learn workflow with strict privacy-first data handling.",
      whatIBuilt:
        "Engineered structured LLM output validation, privacy-preserving data pipelines, personalized action loops, and a responsive full-stack interface.",
      outcome:
        "Shipped a complete privacy-first GenAI product with deterministic schema validation and personalized user workflows.",
      techStack: ["Python", "FastAPI", "Next.js", "LLMs", "Structured Outputs"],
      github: "https://github.com/MDIbrahim08/Nivora",
      image: "/projects/project-visara.jpg",
    },
    {
      id: "04",
      title: "PulseBLR — Real-Time AI Route Strategy Planner",
      category: "AI Product Architecture",
      badge: "5-Agent LLM Pipeline",
      problem:
        "Standard navigation apps fail to synthesize dynamic, multi-modal routing strategies for complex urban traffic like Bangalore.",
      approach:
        "Architected a 5-agent LLM orchestration pipeline processing real-time city signals to generate a single, self-validated route strategy.",
      whatIBuilt:
        "Engineered real-time API orchestration, a multi-lingual voice-to-intent pipeline, and aggregated transit fare comparisons.",
      outcome:
        "Launched a production full-stack AI product delivering self-validating route strategies and voice interaction.",
      techStack: ["React", "TypeScript", "LLM Orchestration", "Python", "Node.js"],
      link: "https://pulseblr.netlify.app",
      image: "/projects/project-pulseblr.jpg",
    },
  ];

  const skillGroups = [
    {
      title: "AI & PRODUCT ENGINEERING",
      skills: [
        "Multi-Agent Systems & LLM Orchestration",
        "RAG Pipelines & Structured Outputs",
        "Python, FastAPI & Node.js",
        "Next.js, React & Full-Stack SaaS",
        "LLM APIs (Groq, LLaMA 3.3, OpenRouter)",
      ],
    },
    {
      title: "AI SECURITY & APPSEC",
      skills: [
        "OWASP LLM Top 10 & MITRE ATLAS",
        "Prompt Injection Defense & Guardrails",
        "Application Security (AppSec) & API Security",
        "Python Security Automation & Scanning",
        "Threat Modeling & IAM Fundamentals",
      ],
    },
    {
      title: "CLOUD, SYSTEMS & DELIVERY",
      skills: [
        "REST APIs & Secure Authentication",
        "Git, GitHub Actions & CI/CD",
        "Cloud Deployment (Vercel, Linux, Docker)",
        "Client Product Delivery (S&i Digital Studio)",
      ],
    },
  ];

  const skillMenuItems: MenuItem[] = [
    {
      num: "01",
      name: "AI & MULTI-AGENT",
      clipId: "clip-original",
      image: "/clay-ai-brain.jpg",
      skills: [
        "Multi-Agent LLM Pipelines",
        "LLaMA 3.3 70B & Groq API",
        "Automated Threat Analysis (Python)",
        "Self-Verifying AI Agents",
        "Python & Applied Data Science",
      ]
    },
    {
      num: "02",
      name: "CYBER SECURITY",
      clipId: "clip-hexagons",
      image: "/clay-cyber-shield.jpg",
      skills: [
        "Threat Triage & SOC Operations",
        "IAM & Cloud Access Governance",
        "Phishing Detection Models",
        "Web Posture Hardening (CSP/HSTS)",
        "OWASP Baselines & Burp Suite",
      ]
    },
    {
      num: "03",
      name: "CLOUD & SYSTEMS",
      clipId: "clip-pixels",
      image: "/clay-cloud-system.jpg",
      skills: [
        "React 19 & TypeScript",
        "Modern Claymorphism UI",
        "Node.js & Express REST APIs",
        "PostgreSQL & Supabase",
        "Vite & CI/CD Cloud Deployments",
      ]
    }
  ];

  const achievements = [
    {
      title: "2nd Place Overall — GeeksforGeeks Hackfest, Bangalore",
      desc: "Secured 2nd place overall competing against engineering teams across Bangalore.",
      num: "01",
      tag: "HACKATHON WINNER",
    },
    {
      title: "1st Place — Prompt to Product",
      desc: "Awarded 1st place for building a production-grade generative AI web application.",
      num: "02",
      tag: "AI INNOVATION",
    },
    {
      title: "2nd Place — Website & App Development",
      desc: "Recognized for innovation, UX/UI excellence, clean architecture, and technical execution.",
      num: "03",
      tag: "FULL STACK AWARD",
    },
  ];

  const achievementImages: FlipImageItem[] = [
    {
      title: "GeeksforGeeks Hackfest — 2nd Place Overall",
      subtitle: "Hackfest Powered by GeeksforGeeks Classroom Program · ₹15,000 Award",
      tag: "HACKATHON WINNER",
      url: "/achievements/award-geeksforgeeks-hackfest.png",
    },
    {
      title: "Ticket to Finale — GeeksforGeeks Hackfest",
      subtitle: "2nd Runner-Up Prize & Finale Qualification · Bangalore",
      tag: "FINALE QUALIFIER",
      url: "/achievements/award-geeksforgeeks-finale.png",
    },
    {
      title: "1st Place — Prompt to Product (OJAS 2K26)",
      subtitle: "Chanakya University Intra-University Fest · School of Engineering",
      tag: "AI INNOVATION",
      url: "/achievements/award-prompt-to-product.png",
    },
    {
      title: "2nd Place — Website & App Development",
      subtitle: "OJAS 2K26 Technical Competition · Chanakya University",
      tag: "FULL STACK AWARD",
      url: "/achievements/award-app-dev.png",
    },
    {
      title: "OJAS 2K26 University Championship Trophy",
      subtitle: "Chanakya University Engineering Recognition & Celebration",
      tag: "ACADEMIC EXCELLENCE",
      url: "/achievements/award-ojas-trophy.png",
    },
    {
      title: "2nd Place — Poster Presentation (LAKE 2026)",
      subtitle: "Big Data Satellite Analytics · 15th Biennial Lake Symposium (IISc)",
      tag: "IISC COLLABORATION",
      url: "/achievements/award-lake2026-poster.jpg",
    },
    {
      title: "Sahyadri Young Ecologist Award — LAKE 2026",
      subtitle: "Best Presentation (UG Poster II Prize) · EWRG, CES, IISc Bangalore",
      tag: "BEST PRESENTATION",
      url: "/achievements/award-lake2026-certificate.jpg",
    },
    {
      title: "3rd Place — Capture The Flag (OJAS 2K26)",
      subtitle: "Chanakya University Intra-University Fest · School of Engineering",
      tag: "CYBERSECURITY CTF",
      url: "/achievements/award-ojas-ctf.jpg",
    },
  ];

  const contactLinks: ContactLink[] = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/mohammed-ibrahim-b837812a4/", icon: <Linkedin size={16} /> },
    { name: "GitHub", url: "https://github.com/MDIbrahim08", icon: <Github size={16} /> },
    { name: "Download PDF Resume", url: "/resume/mohammed_ibrahim_resume.pdf", download: true, icon: <FileDown size={16} /> },
    { name: "Email Ibrahim", url: "mailto:mi5062254@gmail.com", icon: <Mail size={16} /> },
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  };

  return (
    <div className="relative min-h-screen text-white font-body bg-[#07080a] selection:bg-white selection:text-black">
            <div className="noise-overlay" />

      {/* Aesthetic Hanging Pull-Cord Lamp (Light/Dark Toggle) */}
      <div className="fixed top-[64px] right-2 sm:right-8 z-50 w-16 h-32 sm:w-24 sm:h-44 pointer-events-auto">
        <PullCordLamp
          size="fill"
          shade="dome"
          bulb="clear"
          finish="aluminium"
          sound={true}
          defaultOn={typeof window !== "undefined" ? document.documentElement.classList.contains("light") : false}
          label="Pull cord to toggle light and dark mode"
          onChange={(lit) => {
            document.documentElement.classList.toggle("light", lit);
            document.documentElement.classList.toggle("dark", !lit);
            localStorage.setItem("theme", lit ? "light" : "dark");
          }}
        />
      </div>

      {/* ═══ SLEEK GLASS NAVBAR ════════════════════════════════ */}
      <nav className="fixed top-0 w-full z-50 py-4 px-6 md:px-12 flex justify-between items-center backdrop-blur-md bg-[#07080a]/40 border-b border-white/5">
        <LiquidGlass appearance="dark" refraction={12} className="rounded-full px-4 py-2 flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-white/90" />
          <span className="font-display font-black text-xs md:text-sm tracking-tight text-white">
            MOHAMMED IBRAHIM · AI & SECURITY
          </span>
        </LiquidGlass>

        <div className="hidden md:flex clay-glass-pill px-6 py-2.5 gap-8 text-[10px] tracking-[0.25em] font-bold uppercase text-white/70">
          {["Hero Reel", "About", "Projects", "Skills", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "")}`} className="hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>

        <LiquidMetalButton
          label="Hire Ibrahim"
          href="mailto:mi5062254@gmail.com"
        />
      </nav>

      {/* ═══ STAGE 1: HERO VIDEO SECTION (Top Full Screen Page) ═══ */}
      <section id="heroreel" className="relative h-screen w-full flex items-center overflow-hidden bg-black">
        
        {/* Full Stage Video Container */}
        <div className="absolute inset-0 w-full h-full">
          <video
            ref={videoRef}
            src="/scene-hero.mp4"
            loop
            muted
            autoPlay
            playsInline
            preload="auto"
            className="w-full h-full object-cover brightness-[1.06] contrast-[1.05] saturate-[1.08]"
          />
        </div>

        {/* Premium Animated Text Block in Right Corner */}
        <div className="absolute bottom-20 left-5 right-24 top-auto md:bottom-auto md:top-28 md:left-auto md:right-14 lg:right-20 z-20 max-w-[92vw] sm:max-w-md md:max-w-lg pointer-events-none md:text-right">
          <AnimatePresence>
            {showHeroText && (
              <motion.div
                initial={{ opacity: 0, x: 25, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 15, scale: 0.85, filter: "blur(10px)" }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="text-left pointer-events-auto space-y-3 pr-3 sm:pr-6 overflow-visible"
              >
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-[10px] tracking-[0.18em] font-mono font-black text-white/60 uppercase">
                    AI & SECURITY
                  </span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black leading-[0.92] tracking-tight text-white uppercase overflow-visible">
                  MOHAMMED<br />IBRAHIM
                </h1>
                <p className="text-xs md:text-sm text-white/80 font-light tracking-wide flex items-center gap-1.5">
                  <span>Building systems that</span>
                  <TextRotate
                    texts={[
                      "work!",
                      "fancy ✽",
                      "right",
                      "fast",
                      "fun",
                      "rock",
                      "🕶️🕶️🕶️",
                    ]}
                    mainClassName="text-black px-2.5 py-0.5 bg-white rounded-md overflow-hidden inline-flex justify-start font-mono font-bold"
                    staggerFrom={"last"}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-120%" }}
                    staggerDuration={0.025}
                    splitLevelClassName="overflow-hidden pb-0.5"
                    transition={{ type: "spring", damping: 30, stiffness: 400 }}
                    rotationInterval={2000}
                  />
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Video Control Overlay (Sleek circular obsidian glass button positioned directly over the Gemini star watermark) */}
        <div className="absolute bottom-3 sm:bottom-4 md:bottom-5 right-12 sm:right-16 md:right-20 z-20 flex items-center justify-center">
          <button
            onClick={togglePlay}
            title={isPlaying ? "Pause Stage Reel" : "Play Stage Reel"}
            className="clay-glass-pill w-20 h-20 sm:w-22 sm:h-22 rounded-full flex items-center justify-center text-white hover:text-white transition-[transform,border-color,background-color] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 shadow-xl bg-[#090b0e] border border-white/30 hover:border-white/60 hover:scale-105 backdrop-blur-2xl group"
          >
            {isPlaying ? (
              <Pause size={24} className="text-white fill-white group-hover:scale-110 transition-transform" />
            ) : (
              <Play size={24} className="text-white fill-white ml-0.5 group-hover:scale-110 transition-transform" />
            )}
          </button>
        </div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-6 md:left-12 z-20"
        >
          <a href="#about" className="flex items-center gap-2.5 text-white/50 hover:text-white transition-colors">
            <span className="text-[9px] font-mono tracking-[0.18em] uppercase font-bold">SCROLL DOWN TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>
        </motion.div>

      </section>

      {/* ═══ STAGE 2: PREMIUM BLACK CLAYMORPHISM CONTENT BELOW HERO ═══ */}
      <main className="relative z-10 bg-[#07080a]">

        {/* ═══ ABOUT SECTION (Typography + Pill Portrait Hero Style) ═══ */}
        <section id="about" className="py-28 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
          <div className="max-w-[1200px] mx-auto text-center">
            
            {/* Header Tag */}
            <motion.div {...fadeUp} className="mb-4">
              <span className="text-[10px] tracking-[0.18em] font-mono font-bold text-white/60 uppercase">
                About Ibrahim
              </span>
            </motion.div>

            {/* Giant Name with Centered Pill Portrait */}
            <motion.div {...fadeUp} className="relative my-6 sm:my-10 flex items-center justify-center select-none">
              
              {/* Giant Background Typography */}
              <div className="w-full text-center space-y-1 sm:space-y-2">
                <div>
                  <BlurText
                    text="MOHAMMED"
                    delay={60}
                    animateBy="letters"
                    direction="top"
                    className="font-display font-black text-[55px] sm:text-[100px] md:text-[145px] lg:text-[180px] leading-[0.75] tracking-tighter uppercase justify-center whitespace-nowrap text-white"
                  />
                </div>
                <div>
                  <BlurText
                    text="IBRAHIM"
                    delay={60}
                    animateBy="letters"
                    direction="bottom"
                    className="font-display font-black text-[55px] sm:text-[100px] md:text-[145px] lg:text-[180px] leading-[0.75] tracking-tighter uppercase justify-center whitespace-nowrap text-white"
                  />
                </div>
              </div>

              {/* Floating Pill Profile Photo (User's Original Photo) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-[75px] h-[125px] sm:w-[105px] sm:h-[175px] md:w-[130px] md:h-[215px] lg:w-[150px] lg:h-[250px] rounded-full overflow-hidden shadow-2xl border-2 border-white/20 transition-transform duration-500 hover:scale-110 cursor-pointer bg-neutral-900">
                  <img
                    src="/profile.png"
                    alt="Mohammed Ibrahim"
                    className="w-full h-full object-cover brightness-95 hover:brightness-105 transition-[filter] duration-200"
                  />
                </div>
              </div>

            </motion.div>

            {/* Tagline Below Portrait */}
            <motion.div {...fadeUp} className="max-w-2xl mx-auto my-8">
              <BlurText
                text="Bridging AI Intelligence with Enterprise Security."
                delay={80}
                animateBy="words"
                direction="top"
                className="text-base sm:text-xl md:text-2xl font-bold tracking-tight text-white justify-center"
              />
              <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed mt-3">AI Product Engineer &amp; AI Security Engineer shipping production GenAI applications and automated security tooling. I combine full-stack AI engineering (Python, FastAPI, Next.js, RAG, multi-agent systems) with practical LLM defense and application security—building systems that are genuinely useful and hard to break. Alongside building products like NIVORA and CYZEN AI, I run S&amp;i Digital Studio, delivering production web systems for real business clients.</p>
            </motion.div>

            {/* Academic & Skill Badges */}
            <motion.div {...fadeUp} className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto pt-2">
              <span className="clay-badge px-3.5 py-1.5 text-[10px] font-mono font-bold text-white">
                BCA (Honours) · Minor in Cybersecurity · Chanakya University
              </span>
              <span className="clay-badge px-3.5 py-1.5 text-[10px] font-mono font-bold text-zinc-300">
                Cybersecurity Minor · Chanakya University
              </span>
              {["AI Security Engineering", "OWASP LLM Top 10", "Multi-Agent AI & RAG", "Security Automation (Python)", "AppSec & API Security", "Full-Stack GenAI"].map((item) => (
                <span key={item} className="clay-badge px-3 py-1.5 text-[9px] font-mono text-white/70">
                  {item}
                </span>
              ))}
            </motion.div>

          </div>
        </section>

        {/* ═══ PROJECTS SECTION (All-Visible Glass Cards Grid) ═══ */}
        <section id="projects" className="py-24 px-6 md:px-12 border-t border-white/5 relative">
          <div className="max-w-[1200px] mx-auto">
            <motion.div {...fadeUp} className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] tracking-[0.18em] font-mono font-bold text-white/60 uppercase mb-2 block">
                  SELECTED WORK
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-black text-white">Building Intelligent, Secure AI Products.</h2>
              </div>
              <p className="text-xs font-mono text-white/50 max-w-sm">
                Production AI, multi-agent systems, and cyber-defense tools built end-to-end.
              </p>
            </motion.div>

            <div className="mb-14 rounded-2xl overflow-hidden border border-white/10">
              <FrostedFolderLookbook
                title="Projects"
                subtitle="AI · Security · Systems"
                line="Mohammed Ibrahim"
                footer="Click to open"
                wordmark="Projects"
                openLabel="Open projects"
                closeLabel="Close projects"
                tint="#9ca3af"
                background="transparent"
                height="620px"
                                sheets={[
                  {
                    image: "/projects/project-cyzen.jpg",
                    code: "01 · Live ↗",
                    title: "CYZEN AI",
                    detail: "AI Security & Threat Automation",
                    href: "https://cyzenai.netlify.app",
                  },
                  {
                    image: "/projects/project-security-header.jpg",
                    code: "02 · AppSec",
                    title: "Web Posture Inspector",
                    detail: "OWASP HTTP Header Auditing",
                  },
                  {
                    image: "/projects/project-visara.jpg",
                    code: "03 · GitHub ↗",
                    title: "NIVORA",
                    detail: "Privacy-First AI Wellness SaaS",
                    href: "https://github.com/MDIbrahim08/Nivora",
                  },
                  {
                    image: "/projects/project-pulseblr.jpg",
                    code: "04 · Live ↗",
                    title: "PulseBLR",
                    detail: "5-Agent Urban Route Engine",
                    href: "https://pulseblr.netlify.app",
                  },
                  {
                    image: "/projects/project-toto.jpg",
                    code: "05 · Live ↗",
                    title: "Toto (TrustOS)",
                    detail: "Zero-Permission AI Cyber Guardian",
                    href: "https://meet-toto.netlify.app/",
                  },
                  {
                    image: "/iot-workshop/iot-1.jpg",
                    code: "06 · IoT",
                    title: "SmartSense IoT",
                    detail: "Click to view photos ↗",
                    onSelect: () => setActiveMediaProject("iot"),
                  },
                  {
                    image: "/projects/drone-gcs-photo.jpg",
                    code: "07 · UAV",
                    title: "Custom UAV GCS",
                    detail: "Click to play video ↗",
                    onSelect: () => setActiveMediaProject("drone"),
                  },
                ]}
              />
            </div>
          </div>
        </section>

        {/* ═══ SKILLS SECTION (GSAP Interactive SVG Morphing Showcase) ═══ */}
        <section id="skills" className="py-24 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
          <div className="max-w-[1200px] mx-auto">
            
            <motion.div {...fadeUp} className="mb-10">
              <span className="text-[10px] tracking-[0.18em] font-mono font-bold text-white/60 uppercase mb-2 block">
                Interactive Stack & Domains
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-black text-white">
                SKILLS MATRIX.
              </h2>
            </motion.div>

            <motion.div {...fadeUp} className="clay-glass-card border-white/10 overflow-hidden">
              <ConnoisseurStackInteractor items={skillMenuItems} />
            </motion.div>

          </div>
        </section>

        {/* ═══ ACHIEVEMENTS SECTION (3D Interactive Sphere) ═══ */}
        <section id="achievements" className="py-24 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
          <div className="max-w-[1200px] mx-auto">
            <motion.div {...fadeUp} className="mb-8 text-center">
              <span className="text-[10px] tracking-[0.18em] font-mono font-bold text-white/60 uppercase mb-2 block">
                VERIFIED RECOGNITIONS & CERTIFICATES
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-white">
                ACHIEVEMENTS & AWARDS.
              </h2>
              <p className="text-xs font-mono text-white/50 mt-2">
                Drag to rotate the 3D sphere · Click any badge to inspect
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="flex justify-center items-center py-4">
              <SphereImageGrid
                images={Array.from({ length: 24 }, (_, idx) => {
                  const item = achievementImages[idx % achievementImages.length];
                  return {
                    id: `ach-${idx}`,
                    src: item.url,
                    alt: item.title,
                    title: item.title,
                    description: item.subtitle,
                  } as SphereImageData;
                })}
                containerSize={typeof window !== 'undefined' ? Math.min(520, window.innerWidth - 32) : 340}
                sphereRadius={typeof window !== 'undefined' ? Math.min(200, Math.round((window.innerWidth - 32) * 0.38)) : 130}
                dragSensitivity={0.8}
                momentumDecay={0.96}
                maxRotationSpeed={6}
                baseImageScale={0.16}
                hoverScale={1.3}
                autoRotate={true}
                autoRotateSpeed={0.22}
                className="max-w-full"
              />
            </motion.div>
          </div>
        </section>

        {/* ═══ LEADERSHIP SECTION ═══ */}
        <section id="leadership" className="py-24 px-6 md:px-12 border-t border-white/5 relative">
          <div className="max-w-[1200px] mx-auto">
            <motion.div {...fadeUp} className="mb-12">
              <span className="text-[10px] tracking-[0.18em] font-mono font-bold text-white/60 uppercase mb-2 block">
                CAMPUS & COMMUNITY GOVERNANCE
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-white">
                LEADERSHIP.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                {...fadeUp}
                className="glass-project-card rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/60">
                    Current Role
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/10 border border-white/15 text-white/85">
                    Club President
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  President — Sentinels Club, Chanakya University
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  Serving as President of the Sentinels Club at Chanakya University, overseeing all student-led technical and community wings—including NSS operations—driving campus-wide cybersecurity, engineering, and social-impact initiatives.
                </p>
              </motion.div>

              <motion.div
                {...fadeUp}
                className="glass-project-card rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/60">
                    4-Year Tenure
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/10 border border-white/15 text-white/85">
                    NSS Leadership
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  President — National Service Scheme (NSS)
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  Led Chanakya University&apos;s NSS chapter from freshman year onward, coordinating student volunteers, civic outreach drives, and community service programs—now integrated under the Sentinels Club.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══ CONTACT SECTION ══════════════════════════════════ */}
        <section id="contact" className="py-36 px-6 md:px-12 text-center border-t border-white/5">
          <div className="max-w-[1200px] mx-auto space-y-6">
            
            <motion.div {...fadeUp} className="space-y-3">
              <span className="text-[10px] tracking-[0.2em] font-mono font-bold text-white/60 uppercase">
                GET IN TOUCH
              </span>
              <h2 className="font-display text-4xl sm:text-6xl font-black text-white">
                LET'S CONNECT.
              </h2>
              <p className="max-w-md mx-auto text-xs sm:text-sm text-white/50 font-light leading-relaxed">
                Building AI-powered security tooling and production GenAI products. Open to AI Security Engineering, AppSec, and AI Product Engineering internships.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="flex flex-wrap justify-center gap-3 pt-2">
              {contactLinks.map((link) => (
                <LiquidGlassButton
                  key={link.name}
                  asChild
                  appearance="dark"
                  size="sm"
                  interactive
                  className="px-6 py-3 text-xs font-mono font-bold uppercase tracking-wider text-white/90 hover:text-white"
                >
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={link.download ? "Mohammed_Ibrahim_Resume.pdf" : undefined}
                    onClick={() => (link.download ? playChime() : playTick())}
                  >
                    {link.icon}
                    {link.name}
                  </a>
                </LiquidGlassButton>
              ))}
            </motion.div>

          </div>
        </section>

        {/* ═══ FOOTER ═══════════════════════════════════════════ */}
        <footer className="py-8 px-6 border-t border-white/5 text-center bg-[#050608]">
          <p className="text-[9px] font-mono tracking-widest text-white/30 uppercase">
            © 2026 MOHAMMED IBRAHIM · ALL RIGHTS RESERVED · VERIFIED PORTFOLIO OWNER · BENGALURU, INDIA
          </p>
        </footer>

      </main>
      {/* Frosted Glass Media Modal for IoT & Drone Projects */}
      <AnimatePresence>
        {activeMediaProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMediaProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90svh] overflow-y-auto rounded-3xl border border-white/15 bg-[#0b0e14]/90 backdrop-blur-2xl p-4 sm:p-6 text-white shadow-2xl space-y-3 sm:space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/60 block mb-0.5">
                    {activeMediaProject === "drone" ? "07 · HARDWARE & UAV" : "06 · EMBEDDED SYSTEMS & IOT"}
                  </span>
                  <h3 className="font-display text-lg sm:text-2xl font-bold leading-tight">
                    {activeMediaProject === "drone"
                      ? "Custom UAV Ground Control Station (GCS)"
                      : "SmartSense IoT — Proximity & Alert System"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMediaProject(null)}
                  aria-label="Close modal"
                  className="rounded-full border border-white/15 bg-white/10 hover:bg-white/20 px-3 py-1 text-xs font-mono cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-white/75 leading-relaxed">
                {activeMediaProject === "drone"
                  ? "Engineered a custom Ground Control Station (GCS) and wireless telemetry bridge with a teammate using IoT microcontrollers (Arduino Uno, FlySky FS-iA6B receiver) to establish direct laptop-based flight control over a quadcopter UAV."
                  : "Engineered a versatile embedded IoT sensing module for automated vehicle parking assistance and general-purpose proximity monitoring, featuring real-time distance telemetry and an expressive OLED status-feedback interface."}
              </p>

              {activeMediaProject === "drone" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                  <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/50 h-[220px] sm:h-[280px]">
                    <video
                      src="/projects/drone-gcs-demo.mp4"
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/50 h-[220px] sm:h-[280px]">
                    <img
                      src="/projects/drone-gcs-photo.jpg"
                      alt="Custom UAV GCS hardware bench"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <ImgStack
                    images={[
                      "/iot-workshop/iot-1.jpg",
                      "/iot-workshop/iot-2.jpg",
                      "/iot-workshop/iot-3.jpg",
                      "/iot-workshop/iot-4.jpg",
                    ]}
                  />
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider">
                    Tap or swipe card to cycle photos
                  </span>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
