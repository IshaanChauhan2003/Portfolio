import { useCallback, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Server,
  Smartphone,
  Zap
} from 'lucide-react';
import resumePdfUrl from '@/assets/Ishaan Resume.pdf';
import BorderGlow from '@/components/BorderGlow';
import ShinyText from '@/components/ShinyText';
import TextType from '@/components/TextType';
import { education, experience, profile, projects, skills } from '@/data/resume';

interface PortfolioWebsiteProps {
  onSwitchToEditor: () => void;
}

const skillGroups = [
  { label: 'Programming', values: skills.programmingLanguages },
  { label: 'Frontend', values: skills.frontendDevelopment },
  { label: 'Backend', values: skills.backendDevelopment },
  { label: 'Tools', values: skills.toolsAndTechnologies }
] as const satisfies readonly Record<string, never>[];

const stats = [
  { value: '8+', label: 'Project modules' },
  { value: '2 Years', label: 'Industry experience' },
  { value: 'Full Stack', label: 'Frontend + backend' }
] as const satisfies readonly Record<string, never>[];

const marqueeSkills = [
  'React.js',
  'React Native',
  'Expo',
  'Node.js',
  'MongoDB',
  'Agora',
  'Socket.io',
  'Razorpay',
  'AWS',
  'Python'
] as const;

const primaryGlow = ['#28d6a1', '#ff7e56', '#7bb7ff'];
const coolGlow = ['#28d6a1', '#7bb7ff', '#c084fc'];
const warmGlow = ['#ff7e56', '#f472b6', '#ffd166'];

gsap.registerPlugin(ScrollTrigger);

