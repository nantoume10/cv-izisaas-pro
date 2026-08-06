import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Download, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Youtube, 
  Instagram, 
  ArrowUpRight, 
  Sparkles, 
  Code, 
  Layers, 
  Compass, 
  CheckCircle2, 
  Send, 
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Experience Data derived from user answers
const EXPERIENCES = [
  {
    id: 'exp-1',
    period: '2021 — PRÉSENT',
    role: 'UI/UX Lead',
    company: 'Innovate Tech',
    location: 'Bamako & Remote',
    description: "Direction créative et technique de l'équipe UI/UX. Architecture du Design System d'entreprise et conception d'applications web haute performance.",
    tags: ['Design Systems', 'UI Architecture', 'React', 'Figma']
  },
  {
    id: 'exp-2',
    period: '2019 — 2021',
    role: 'Product Designer & Frontend Dev',
    company: 'AgencyX Digital',
    location: 'Paris & Distanciel',
    description: "Conception et prototypage interactif de produits SaaS complexes. Intégration de micro-animations et optimisation des performances frontend.",
    tags: ['React', 'CSS Animations', 'Prototypage', 'Figma']
  },
  {
    id: 'exp-3',
    period: '2017 — 2019',
    role: 'Web Designer & Développeur',
    company: 'DesignLab Studio',
    location: 'Bamako',
    description: "Création d'expériences web sur mesure, intégration responsive pixel-perfect et accompagnement de clients grands comptes.",
    tags: ['Web Design', 'UI Architecture', 'JavaScript', 'Tailwind']
  }
];

// Skills Data derived from user answers
const SKILLS = [
  { name: 'Design Systems', percentage: 96, category: 'Architecture & Design', icon: Layers, color: '#7B61FF' },
  { name: 'Figma', percentage: 92, category: 'Prototypage UI/UX', icon: Compass, color: '#00F0FF' },
  { name: 'React', percentage: 95, category: 'Frontend Development', icon: Code, color: '#7B61FF' },
  { name: 'CSS Animations', percentage: 90, category: 'Expérience & Motion', icon: Sparkles, color: '#FF61D2' },
  { name: 'UI Architecture', percentage: 94, category: 'Ingénierie Frontend', icon: CheckCircle2, color: '#00F0FF' }
];

