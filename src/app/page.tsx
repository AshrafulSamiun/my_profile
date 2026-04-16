"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const skills = {
  frontend: ["React", "Next.js", "Vue.js",  "Tailwind CSS"],
  backend: ["Laravel", "PHP", "Python", "Django", "Node.js"],
  database: ["MySQL", "Oracle", "MongoDB", "PostgreSQL"],
  devops: ["AWS", "Docker", "Git", "Nginx"],
};

const experiences = [
  {
    id: 1,
    title: "CTO & Founder",
    company: "Cloud State Technology Ltd.",
    period: "2024 - Present",
    description:
      "Leading ERP, accounting, and property management systems with multi-role architecture and automation.",
  },
  {
    id: 2,
    title: "Senior Web Developer",
    company: "North-Start Properties Ltd. (Canada)",
    period: "Apr 2024 - Apr 2025",
    description:
      "Remote full-stack development for real estate management platform.",
  },
  {
    id: 3,
    title: "Assistant Manager - IT",
    company: "Bangladesh Machine Tools Factory",
    period: "Nov 2019 - Mar 2024",
    description:
      "Developed ERP modules, e-commerce systems, and internal business automation tools.",
  },
  {
    id: 4,
    title: "Senior Software Engineer",
    company: "Logic Software Ltd.",
    period: "Jun 2016 - Oct 2019",
    description:
      "Built garments ERP, production systems, accounting modules, and reporting tools.",
  },
  {
    id: 5,
    title: "Software Engineer",
    company: "Logic Software Ltd.",
    period: "Sep 2013 - May 2016",
    description: "Started as software engineer, progressed to senior role.",
  },
];

