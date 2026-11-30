import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-secondary/70 border-t border-glass-border mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-glass-border">
                    {/* Left: Brand & Availability */}
                    <div className="md:col-span-5 space-y-4">
                        <Link to="/" className="text-2xl font-bold font-heading text-white inline-block">
                            AbdelhadiHammaz<span className="text-accent">.</span>
                        </Link>
                        <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
                            Full-Stack Software &amp; Systems Engineer &amp; Chemical Process Engineer (M2 USTHB).
                            Architecting web platforms, offline-first desktop ERPs, and autonomous AI systems.
                        </p>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent text-[11px] font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                            AVAILABLE FOR REMOTE ROLES &amp; CONTRACTS · UTC+1
                        </div>
                    </div>

                    {/* Center: Navigation */}
                    <div className="md:col-span-4 grid grid-cols-2 gap-6 text-sm">
                        <div className="space-y-3">
                            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">Explore</p>
                            <ul className="space-y-2 text-gray-300">
                                <li><Link to="/projects" className="hover:text-accent transition-colors">Projects Archive</Link></li>
                                <li><Link to="/architecture" className="hover:text-accent transition-colors">Architectures</Link></li>
                                <li><Link to="/stack" className="hover:text-accent transition-colors">Tech Stack</Link></li>
                                <li><Link to="/about" className="hover:text-accent transition-colors">Engineering Pedigree</Link></li>
                            </ul>
                        </div>
                        <div className="space-y-3">
                            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">Connect</p>
                            <ul className="space-y-2 text-gray-300">
                                <li><Link to="/resume" className="hover:text-accent transition-colors">Resume / CV</Link></li>
                                <li><Link to="/contact" className="hover:text-accent transition-colors">Technical Intake</Link></li>
                                <li>
                                    <a href="https://github.com/Lpiks" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                        GitHub
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.linkedin.com/in/abdelhadi-hammaz" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                        LinkedIn
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Right: Direct Channels & Back to Top */}
                    <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-4">
                        <div className="space-y-2 md:text-right">
                            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">Direct Channels</p>
                            <a
                                href="mailto:elhadihammaz@outlook.com"
                                className="flex md:justify-end items-center gap-2 text-sm text-gray-200 hover:text-accent transition-colors"
                            >
                                <FaEnvelope className="text-accent text-xs" /> elhadihammaz@outlook.com
                            </a>
                            <a
                                href="https://wa.me/213669014890"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex md:justify-end items-center gap-2 text-sm text-gray-200 hover:text-accent transition-colors tabular-nums"
                            >
                                <FaWhatsapp className="text-accent text-sm" /> +213 (0) 669 01 48 90
                            </a>
                        </div>

                        <button
                            type="button"
                            onClick={scrollToTop}
                            aria-label="Back to top"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/70 border border-glass-border text-xs font-mono text-gray-300 hover:border-accent hover:text-accent transition-colors"
                        >
                            Back to Top <FaArrowUp className="text-[10px]" />
                        </button>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
                    <p>
                        &copy; {new Date().getFullYear()} <span className="text-white font-medium">Abdelhadi Hammaz</span>
                        <span className="text-accent">.</span> All rights reserved.
                    </p>
                    <div className="flex items-center gap-5">
                        <a href="https://github.com/Lpiks" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-accent transition-colors">
                            <FaGithub size={18} />
                        </a>
                        <a href="https://www.linkedin.com/in/abdelhadi-hammaz" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent transition-colors">
                            <FaLinkedin size={18} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
