import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import api from '../utils/api';
import { Helmet } from 'react-helmet-async';
import {
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaProjectDiagram,
    FaWhatsapp,
    FaCopy,
    FaCheck,
    FaClock,
    FaExclamationTriangle,
} from 'react-icons/fa';

const SCOPE_OPTIONS = [
    'Web / 3D Platform',
    'Desktop / Industrial ERP',
    'AI & Automation Suite',
    'Mobile App (React Native)',
    'Full-Time / Technical Lead',
];

const TIMELINE_OPTIONS = ['ASAP (< 2 wks)', '1–3 Months', 'Long-Term'];

const Contact = () => {
    const location = useLocation();
    const [selectedScope, setSelectedScope] = useState('Web / 3D Platform');
    const [selectedTimeline, setSelectedTimeline] = useState('1–3 Months');
    const [copied, setCopied] = useState(false);
    const [honeypot, setHoneypot] = useState('');
    const [formData, setFormData] = useState({
        senderName: '',
        senderEmail: '',
        senderPhone: '',
        subject: '',
        message: '',
        relatedProject: 'General',
    });
    const [status, setStatus] = useState('idle'); // idle, sending, success, error

    useEffect(() => {
        if (location.state?.projectTitle) {
            setFormData((prev) => ({
                ...prev,
                subject: `Inquiry: ${location.state.projectTitle}`,
                relatedProject: location.state.projectTitle,
                message: `I'd like to discuss a system similar to "${location.state.projectTitle}"...`,
            }));
        }
    }, [location.state]);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText('elhadihammaz@outlook.com');
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback silent
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (honeypot) return; // Silent bot trap

        setStatus('sending');
        const computedSubject = formData.subject.trim()
            ? `[${selectedScope}] ${formData.subject.trim()}`
            : `[${selectedScope} · ${selectedTimeline}] Technical Inquiry`;

        const computedMessage = `${formData.message.trim()}\n\n---\nPhone/WhatsApp: ${formData.senderPhone.trim() || 'Not provided'}\nScope: ${selectedScope}\nTimeline: ${selectedTimeline}`;

        try {
            await api.post('/api/messages', {
                senderName: formData.senderName.trim(),
                senderEmail: formData.senderEmail.trim(),
                subject: computedSubject,
                message: computedMessage,
                relatedProject: formData.relatedProject,
            });
            setStatus('success');
            setFormData({
                senderName: '',
                senderEmail: '',
                senderPhone: '',
                subject: '',
                message: '',
                relatedProject: 'General',
            });
        } catch (error) {
            console.error('Submission Error:', error.response?.data || error.message);
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-28 flex items-center">
            <Helmet>
                <title>Contact &amp; Technical Intake | Abdelhadi Hammaz</title>
                <meta
                    name="description"
                    content="Initiate a technical consultation, enterprise system build, or engineering role discussion with Abdelhadi Hammaz."
                />
            </Helmet>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 w-full items-start">
                {/* Left Column: Executive Channels & Availability */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-5 space-y-8"
                >
                    <div>
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-mono mb-6">
                            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                            AVAILABLE FOR REMOTE ROLES &amp; ARCHITECTURE CONTRACTS
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-5 leading-tight">
                            Let&apos;s Engineer{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-400">
                                Your Next System
                            </span>
                            .
                        </h1>
                        <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                            Whether you need an offline-first desktop ERP, a 3D WebGL configurator, an AI automation
                            pipeline, or a full-stack systems engineer on your team—let&apos;s talk architecture.
                        </p>
                    </div>

                    {/* Direct Contact Cards */}
                    <div className="space-y-4">
                        <div className="glass-card rounded-2xl p-4 border border-glass-border flex items-center justify-between gap-3">
                            <div className="flex items-center gap-4 min-w-0">
                                <div className="w-11 h-11 bg-accent/15 border border-accent/30 rounded-xl flex items-center justify-center text-accent shrink-0">
                                    <FaEnvelope className="text-lg" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-mono text-gray-400">Direct Email</p>
                                    <a
                                        href="mailto:elhadihammaz@outlook.com"
                                        className="text-sm md:text-base font-bold text-white hover:text-accent transition-colors truncate block"
                                    >
                                        elhadihammaz@outlook.com
                                    </a>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                aria-label="Copy email address"
                                className="px-3 py-1.5 rounded-lg bg-secondary border border-glass-border text-xs font-mono text-gray-300 hover:border-accent hover:text-accent transition-colors inline-flex items-center gap-1.5 shrink-0"
                            >
                                {copied ? (
                                    <>
                                        <FaCheck className="text-accent" /> Copied
                                    </>
                                ) : (
                                    <>
                                        <FaCopy /> Copy
                                    </>
                                )}
                            </button>
                        </div>

                        <div className="glass-card rounded-2xl p-4 border border-glass-border flex items-center justify-between gap-3">
                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 bg-accent/15 border border-accent/30 rounded-xl flex items-center justify-center text-accent shrink-0">
                                    <FaWhatsapp className="text-xl" />
                                </div>
                                <div>
                                    <p className="text-xs font-mono text-gray-400">WhatsApp / Phone</p>
                                    <p className="text-sm md:text-base font-bold text-white tabular-nums">
                                        +213 (0) 669 01 48 90
                                    </p>
                                </div>
                            </div>
                            <a
                                href="https://wa.me/213669014890"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-lg bg-accent/15 border border-accent/30 text-xs font-mono text-accent hover:bg-accent hover:text-primary font-bold transition-colors shrink-0"
                            >
                                Message
                            </a>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="glass-card rounded-2xl p-4 border border-glass-border flex items-center gap-3.5">
                                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-accent shrink-0">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <p className="text-[11px] font-mono text-gray-400">Timezone</p>
                                    <p className="text-sm font-bold text-white">Algiers · UTC+1</p>
                                </div>
                            </div>
                            <div className="glass-card rounded-2xl p-4 border border-glass-border flex items-center gap-3.5">
                                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-accent shrink-0">
                                    <FaClock />
                                </div>
                                <div>
                                    <p className="text-[11px] font-mono text-gray-400">Response SLA</p>
                                    <p className="text-sm font-bold text-white">&lt; 24 Hours</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-3 pt-2">
                        <a
                            href="https://github.com/Lpiks"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="px-4 py-2.5 glass-card border border-glass-border rounded-full flex items-center gap-2 text-sm text-gray-300 hover:text-white hover:border-accent/50 transition-all"
                        >
                            <FaGithub /> GitHub
                        </a>
                        <a
                            href="https://www.linkedin.com/in/abdelhadi-hammaz"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="px-4 py-2.5 glass-card border border-glass-border rounded-full flex items-center gap-2 text-sm text-gray-300 hover:text-white hover:border-accent/50 transition-all"
                        >
                            <FaLinkedin /> LinkedIn
                        </a>
                    </div>
                </motion.div>

                {/* Right Column: Interactive Scope Intake Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                    className="lg:col-span-7 glass-card border border-glass-border p-7 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden"
                >
                    {formData.relatedProject !== 'General' && (
                        <div className="mb-6 bg-accent/10 border border-accent/30 rounded-xl p-3.5 flex items-center gap-3">
                            <FaProjectDiagram className="text-accent shrink-0" />
                            <span className="text-sm text-gray-200">
                                Inquiry regarding <span className="text-white font-bold">{formData.relatedProject}</span>
                            </span>
                        </div>
                    )}

                    {/* Success Overlay */}
                    {status === 'success' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 bg-secondary/95 backdrop-blur-md z-20 flex flex-col items-center justify-center text-center p-8"
                        >
                            <div className="w-20 h-20 bg-accent/20 border border-accent/40 rounded-full flex items-center justify-center mb-6">
                                <FaPaperPlane className="text-3xl text-accent" />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Transmission Confirmed</h2>
                            <p className="text-gray-400 mb-8 max-w-sm text-sm">
                                Your brief is logged. I&apos;ll review your technical requirements and reply within 24 hours.
                            </p>
                            <button
                                type="button"
                                onClick={() => setStatus('idle')}
                                className="px-6 py-2.5 rounded-full bg-accent text-primary font-bold text-sm hover:bg-accent-dark transition-colors"
                            >
                                Send Another Brief
                            </button>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Silent Honeypot Anti-Bot Field */}
                        <input
                            type="text"
                            name="website_url"
                            value={honeypot}
                            onChange={(e) => setHoneypot(e.target.value)}
                            style={{ display: 'none' }}
                            tabIndex={-1}
                            autoComplete="off"
                            aria-hidden="true"
                        />

                        {/* Scope Pill Selector */}
                        <div>
                            <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block mb-2.5">
                                1. System Scope
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {SCOPE_OPTIONS.map((scope) => {
                                    const active = selectedScope === scope;
                                    return (
                                        <button
                                            key={scope}
                                            type="button"
                                            onClick={() => setSelectedScope(scope)}
                                            className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all border ${
                                                active
                                                    ? 'bg-accent text-primary border-accent font-bold'
                                                    : 'bg-primary/60 text-gray-300 border-glass-border hover:border-white/30'
                                            }`}
                                        >
                                            {scope}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Timeline Pill Selector */}
                        <div>
                            <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block mb-2.5">
                                2. Target Timeline
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {TIMELINE_OPTIONS.map((t) => {
                                    const active = selectedTimeline === t;
                                    return (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => setSelectedTimeline(t)}
                                            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                                                active
                                                    ? 'bg-white/15 text-white border-accent font-bold'
                                                    : 'bg-primary/60 text-gray-400 border-glass-border hover:border-white/30'
                                            }`}
                                        >
                                            {t}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label htmlFor="senderName" className="text-xs font-mono text-gray-400 uppercase tracking-wider ml-1">
                                    Your Name
                                </label>
                                <input
                                    id="senderName"
                                    type="text"
                                    className="w-full bg-primary/60 border border-glass-border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
                                    placeholder="Karim Benali"
                                    value={formData.senderName}
                                    onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="senderEmail" className="text-xs font-mono text-gray-400 uppercase tracking-wider ml-1">
                                    Work Email
                                </label>
                                <input
                                    id="senderEmail"
                                    type="email"
                                    className="w-full bg-primary/60 border border-glass-border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
                                    placeholder="karim@company.com"
                                    value={formData.senderEmail}
                                    onChange={(e) => setFormData({ ...formData, senderEmail: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label htmlFor="senderPhone" className="text-xs font-mono text-gray-400 uppercase tracking-wider ml-1">
                                    Phone / WhatsApp <span className="text-gray-500 normal-case">(Optional)</span>
                                </label>
                                <input
                                    id="senderPhone"
                                    type="tel"
                                    className="w-full bg-primary/60 border border-glass-border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors tabular-nums"
                                    placeholder="+213 555 00 00 00"
                                    value={formData.senderPhone}
                                    onChange={(e) => setFormData({ ...formData, senderPhone: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-xs font-mono text-gray-400 uppercase tracking-wider ml-1">
                                    Subject / Project Title
                                </label>
                                <input
                                    id="subject"
                                    type="text"
                                    className="w-full bg-primary/60 border border-glass-border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
                                    placeholder="e.g., Offline-First Legal ERP"
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-xs font-mono text-gray-400 uppercase tracking-wider ml-1">
                                Technical Brief
                            </label>
                            <textarea
                                id="message"
                                rows="4"
                                className="w-full bg-primary/60 border border-glass-border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors resize-none"
                                placeholder="Describe your architecture goals, core workflows, or role..."
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                required
                            ></textarea>
                        </div>

                        {status === 'error' && (
                            <div className="rounded-xl bg-red-500/10 border border-red-500/40 p-3.5 flex items-center gap-3 text-xs text-red-300 font-mono">
                                <FaExclamationTriangle className="shrink-0 text-red-400" />
                                <span>Failed to dispatch message. Please email elhadihammaz@outlook.com directly.</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="w-full py-4 bg-accent hover:bg-accent-dark text-primary font-bold rounded-xl transition-all shadow-lg shadow-accent/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {status === 'sending' ? (
                                <span>Transmitting Brief...</span>
                            ) : (
                                <>
                                    <span>Send Technical Brief</span> <FaPaperPlane />
                                </>
                            )}
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