const projects = [
  {
    title: "E-Commerce + ERP System",
    description:
      "Multi-category e-commerce platform with inventory, purchase, sales, and auto accounting journal system.",
    tech: ["Next.js", "Laravel", "MySQL", "Tailwind"],
    link: "https://prothoma-ecommerce.vercel.app/",
  },
  {
    title: "Cloud Estate ERP",
    description:
      "Property management ERP with tenant management, rent collection, and financial reporting.",
    tech: ["Laravel", "Vue.js", "MySQL", "AWS"],
    link: "#",
  },
  {
    title: "Accounting Software",
    description:
      "Complete accounting solution with journal entries, ledger, and financial statements.",
    tech: ["PHP", "Laravel", "MySQL", "JavaScript"],
    link: "#",
  },
];

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const headerBg = useTransform(scrollY, [0, 100], ["transparent", "rgba(15, 23, 42, 0.8)"]);
  const headerBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 -left-40 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 -right-40 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-600/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <motion.header
        style={{ background: headerBg, backdropFilter: headerBlur }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.a
            href="#home"
            className="flex items-center gap-3 text-2xl font-extrabold"
            whileHover={{ scale: 1.05 }}
          >
            <Image
              src="/Ashraful_Islam.jpg"
              alt="Profile"
              width={40}
              height={40}
              className="rounded-full border-2 border-emerald-500"
            />
            <span className="bg-gradient-to-r from-white to-gray-50 bg-clip-text text-transparent">
              Ashraful Islam
            </span>
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="text-sm font-bold text-slate-100 hover:text-white transition-colors relative group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-white/10"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-lg text-slate-300 hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </motion.header>

      {/* HERO */}
      <section
        id="home"
        className="relative z-10 min-h-screen flex items-center px-6 pt-20"
      >
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Building{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-teal-400 bg-clip-text text-transparent">
                Scalable Solutions
              </span>
              <br />
              for Complex Problems
            </h1>

            <p className="mt-6 text-lg text-slate-400 max-w-xl">
              10+ years of experience building enterprise ERP systems, SaaS
              platforms, and business automation software using Laravel, Vue,
              React, Next.js, and cloud technologies.
            </p>

            <div className="mt-10 flex flex-wrap justify-center md:justify-start gap-4">
              <motion.a
                href="#contact"
                className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Hire Me
              </motion.a>
              <motion.a
                href="#projects"
                className="px-8 py-3 border border-slate-600 rounded-full font-semibold hover:bg-white/5 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>
            </div>

            {/* Social Links */}
            <motion.div
              className="mt-12 flex justify-center md:justify-start gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              {[
                { icon: "in", label: "LinkedIn" , href: "https://linkedin.com/in/ashraful-islam-engr" },
                { icon: "gh", label: "GitHub",href : "https://github.com/AshrafulSamiun" },
                { icon: "tw", label: "Twitter", href : "https://x.com/Ashrafu63255697" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  className="w-12 h-12 rounded-full bg-white border font-extrabold border-white/10 flex items-center justify-center text-green-950 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 blur-2xl opacity-30 animate-pulse" />
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl">
                <Image
                  src="/Ashraful_Islam.jpg"
                  alt="Ashraful Islam"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <span className="mt-6 inline-block px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 text-white text-lg">
              Senior Web Developer & CTO
            </span>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-slate-600 flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-emerald-500 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-emerald-400 text-lg uppercase tracking-widest">
              About Me
            </span>
            <h2 className="text-4xl font-bold mt-2">
              Transforming Ideas into{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Reality
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 p-8 rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 rounded-2xl bg-emerald-600/20 border border-emerald-500/30">
                    <span className="text-4xl font-bold text-emerald-400">10+</span>
                    <p className="text-slate-400 text-sm mt-1">Years Experience</p>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-teal-600/20 border border-teal-500/30">
                    <span className="text-4xl font-bold text-teal-400">50+</span>
                    <p className="text-slate-400 text-sm mt-1">Projects</p>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-teal-600/20 border border-teal-500/30">
                    <span className="text-4xl font-bold text-teal-400">20+</span>
                    <p className="text-slate-400 text-sm mt-1">Clients</p>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-pink-600/20 border border-pink-500/30">
                    <span className="text-4xl font-bold text-pink-400">5+</span>
                    <p className="text-slate-400 text-sm mt-1">Awards</p>
                  </div>
                </div>
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-600/30 rounded-full blur-3xl" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-slate-300 text-lg leading-relaxed">
                I am a{" "}
                <span className="text-emerald-400 font-semibold">
                  Senior Software Engineer & CTO
                </span>{" "}
                with over 10 years of experience in building enterprise-level
                solutions. As the founder of{" "}
                <span className="text-teal-400 font-semibold">
                  Cloud Estate Tech
                </span>
                , I specialize in developing robust ERP systems, accounting
                software, property management platforms, and SaaS applications.
              </p>
              <p className="text-slate-400 leading-relaxed">
                My expertise spans across full-stack development with Laravel,
                Vue.js, React, Next.js, Python Django, and cloud technologies
                including AWS and Docker. I help businesses transform their
                operations through intelligent automation and scalable
                architecture.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  "Full-Stack Development",
                  "ERP Systems",
                  "Ecommerce Platform",
                  "Cloud Architecture",
                  "API Development",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative z-10 py-24 px-6 bg-slate-900/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-emerald-400 text-sm uppercase tracking-widest">
              Experience
            </span>
            <h2 className="text-4xl font-bold mt-2">My Professional Journey</h2>
          </motion.div>

          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
              >
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 to-teal-500 opacity-20 group-hover:opacity-100 transition-opacity" />
                <div className="ml-6 p-6 rounded-2xl bg-slate-800/30 border border-white/5 hover:border-emerald-500/30 transition-all hover:bg-slate-800/50">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-2">
                    <div>
                      <h3 className="text-xl font-bold">{exp.title}</h3>
                      <p className="text-emerald-400">{exp.company}</p>
                    </div>
                    <span className="px-4 py-1 rounded-full bg-emerald-600/20 text-emerald-300 text-sm">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-slate-400">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-emerald-400 text-sm uppercase tracking-widest">
              Skills
            </span>
            <h2 className="text-4xl font-bold mt-2">
              Technologies I{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Work With
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(skills).map(([category, techs], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-slate-800/30 border border-white/5 hover:border-emerald-500/30 transition-all hover:bg-slate-800/50"
              >
                <h3 className="text-lg font-semibold mb-4 capitalize text-emerald-400">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {techs.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-slate-700/50 text-sm text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative z-10 py-24 px-6 bg-slate-900/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-emerald-400 text-sm uppercase tracking-widest">
              Projects
            </span>
            <h2 className="text-4xl font-bold mt-2">
              Featured{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Work
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 rounded-2xl bg-slate-800/30 border border-white/5 hover:border-emerald-500/30 transition-all hover:bg-slate-800/50 hover:-translate-y-2"
              >
                <h3 className="text-xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 rounded bg-emerald-600/20 text-emerald-300 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  View Project →
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-emerald-400 text-sm uppercase tracking-widest">
              Contact
            </span>
            <h2 className="text-4xl font-bold mt-2 mb-8">
              Let&apos;s{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Connect
              </span>
            </h2>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 backdrop-blur-sm">
              <p className="text-slate-300 mb-6">
                Ready to start a project or collaborate? Feel free to reach
                out!
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:a.i.bhouiyan@gmail.com"
                  className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all"
                >
                  <span className="text-emerald-400">📧</span>
                  <span>a.i.bhouiyan@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/8801913228046"
                  target="_blank"
                  className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all"
                >
                  <span className="text-emerald-400">💬</span>
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://linkedin.com/in/ashraful-islam-engr"
                  target="_blank"
                  className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all"
                >
                  <span className="text-emerald-400">🔗</span>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-8 border-t border-white/5 text-center">
        <p className="text-slate-500">
          © 2026{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent font-semibold">
            Ashraful Islam
          </span>
          . All rights reserved.
        </p>
      </footer>
    </div>
  );
}
