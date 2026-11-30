import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FaCode, FaDesktop, FaServer, FaBrain, FaRobot, FaMobileAlt, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const categories = [
    {
        title: 'Frontend & 3D WebGL',
        icon: FaCode,
        categoryFilter: 'web',
        appliedIn: 'Caravane 3D, BATIMEX PRO, Parfait-Voyage, Anis Phone',
        description:
            'Zero-Default-UI interfaces with strict TypeScript, hardware-inspired dark glassmorphism, and procedural 3D WebGL configurators.',
        techs: [
            'React 19',
            'Next.js 15 / 16',
            'TypeScript (Strict)',
            'Tailwind CSS v4',
            'Three.js / R3F',
            'Zustand 5',
            'Framer Motion',
            'GSAP',
            'Lenis',
        ],
    },
    {
        title: 'Desktop & Native Systems',
        icon: FaDesktop,
        categoryFilter: 'desktop',
        appliedIn: 'El-Mouhami Pro V3.0, Al-Mouhami Voice Agent, OPTICUT, BIOCARE GMP',
        description:
            'Offline-first desktop ERPs and stripped LTO Rust binaries with context-isolated IPC bridges and native USB duplex scanner automation.',
        techs: [
            'Electron 44',
            'Rust',
            'Tauri 2 (LTO)',
            'Windows WIA 2.0',
            'TWAIN',
            'NAPS2 CLI Bridge',
            'PowerShell CIM',
            'NSIS Packaging',
        ],
    },
    {
        title: 'Backend, Data & Validation',
        icon: FaServer,
        categoryFilter: 'web',
        appliedIn: 'Legal Suite Monorepo, SMAE, HYDEX, Copy USTHB',
        description:
            'Deterministic API boundaries, multi-tenant PostgreSQL Row Level Security (RLS), embedded SQLite WAL engines, and offline FIFO sync queues.',
        techs: [
            'Node.js',
            'Express.js',
            'Supabase PostgreSQL',
            'RLS & GIN (pg_trgm)',
            'MongoDB / Mongoose',
            'SQLite (rusqlite / WAL)',
            'Zod',
            'Turborepo',
        ],
    },
    {
        title: 'AI, Local RAG & PII Security',
        icon: FaBrain,
        categoryFilter: 'desktop',
        appliedIn: 'Al-Mouhami Voice Agent, El-Mouhami Pro V3.0, StoneLink',
        description:
            'Sovereign AI pipelines combining pure-Rust cosine vector search, in-memory regex PII anonymization before cloud LLM calls, and multimodal OCR/STT.',
        techs: [
            'Pure-Rust Local RAG',
            'In-Memory PII Masking',
            'Groq Whisper STT',
            'Llama 3.2 Vision',
            'Qwen 2.5',
            'OpenRouter',
            'TipTap Editor',
        ],
    },
    {
        title: 'Automation & Stealth Engineering',
        icon: FaRobot,
        categoryFilter: 'automation',
        appliedIn: 'TenderRadar DZ, Bot-Se, BOt-Eco, Bot-Audit, BOT-USA',
        description:
            'Anti-detection browser automation with humanized Bezier cursor trajectories, SHA-256 deduplication, AES-256-CBC vaults, and Lighthouse auditing.',
        techs: [
            'Puppeteer Stealth',
            'Playwright',
            'Ghost-Cursor',
            'Google Lighthouse CLI',
            'AES-256-CBC',
            'Telegram Bot API',
            'Nodemailer',
            'node-cron',
        ],
    },
    {
        title: 'Mobile & Real-Time Comms',
        icon: FaMobileAlt,
        categoryFilter: 'mobile',
        appliedIn: 'Chebka, LpiksFlow, Music-Stream, Restaurant ERP',
        description:
            'Cross-platform React Native & Expo applications with HLS adaptive streaming, local SQLite persistence, WebSockets, and WebRTC watch parties.',
        techs: [
            'React Native',
            'Expo',
            'Expo-AV',
            'Socket.io',
            'PeerJS (WebRTC)',
            'Mapbox API',
            'HLS (.m3u8)',
            'Cloudinary',
        ],
    },
];

const TechStack = () => {
    return (
        <div className="min-h-screen py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <Helmet>
                <title>Tech Stack | Abdelhadi Hammaz</title>
                <meta
                    name="description"
                    content="Production technology stack of Abdelhadi Hammaz across React 19, Next.js, Electron 44, Rust/Tauri 2, Supabase PostgreSQL, Local RAG, and Puppeteer Stealth."
                />
            </Helmet>

            <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center mb-16"
            >
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-mono uppercase tracking-widest mb-4">
                    Verified Production Arsenal
                </span>
                <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">Technological Arsenal</h1>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                    Battle-tested runtimes, databases, and native bridges powering 28+ shipped systems across Web,
                    Desktop, Automation, and Mobile.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {categories.map((cat, index) => {
                    const Icon = cat.icon;
                    return (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.06 }}
                            className="glass-card p-8 md:p-9 rounded-3xl border border-glass-border hover:border-accent/40 transition-colors duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center gap-4 mb-5">
                                    <div className="w-12 h-12 bg-accent/15 border border-accent/30 rounded-xl flex items-center justify-center text-accent text-xl shrink-0">
                                        <Icon />
                                    </div>
                                    <h2 className="text-2xl font-bold font-heading text-white">{cat.title}</h2>
                                </div>

                                <p className="text-gray-400 text-sm mb-6 leading-relaxed border-l-2 border-accent/50 pl-4">
                                    {cat.description}
                                </p>

                                <div className="flex flex-wrap gap-2.5 mb-6">
                                    {cat.techs.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3.5 py-1.5 bg-primary/70 text-gray-200 text-xs font-mono rounded-lg border border-glass-border hover:border-accent transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-glass-border flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="text-gray-400 font-mono truncate max-w-[70%]">
                                    <strong className="text-gray-200">Applied in:</strong> {cat.appliedIn}
                                </span>
                                <Link
                                    to={`/projects?category=${cat.categoryFilter}`}
                                    className="inline-flex items-center gap-1.5 text-accent font-mono font-bold hover:underline shrink-0"
                                >
                                    View Projects <FaArrowRight className="text-[10px]" />
                                </Link>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="text-center mt-20 flex flex-wrap justify-center gap-4">
                <Link
                    to="/architecture"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-secondary border border-glass-border text-white font-semibold hover:border-accent/50 transition-colors"
                >
                    Inspect System Architectures
                </Link>
                <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-primary font-bold hover:bg-accent-dark transition-colors"
                >
                    Discuss Your Stack Requirements <FaArrowRight />
                </Link>
            </div>
        </div>
    );
};

export default TechStack;
