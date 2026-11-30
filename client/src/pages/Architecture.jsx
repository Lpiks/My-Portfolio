import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FaDatabase, FaMicrochip, FaRulerCombined, FaIndustry, FaArrowRight } from 'react-icons/fa';

const CASE_STUDIES = [
    {
        icon: FaDatabase,
        tag: 'Offline-First Legal ERP',
        title: 'El-Mouhami Pro V3.0 — Deterministic FIFO Sync & PII Masking',
        stack: ['Electron 44', 'React 19', 'TypeScript', 'Zustand 5', 'Supabase', 'NAPS2 CLI'],
        challenge:
            'Law firms require zero-downtime courtroom access, strict professional secrecy before cloud AI calls, and native high-speed duplex document scanning.',
        solution:
            'Engineered a local-first mutation queue with chronological FIFO replay to Supabase, an in-memory regex PII anonymizer (masking NINs, phones, and party names prior to LLM inference), and a PowerShell CIM + NAPS2 CLI bridge for Epson/Canon ADF scanners.',
        highlights: [
            'Algerian CPCA Arts. 304, 327, 336, 354 deadline engine + Art. 405 weekend prorogation',
            '100% deterministic local PII re-hydration after LLM response',
            'Law 13-07 fee receipt overlay calibration',
        ],
    },
    {
        icon: FaMicrochip,
        tag: 'Native Rust + Tauri 2 AI',
        title: 'Al-Mouhami Voice Agent — Pure-Rust Local RAG & Whisper STT',
        stack: ['Rust', 'Tauri 2', 'SQLite (rusqlite)', 'Groq Whisper', 'Llama 3.2 Vision'],
        challenge:
            'Heavy Electron + Python AI bundles waste RAM and struggle to cite local statutory knowledge offline on standard office laptops.',
        solution:
            'Compiled a stripped LTO Rust binary with embedded SQLite and a pure-Rust cosine-similarity vector search engine for local legal RAG, paired with Groq Whisper Large-V3 Turbo dictation and Llama 3.2 Vision contract OCR.',
        highlights: [
            'Pure-Rust in-memory cosine similarity vector search (zero Python runtime)',
            'Live Oral Pleading overlay (Mode Plaidoirie)',
            'Structured TipTap petition drafting & PDF export',
        ],
    },
    {
        icon: FaRulerCombined,
        tag: 'BTP Geometry & CRM',
        title: 'BATIMEX PRO — Real-Time DTU Vector Slope Engine',
        stack: ['React 19', 'TypeScript Strict', 'Vite', 'Tailwind CSS v4', 'Zustand 5'],
        challenge:
            'French roofing and waterproofing contractors need instant DTU-compliant slope conversions and accurate 2-slope geometry quotes without clunky desktop CAD.',
        solution:
            'Built an interactive trigonometric engine (Slope = tan(θ) × 100) driving a live SVG 2-slope roof projector with ridge elevation, run length, and runoff vectors, coupled with a Zero-Default-UI quotation CRM.',
        highlights: [
            'DTU 43.1 & 40.5 compliance matrix with automated material recommendations',
            'Bespoke dark glassmorphism modals & custom numeric controls',
            'Automated Devis/Facture PDF generation with statutory BTP mentions',
        ],
    },
    {
        icon: FaIndustry,
        tag: 'Industrial Environmental SCADA',
        title: 'SMAE — API 2517 Refinery Compliance Engine (Sonatrach)',
        stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Chart.js'],
        challenge:
            'Refinery environmental teams track multi-unit atmospheric emissions, wastewater effluents, and tank vapor losses manually across disconnected spreadsheets.',
        solution:
            'Implemented Algerian Law 03-10 and ISO 14001/50001 3-tier threshold evaluation (Optimal ≤80%, Warning 80–100%, Violation >100%) alongside API 2517 storage tank evaporation loss models and automated EII/EPI KPIs.',
        highlights: [
            'Tracks SOx, NOx, CO2, VOCs, BOD, COD, and hazardous waste logs',
            'Defended for USTHB Master 2 with Highest Honors (Mention Très Bien)',
            'Automated Excel & PDF regulatory audit exports',
        ],
    },
];

const Architecture = () => {
    return (
        <div className="min-h-screen py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <Helmet>
                <title>System Architectures | Abdelhadi Hammaz</title>
                <meta
                    name="description"
                    content="Technical architecture deep dives covering offline-first FIFO sync, pure-Rust local RAG, DTU vector geometry, and API 2517 refinery compliance."
                />
            </Helmet>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-14"
            >
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-mono uppercase tracking-widest mb-4">
                    Technical Deep Dives
                </span>
                <h1 className="text-4xl md:text-6xl font-bold font-heading mb-4">
                    Flagship System <span className="text-accent">Architectures</span>
                </h1>
                <p className="text-lg text-gray-400 max-w-3xl">
                    First-principles engineering breakdowns of my highest-complexity production systems.
                </p>
            </motion.div>

            <div className="space-y-8">
                {CASE_STUDIES.map((cs, idx) => {
                    const Icon = cs.icon;
                    return (
                        <motion.article
                            key={cs.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.06 }}
                            className="glass-card rounded-2xl p-8 border border-glass-border"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                                        <Icon size={18} />
                                    </div>
                                    <span className="text-xs font-mono text-accent uppercase tracking-wider">
                                        {cs.tag}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {cs.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2.5 py-1 rounded-full bg-secondary border border-glass-border text-[11px] font-mono text-gray-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <h2 className="text-2xl md:text-3xl font-bold font-heading text-white mb-4">
                                {cs.title}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm mb-6">
                                <div className="bg-secondary/50 rounded-xl p-5 border border-glass-border">
                                    <p className="text-xs font-mono text-gray-400 uppercase mb-2">Problem</p>
                                    <p className="text-gray-300 leading-relaxed">{cs.challenge}</p>
                                </div>
                                <div className="bg-secondary/50 rounded-xl p-5 border border-accent/20">
                                    <p className="text-xs font-mono text-accent uppercase mb-2">
                                        Engineered Solution
                                    </p>
                                    <p className="text-gray-300 leading-relaxed">{cs.solution}</p>
                                </div>
                            </div>

                            <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-gray-300">
                                {cs.highlights.map((h) => (
                                    <li
                                        key={h}
                                        className="bg-black/30 border border-glass-border rounded-lg px-4 py-3 font-mono"
                                    >
                                        {h}
                                    </li>
                                ))}
                            </ul>
                        </motion.article>
                    );
                })}
            </div>

            <div className="mt-12 flex justify-center">
                <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-accent text-primary font-bold hover:bg-accent-dark transition-colors"
                >
                    Browse All 28 Projects <FaArrowRight />
                </Link>
            </div>
        </div>
    );
};

export default Architecture;
