import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FaFlask, FaIndustry, FaLaptopCode, FaShieldAlt, FaArrowRight } from 'react-icons/fa';

const PILLARS = [
    {
        icon: FaFlask,
        title: 'Chemical Process Engineering',
        subtitle: 'USTHB Master 2 (Mention Très Bien)',
        description:
            'Trained in thermodynamics, reaction kinetics, and HAZOP risk mitigation. Every software system is modeled like a refinery control loop: deterministic state transitions, strict boundary validation, and zero silent failures.',
    },
    {
        icon: FaIndustry,
        title: 'Industrial Plant Grounding',
        subtitle: 'Sonatrach Sidi Rzine & Groupe Saidal',
        description:
            'Audited Crude Distillation (CDU), RFCC, wastewater treatment (STEP), and pharmaceutical GMP lines. Translated API 2517 emission models and Law 03-10 compliance directly into production software (SMAE, BIOCARE GMP).',
    },
    {
        icon: FaLaptopCode,
        title: 'Full-Stack & Native Systems',
        subtitle: 'React 19 · Next.js · Electron · Rust/Tauri 2',
        description:
            'Built 28+ production platforms spanning offline-first legal ERPs with hardware duplex scanner bridges, 3D WebGL configurators, CAD-MES nesting engines, and cross-platform mobile apps.',
    },
    {
        icon: FaShieldAlt,
        title: 'Sovereign Security & Offline-First',
        subtitle: 'In-Memory PII Masking · RLS · FIFO Sync',
        description:
            'Zero-exfiltration regex PII anonymization prior to cloud LLM calls, strict PostgreSQL Row Level Security (RLS), AES-256-CBC credential vaults, and local SQLite/FIFO mutation replay.',
    },
];

const About = () => {
    return (
        <div className="min-h-screen py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <Helmet>
                <title>Engineering Pedigree | Abdelhadi Hammaz</title>
                <meta
                    name="description"
                    content="How Chemical Process Engineering (USTHB M2, Mention Très Bien) and Sonatrach/Saidal industrial rigor shape deterministic full-stack and desktop systems."
                />
            </Helmet>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16"
            >
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-mono uppercase tracking-widest mb-4">
                    Engineering Pedigree
                </span>
                <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 leading-tight">
                    Process Engineering Rigor Meets{' '}
                    <span className="text-accent">Production Software</span>.
                </h1>
                <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
                    I am <strong className="text-white">Abdelhadi Hammaz</strong>, a Full-Stack Software &amp; Systems
                    Engineer and Chemical Process Engineer (USTHB Master 2, <em>Mention Très Bien</em>) based in Algiers.
                    I treat software architecture with the discipline of an industrial plant: mass and state conservation,
                    strict Zod/type boundaries, and zero tolerance for unverified assumptions.
                </p>
            </motion.div>

            {/* 4 Core Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {PILLARS.map((pillar, idx) => {
                    const Icon = pillar.icon;
                    return (
                        <motion.div
                            key={pillar.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.08 }}
                            className="glass-card rounded-2xl p-8 border border-glass-border"
                        >
                            <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent mb-5">
                                <Icon size={22} />
                            </div>
                            <p className="text-xs font-mono text-accent uppercase tracking-wider mb-1">
                                {pillar.subtitle}
                            </p>
                            <h2 className="text-2xl font-bold font-heading text-white mb-3">{pillar.title}</h2>
                            <p className="text-gray-400 text-sm leading-relaxed">{pillar.description}</p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Academic & Industrial Timeline */}
            <div className="glass-card rounded-2xl p-8 md:p-10 border border-glass-border mb-14">
                <h2 className="text-2xl md:text-3xl font-bold font-heading text-white mb-8">
                    Industrial &amp; Academic Foundations
                </h2>
                <div className="space-y-8 border-l-2 border-accent/30 pl-6">
                    <div>
                        <span className="text-xs font-mono text-accent">SEPTEMBER 2025 – JUNE 2026</span>
                        <h3 className="text-xl font-bold text-white mt-1">
                            Graduate Process Engineering Intern — Sonatrach (Sidi Rzine Refinery)
                        </h3>
                        <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                            Conducted operational diagnostics across CDU, RFCC, STEP wastewater treatment, and central
                            hydrocarbon storage. Modeled SOx, NOx, CO2, and VOC emissions using API 2517 standards and
                            independently built the <strong className="text-white">SMAE</strong> MERN monitoring dashboard
                            — defended for Master 2 (IDDD) with Highest Honors (<em>Mention Très Bien</em>).
                        </p>
                    </div>
                    <div>
                        <span className="text-xs font-mono text-accent">JANUARY 2024 – JUNE 2024</span>
                        <h3 className="text-xl font-bold text-white mt-1">
                            Chemical Process Engineering Intern — Groupe Saidal (Dar El Beïda)
                        </h3>
                        <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                            Completed cycle-end study (PFC) on Phanazole synthesis and pharmaceutical formulation,
                            monitoring sterile room protocols, utility piping circuits, and GMP Contrôle Qualité (CQ/QA).
                        </p>
                    </div>
                </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
                <Link
                    to="/architecture"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-primary font-bold hover:bg-accent-dark transition-colors"
                >
                    Explore System Architectures <FaArrowRight />
                </Link>
                <Link
                    to="/resume"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-secondary border border-glass-border text-white font-semibold hover:border-white/30 transition-colors"
                >
                    View Interactive Resume
                </Link>
            </div>
        </div>
    );
};

export default About;