// Education Data
const EDUCATION = [
  {
    year: '2017 — 2019',
    degree: 'Master en Génie Logiciel & UI Architecture',
    school: 'Université Internationale du Numérique',
    detail: 'Mention Très Bien — Spécialisation en interfaces immersives et systèmes distribués'
  },
  {
    year: '2014 — 2017',
    degree: 'Licence en Informatique & Web Design',
    school: 'Institut Supérieur des Technologies',
    detail: 'Major de promotion — Conception logicielle et ergonomie numérique'
  },
  {
    year: '2014',
    degree: 'Baccalauréat Scientifique',
    school: 'Lycée de l\'Excellence',
    detail: 'Option Mathématiques & Physique'
  }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('hero');
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const expRef = useRef(null);
  const skillsRef = useRef(null);
  const eduRef = useRef(null);
  const contactRef = useRef(null);

  // Handle Scroll & Navbar Morphs
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP Animations setup with context
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Hero Elements Stagger Entry
      gsap.fromTo(
        '.hero-anim',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.2
        }
      );

      // About Section Fade Up
      gsap.fromTo(
        '.about-anim',
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 80%',
          },
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out'
        }
      );

      // Experience Cards Slide In
      const expCards = gsap.utils.toArray('.exp-card');
      expCards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { x: index % 2 === 0 ? -40 : 40, opacity: 0 },
          {
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out'
          }
        );
      });

      // Skill Cards Progress Bar & Counter Animation
      const skillCards = gsap.utils.toArray('.skill-card');
      skillCards.forEach((card) => {
        const targetPercent = parseInt(card.getAttribute('data-percent') || '0', 10);
        const counterEl = card.querySelector('.skill-counter');
        const circleSvg = card.querySelector('.skill-circle-bar');

        ScrollTrigger.create({
          trigger: card,
          start: 'top 85%',
          onEnter: () => {
            // Animate SVG stroke
            if (circleSvg) {
              const radius = circleSvg.r.baseVal.value;
              const circumference = 2 * Math.PI * radius;
              const offset = circumference - (targetPercent / 100) * circumference;
              gsap.to(circleSvg, {
                strokeDashoffset: offset,
                duration: 1.5,
                ease: 'power2.out'
              });
            }

            // Animate Counter text
            if (counterEl) {
              let obj = { val: 0 };
              gsap.to(obj, {
                val: targetPercent,
                duration: 1.5,
                ease: 'power2.out',
                onUpdate: () => {
                  counterEl.innerText = `${Math.floor(obj.val)}%`;
                }
              });
            }
          }
        });
      });

      // Education Items Fade
      gsap.fromTo(
        '.edu-card',
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: eduRef.current,
            start: 'top 80%',
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out'
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // Download Simulated CV PDF Function
  const handleDownloadCV = () => {
    const cvText = `
BOUBACAR NANTOUME
Entrepreneur & Créateur de Contenu — Développeur Web
Email: boubacar.nantoume@example.com | Tel: +223 70 00 00 00
Portfolio: https://boubacar-nantoume.dev

À PROPOS:
Ingénieur logiciel senior passionné par l'architecture frontend, les performances web et la création d'expériences utilisateur exceptionnelles.

COMPÉTENCES CLÉS:
- Design Systems (96%)
- Figma (92%)
- React (95%)
- CSS Animations (90%)
- UI Architecture (94%)

EXPÉRIENCES PROFESSIONNELLES:
1. UI/UX Lead — Innovate Tech (2021 — Présent)
   Direction de l'équipe UI/UX, architecture du Design System et développement d'interfaces réactives.
2. Product Designer — AgencyX Digital (2019 — 2021)
   Conception de produits SaaS et prototypage haute fidélité.
3. Web Designer — DesignLab Studio (2017 — 2019)
   Création d'expériences web interactives sur mesure.

FORMATION:
- Master en Génie Logiciel & UI Architecture (2017 - 2019)
- Licence en Informatique & Web Design (2014 - 2017)
    `;

    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Boubacar_Nantoume_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactModalOpen(false);
      setFormState({ name: '', email: '', message: '' });
    }, 2500);
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A14] text-[#F0EFF4] font-sans selection:bg-[#7B61FF] selection:text-white">
      {/* SVG Noise Texture Overlay */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none opacity-[0.035] z-[99]" xmlns="http://www.w3.org/2000/svg">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>

      {/* Ambient Glowing Orbs Background */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#7B61FF]/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#00F0FF]/10 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="fixed top-[40%] right-[15%] w-[350px] h-[350px] bg-[#FF61D2]/10 rounded-full blur-[130px] pointer-events-none z-0" />

      {/* A. NAVBAR — Signature Flottante */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl">
        <nav 
          className={`flex items-center justify-between px-6 py-3.5 rounded-full transition-all duration-500 ${
            scrolled 
              ? 'glass-nav bg-[#0A0A14]/80 backdrop-blur-xl border border-[#7B61FF]/30 shadow-2xl shadow-[#7B61FF]/10' 
              : 'bg-transparent border border-white/10 backdrop-blur-md'
          }`}
        >
          {/* Brand Logo / Initials */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#7B61FF] to-[#00F0FF] p-[2px] shadow-lg shadow-[#7B61FF]/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0A0A14] rounded-full flex items-center justify-center font-bold text-sm tracking-wider text-white">
                BN
              </div>
            </div>
            <span className="hidden sm:inline font-bold text-sm tracking-tight text-white/90 group-hover:text-[#00F0FF] transition-colors">
              Boubacar Nantoume
            </span>
          </a>

          {/* Anchor Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#about" className="hover:text-[#00F0FF] transition-colors py-1">À propos</a>
            <a href="#experience" className="hover:text-[#00F0FF] transition-colors py-1">Expérience</a>
            <a href="#skills" className="hover:text-[#00F0FF] transition-colors py-1">Compétences</a>
            <a href="#education" className="hover:text-[#00F0FF] transition-colors py-1">Formation</a>
            <a href="#contact" className="hover:text-[#00F0FF] transition-colors py-1">Contact</a>
          </div>

          {/* CTA Download Button */}
          <button
            onClick={handleDownloadCV}
            className="btn-magnetic flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7B61FF] to-[#5D3EFE] text-white font-semibold text-xs tracking-wider uppercase shadow-lg shadow-[#7B61FF]/30 hover:shadow-[#7B61FF]/50 border border-white/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Télécharger CV</span>
          </button>
        </nav>
      </header>

      {/* B. HERO SECTION — La Première Impression */}
      <section 
        id="hero" 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden"
      >
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center z-10">
          {/* Profile Photo Placeholder with Glowing Border */}
          <div className="hero-anim mb-8 relative">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1 bg-gradient-to-tr from-[#7B61FF] via-[#00F0FF] to-[#FF61D2] glow-violet">
              <div className="w-full h-full rounded-full bg-[#121222] border-2 border-[#0A0A14] flex flex-col items-center justify-center overflow-hidden relative group">
                {/* Profile Visual */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#7B61FF]/20 to-transparent group-hover:scale-110 transition-transform duration-700" />
                <span className="font-bold text-3xl sm:text-4xl text-gradient-neon z-10">BN</span>
                <span className="text-[10px] font-mono-code tracking-widest uppercase text-[#00F0FF] mt-1 z-10">Digital Creator</span>
              </div>
            </div>
            {/* Status dot on photo */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A0A14]/90 border border-[#00F0FF]/40 backdrop-blur-md shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] pulse-dot" />
              <span className="text-[10px] font-mono-code uppercase tracking-wider text-white">Disponible</span>
            </div>
          </div>

          {/* Name Header */}
          <h1 className="hero-anim text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 text-gradient-neon">
            Boubacar Nantoume
          </h1>

          {/* Professional Title */}
          <p className="hero-anim text-xl sm:text-3xl font-serif-italic text-[#00F0FF] mb-8 max-w-2xl">
            Entrepreneur & Créateur de Contenu, Développeur Web
          </p>

          {/* Stats Bar (Monospace) */}
          <div className="hero-anim inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 px-6 py-3 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md font-mono-code text-xs sm:text-sm text-white/80 mb-10">
            <span className="flex items-center gap-2">
              <span className="text-[#7B61FF] font-bold">[8+]</span> Ans d'Expérience
            </span>
            <span className="text-white/30 sm:inline">|</span>
            <span className="flex items-center gap-2">
              <span className="text-[#00F0FF] font-bold">[35+]</span> Projets Réalisés
            </span>
            <span className="text-white/30 sm:inline">|</span>
            <span className="flex items-center gap-2">
              <span className="text-[#FF61D2] font-bold">[Bamako / Remote]</span>
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="hero-anim flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={handleDownloadCV}
              className="btn-magnetic flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#7B61FF] to-[#00F0FF] text-white font-bold text-sm tracking-wide shadow-xl shadow-[#7B61FF]/40 hover:shadow-[#00F0FF]/40 w-full sm:w-auto"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger mon CV</span>
            </button>

            <button
              onClick={() => setContactModalOpen(true)}
              className="btn-magnetic flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white font-semibold text-sm border border-white/20 backdrop-blur-md transition-colors w-full sm:w-auto"
            >
              <Mail className="w-4 h-4 text-[#00F0FF]" />
              <span>Me contacter</span>
            </button>
          </div>
        </div>
      </section>

      {/* C. À PROPOS — Le Manifeste Personnel */}
      <section id="about" ref={aboutRef} className="py-24 px-6 relative z-10 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Title Column */}
            <div className="lg:col-span-5 about-anim">
              <span className="text-xs font-mono-code uppercase tracking-widest text-[#00F0FF] block mb-2">
                // 01. Présentation
              </span>
              <h2 className="text-5xl lg:text-7xl font-serif-italic text-gradient-purple leading-tight">
                À propos
              </h2>
              <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-sm">
                Concevoir des produits digitaux avec intention, élégance et précision technique.
              </p>
            </div>

            {/* Fine Vertical Separator */}
            <div className="hidden lg:block lg:col-span-1 flex justify-center">
              <div className="w-[2px] h-48 bg-gradient-to-b from-[#7B61FF] via-[#00F0FF] to-transparent rounded-full opacity-60" />
            </div>

            {/* Right Content Column */}
            <div className="lg:col-span-6 about-anim">
              <div className="glass-card p-8 sm:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#7B61FF]/10 rounded-full blur-2xl pointer-events-none" />
                
                <p className="text-lg sm:text-xl text-white/90 leading-relaxed font-light mb-8">
                  "Ingénieur logiciel senior passionné par l'architecture frontend, les performances web et la création d'expériences utilisateur exceptionnelles."
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  <div>
                    <span className="text-xs font-mono-code text-[#7B61FF] block mb-1">PROFIL</span>
                    <span className="text-sm font-semibold text-white">Full-Stack & Design</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono-code text-[#00F0FF] block mb-1">SPECIALITE</span>
                    <span className="text-sm font-semibold text-white">UI Architecture</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono-code text-[#FF61D2] block mb-1">VISION</span>
                    <span className="text-sm font-semibold text-white">100% Pixel Perfect</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. EXPÉRIENCE — La Timeline Vivante */}
      <section id="experience" ref={expRef} className="py-28 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <span className="text-xs font-mono-code uppercase tracking-widest text-[#7B61FF] block mb-2">
              // 02. Parcours professionnel
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-gradient-neon mb-4">
              Expériences Clés
            </h2>
            <p className="text-white/60 text-base max-w-xl mx-auto font-light">
              Un aperçu des rôles majeurs et projets à forte valeur ajoutée réalisés ces dernières années.
            </p>
          </div>

          {/* Vertical Timeline Container */}
          <div className="relative">
            {/* Center Timeline Neon Line (Desktop) */}
            <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#7B61FF] via-[#00F0FF] to-[#FF61D2] opacity-40" />
            
            {/* Timeline Line (Mobile) */}
            <div className="md:hidden absolute left-6 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#7B61FF] to-[#00F0FF] opacity-40" />

            <div className="space-y-12">
              {EXPERIENCES.map((exp, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div 
                    key={exp.id} 
                    className={`exp-card relative flex flex-col md:flex-row items-start ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-8 z-20 w-5 h-5 rounded-full bg-[#0A0A14] border-2 border-[#00F0FF] flex items-center justify-center shadow-lg shadow-[#00F0FF]/50">
                      <div className="w-2 h-2 rounded-full bg-[#00F0FF] pulse-dot" />
                    </div>

                    {/* Content Card */}
                    <div className={`w-full md:w-[45%] pl-14 md:pl-0 ${isEven ? 'md:pr-10' : 'md:pl-10'}`}>
                      <div className="glass-card p-8 relative group hover:border-[#00F0FF]/40">
                        {/* Period Monospace */}
                        <div className="inline-block px-3 py-1 rounded-full bg-[#7B61FF]/10 border border-[#7B61FF]/30 text-[#00F0FF] font-mono-code text-xs font-semibold mb-4">
                          {exp.period}
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 group-hover:text-[#00F0FF] transition-colors">
                          {exp.role}
                        </h3>

                        <div className="text-sm font-medium text-[#7B61FF] mb-4 flex items-center gap-2">
                          <span>{exp.company}</span>
                          <span className="text-white/20">•</span>
                          <span className="text-white/60 font-mono-code text-xs">{exp.location}</span>
                        </div>

                        <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
                          {exp.description}
                        </p>

                        {/* Tech Pills */}
                        <div className="flex flex-wrap gap-2">
                          {exp.tags.map((tag) => (
                            <span 
                              key={tag} 
                              className="px-3 py-1 rounded-lg bg-white/[0.04] text-white/70 text-xs font-mono-code border border-white/10"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. COMPÉTENCES — Le Tableau de Bord */}
      <section id="skills" ref={skillsRef} className="py-28 px-6 relative z-10 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <span className="text-xs font-mono-code uppercase tracking-widest text-[#00F0FF] block mb-2">
              // 03. Compétences & Maîtrise
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-gradient-neon mb-4">
              Dashboard de Compétences
            </h2>
            <p className="text-white/60 text-base max-w-xl mx-auto font-light">
              Visualisation interactive du niveau de maîtrise des outils et technologies clés.
            </p>
          </div>

          {/* Skills Master Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((skill, idx) => {
              const IconComp = skill.icon;
              return (
                <div 
                  key={skill.name}
                  data-percent={skill.percentage}
                  className="skill-card glass-card p-8 flex flex-col justify-between relative overflow-hidden group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6 text-[#00F0FF]" />
                    </div>

                    {/* Circular SVG Progress */}
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          stroke="rgba(255, 255, 255, 0.1)"
                          strokeWidth="4"
                          fill="transparent"
                        />
                        <circle
                          className="skill-circle-bar"
                          cx="32"
                          cy="32"
                          r="26"
                          stroke={skill.color}
                          strokeWidth="4"
                          fill="transparent"
                          strokeDasharray={2 * Math.PI * 26}
                          strokeDashoffset={2 * Math.PI * 26}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="skill-counter absolute text-xs font-mono-code font-bold text-white">
                        0%
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-mono-code uppercase tracking-wider text-white/50 block mb-1">
                      {skill.category}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Bottom bar indicator */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60 font-mono-code">
                    <span>STATUS</span>
                    <span className="text-[#00F0FF]">EXPERT // HIGH</span>
                  </div>
                </div>
              );
            })}

            {/* Extra Skill Summary Card */}
            <div className="glass-card p-8 flex flex-col justify-between bg-gradient-to-br from-[#7B61FF]/20 to-[#0A0A14] border-[#7B61FF]/40">
              <div>
                <span className="text-xs font-mono-code text-[#FF61D2] block mb-2">// METRIQUES</span>
                <h3 className="text-2xl font-bold text-white mb-3">Qualité & Vitesse</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed">
                  Focus absolu sur les animations fluides à 60 FPS, le respect strict des normes d'accessibilité et la propreté du code.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono-code text-white/70">STANDARD ACCESSIBILITÉ</span>
                <span className="px-2.5 py-1 rounded bg-[#00F0FF]/20 text-[#00F0FF] font-mono-code text-xs font-bold">WCAG AAA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. FORMATION — Les Fondations */}
      <section id="education" ref={eduRef} className="py-28 px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-xs font-mono-code uppercase tracking-widest text-[#7B61FF] block mb-2">
              // 04. Diplômes & Certifications
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient-neon mb-4">
              Formation Académique
            </h2>
          </div>

          {/* Stacked Education Cards */}
          <div className="space-y-6">
            {EDUCATION.map((edu) => (
              <div 
                key={edu.degree} 
                className="edu-card glass-card p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 group hover:border-[#7B61FF]/50"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-md bg-[#7B61FF]/10 text-[#7B61FF] font-mono-code text-xs font-bold mb-3">
                    {edu.year}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-white/70 mb-2">{edu.school}</p>
                  <p className="text-xs text-white/50 font-light">{edu.detail}</p>
                </div>

                <div className="w-10 h-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:bg-[#7B61FF] group-hover:text-white transition-all shrink-0">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. CONTACT — Le Pont */}
      <section id="contact" ref={contactRef} className="py-28 px-6 relative z-10 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="glass-card p-10 sm:p-16 relative overflow-hidden bg-gradient-to-b from-[#121222] to-[#0A0A14] border-[#7B61FF]/30 glow-violet">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#00F0FF]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-mono-code uppercase tracking-widest text-[#00F0FF] block mb-2">
                // 05. Travaillons ensemble
              </span>
              <h2 className="text-4xl sm:text-6xl font-serif-italic text-white mb-6">
                Construisons quelque chose d'exceptionnel.
              </h2>
              <p className="text-white/70 text-base font-light leading-relaxed">
                Vous avez un projet ambitieux, une opportunité de collaboration ou vous souhaitez échanger sur la créativité digitale ?
              </p>
            </div>

            {/* Social Links Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
              <a 
                href="mailto:boubacar.nantoume@example.com"
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-[#7B61FF]/20 border border-white/10 hover:border-[#7B61FF]/50 transition-all text-white/80 hover:text-white group"
              >
                <Mail className="w-5 h-5 text-[#7B61FF] group-hover:scale-110 transition-transform" />
                <div className="overflow-hidden">
                  <span className="block text-xs font-mono-code text-white/40">Email</span>
                  <span className="text-xs font-semibold truncate block">Envoyer un mail</span>
                </div>
              </a>

              <a 
                href="tel:+22370000000"
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-[#00F0FF]/20 border border-white/10 hover:border-[#00F0FF]/50 transition-all text-white/80 hover:text-white group"
              >
                <Phone className="w-5 h-5 text-[#00F0FF] group-hover:scale-110 transition-transform" />
                <div className="overflow-hidden">
                  <span className="block text-xs font-mono-code text-white/40">Téléphone</span>
                  <span className="text-xs font-semibold truncate block">+223 70 00 00 00</span>
                </div>
              </a>

              <a 
                href="https://linkedin.com" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-[#7B61FF]/20 border border-white/10 hover:border-[#7B61FF]/50 transition-all text-white/80 hover:text-white group"
              >
                <Linkedin className="w-5 h-5 text-[#7B61FF] group-hover:scale-110 transition-transform" />
                <div className="overflow-hidden">
                  <span className="block text-xs font-mono-code text-white/40">LinkedIn</span>
                  <span className="text-xs font-semibold truncate block">Boubacar Nantoume</span>
                </div>
              </a>

              <a 
                href="https://github.com" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-[#00F0FF]/20 border border-white/10 hover:border-[#00F0FF]/50 transition-all text-white/80 hover:text-white group"
              >
                <Github className="w-5 h-5 text-[#00F0FF] group-hover:scale-110 transition-transform" />
                <div className="overflow-hidden">
                  <span className="block text-xs font-mono-code text-white/40">GitHub</span>
                  <span className="text-xs font-semibold truncate block">@boubacar-dev</span>
                </div>
              </a>

              <a 
                href="https://youtube.com" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-[#FF61D2]/20 border border-white/10 hover:border-[#FF61D2]/50 transition-all text-white/80 hover:text-white group"
              >
                <Youtube className="w-5 h-5 text-[#FF61D2] group-hover:scale-110 transition-transform" />
                <div className="overflow-hidden">
                  <span className="block text-xs font-mono-code text-white/40">YouTube</span>
                  <span className="text-xs font-semibold truncate block">Créateur Tech</span>
                </div>
              </a>

              <a 
                href="https://instagram.com" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-[#FF61D2]/20 border border-white/10 hover:border-[#FF61D2]/50 transition-all text-white/80 hover:text-white group"
              >
                <Instagram className="w-5 h-5 text-[#FF61D2] group-hover:scale-110 transition-transform" />
                <div className="overflow-hidden">
                  <span className="block text-xs font-mono-code text-white/40">Instagram</span>
                  <span className="text-xs font-semibold truncate block">@boubacar.dev</span>
                </div>
              </a>
            </div>

            {/* CTA Button to Open Modal */}
            <div className="text-center">
              <button
                onClick={() => setContactModalOpen(true)}
                className="btn-magnetic inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-[#7B61FF] via-[#00F0FF] to-[#FF61D2] text-white font-extrabold text-sm tracking-wide shadow-2xl shadow-[#7B61FF]/40 hover:shadow-[#00F0FF]/50"
              >
                <Send className="w-4 h-4" />
                <span>Envoyer un message direct</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* H. FOOTER — Pied de page */}
      <footer className="bg-[#06060E] border-t border-white/10 rounded-t-[3rem] py-12 px-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7B61FF] to-[#00F0FF] flex items-center justify-center font-bold text-xs text-white">
              BN
            </div>
            <span className="font-bold text-sm text-white">Boubacar Nantoume</span>
          </div>

          {/* Pulsing online indicator */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] pulse-dot" />
            <span className="text-xs font-mono-code text-white/80">
              En ligne — Disponible pour nouveaux projets
            </span>
          </div>

          <div className="text-xs text-white/40 font-mono-code">
            © 2026 • Fait avec le vibe coding
          </div>
        </div>
      </footer>

      {/* Interactive Contact Modal */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-card w-full max-w-lg p-8 relative bg-[#121222] border-[#7B61FF]/40 shadow-2xl">
            <button
              onClick={() => setContactModalOpen(false)}
              className="absolute top-6 right-6 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-bold text-gradient-neon mb-2">Envoyer un message</h3>
            <p className="text-xs font-mono-code text-white/60 mb-6">
              Laissez vos coordonnées pour initier notre échange.
            </p>

            {contactSent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#00F0FF]/20 border border-[#00F0FF] flex items-center justify-center mx-auto text-[#00F0FF] animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white">Message envoyé !</h4>
                <p className="text-xs font-mono-code text-white/70">
                  Merci, Boubacar vous recontactera très rapidement.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono-code text-white/70 mb-1">Votre Nom</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Amadou Cissé"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#7B61FF] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-white/70 mb-1">Votre Email</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="amadou@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#7B61FF] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-white/70 mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Parlez-moi de votre projet..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#7B61FF] text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-magnetic w-full py-4 rounded-xl bg-gradient-to-r from-[#7B61FF] to-[#00F0FF] text-white font-bold text-sm tracking-wide shadow-lg shadow-[#7B61FF]/30 mt-2"
                >
                  Envoyer
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
