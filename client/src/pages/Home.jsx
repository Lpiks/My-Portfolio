import { useProjects } from '../context/ProjectContext';
import { getOptimizedImage } from '../utils/imageUtils';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { lazy, Suspense } from 'react';
import { FaGlobe, FaDesktop, FaRobot, FaMobileAlt, FaArrowRight } from 'react-icons/fa';
const TechMarquee = lazy(() => import('../components/TechMarquee'));
const ServicesSection = lazy(() => import('../components/ServicesSection'));
const Workflow = lazy(() => import('../components/Workflow'));
const Expertise = lazy(() => import('../components/Expertise'));
const CTASection = lazy(() => import('../components/CTASection'));

const Home = () => {
    const { projects, loading } = useProjects();

    return (
        <div className="min-h-screen">
            <Helmet>
                <title>Abdelhadi Hammaz | Full-Stack & Cross-Platform Developer</title>
                <meta name="description" content="Portfolio of Abdelhadi Hammaz. Building high-performance web applications and cross-platform mobile experiences with modern tech stacks." />
                <link rel="canonical" href="https://abdelhadihammaz.netlify.app/" />
            </Helmet>
            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 md:py-28 flex flex-col items-center text-center px-4 max-w-7xl mx-auto"
            >
                <span className="px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-mono uppercase tracking-widest mb-6">
                    Full-Stack Software &amp; Systems Engineer · Process Engineer
                </span>
                <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight">
                    Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Digital Reality</span>
                    <span className="text-accent">.</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl mb-10">
                    I engineer production-grade web platforms, offline-first desktop ERPs (Electron &amp; Rust/Tauri 2), industrial SCADA dashboards, and autonomous AI automation systems.
                </p>
                <div className="flex flex-wrap justify-center gap-4 mb-14">
                    <a href="#showroom" className="px-8 py-3 bg-accent hover:bg-accent-dark text-primary font-bold rounded-full transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                        Explore Work
                    </a>
                    <Link to="/architecture" className="px-8 py-3 bg-secondary border border-glass-border hover:border-accent/50 text-white rounded-full font-medium transition-all">
                        System Architectures
                    </Link>
                    <Link to="/contact" className="px-8 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full font-medium transition-all">
                        Contact Me
                    </Link>
                </div>

                {/* Executive Proof Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl text-left">
                    <div className="glass-card rounded-2xl p-5 border border-glass-border">
                        <p className="text-2xl md:text-3xl font-bold font-heading text-white tabular-nums">
                            {projects.length > 0 ? `${projects.length}+` : '28+'}
                        </p>
                        <p className="text-xs font-mono text-gray-400 mt-1">Shipped Production Systems</p>
                    </div>
                    <div className="glass-card rounded-2xl p-5 border border-glass-border">
                        <p className="text-2xl md:text-3xl font-bold font-heading text-accent tabular-nums">4</p>
                        <p className="text-xs font-mono text-gray-400 mt-1">Web · Desktop · Bots · Mobile</p>
                    </div>
                    <div className="glass-card rounded-2xl p-5 border border-glass-border">
                        <p className="text-2xl md:text-3xl font-bold font-heading text-white">M2 USTHB</p>
                        <p className="text-xs font-mono text-gray-400 mt-1">Process Eng. (Mention Très Bien)</p>
                    </div>
                    <div className="glass-card rounded-2xl p-5 border border-glass-border">
                        <p className="text-2xl md:text-3xl font-bold font-heading text-white">Sonatrach</p>
                        <p className="text-xs font-mono text-gray-400 mt-1">&amp; Saidal Industrial Grounding</p>
                    </div>
                </div>
            </motion.section>

            {/* 4-Domain Gateway Strip */}
            <section className="py-10 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {[
                        {
                            id: 'web',
                            icon: FaGlobe,
                            title: 'Web & 3D Platforms',
                            desc: 'Next.js 15/16, React 19, Three.js / R3F, MERN & Supabase portals.',
                        },
                        {
                            id: 'desktop',
                            icon: FaDesktop,
                            title: 'Desktop & Industrial ERPs',
                            desc: 'Electron 44, Rust/Tauri 2, CAD-MES nesting, GMP SCADA & hardware bridges.',
                        },
                        {
                            id: 'automation',
                            icon: FaRobot,
                            title: 'Automation & AI Suites',
                            desc: 'Local RAG, Whisper STT, Puppeteer Stealth, Ghost-Cursor & Lighthouse.',
                        },
                        {
                            id: 'mobile',
                            icon: FaMobileAlt,
                            title: 'Mobile Applications',
                            desc: 'React Native & Expo apps with HLS streaming, SQLite & Socket.io.',
                        },
                    ].map((domain) => {
                        const Icon = domain.icon;
                        return (
                            <Link
                                key={domain.id}
                                to={`/projects?category=${domain.id}`}
                                className="group glass-card rounded-2xl p-6 border border-glass-border hover:border-accent/50 transition-all flex flex-col justify-between"
                            >
                                <div>
                                    <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
                                        <Icon size={18} />
                                    </div>
                                    <h2 className="text-lg font-bold font-heading text-white group-hover:text-accent transition-colors mb-1.5">
                                        {domain.title}
                                    </h2>
                                    <p className="text-xs text-gray-400 leading-relaxed">{domain.desc}</p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent mt-4">
                                    Filter Archive <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </section>

            <Suspense fallback={<div className="h-20" />}>
                <TechMarquee />
            </Suspense>

            <Suspense fallback={<div className="h-40" />}>
                <ServicesSection />
            </Suspense>

            {/* Showroom Section */}
            <section id="showroom" className="py-20 md:py-32 px-4 max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold font-heading text-white">Selected Projects</h2>
                        <div className="h-1 w-20 bg-accent mt-4 rounded-full"></div>
                    </div>
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-2 text-sm font-mono text-accent hover:text-white transition-colors"
                    >
                        View All {projects.length} Projects &rarr;
                    </Link>
                </div>

                {loading ? (
                    <div className="text-center text-gray-500 py-20">Loading projects...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                        {projects
                            .filter(p => p.featuredOnHome)
                            .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
                            .slice(0, 6)
                            .map((project) => (
                            <motion.div
                                key={project._id}
                                layoutId={project._id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="group relative glass-card rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300"
                            >
                                <div className="aspect-video bg-gray-800 overflow-hidden relative">
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>

                                    {project.images && project.images.length > 0 ? (
                                        <img 
                                            src={getOptimizedImage(project.images[0].url, 600)} 
                                            alt={project.title} 
                                            loading="lazy"
                                            width="600"
                                            height="340"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-600 font-mono">No Preview</div>
                                    )}
                                </div>
                                <div className="p-8">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.techStack.map(tech => (
                                            <span key={tech} className="text-xs font-mono px-3 py-1 rounded-full bg-secondary text-gray-300 border border-glass-border">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                                    <p className="text-gray-400 mb-6 line-clamp-2">{project.description}</p>
                                    <Link to={`/project/${project._id}`} className="text-white font-medium inline-flex items-center gap-2 hover:gap-4 transition-all">
                                        View Case Study <span className="text-accent">&rarr;</span>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>

            <Suspense fallback={<div className="h-40" />}>
                <Workflow />
            </Suspense>

            <Suspense fallback={<div className="h-40" />}>
                <Expertise />
            </Suspense>

            {/* Engineering Pedigree & Architecture Teaser */}
            <section className="py-14 px-4 max-w-7xl mx-auto">
                <div className="glass-card rounded-3xl p-8 md:p-12 border border-accent/25 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2">
                        <span className="text-xs font-mono text-accent uppercase tracking-widest">
                            Process Engineering × Software Systems
                        </span>
                        <h2 className="text-2xl md:text-4xl font-bold font-heading text-white mt-2 mb-4">
                            Built with Refinery-Grade Determinism.
                        </h2>
                        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                            Backed by a Master 2 in Sustainable Development Process Engineering (USTHB,{' '}
                            <em>Mention Très Bien</em>) and industrial training at Sonatrach Sidi Rzine &amp; Groupe
                            Saidal, every system enforces strict state conservation, offline-first resilience, and
                            zero-exfiltration security.
                        </p>
                    </div>
                    <div className="flex flex-wrap lg:flex-col gap-3 lg:items-end">
                        <Link
                            to="/about"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-primary font-bold text-sm hover:bg-accent-dark transition-colors"
                        >
                            Engineering Pedigree <FaArrowRight />
                        </Link>
                        <Link
                            to="/resume"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary border border-glass-border text-white font-semibold text-sm hover:border-white/30 transition-colors"
                        >
                            Interactive Resume / CV
                        </Link>
                    </div>
                </div>
            </section>

            <Suspense fallback={<div className="h-20" />}>
                <CTASection />
            </Suspense>
        </div>
    );
};

export default Home;