const PortfolioWebsite = ({ onSwitchToEditor }: PortfolioWebsiteProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-copy', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12
      });

      gsap.from('.gsap-hero-panel', {
        y: 48,
        rotateX: 8,
        opacity: 0,
        duration: 1,
        delay: 0.18,
        ease: 'power3.out'
      });

      gsap.to('.gsap-scanline', {
        xPercent: 110,
        duration: 5,
        repeat: -1,
        ease: 'none'
      });

      gsap.to('.gsap-float', {
        y: -12,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.22
      });

      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((item) => {
        gsap.from(item, {
          y: 44,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 84%',
            once: true
          }
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen overflow-y-auto bg-[#070a0d] text-[#eef6f3] font-sans selection:bg-[#28d6a1]/30"
    >
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:54px_54px]" />
        <div className="gsap-scanline absolute -left-full top-0 h-full w-full bg-[linear-gradient(90deg,transparent,rgba(40,214,161,0.08),transparent)]" />
        <div className="absolute inset-x-0 top-0 h-[520px] bg-[linear-gradient(135deg,rgba(40,214,161,0.22),transparent_34%,rgba(255,126,86,0.16)_68%,transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(7,10,13,0.92)_72%)]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070a0d]/82 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <motion.span
              whileHover={{ rotate: -5, scale: 1.04 }}
              className="flex h-10 w-10 items-center justify-center rounded-md bg-[#28d6a1] text-sm font-black text-[#07100d]"
            >
              IC
            </motion.span>
            <span>
              <span className="block text-sm font-bold leading-none text-white">{profile.name}</span>
              <span className="block text-xs text-[#8ea19c]">{profile.title}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-[#a8b8b3] md:flex">
            <a className="transition hover:text-[#28d6a1]" href="#work">Work</a>
            <a className="transition hover:text-[#28d6a1]" href="#skills">Skills</a>
            <a className="transition hover:text-[#28d6a1]" href="#education">Education</a>
            <a className="transition hover:text-[#28d6a1]" href="#contact">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={useCallback(() => onSwitchToEditor(), [onSwitchToEditor])}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 text-sm font-bold text-white transition hover:border-[#28d6a1]/70 hover:bg-[#28d6a1]/10"
            >
              <Code2 size={16} />
              <span className="hidden sm:inline">Code Editor</span>
            </motion.button>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={resumePdfUrl}
              download="Ishaan_Chauhan_Resume.pdf"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#ff7e56] px-3 text-sm font-black text-[#130906] shadow-[0_0_28px_rgba(255,126,86,0.28)] transition hover:bg-[#ff9b78]"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Resume</span>
            </motion.a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.78fr)] lg:px-8 lg:py-24">
            <div className="flex flex-col justify-center">
              <p className="gsap-hero-copy mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#28d6a1]/35 bg-[#28d6a1]/10 px-3 py-1 text-sm font-bold text-[#7ff0cf] shadow-[0_0_24px_rgba(40,214,161,0.12)]">
                <Monitor size={15} />
                {profile.availability}
              </p>
              <h1 className="gsap-hero-copy max-w-4xl text-5xl font-black leading-[1.02] tracking-normal text-white md:text-7xl">
                {profile.name}
              </h1>
              <motion.div
                initial={{ opacity: 0, x: -34 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.75, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 max-w-3xl"
              >
                <p className="text-xl font-semibold leading-relaxed md:text-2xl">
                  <ShinyText
                    text={`${profile.role} creating fast web apps, mobile experiences, admin systems, payments, and live KYC workflows.`}
                    speed={2.4}
                    delay={0.1}
                    color="#c8d7d3"
                    shineColor="#ffffff"
                    spread={150}
                    direction="left"
                  />
                </p>
                <div className="mt-3 text-lg font-black text-[#7ff0cf] md:text-xl">
                  <TextType
                    texts={[
                      'React.js dashboards with sharp UI motion.',
                      'React Native + Expo apps for real product flows.',
                      'Node.js, MongoDB, sockets, Agora, and Razorpay integrations.'
                    ]}
                    typingSpeed={58}
                    deletingSpeed={32}
                    pauseDuration={1300}
                    showCursor
                    cursorCharacter="_"
                    cursorBlinkDuration={0.55}
                    variableSpeedEnabled
                    variableSpeedMin={42}
                    variableSpeedMax={86}
                  />
                </div>
              </motion.div>
              <div className="gsap-hero-copy mt-8 flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ y: -3, boxShadow: '0 18px 48px rgba(40,214,161,0.2)' }}
                  whileTap={{ scale: 0.98 }}
                  href="#work"
                  className="inline-flex h-12 items-center gap-2 rounded-md bg-[#28d6a1] px-5 text-sm font-black text-[#06110e] transition hover:bg-[#79f2cf]"
                >
                  View Work
                  <ArrowUpRight size={17} />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  href={`mailto:${profile.email}`}
                  className="inline-flex h-12 items-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 text-sm font-black text-white transition hover:border-[#ff7e56]/70 hover:bg-[#ff7e56]/10"
                >
                  <Mail size={17} />
                  Contact Me
                </motion.a>
              </div>

              <dl className="gsap-hero-copy mt-10 grid max-w-2xl grid-cols-3 border-y border-white/10">
                {stats.map((item) => (
                  <div key={item.label} className="py-4 pr-4">
                    <dt className="text-2xl font-black text-[#ff7e56]">{item.value}</dt>
                    <dd className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#8ea19c]">{item.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="gsap-hero-panel grid content-center gap-4">
              <motion.div
                whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
                className="shadow-[0_30px_90px_rgba(0,0,0,0.42)]"
              >
                <BorderGlow
                  animated
                  backgroundColor="#10171a"
                  borderRadius={8}
                  glowRadius={32}
                  glowColor="160 80 65"
                  colors={primaryGlow}
                  fillOpacity={0.32}
                >
                  <div className="overflow-hidden rounded-md">
                    <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
                      <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                      <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                      <span className="h-3 w-3 rounded-full bg-[#28d6a1]" />
                      <span className="ml-2 text-xs font-semibold text-[#8ea19c]">ishaan.profile.ts</span>
                    </div>
                    <div className="p-5 font-mono text-sm leading-7">
                      <p><span className="text-[#7bb7ff]">const</span> <span className="text-[#ffd166]">developer</span> = {'{'}</p>
                      <p className="pl-4"><span className="text-[#8bdcff]">stack</span>: <span className="text-[#ffb493]">"React + React Native"</span>,</p>
                      <p className="pl-4"><span className="text-[#8bdcff]">backend</span>: <span className="text-[#ffb493]">"Node, Express, MongoDB"</span>,</p>
                      <p className="pl-4"><span className="text-[#8bdcff]">integrations</span>: <span className="text-[#ffb493]">"Razorpay, Agora, Sockets"</span>,</p>
                      <p>{'};'}</p>
                    </div>
                  </div>
                </BorderGlow>
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                <motion.div whileHover={{ y: -5 }} className="gsap-float">
                  <BorderGlow backgroundColor="#0f171a" borderRadius={8} glowRadius={22} glowColor="160 80 65" colors={coolGlow} fillOpacity={0.24}>
                    <div className="p-4">
                      <Smartphone className="mb-4 text-[#28d6a1]" size={26} />
                      <p className="text-sm font-black text-white">Mobile Apps</p>
                      <p className="mt-2 text-sm leading-6 text-[#a8b8b3]">Loan, travel, and social app flows using React Native and Expo.</p>
                    </div>
                  </BorderGlow>
                </motion.div>
                <motion.div whileHover={{ y: -5 }} className="gsap-float">
                  <BorderGlow backgroundColor="#0f171a" borderRadius={8} glowRadius={22} glowColor="18 95 70" colors={warmGlow} fillOpacity={0.24}>
                    <div className="p-4">
                      <Server className="mb-4 text-[#ff7e56]" size={26} />
                      <p className="text-sm font-black text-white">API Work</p>
                      <p className="mt-2 text-sm leading-6 text-[#a8b8b3]">Backend APIs, sockets, KYC, and payment gateway integrations.</p>
                    </div>
                  </BorderGlow>
                </motion.div>
              </div>
            </aside>
          </div>

          <div className="border-t border-white/10 bg-[#0b1013]/70 py-4">
            <div className="flex overflow-hidden">
              <motion.div
                className="flex min-w-max gap-3 px-3"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              >
                {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
                  <span key={`${skill}-${index}`} className="rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-[#c8d7d3]">
                    {skill}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section id="work" className="border-b border-white/10 bg-[#0a0f12]">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
            <div className="gsap-reveal mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-wide text-[#ff7e56]">Selected Work</p>
                <h2 className="mt-2 text-3xl font-black text-white md:text-4xl">Projects and feature modules</h2>
              </div>
              <motion.a
                whileHover={{ y: -2 }}
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-fit items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 text-sm font-bold transition hover:border-[#28d6a1]/70"
              >
                <Github size={16} />
                GitHub
              </motion.a>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {projects.map((project, index) => (
                <motion.div
                  key={project.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
                  whileHover={{ y: -8 }}
                  className="h-full"
                >
                  <BorderGlow
                    className="h-full"
                    backgroundColor="#11181c"
                    borderRadius={8}
                    glowRadius={28}
                    glowColor={index % 2 === 0 ? '160 80 65' : '18 95 70'}
                    colors={index % 2 === 0 ? coolGlow : warmGlow}
                    fillOpacity={0.22}
                  >
                    <article className="h-full p-5">
                      <p className="text-xs font-black uppercase tracking-wide text-[#28d6a1]">{project.category}</p>
                      <h3 className="mt-3 text-lg font-black leading-snug text-white">{project.name}</h3>
                      <p className="mt-3 text-sm leading-6 text-[#a8b8b3]">{project.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span key={tech} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-bold text-[#c8d7d3]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  </BorderGlow>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="border-b border-white/10">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[0.72fr_1fr] lg:px-8">
            <div className="gsap-reveal">
              <p className="text-sm font-black uppercase tracking-wide text-[#28d6a1]">Technical Skills</p>
              <h2 className="mt-2 text-3xl font-black text-white md:text-4xl">Tools used across web, mobile, and backend work</h2>
              <div className="mt-8">
                <BorderGlow backgroundColor="#0f171a" borderRadius={8} glowRadius={24} glowColor="18 95 70" colors={warmGlow} fillOpacity={0.22}>
                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <Zap className="text-[#ff7e56]" size={24} />
                      <p className="text-sm font-bold leading-6 text-[#c8d7d3]">
                        Focused on responsive UI, performance, real-time flows, notifications, payments, and practical API integrations.
                      </p>
                    </div>
                  </div>
                </BorderGlow>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {skillGroups.map((group) => (
                <motion.section
                  key={group.label}
                  whileHover={{ y: -5 }}
                  className="gsap-reveal"
                >
                  <BorderGlow backgroundColor="#11181c" borderRadius={8} glowRadius={24} glowColor="160 80 65" colors={coolGlow} fillOpacity={0.2}>
                    <div className="p-5">
                      <h3 className="text-sm font-black uppercase tracking-wide text-white">{group.label}</h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {group.values.map((value) => (
                          <span key={value} className="rounded-md bg-[#28d6a1]/10 px-3 py-1.5 text-sm font-bold text-[#7ff0cf]">
                            {value}
                          </span>
                        ))}
                      </div>
                    </div>
                  </BorderGlow>
                </motion.section>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="border-b border-white/10 bg-[#0a0f12]">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-2 lg:px-8">
            <section className="gsap-reveal">
              <div className="mb-6 flex items-center gap-3">
                <GraduationCap className="text-[#ff7e56]" size={28} />
                <h2 className="text-3xl font-black text-white">Education</h2>
              </div>
              <div className="grid gap-4">
                {education.map((item) => (
                  <motion.div key={item.degree} whileHover={{ x: 6 }}>
                    <BorderGlow backgroundColor="#11181c" borderRadius={8} glowRadius={24} glowColor="18 95 70" colors={warmGlow} fillOpacity={0.2}>
                      <article className="p-5">
                        <p className="text-lg font-black text-white">{item.degree}</p>
                        <p className="mt-2 text-sm font-semibold text-[#c8d7d3]">{item.institution}</p>
                        <p className="mt-1 text-sm text-[#8ea19c]">{item.location} | {item.duration}</p>
                      </article>
                    </BorderGlow>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="gsap-reveal">
              <div className="mb-6 flex items-center gap-3">
                <BriefcaseBusiness className="text-[#28d6a1]" size={28} />
                <h2 className="text-3xl font-black text-white">Experience</h2>
              </div>
              {experience.map((item) => (
                <motion.div key={item.company} whileHover={{ y: -5 }}>
                  <BorderGlow backgroundColor="#11181c" borderRadius={8} glowRadius={26} glowColor="160 80 65" colors={primaryGlow} fillOpacity={0.2}>
                    <article className="p-5">
                      <p className="text-lg font-black text-white">{item.role}</p>
                      <p className="mt-2 text-sm font-semibold text-[#c8d7d3]">{item.company} | {item.duration}</p>
                      <ul className="mt-4 space-y-2 text-sm leading-6 text-[#a8b8b3]">
                        {item.highlights.slice(0, 5).map((highlight) => (
                          <li key={highlight} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#28d6a1]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </BorderGlow>
                </motion.div>
              ))}
            </section>
          </div>
        </section>

        <section id="contact">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[0.8fr_1fr] lg:px-8">
            <div className="gsap-reveal">
              <p className="text-sm font-black uppercase tracking-wide text-[#ff7e56]">Contact</p>
              <h2 className="mt-2 text-3xl font-black text-white md:text-4xl">Let us build something useful</h2>
              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                href={resumePdfUrl}
                download="Ishaan_Chauhan_Resume.pdf"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-[#ff7e56] px-5 text-sm font-black text-[#130906] shadow-[0_0_32px_rgba(255,126,86,0.22)] transition hover:bg-[#ff9b78]"
              >
                <Download size={17} />
                Download Resume
              </motion.a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <motion.div whileHover={{ y: -5 }}>
                <BorderGlow backgroundColor="#11181c" borderRadius={8} glowRadius={24} glowColor="18 95 70" colors={warmGlow} fillOpacity={0.2}>
                  <a className="block p-4" href={`mailto:${profile.email}`}>
                    <Mail className="mb-3 text-[#ff7e56]" size={22} />
                    <p className="text-sm font-black text-white">Email</p>
                    <p className="mt-1 break-all text-sm text-[#a8b8b3]">{profile.email}</p>
                  </a>
                </BorderGlow>
              </motion.div>
              <motion.div whileHover={{ y: -5 }}>
                <BorderGlow backgroundColor="#11181c" borderRadius={8} glowRadius={24} glowColor="160 80 65" colors={coolGlow} fillOpacity={0.2}>
                  <a className="block p-4" href={`tel:${profile.phone}`}>
                    <Phone className="mb-3 text-[#28d6a1]" size={22} />
                    <p className="text-sm font-black text-white">Phone</p>
                    <p className="mt-1 text-sm text-[#a8b8b3]">{profile.phone}</p>
                  </a>
                </BorderGlow>
              </motion.div>
              <motion.div whileHover={{ y: -5 }}>
                <BorderGlow backgroundColor="#11181c" borderRadius={8} glowRadius={24} glowColor="215 90 75" colors={coolGlow} fillOpacity={0.2}>
                  <a className="block p-4" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mb-3 text-[#7bb7ff]" size={22} />
                    <p className="text-sm font-black text-white">LinkedIn</p>
                    <p className="mt-1 text-sm text-[#a8b8b3]">Open profile</p>
                  </a>
                </BorderGlow>
              </motion.div>
              <motion.div whileHover={{ y: -5 }}>
                <BorderGlow backgroundColor="#11181c" borderRadius={8} glowRadius={24} glowColor="160 80 65" colors={primaryGlow} fillOpacity={0.2}>
                  <a className="block p-4" href={profile.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mb-3 text-white" size={22} />
                    <p className="text-sm font-black text-white">GitHub</p>
                    <p className="mt-1 text-sm text-[#a8b8b3]">View repositories</p>
                  </a>
                </BorderGlow>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-5 py-6 text-center text-sm text-[#8ea19c]">
        <span className="inline-flex items-center gap-2">
          <MapPin size={15} />
          {profile.location}
        </span>
      </footer>
    </div>
  );
};

export { PortfolioWebsite };
export default PortfolioWebsite;
