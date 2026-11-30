import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FaPrint, FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Resume = () => {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <Helmet>
                <title>Resume / CV | Abdelhadi Hammaz</title>
                <meta
                    name="description"
                    content="ATS-optimized interactive resume of Abdelhadi Hammaz — Full-Stack Software & Systems Engineer and Chemical Process Engineer (USTHB M2)."
                />
            </Helmet>

            {/* Top Action Bar (Hidden on Print) */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 print:hidden">
                <div>
                    <span className="text-xs font-mono text-accent uppercase tracking-widest">Curriculum Vitae</span>
                    <h1 className="text-3xl md:text-5xl font-bold font-heading text-white mt-1">
                        Interactive Resume
                    </h1>
                </div>
                <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-primary font-bold hover:bg-accent-dark transition-colors shadow-lg shadow-accent/20"
                >
                    <FaPrint /> Print / Save as PDF
                </button>
            </div>

            {/* Resume Sheet */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-2xl p-8 md:p-12 border border-glass-border space-y-10 print:bg-white print:text-black print:border-none print:shadow-none print:p-0"
            >
                {/* Header */}
                <header className="border-b border-glass-border pb-8 print:border-gray-300">
                    <h2 className="text-3xl font-bold font-heading text-white print:text-black">
                        Abdelhadi Hammaz
                    </h2>
                    <p className="text-accent font-mono text-sm mt-1 print:text-emerald-700">
                        Full-Stack Software &amp; Systems Engineer | Process Engineer (M2 USTHB)
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-300 mt-4 print:text-gray-700">
                        <span className="inline-flex items-center gap-1.5">
                            <FaMapMarkerAlt className="text-accent" /> Algiers, Algeria
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <FaEnvelope className="text-accent" /> elhadihammaz@outlook.com
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <FaPhone className="text-accent" /> +213 (0) 669 01 48 90
                        </span>
                        <a
                            href="https://github.com/Lpiks"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-accent"
                        >
                            <FaGithub className="text-accent" /> github.com/Lpiks
                        </a>
                        <a
                            href="https://www.linkedin.com/in/abdelhadi-hammaz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-accent"
                        >
                            <FaLinkedin className="text-accent" /> linkedin.com/in/abdelhadi-hammaz
                        </a>
                    </div>
                </header>

                {/* Summary */}
                <section>
                    <h3 className="text-sm font-mono text-accent uppercase tracking-widest mb-3 print:text-emerald-700">
                        Professional Summary
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed print:text-gray-800">
                        Full-Stack Software &amp; Systems Engineer specializing in high-performance web platforms,
                        offline-first desktop ERPs, native hardware integrations, and autonomous automation pipelines.
                        Holds a Master&apos;s Degree in Sustainable Development Process Engineering (USTHB,{' '}
                        <em>Mention Très Bien</em>) with industrial training at Sonatrach Sidi Rzine Refinery and
                        Groupe Saidal, translating deterministic process control into fault-tolerant software.
                    </p>
                </section>

                {/* Core Stack */}
                <section>
                    <h3 className="text-sm font-mono text-accent uppercase tracking-widest mb-4 print:text-emerald-700">
                        Core Technical Competencies
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="bg-secondary/60 rounded-xl p-4 border border-glass-border print:bg-gray-50 print:border-gray-200">
                            <p className="font-bold text-white mb-1 print:text-black">Frontend &amp; 3D Web</p>
                            <p className="text-gray-400 text-xs leading-relaxed print:text-gray-700">
                                React 19, Next.js 15/16 (App Router, SSR, next-intl), TypeScript (Strict), Vite,
                                Tailwind CSS v4, Zustand 5, Three.js / React Three Fiber, Framer Motion, GSAP
                            </p>
                        </div>
                        <div className="bg-secondary/60 rounded-xl p-4 border border-glass-border print:bg-gray-50 print:border-gray-200">
                            <p className="font-bold text-white mb-1 print:text-black">Desktop &amp; Hardware</p>
                            <p className="text-gray-400 text-xs leading-relaxed print:text-gray-700">
                                Electron 44 (Context Isolation, IPC Bridges, NSIS), Rust / Tauri 2 (LTO), Windows WIA
                                2.0, TWAIN, NAPS2 CLI Duplex Scanner Bridge
                            </p>
                        </div>
                        <div className="bg-secondary/60 rounded-xl p-4 border border-glass-border print:bg-gray-50 print:border-gray-200">
                            <p className="font-bold text-white mb-1 print:text-black">Backend, Data &amp; AI</p>
                            <p className="text-gray-400 text-xs leading-relaxed print:text-gray-700">
                                Node.js, Express, Supabase PostgreSQL (RLS, GIN pg_trgm), MongoDB, SQLite (rusqlite /
                                WAL), Zod, Pure-Rust Local RAG, Groq Whisper, Llama 3.2 Vision
                            </p>
                        </div>
                        <div className="bg-secondary/60 rounded-xl p-4 border border-glass-border print:bg-gray-50 print:border-gray-200">
                            <p className="font-bold text-white mb-1 print:text-black">Automation &amp; Mobile</p>
                            <p className="text-gray-400 text-xs leading-relaxed print:text-gray-700">
                                React Native, Expo, Socket.io, Puppeteer Stealth, Playwright, Ghost-Cursor, Google
                                Lighthouse CLI, Turborepo
                            </p>
                        </div>
                    </div>
                </section>

                {/* Experience */}
                <section>
                    <h3 className="text-sm font-mono text-accent uppercase tracking-widest mb-4 print:text-emerald-700">
                        Engineering Experience
                    </h3>
                    <div className="space-y-6 text-sm">
                        <div>
                            <div className="flex flex-wrap justify-between gap-2">
                                <h4 className="font-bold text-white text-base print:text-black">
                                    Full-Stack Software &amp; Systems Engineer (Contract &amp; Enterprise Delivery)
                                </h4>
                                <span className="text-xs font-mono text-gray-400">Jan 2023 – Present · Algiers</span>
                            </div>
                            <ul className="list-disc list-inside text-gray-300 text-xs space-y-1.5 mt-2 leading-relaxed print:text-gray-800">
                                <li>
                                    Architected 28+ production platforms across LegalTech (El-Mouhami Pro V3.0, Rust/Tauri
                                    2 Voice Agent), BTP engineering (BATIMEX PRO), 3D WebGL (Caravane), and industrial
                                    MES/SCADA systems (OPTICUT, MAINTENX, BIOCARE GMP, DISTRIFLEET).
                                </li>
                                <li>
                                    Engineered deterministic CPCA procedural deadline engines, hardware duplex scanner
                                    bridges, in-memory PII anonymization pipelines, and offline-first FIFO sync queues.
                                </li>
                                <li>
                                    Built autonomous intelligence &amp; auditing suites (TenderRadar DZ, Bot-Se, BOt-Eco,
                                    Bot-Audit) with SHA-256 deduplication and Ghost-Cursor stealth automation.
                                </li>
                            </ul>
                        </div>

                        <div>
                            <div className="flex flex-wrap justify-between gap-2">
                                <h4 className="font-bold text-white text-base print:text-black">
                                    Graduate Process Engineering Intern — Sonatrach (Sidi Rzine Refinery)
                                </h4>
                                <span className="text-xs font-mono text-gray-400">Sep 2025 – Jun 2026</span>
                            </div>
                            <ul className="list-disc list-inside text-gray-300 text-xs space-y-1.5 mt-2 leading-relaxed print:text-gray-800">
                                <li>
                                    Audited CDU, RFCC, STEP, and hydrocarbon storage units; modeled atmospheric emissions
                                    and tank vapor losses using API 2517 standards.
                                </li>
                                <li>
                                    Developed and deployed SMAE, a MERN environmental monitoring dashboard earning
                                    Highest Honors (Mention Très Bien).
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Education */}
                <section>
                    <h3 className="text-sm font-mono text-accent uppercase tracking-widest mb-3 print:text-emerald-700">
                        Education
                    </h3>
                    <div className="space-y-3 text-sm">
                        <div className="flex flex-wrap justify-between gap-2">
                            <div>
                                <p className="font-bold text-white print:text-black">
                                    Master 2 in Sustainable Development Process Engineering (IDDD)
                                </p>
                                <p className="text-xs text-gray-400 print:text-gray-700">
                                    USTHB — Graduated June 2026 · Mention Très Bien (Highest Honors)
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap justify-between gap-2">
                            <div>
                                <p className="font-bold text-white print:text-black">
                                    Licence (B.Sc.) in Chemical Process Engineering
                                </p>
                                <p className="text-xs text-gray-400 print:text-gray-700">
                                    USTHB — Graduated June 2024 · PFC at Groupe Saidal
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </motion.div>
        </div>
    );
};

export default Resume;
