import { useState, useEffect, useMemo } from 'react';
import api from '../../utils/api';
import { FaPlus, FaSearch, FaTimes } from 'react-icons/fa';
import ProjectTable from '../../components/admin/ProjectTable';
import ProjectDetailModal from '../../components/admin/ProjectDetailModal';
import DeleteConfirmationModal from '../../components/admin/DeleteConfirmationModal';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORY_TABS, classifyProject, getCategoryLabel } from '../../utils/projectClassifier';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);

    // View Details Modal State
    const [viewingProject, setViewingProject] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    // Delete Modal State
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, projectId: null, projectTitle: '' });

    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape' && isFormOpen && !isSubmitting) {
                setIsFormOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isFormOpen, isSubmitting]);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        techStack: '',
        category: 'web',
        features: '',
        liveLink: '',
        repoLink: '',
        demoVideo: '',
        featuredOnHome: false,
        displayOrder: 0
    });

    const [selectedFiles, setSelectedFiles] = useState([]);
    const [selectedVideo, setSelectedVideo] = useState(null); // State for video file
    const [previewImages, setPreviewImages] = useState([]);

    // Image Management State
    const [existingImages, setExistingImages] = useState([]);
    const [imagesToDelete, setImagesToDelete] = useState([]);

    useEffect(() => {
        fetchProjects();
    }, []);

    // Cleanup previews on unmount or change
    useEffect(() => {
        return () => {
            previewImages.forEach(url => URL.revokeObjectURL(url));
        };
    }, [previewImages]);

    const fetchProjects = async () => {
        try {
            const res = await api.get('/api/projects');
            setProjects(res.data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to load projects');
            setLoading(false);
        }
    };

    const handleView = (project) => {
        setViewingProject(project);
        setIsDetailOpen(true);
    };

    const handleEdit = (project) => {
        setEditingProject(project);
        setFormData({
            title: project.title,
            description: project.description,
            techStack: project.techStack.join(', '),
            category: classifyProject(project).category,
            features: project.features ? project.features.join(', ') : '',
            liveLink: project.liveLink || '',
            repoLink: project.repoLink || '',
            demoVideo: project.demoVideo || '',
            featuredOnHome: project.featuredOnHome || false,
            displayOrder: project.displayOrder || 0
        });

        // Initialize existing images
        if (project.images && project.images.length > 0) {
            setExistingImages(project.images);
        } else {
            setExistingImages([]);
        }
        setImagesToDelete([]);
        setPreviewImages([]); // Creating new ones only for new uploads
        setSelectedFiles([]); // Clear new files
        setSelectedVideo(null); // Clear video
        setIsFormOpen(true);
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        setSelectedFiles(files);

        // Generate Previews
        const newPreviews = files.map(file => URL.createObjectURL(file));
        setPreviewImages(newPreviews);
    };

    const handleDeleteClick = (project) => {
        setDeleteModal({ isOpen: true, projectId: project._id, projectTitle: project.title });
    };

    const confirmDelete = async () => {
        try {
            await api.delete(`/api/projects/${deleteModal.projectId}`);
            toast.success('Project deleted');
            fetchProjects();
        } catch (error) {
            toast.error('Failed to delete');
        }
    };

    // Image Management Handlers
    const handleDeleteExistingImage = (id) => {
        // Fallback for missing IDs (use index logic if needed, but here we just prevent undefined)
        if (!id) return;
        setImagesToDelete(prev => [...prev, id]);
        setExistingImages(prev => prev.filter(img => img._id !== id));
    };

    const handleMakeMainImage = (index) => {
        const newImages = [...existingImages];
        const [selected] = newImages.splice(index, 1);
        newImages.unshift(selected); // Add to beginning
        setExistingImages(newImages);
        toast.success("Image set as main");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('techStack', formData.techStack);
        data.append('category', formData.category);
        data.append('features', formData.features);
        data.append('liveLink', formData.liveLink);
        data.append('repoLink', formData.repoLink);
        data.append('demoVideo', formData.demoVideo);
        data.append('featuredOnHome', formData.featuredOnHome);
        data.append('displayOrder', formData.displayOrder);

        // Append Image Management Data
        data.append('imagesToDelete', JSON.stringify(imagesToDelete));
        data.append('existingImagesOrder', JSON.stringify(existingImages.map(img => img._id)));

        // Append Files
        if (selectedFiles.length > 0) {
            selectedFiles.forEach(file => {
                data.append('images', file);
            });
        }

        // Append Video
        if (selectedVideo) {
            data.append('demoVideo', selectedVideo);
        }

        // Debug FormData
        for (let pair of data.entries()) {

        }

        const toastId = toast.loading('Saving...');
        setIsSubmitting(true);
        try {
            const config = {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true
            };

            if (editingProject) {
                await api.put(`/api/projects/${editingProject._id}`, data, config);
                toast.success('Project updated', { id: toastId });
            } else {
                await api.post('/api/projects', data, config);
                toast.success('Project created', { id: toastId });
            }
            setIsFormOpen(false);
            setEditingProject(null);
            setFormData({ title: '', description: '', techStack: '', category: 'web', features: '', liveLink: '', repoLink: '', demoVideo: '', featuredOnHome: false, displayOrder: 0 });
            setSelectedFiles([]);
            setSelectedVideo(null);
            setPreviewImages([]);
            setExistingImages([]);
            setImagesToDelete([]);
            fetchProjects();
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Error saving project', { id: toastId });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleRemoveNewFile = (idxToRemove) => {
        URL.revokeObjectURL(previewImages[idxToRemove]);
        setPreviewImages((prev) => prev.filter((_, i) => i !== idxToRemove));
        setSelectedFiles((prev) => prev.filter((_, i) => i !== idxToRemove));
    };

    const parsedTechPreview = useMemo(
        () => formData.techStack.split(',').map((t) => t.trim()).filter(Boolean),
        [formData.techStack]
    );

    const detectedMeta = useMemo(
        () => classifyProject({ title: formData.title, techStack: parsedTechPreview }),
        [formData.title, parsedTechPreview]
    );

    const resetForm = () => {
        setIsFormOpen(true);
        setEditingProject(null);
        setFormData({ title: '', description: '', techStack: '', features: '', liveLink: '', repoLink: '', demoVideo: '', featuredOnHome: false, displayOrder: 0 });
        setSelectedFiles([]);
        setSelectedVideo(null);
        setPreviewImages([]);
        setExistingImages([]);
        setImagesToDelete([]);
    };

    const filteredProjects = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return projects
            .filter((p) => {
                const { category } = classifyProject(p);
                if (activeCategory !== 'all' && category !== activeCategory) return false;
                if (!q) return true;
                return `${p.title} ${(p.techStack || []).join(' ')}`.toLowerCase().includes(q);
            })
            .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    }, [projects, activeCategory, searchQuery]);

    const featuredCount = useMemo(() => projects.filter((p) => p.featuredOnHome).length, [projects]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
                <div className="flex flex-wrap items-center gap-2">
                    {CATEGORY_TABS.map((tab) => {
                        const active = activeCategory === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveCategory(tab.id)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors ${
                                    active
                                        ? 'bg-accent text-primary border-accent font-bold'
                                        : 'bg-secondary text-gray-300 border-glass-border hover:border-white/30'
                                }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                    <span className="px-3 py-1.5 rounded-full bg-white/5 border border-glass-border text-xs font-mono text-gray-300 tabular-nums">
                        Home Featured: <strong className="text-accent">{featuredCount}</strong>
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative flex-1 sm:w-64">
                        <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Filter projects..."
                            className="w-full pl-9 pr-3 py-2 rounded-lg bg-secondary border border-glass-border text-sm text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={resetForm}
                        className="flex items-center gap-2 bg-accent hover:bg-accent-dark text-primary px-4 py-2 rounded-lg font-bold transition-colors shrink-0"
                    >
                        <FaPlus /> Add Project
                    </button>
                </div>
            </div>

            <ProjectTable
                projects={filteredProjects}
                loading={loading}
                onEdit={handleEdit}
                onDelete={(id) => {
                    const project = projects.find(p => p._id === id);
                    if (project) handleDeleteClick(project);
                }}
                onView={handleView}
            />

            {/* View Details Modal */}
            <ProjectDetailModal
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                project={viewingProject}
            />

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={deleteModal.isOpen}
                onClose={() => setDeleteModal({ ...deleteModal, isOpen: false })}
                onConfirm={confirmDelete}
                title="Delete Project?"
                message="This action cannot be undone. You are about to permanently delete:"
                itemTitle={deleteModal.projectTitle}
            />

            {/* Modal Form */}
            <AnimatePresence>
                {isFormOpen && (
                    <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-secondary border border-glass-border w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 md:p-8 shadow-2xl"
                        >
                            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-glass-border">
                                <div className="flex flex-wrap items-center gap-3">
                                    <h2 className="text-2xl font-bold font-heading text-white">
                                        {editingProject ? 'Edit Project' : 'New Project'}
                                    </h2>
                                    <span className="px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono">
                                        Category: {getCategoryLabel(formData.category)}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => !isSubmitting && setIsFormOpen(false)}
                                    aria-label="Close modal"
                                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                                >
                                    <FaTimes />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    {/* Left Column: Inputs */}
                                    <div>
                                        <label className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-1.5">Title *</label>
                                        <input className="w-full bg-primary/60 border border-glass-border focus:border-accent focus:outline-none p-3 rounded-xl text-sm text-white" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                                    </div>
                                    <div>
                                        <label className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-1.5">Category *</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {CATEGORY_TABS.filter((t) => t.id !== 'all').map((tab) => {
                                                const selected = formData.category === tab.id;
                                                return (
                                                    <button
                                                        key={tab.id}
                                                        type="button"
                                                        onClick={() => setFormData({ ...formData, category: tab.id })}
                                                        className={`px-3 py-2 rounded-xl text-xs font-mono border text-left transition-all ${
                                                            selected
                                                                ? 'bg-accent text-primary border-accent font-bold'
                                                                : 'bg-primary/60 text-gray-300 border-glass-border hover:border-white/30'
                                                        }`}
                                                    >
                                                        {tab.label}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-1.5">Tech Stack (comma separated) *</label>
                                        <input className="w-full bg-primary/60 border border-glass-border focus:border-accent focus:outline-none p-3 rounded-xl text-sm text-white" value={formData.techStack} onChange={e => setFormData({ ...formData, techStack: e.target.value })} placeholder="React 19, Electron, TypeScript..." required />
                                        {parsedTechPreview.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 mt-2">
                                                {parsedTechPreview.map((t, i) => (
                                                    <span key={`${t}-${i}`} className="px-2 py-0.5 rounded-full bg-primary border border-glass-border text-[11px] font-mono text-accent">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <label className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-1.5">Live Link</label>
                                        <input className="w-full bg-primary/60 border border-glass-border focus:border-accent focus:outline-none p-3 rounded-xl text-sm text-white" value={formData.liveLink} onChange={e => setFormData({ ...formData, liveLink: e.target.value })} placeholder="https://... (leave empty for Desktop/Bot)" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-1.5">Repo Link *</label>
                                        <input className="w-full bg-primary/60 border border-glass-border focus:border-accent focus:outline-none p-3 rounded-xl text-sm text-white" value={formData.repoLink} onChange={e => setFormData({ ...formData, repoLink: e.target.value })} placeholder="https://github.com/Lpiks/..." required />
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-400 block mb-1">Demo Video (Upload MP4/WebM)</label>
                                        <input
                                            type="file"
                                            accept="video/*"
                                            onChange={(e) => setSelectedVideo(e.target.files[0])}
                                            className="w-full bg-primary/50 border border-glass-border p-3 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark cursor-pointer"
                                        />
                                        {editingProject && editingProject.demoVideo && !selectedVideo && (
                                            <p className="text-xs text-green-400 mt-1">Current Video: {editingProject.demoVideo.split('/').pop()}</p>
                                        )}
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="flex-1">
                                            <label className="text-sm text-gray-400 block mb-1">Display Rank</label>
                                            <input type="number" className="w-full bg-primary/50 border border-glass-border p-3 rounded-lg text-white" value={formData.displayOrder} onChange={e => setFormData({ ...formData, displayOrder: e.target.value })} />
                                        </div>
                                        <div className="flex items-center justify-center pt-6">
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <input type="checkbox" className="w-5 h-5 accent-accent" checked={formData.featuredOnHome} onChange={e => setFormData({ ...formData, featuredOnHome: e.target.checked })} />
                                                <span className="text-white font-medium">Show on Home Page</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {/* Right Column: Text Areas & Images */}
                                    <div>
                                        <label className="text-sm text-gray-400 block mb-1">Description</label>
                                        <textarea className="w-full bg-primary/50 border border-glass-border p-3 rounded-lg text-white" rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-400 block mb-1">Key Features (comma separated)</label>
                                        <textarea className="w-full bg-primary/50 border border-glass-border p-3 rounded-lg text-white" rows="2" value={formData.features} onChange={e => setFormData({ ...formData, features: e.target.value })} />
                                    </div>

                                    {/* Existing Images Management */}
                                    {existingImages.length > 0 && (
                                        <div>
                                            <label className="text-sm text-gray-400 block mb-2">Manage Existing Images (First is Main)</label>
                                            <div className="grid grid-cols-2 gap-3">
                                                {existingImages.map((img, idx) => (
                                                    <div key={img._id || idx} className="relative group aspect-video rounded-lg overflow-hidden border border-glass-border">
                                                        <img src={img.url} alt="Project" className="w-full h-full object-cover" />

                                                        {/* Gradient Overlay */}
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 opacity-100 transition-opacity" />

                                                        {/* Actions */}
                                                        <div className="absolute top-2 right-2">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDeleteExistingImage(img._id)}
                                                                className="bg-red-500/80 hover:bg-red-600 text-white p-1.5 rounded-full backdrop-blur-sm transition-all shadow-lg"
                                                                title="Delete Image"
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                                </svg>
                                                            </button>
                                                        </div>

                                                        {/* Make Main Button */}
                                                        {idx !== 0 && (
                                                            <div className="absolute top-2 left-2">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleMakeMainImage(idx)}
                                                                    className="bg-white/20 hover:bg-accent text-white px-2 py-1 text-xs rounded-md backdrop-blur-sm transition-all border border-white/20"
                                                                >
                                                                    Make Main
                                                                </button>
                                                            </div>
                                                        )}
                                                        {idx === 0 && (
                                                            <div className="absolute top-2 left-2">
                                                                <span className="bg-accent text-white px-2 py-1 text-xs rounded-md shadow-lg font-bold">
                                                                    Main Image
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div>
                                        <label className="text-sm text-gray-400 block mb-1">Add New Images</label>
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="w-full bg-primary/50 border border-glass-border p-3 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent-dark cursor-pointer"
                                        />
                                    </div>

                                    {/* Preview New Uploads */}
                                    {previewImages.length > 0 && (
                                        <div className="mt-4">
                                            <p className="text-xs text-gray-500 mb-2">New Uploads Preview</p>
                                            <div className="grid grid-cols-2 gap-2">
                                                {previewImages.map((src, idx) => (
                                                    <div key={idx} className="aspect-video rounded-lg overflow-hidden border border-glass-border bg-black relative group">
                                                        <img src={src} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                                                        <button
                                                            type="button"
                                                            onClick={() => handleRemoveNewFile(idx)}
                                                            aria-label="Remove pending image"
                                                            className="absolute top-1.5 right-1.5 bg-red-500/85 hover:bg-red-600 text-white p-1 rounded-full opacity-90 hover:opacity-100 transition-opacity"
                                                        >
                                                            <FaTimes size={10} />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="col-span-1 lg:col-span-2 flex justify-end gap-3 mt-4 pt-4 border-t border-glass-border">
                                    <button
                                        type="button"
                                        disabled={isSubmitting}
                                        onClick={() => setIsFormOpen(false)}
                                        className="px-6 py-2.5 rounded-xl hover:bg-white/5 text-gray-300 disabled:opacity-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="px-6 py-2.5 bg-accent hover:bg-accent-dark text-primary rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {isSubmitting ? 'Saving...' : editingProject ? 'Update Project' : 'Create Project'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Projects;
