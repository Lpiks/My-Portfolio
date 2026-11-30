import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProjects } from '../../context/ProjectContext';
import { useMessages } from '../../context/MessageContext';
import { FaProjectDiagram, FaEnvelope, FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { classifyProject } from '../../utils/projectClassifier';

const Dashboard = () => {
    const { projects, loading: projectsLoading, fetchProjects } = useProjects();
    const { messages, unreadCount, loading: messagesLoading, fetchMessages } = useMessages();

    // Explicit re-fetch on mount/return to tab as requested
    useEffect(() => {
        fetchProjects();
        fetchMessages();
    }, []);

    const loading = projectsLoading || messagesLoading;
    const stats = {
        projects: projects.length,
        messages: messages.length,
        unread: unreadCount
    };

    const categoryBreakdown = useMemo(() => {
        const counts = { web: 0, desktop: 0, automation: 0, mobile: 0, featured: 0 };
        for (const p of projects) {
            const { category } = classifyProject(p);
            counts[category] = (counts[category] || 0) + 1;
            if (p.featuredOnHome) counts.featured += 1;
        }
        return counts;
    }, [projects]);

    return (
        <div className="space-y-10">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Projects Card */}
                <div className="relative bg-secondary/30 backdrop-blur-xl p-8 rounded-3xl border-t border-white/5 border-l border-white/5 shadow-2xl overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-50 group-hover:scale-110 transition-transform duration-500">
                        <div className="w-32 h-32 bg-accent/5 rounded-full blur-3xl"></div>
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-8">
                            <div className="relative">
                                <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full"></div>
                                <div className="relative w-12 h-12 bg-secondary border border-white/10 rounded-full flex items-center justify-center text-accent shadow-lg">
                                    <FaProjectDiagram size={20} />
                                </div>
                            </div>
                            <span className="text-xs font-bold tracking-widest text-gray-500 opacity-60 uppercase">Total Projects</span>
                        </div>

                        <div className="flex items-end gap-4">
                            {loading ? (
                                <Skeleton width={60} height={40} baseColor="#1f2937" highlightColor="#374151" />
                            ) : (
                                <h2 className="text-6xl font-mono font-bold text-white tracking-tighter leading-none">{stats.projects}</h2>
                            )}
                        </div>

                        <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                            <span>Home Featured: <strong className="text-accent tabular-nums">{categoryBreakdown.featured}</strong></span>
                            <Link to="projects" className="text-accent hover:underline inline-flex items-center gap-1 font-mono">
                                Manage <FaArrowRight className="text-[10px]" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Messages Card */}
                <div className="relative bg-secondary/30 backdrop-blur-xl p-8 rounded-3xl border-t border-white/5 border-l border-white/5 shadow-2xl overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-50 group-hover:scale-110 transition-transform duration-500">
                        <div className="w-32 h-32 bg-blue-500/5 rounded-full blur-3xl"></div>
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-8">
                            <div className="relative">
                                <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
                                <div className="relative w-12 h-12 bg-secondary border border-white/10 rounded-full flex items-center justify-center text-blue-400 shadow-lg">
                                    <FaEnvelope size={20} />
                                </div>
                            </div>
                            <span className="text-xs font-bold tracking-widest text-gray-500 opacity-60 uppercase">Inbox</span>
                        </div>

                        <div className="flex items-end gap-4">
                            {loading ? (
                                <Skeleton width={60} height={40} baseColor="#1f2937" highlightColor="#374151" />
                            ) : (
                                <h2 className="text-6xl font-mono font-bold text-white tracking-tighter leading-none">{stats.messages}</h2>
                            )}
                        </div>

                        <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                            <span>Total Received Inquiries</span>
                            <Link to="inbox" className="text-blue-400 hover:underline inline-flex items-center gap-1 font-mono">
                                Open Inbox <FaArrowRight className="text-[10px]" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Unread Card */}
                <div className="relative bg-secondary/30 backdrop-blur-xl p-8 rounded-3xl border-t border-white/5 border-l border-white/5 shadow-2xl overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-50 group-hover:scale-110 transition-transform duration-500">
                        <div className="w-32 h-32 bg-amber-500/5 rounded-full blur-3xl"></div>
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-8">
                            <div className="relative">
                                <div className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full"></div>
                                <div className="relative w-12 h-12 bg-secondary border border-white/10 rounded-full flex items-center justify-center text-amber-400 shadow-lg">
                                    <FaEnvelope size={20} />
                                </div>
                            </div>
                            <span className="text-xs font-bold tracking-widest text-gray-500 opacity-60 uppercase">Pending View</span>
                        </div>

                        <div className="flex items-end gap-4">
                            {loading ? (
                                <Skeleton width={60} height={40} baseColor="#1f2937" highlightColor="#374151" />
                            ) : (
                                <h2 className="text-6xl font-mono font-bold text-white tracking-tighter leading-none">{stats.unread}</h2>
                            )}
                        </div>

                        <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-2 text-xs text-gray-500">
                            {stats.unread > 0 ? (
                                <span className="text-amber-400">Response required ASAP</span>
                            ) : (
                                <span className="text-emerald-500">All caught up!</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Domain Breakdown & Recent Inquiries */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-secondary/40 border border-glass-border rounded-3xl p-7 space-y-5">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold font-heading text-white">Catalog Distribution</h3>
                        <a
                            href="/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-accent hover:underline inline-flex items-center gap-1.5"
                        >
                            View Public Site <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        {[
                            { label: 'Web & 3D Platforms', value: categoryBreakdown.web },
                            { label: 'Desktop & Industrial ERPs', value: categoryBreakdown.desktop },
                            { label: 'Automation & AI Bots', value: categoryBreakdown.automation },
                            { label: 'Mobile Apps', value: categoryBreakdown.mobile },
                        ].map((row) => (
                            <div key={row.label} className="bg-primary/50 border border-glass-border rounded-2xl p-4">
                                <p className="text-xs font-mono text-gray-400">{row.label}</p>
                                <p className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">{row.value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-secondary/40 border border-glass-border rounded-3xl p-7 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold font-heading text-white">Recent Inquiries</h3>
                        <Link to="inbox" className="text-xs font-mono text-accent hover:underline">
                            View All
                        </Link>
                    </div>
                    {messages.length === 0 ? (
                        <p className="text-sm text-gray-400 py-6">No inquiries yet.</p>
                    ) : (
                        <div className="space-y-3">
                            {messages.slice(0, 4).map((m) => (
                                <div key={m._id} className="bg-primary/50 border border-glass-border rounded-xl p-3.5 flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold text-white truncate">{m.senderName}</p>
                                        <p className="text-xs text-gray-400 truncate">{m.subject || m.message}</p>
                                    </div>
                                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${m.isRead ? 'bg-white/5 text-gray-400' : 'bg-accent/20 text-accent font-bold'}`}>
                                        {m.isRead ? 'Read' : 'Unread'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
