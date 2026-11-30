import { useMemo, useState, useEffect } from 'react';
import { useProjects } from '../context/ProjectContext';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaSearch, FaStar } from 'react-icons/fa';
import SkeletonLoader from '../components/SkeletonLoader';
import { getOptimizedImage } from '../utils/imageUtils';
import { CATEGORY_TABS, classifyProject, getCategoryLabel } from '../utils/projectClassifier';

const Projects = () => {
    const { projects, loading } = useProjects();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialCat = searchParams.get('category') || 'all';
    const [activeCategory, setActiveCategory] = useState(
        CATEGORY_TABS.some((t) => t.id === initialCat) ? initialCat : 'all'
    );
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const paramCat = searchParams.get('category') || 'all';
        if (CATEGORY_TABS.some((t) => t.id === paramCat)) {
            setActiveCategory(paramCat);
        }
    }, [searchParams]);

    const handleSelectCategory = (catId) => {
        setActiveCategory(catId);
        if (catId === 'all') {
            searchParams.delete('category');
            setSearchParams(searchParams, { replace: true });
        } else {
            setSearchParams({ category: catId }, { replace: true });
        }
    };

    const sortedAndClassified = useMemo(() => {
        return [...projects]
            .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
            .map((project) => ({
                ...project,
                meta: classifyProject(project),
            }));
    }, [projects]);

    const categoryCounts = useMemo(() => {
        const counts = { all: sortedAndClassified.length, web: 0, desktop: 0, automation: 0, mobile: 0 };
        for (const p of sortedAndClassified) {
            counts[p.meta.category] = (counts[p.meta.category] || 0) + 1;
        }
        return counts;
    }, [sortedAndClassified]);

    const filteredProjects = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return sortedAndClassified.filter((project) => {
            const matchesCat = activeCategory === 'all' || project.meta.category === activeCategory;
            if (!matchesCat) return false;
            if (!q) return true;
            const hay = `${project.title} ${project.description} ${(project.techStack || []).join(' ')}`.toLowerCase();
            return hay.includes(q);
        });
    }, [sortedAndClassified, activeCategory, searchQuery]);

    if (loading) {
        return (
            <div className="min-h-screen py-32 px-4 max-w-7xl mx-auto">
                <SkeletonLoader type="card" count={4} />
            </div>
        );
    }

    return (
        <div className="min-h-screen py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <Helmet>
                <title>Projects | Abdelhadi Hammaz</title>
                <meta
                    name="description"
                    content="Explore 28+ production web platforms, offline-first desktop ERPs, industrial SCADA systems, autonomous bots, and mobile applications."
                />
            </Helmet>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-mono uppercase tracking-widest mb-4">
                    Production Engineering Archive
                </span>
                <h1 className="text-4xl md:text-6xl font-bold font-heading mb-4">Project Archive</h1>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                    Full-stack web platforms, industrial desktop ERPs, autonomous automation suites, and mobile systems.
                </p>
            </motion.div>

            {/* Filter & Search Bar */}
            <div className="mb-12 flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
                <div className="flex flex-wrap gap-2">
                    {CATEGORY_TABS.map((tab) => {
                        const isSelected = activeCategory === tab.id;
                        const count = categoryCounts[tab.id] ?? 0;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => handleSelectCategory(tab.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border flex items-center gap-2 ${
                                    isSelected
                                        ? 'bg-accent text-primary border-accent font-bold shadow-[0_0_16px_rgba(16,185,129,0.25)]'
                                        : 'bg-secondary/80 text-gray-300 border-glass-border hover:border-white/30 hover:text-white'
                                }`}
                            >
                                <span>{tab.label}</span>
                                <span
                                    className={`text-xs font-mono px-1.5 py-0.5 rounded-full tabular-nums ${
                                        isSelected ? 'bg-black/20 text-primary' : 'bg-white/5 text-gray-400'
                                    }`}
                                >
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="relative w-full lg:w-72">
                    <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search stack or project..."
                        aria-label="Search projects"
                        className="w-full pl-10 pr-4 py-2.5 rounded-full bg-secondary border border-glass-border text-sm text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors"
                    />
                </div>
            </div>

            {/* Empty State for Filtered Category */}
            {filteredProjects.length === 0 ? (
                <div className="glass-card rounded-2xl p-12 text-center border border-glass-border">
                    <p className="text-xl font-heading font-semibold text-white mb-2">
                        {activeCategory === 'mobile'
                            ? 'Mobile App Showcase Coming Soon'
                            : 'No matching projects found'}
                    </p>
                    <p className="text-gray-400 text-sm max-w-md mx-auto mb-6">
                        {activeCategory === 'mobile'
                            ? 'React Native & Expo builds (Chebka, LpiksFlow Mobile, Music-Stream, Bookworm, X-Clone) are being staged with device screenshots.'
                            : 'Try clearing your search query or switching category tabs.'}
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            handleSelectCategory('all');
                            setSearchQuery('');
                        }}
                        className="px-6 py-2.5 rounded-full bg-accent text-primary font-bold text-sm hover:bg-accent-dark transition-colors"
                    >
                        Reset Filters
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {filteredProjects.map((project, index) => {
                        const { category, isFlagship } = project.meta;
                        const isMobile = category === 'mobile';
                        const coverUrl = project.images?.[0]?.url;

                        return (
                            <motion.div
                                key={project._id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: Math.min(index * 0.05, 0.3) }}
                                className={`group relative glass-card rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full ${
                                    isFlagship ? 'border border-accent/30' : ''
                                }`}
                            >
                                <div className="aspect-video bg-gray-900 overflow-hidden relative flex items-center justify-center">
                                    {/* Top Badges */}
                                    <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
                                        <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-mono text-gray-200">
                                            {getCategoryLabel(category)}
                                        </span>
                                        {isFlagship && (
                                            <span className="px-2.5 py-1 rounded-full bg-accent/90 text-primary text-[11px] font-mono font-bold flex items-center gap-1 shadow">
                                                <FaStar className="text-[10px]" /> Flagship
                                            </span>
                                        )}
                                    </div>

                                    <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors z-10 pointer-events-none"></div>

                                    {coverUrl ? (
                                        isMobile ? (
                                            <div className="h-[88%] aspect-[9/19] rounded-[20px] border-[3px] border-gray-700 bg-black overflow-hidden shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-500">
                                                <img
                                                    src={getOptimizedImage(coverUrl, 500)}
                                                    alt={project.title}
                                                    loading="lazy"
                                                    width="220"
                                                    height="460"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <img
                                                src={getOptimizedImage(coverUrl, 800)}
                                                alt={project.title}
                                                loading="lazy"
                                                width="800"
                                                height="450"
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        )
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-500 font-mono">
                                            No Preview
                                        </div>
                                    )}
                                </div>

                                <div className="p-8 flex-1 flex flex-col">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {(project.techStack || []).slice(0, 6).map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-xs font-mono px-3 py-1 rounded-full bg-secondary text-gray-300 border border-glass-border"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-400 mb-6 line-clamp-3 text-sm leading-relaxed flex-1">
                                        {project.description}
                                    </p>

                                    <Link
                                        to={`/project/${project._id}`}
                                        className="inline-flex items-center gap-2 text-white font-bold hover:gap-4 transition-all mt-auto self-start"
                                    >
                                        View Case Study <span className="text-accent">&rarr;</span>
                                    </Link>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default Projects;
