import { lazy, Suspense, useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { Github, Linkedin, Terminal, BookOpen, Mail, Menu, X, ArrowUp, ArrowUpRight, Download } from "lucide-react";
const Scene = lazy(() => import("./Scene"));
import { LINKS, NAV, ROLES, STATS, SKILLS, EXPERIENCE, PROJECTS, CERTS, BLOGS, ACHIEVEMENTS } from "./data";

const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;
const SOCIALS = [
  { label: "LinkedIn", href: LINKS.linkedin, Icon: Linkedin },
  { label: "GitHub", href: LINKS.github, Icon: Github },
  { label: "TryHackMe", href: LINKS.thm, Icon: Terminal },
  { label: "Medium", href: LINKS.medium, Icon: BookOpen },
];
const TOOLS = ["Burp Suite", "Nmap", "Wireshark", "Metasploit", "Kali Linux", "Gobuster", "HackTheBox", "TryHackMe", "PortSwigger", "Python", "scikit-learn", "Scapy"];

const btnPrimary = "inline-flex items-center gap-2 bg-(--color-accent) text-(--color-canvas) font-display font-bold uppercase tracking-wider px-6 py-3.5 text-xs hover:bg-(--color-ink) transition focus-visible:ring-2 ring-(--color-ink) outline-none";
const btnGhost = "inline-flex items-center gap-2 border border-(--color-ink)/50 text-(--color-ink) font-display font-bold uppercase tracking-wider px-6 py-3.5 text-xs hover:border-(--color-accent) hover:text-(--color-accent) transition focus-visible:ring-2 ring-(--color-accent) outline-none";

function Socials({ text = false }: { text?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      {SOCIALS.map(({ label, href, Icon }) => (
        <a key={label} href={href} {...EXT} aria-label={label} title={label}
          className={`inline-flex items-center gap-2 border border-(--color-line) bg-(--color-canvas)/60 text-(--color-muted) hover:text-(--color-accent) hover:border-(--color-accent) transition focus-visible:ring-2 ring-(--color-accent) outline-none font-display text-xs uppercase tracking-wider ${text ? "px-5 py-3" : "p-3"}`}>
          <Icon size={18} />{text && label}
        </a>
      ))}
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { rootMargin: "0px 0px 120px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ animationDelay: `${delay}ms` }} className={`reveal ${className}`}>{children}</div>;
}

const GL = "01#/<>{}$%&*+=ABCDEFXZ";
function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState(text);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    const run = () => {
      const start = performance.now(), dur = 900;
      const tick = (t: number) => {
        const k = Math.min((t - start) / dur, 1);
        setOut(text.split("").map((c, i) => (c === " " || i < k * text.length ? c : GL[Math.floor(Math.random() * GL.length)])).join(""));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text]);
  return <span ref={ref} className={className} aria-label={text}>{out}</span>;
}

function Section({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <Reveal>
        <div className="flex items-end gap-4 sm:gap-6 mb-12 sm:mb-16">
          <span className="outline-acc font-display font-extrabold text-6xl sm:text-8xl leading-none">{n}</span>
          <div className="pb-1 sm:pb-3 min-w-0">
            <p className="font-display text-[11px] tracking-[0.3em] text-(--color-accent) uppercase">// finding_{n}</p>
            <h2 className="font-display font-extrabold uppercase text-2xl sm:text-4xl leading-tight break-words"><Scramble text={title} /></h2>
          </div>
        </div>
      </Reveal>
      {children}
    </section>
  );
}

function Panel({ children, className = "", as = "div", href }: { children: ReactNode; className?: string; as?: "div" | "a"; href?: string }) {
  const ref = useRef<HTMLDivElement & HTMLAnchorElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current!; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
    if (matchMedia("(pointer: fine)").matches) el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 7}deg) translateZ(0)`;
  };
  const leave = () => { ref.current!.style.transform = ""; };
  const common = { ref, onMouseMove: move, onMouseLeave: leave, className: `panel ${className}`, style: { transition: "transform .25s ease-out, border-color .3s, box-shadow .3s" } };
  return as === "a" ? <a {...common} href={href} {...EXT}>{children}</a> : <div {...common}>{children}</div>;
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const el = ref.current!; let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const mv = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; el.style.opacity = "1"; el.dataset.hot = (e.target as HTMLElement).closest("a,button") ? "1" : "0"; };
    const loop = () => { x += (tx - x) * 0.25; y += (ty - y) * 0.25; el.style.transform = `translate(${x}px,${y}px)`; raf = requestAnimationFrame(loop); };
    addEventListener("pointermove", mv); raf = requestAnimationFrame(loop);
    return () => { removeEventListener("pointermove", mv); cancelAnimationFrame(raf); document.documentElement.classList.remove("has-cursor"); };
  }, []);
  return (
    <div ref={ref} aria-hidden style={{ opacity: 0 }} className="fixed top-0 left-0 z-[70] pointer-events-none hidden [@media(pointer:fine)]:block">
      <div className="-ml-4 -mt-4 h-8 w-8 border border-(--color-accent) transition-transform duration-200 relative">
        <span className="absolute left-1/2 top-[-6px] h-[6px] w-px bg-(--color-accent)" /><span className="absolute left-1/2 bottom-[-6px] h-[6px] w-px bg-(--color-accent)" />
        <span className="absolute top-1/2 left-[-6px] w-[6px] h-px bg-(--color-accent)" /><span className="absolute top-1/2 right-[-6px] w-[6px] h-px bg-(--color-accent)" />
      </div>
    </div>
  );
}

const LOGS = [
  ["scan", "nmap -sV target.lab"],
  ["found", "port 443 open · TLS ok"],
  ["probe", "testing input: ' OR 1=1 --"],
  ["alert", "SQLi flagged · CVSS 9.8"],
  ["exploit", "payload blocked in lab"],
  ["report", "findings written · fix advised"],
];
const BLIPS = [[62, 30], [28, 42], [70, 68], [38, 74], [52, 52]];

function ThreatRadar() {
  const [n, setN] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= LOGS.length + 2 ? 1 : v + 1)), 1400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative max-w-[280px] border border-(--color-accent)/70 bg-(--color-panel)/70 backdrop-blur overflow-hidden" role="img" aria-label="Animated threat radar scanning for vulnerabilities">
      <div className="flex items-center justify-between px-3 py-2 border-b border-(--color-line) font-display text-[10px] uppercase tracking-widest">
        <span className="text-(--color-accent)">● live scan</span><span className="text-(--color-muted)">lab-net</span>
      </div>
      <div className="relative aspect-square m-3">
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#ff6a1f" stopOpacity="0" /><stop offset="1" stopColor="#ff6a1f" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          {[48, 36, 24, 12].map((r) => <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#ff6a1f" strokeOpacity="0.25" strokeWidth="0.4" />)}
          <path d="M50 2V98M2 50H98" stroke="#ff6a1f" strokeOpacity="0.2" strokeWidth="0.4" />
          <g className="radar-sweep"><path d="M50 50 L98 50 A48 48 0 0 0 83 16 Z" fill="url(#sweep)" /><line x1="50" y1="50" x2="98" y2="50" stroke="#ff6a1f" strokeWidth="0.8" /></g>
          <path d="M50 40 L59 43.5 V51 C59 56 55 59.5 50 61.5 C45 59.5 41 56 41 51 V43.5 Z" fill="#0d0c0b" stroke="#ece7dd" strokeWidth="1" />
          <path d="M46 50 l3 3 l5 -6" fill="none" stroke="#ff6a1f" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          {BLIPS.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="1.6" fill="#ff6a1f" className="radar-blip" style={{ animationDelay: `${i * 0.8}s` }} />
              <circle cx={x} cy={y} r="1.6" fill="none" stroke="#ff6a1f" strokeWidth="0.4" className="radar-ping" style={{ animationDelay: `${i * 0.8}s` }} />
            </g>
          ))}
        </svg>
      </div>
      <div className="px-3 pb-3 h-[132px] overflow-hidden font-display text-[10px] leading-relaxed" aria-hidden>
        {LOGS.slice(0, Math.min(n, LOGS.length)).slice(-5).map(([k, m]) => (
          <p key={k} className={`truncate ${k === "alert" ? "text-(--color-accent)" : "text-(--color-muted)"}`}><span className="text-(--color-accent)">[{k}]</span> {m}</p>
        ))}
        <span className="caret" />
      </div>
    </div>
  );
}

function Typing() {
  const [i, setI] = useState(0), [n, setN] = useState(0), [del, setDel] = useState(false);
  useEffect(() => {
    const w = ROLES[i];
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI((i + 1) % ROLES.length); }
    }, !del && n === w.length ? 1400 : del ? 28 : 65);
    return () => clearTimeout(t);
  }, [n, del, i]);
  return <span>{ROLES[i].slice(0, n)}<span className="caret" /></span>;
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const [prog, setProg] = useState(0);
  const [active, setActive] = useState("Home");
  useEffect(() => {
    const onScroll = () => { setTop(scrollY > 700); setProg(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); };
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.getAttribute("data-nav")!)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((n) => { const el = document.getElementById(n.toLowerCase()); if (el) { el.setAttribute("data-nav", n); io.observe(el); } });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <>
      <Suspense fallback={null}><Scene /></Suspense>
      <Cursor />
      <div className="fixed top-0 left-0 h-[2px] bg-(--color-accent) z-[65]" style={{ width: `${prog * 100}%` }} />
      <header className="fixed top-0 inset-x-0 z-50 bg-(--color-canvas)/70 backdrop-blur-md border-b border-(--color-line)">
        <nav className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
          <a href="#home" className="font-display font-extrabold tracking-tight">VP<span className="text-(--color-accent)">/</span>SEC</a>
          <ul className="hidden lg:flex gap-6 font-display text-[11px] uppercase tracking-widest">
            {NAV.map((n, i) => (
              <li key={n}><a href={`#${n.toLowerCase()}`} className={`py-2 transition hover:text-(--color-accent) ${active === n ? "text-(--color-accent)" : "text-(--color-muted)"}`}><span className="opacity-50">0{i}</span> {n}</a></li>
            ))}
          </ul>
          <button className="lg:hidden p-2 text-(--color-accent)" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </nav>
        {open && (
          <ul className="lg:hidden border-t border-(--color-line) bg-(--color-canvas) px-5 py-3 font-display uppercase tracking-widest text-sm">
            {NAV.map((n) => (<li key={n}><a href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-3 text-(--color-muted) hover:text-(--color-accent)">{n}</a></li>))}
          </ul>
        )}
      </header>

      <main className="relative z-10">
        <section id="home" className="relative min-h-screen flex items-end sm:items-center pt-24 pb-10">
          <div className="mx-auto max-w-6xl px-5 w-full">
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-(--color-accent) mb-5">[ target acquired · navi mumbai, in ]</p>
            <h1 className="font-display font-extrabold uppercase leading-[0.88] text-[clamp(3.2rem,12vw,10rem)] tracking-tighter">
              <span className="glitch block" data-text="Vinayak">Vinayak</span>
              <span className="glitch outline block" data-text="Pawar">Pawar</span>
            </h1>
            <p className="font-display text-lg sm:text-2xl mt-6 text-(--color-accent) min-h-[2.6em] sm:min-h-[1.5em]"><span className="text-(--color-muted)">&gt; </span><Typing /></p>
            <p className="mt-2 text-[11px] sm:text-xs font-display text-(--color-muted) max-w-2xl uppercase tracking-wider leading-relaxed">Cybersecurity Undergraduate | Web Application Penetration Tester | VAPT and Ethical Hacking | Digital Forensics and ML-based Threat Detection</p>
            <p className="mt-6 max-w-xl text-(--color-ink)/85 leading-relaxed">Cybersecurity undergraduate focused on web application penetration testing, VAPT, digital forensics and ML-based threat detection. I find vulnerabilities, write clear reports, and build tools that detect attacks.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={btnPrimary}>View Projects</a>
              <a href="#contact" className={btnGhost}>Contact Me</a>
              <a href={LINKS.resume} {...EXT} className={btnGhost}><Download size={14} />Download Resume</a>
            </div>
            <div className="mt-6"><Socials /></div>
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-5 border border-(--color-line) bg-(--color-canvas)/60 backdrop-blur">
              {STATS.map(([v, l]) => (
                <div key={l} className="p-4 border-r border-b sm:border-b-0 border-(--color-line) last:border-r-0">
                  <dt className="font-display text-2xl font-extrabold text-(--color-accent)">{v}</dt>
                  <dd className="text-[11px] uppercase tracking-widest text-(--color-muted) mt-1">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="marquee-wrap overflow-hidden border-y border-(--color-line) bg-(--color-canvas)/80 backdrop-blur py-4" aria-hidden>
          <div className="marquee flex w-max gap-10 font-display font-extrabold uppercase text-2xl">
            {[...TOOLS, ...TOOLS].map((t, i) => (<span key={i} className={i % 2 ? "outline" : "text-(--color-accent)"}>{t} <span className="text-(--color-muted)">✕</span></span>))}
          </div>
        </div>

        <Section id="about" n="01" title="About">
          <div className="grid md:grid-cols-[280px_1fr] gap-10 items-start">
            <Reveal>
              <ThreatRadar />
            </Reveal>
            <Reveal delay={100}>
              <div className="space-y-4 text-(--color-ink)/80 leading-relaxed">
                <p>B.Tech student in IoT and Cybersecurity including Blockchain Technology at SIES Graduate School of Technology, Nerul, Navi Mumbai (2024 to 2028), CGPA 9.35/10.</p>
                <p>Hands-on with the penetration testing lifecycle (reconnaissance, exploitation, privilege escalation, reporting) using Burp Suite, Nmap, Wireshark, Metasploit and Kali Linux. Familiar with OWASP Top 10 and CVE/CVSS scoring.</p>
                <p>Completed the TryHackMe Jr Penetration Tester and AI Security learning paths, building OSCP-track skills on HackTheBox and TryHackMe.</p>
                <p>CTF finalist and admin team member of the OWASP Student Chapter at SIES GST, where I organised CTFs, ethical hacking workshops and awareness sessions for 100+ students. Won 1st Prize (PPT Presentation) and 2nd Prize (Elocution) in inter-college competitions.</p>
                <p className="font-display text-xs uppercase tracking-widest text-(--color-accent)">Navi Mumbai, Maharashtra, India</p>
              </div>
            </Reveal>
          </div>
        </Section>

        <Section id="skills" n="02" title="Skills">
          <div className="grid md:grid-cols-2 gap-5">
            {SKILLS.map(([g, items], i) => (
              <Reveal key={g} delay={(i % 2) * 80}>
                <Panel className="h-full p-6">
                  <h3 className="font-display font-extrabold uppercase text-(--color-accent) mb-4 text-sm tracking-wider"><span className="text-(--color-muted)">0{i + 1} / </span>{g}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => <span key={s} className="border border-(--color-line) px-2.5 py-1 text-xs hover:bg-(--color-accent) hover:text-(--color-canvas) hover:border-(--color-accent) transition">{s}</span>)}
                  </div>
                </Panel>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="experience" n="03" title="Experience">
          <ol className="relative border-l border-(--color-accent)/50 ml-2 space-y-10">
            {EXPERIENCE.map((e) => (
              <li key={e.role} className="pl-7 relative">
                <span className="absolute -left-[7px] top-3 h-3 w-3 rotate-45 bg-(--color-accent) shadow-[0_0_14px_var(--color-accent)]" />
                <Reveal>
                  <Panel className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display font-extrabold text-lg sm:text-xl">{e.role}</h3>
                      {e.ongoing && <span className="bg-(--color-accent) text-(--color-canvas) px-2.5 py-0.5 text-[11px] font-display font-bold uppercase tracking-wider">Ongoing</span>}
                    </div>
                    <p className="text-(--color-accent) font-display text-sm mt-2">{e.org}</p>
                    <p className="text-(--color-muted) font-display text-xs mt-1 uppercase tracking-widest">{e.date}</p>
                    <ul className="mt-5 space-y-2.5 text-(--color-ink)/80 text-sm leading-relaxed">
                      {e.points.map((p) => <li key={p} className="flex gap-3"><span className="text-(--color-accent)">▸</span><span>{p}</span></li>)}
                    </ul>
                  </Panel>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" n="04" title="Projects">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 70} className={p.featured ? "md:col-span-2 lg:col-span-3" : ""}>
                <Panel className={`h-full flex flex-col p-6 ${p.featured ? "sm:p-10 border-(--color-accent)/60" : ""}`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display text-[11px] uppercase tracking-[0.25em] text-(--color-muted)">proj_0{i + 1}</span>
                    {p.featured && <span className="bg-(--color-accent) text-(--color-canvas) font-display font-bold text-[11px] uppercase tracking-wider px-2.5 py-0.5">Featured</span>}
                  </div>
                  <h3 className={`font-display font-extrabold ${p.featured ? "text-xl sm:text-3xl max-w-3xl" : "text-lg"}`}>{p.title}</h3>
                  <p className={`mt-3 text-sm text-(--color-ink)/75 leading-relaxed flex-1 ${p.featured ? "max-w-3xl" : ""}`}>{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="text-(--color-accent) border border-(--color-accent)/40 px-2 py-0.5 text-[11px] font-display">{t}</span>)}</div>
                  <a href={p.url} {...EXT} className={`${btnGhost} mt-6 self-start`}><Github size={14} />View on GitHub</a>
                </Panel>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><a href={LINKS.github} {...EXT} className={btnPrimary}>View all projects on GitHub <ArrowUpRight size={14} /></a></div>
        </Section>

        <Section id="certifications" n="05" title="Certifications">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTS.map(([name, issuer, date], i) => (
              <Reveal key={name} delay={(i % 3) * 70}>
                <Panel as="a" href={LINKS.drive} className="block h-full p-6 outline-none focus-visible:ring-2 ring-(--color-accent)">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[11px] uppercase tracking-[0.25em] text-(--color-accent)">cert_0{i + 1}</span>
                    <ArrowUpRight size={18} className="text-(--color-muted)" />
                  </div>
                  <div className="my-5 h-px bg-gradient-to-r from-(--color-accent) to-transparent" />
                  <h3 className="font-display font-extrabold leading-snug">{name}</h3>
                  <p className="text-sm text-(--color-muted) mt-3">{issuer}</p>
                  <p className="text-xs font-display text-(--color-accent) mt-1 uppercase tracking-widest">{date}</p>
                </Panel>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><a href={LINKS.drive} {...EXT} className={btnPrimary}>View all certificates <ArrowUpRight size={14} /></a></div>
        </Section>

        <Section id="blogs" n="06" title="Blogs">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BLOGS.map(([t, u], i) => (
              <Reveal key={t} delay={(i % 3) * 70}>
                <Panel as="a" href={u} className="flex h-full flex-col p-6 outline-none focus-visible:ring-2 ring-(--color-accent)">
                  <span className="font-display text-[11px] uppercase tracking-[0.25em] text-(--color-muted)">log_0{i + 1}</span>
                  <h3 className="font-display font-extrabold mt-4 flex-1 text-lg leading-snug">{t}</h3>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-widest text-(--color-accent)">Read on Medium <ArrowUpRight size={14} /></span>
                </Panel>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><a href={LINKS.medium} {...EXT} className={btnPrimary}>More on Medium <ArrowUpRight size={14} /></a></div>
        </Section>

        <Section id="achievements" n="07" title="Achievements and Leadership">
          <div className="grid md:grid-cols-3 gap-5">
            {ACHIEVEMENTS.map((a, i) => (
              <Reveal key={a} delay={i * 70}>
                <Panel className="h-full p-6">
                  <span className="outline font-display font-extrabold text-5xl">0{i + 1}</span>
                  <p className="mt-4 text-sm text-(--color-ink)/80 leading-relaxed">{a}</p>
                </Panel>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" n="08" title="Contact">
          <Reveal>
            <Panel className="p-8 sm:p-14 text-center">
              <p className="font-display font-extrabold uppercase text-2xl sm:text-4xl leading-tight max-w-3xl mx-auto">Open to cybersecurity internships, VAPT and digital forensics opportunities.</p>
              <div className="mt-8 flex justify-center"><a href={LINKS.email} className={`${btnPrimary} break-all`}><Mail size={14} />vinayakpawar2518@gmail.com</a></div>
              <div className="mt-6 flex justify-center"><Socials text /></div>
            </Panel>
          </Reveal>
        </Section>
      </main>

      <footer className="relative z-10 border-t border-(--color-line) bg-(--color-canvas)/80 backdrop-blur py-8">
        <div className="mx-auto max-w-6xl px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-display text-xs uppercase tracking-widest text-(--color-muted)">© 2026 Vinayak Pawar</p>
          <Socials />
        </div>
      </footer>

      <button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-5 right-5 z-40 bg-(--color-accent) text-(--color-canvas) p-3 transition ${top ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <ArrowUp size={20} />
      </button>
    </>
  );
}
