import React, { useState, useRef, useEffect } from 'react';
import './Admin.css';
import { useProjects, type Project } from '../context/ProjectContext';
import { useContactSettings } from '../context/ContactContext';
import { Trash2, Plus, X, Upload, Settings, Edit2 } from 'lucide-react';
import { loginWithEmail, onAuthChange, logout } from '../firebase/authService';
import { uploadImage } from '../firebase/projectService';
import { resizeImage } from '../utils/imageUtils';

const Admin: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [activeTab, setActiveTab] = useState<'projects' | 'settings'>('projects');
    const [loginLoading, setLoginLoading] = useState(false);

    const { projects, deleteProject, addProject, updateProject } = useProjects();
    const { settings: contactSettings, updateSettings } = useContactSettings();

    // Form State for Projects
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [summary, setSummary] = useState('');
    const [coverImage, setCoverImage] = useState<string>('');
    const [galleryImages, setGalleryImages] = useState<string[]>([]);

    // Form State for Contact Settings
    const [settingsForm, setSettingsForm] = useState(contactSettings);
    const profilePhotoInputRef = useRef<HTMLInputElement>(null);

    // File Input Refs
    const coverInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);

    // Check authentication state on mount
    useEffect(() => {
        const unsubscribe = onAuthChange((user) => {
            setIsLoggedIn(!!user);
        });
        return () => unsubscribe();
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoginLoading(true);
            await loginWithEmail(username, password);
            setIsLoggedIn(true);
        } catch (error: any) {
            alert(error.message || 'Invalid credentials. Please check your email and password.');
        } finally {
            setLoginLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
            setIsLoggedIn(false);
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };



    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isGallery: boolean) => {
        const files = e.target.files;
        if (!files) return;

        // Process sequentially to keep order usually, but parallel is fine for this
        const resizedImages = await Promise.all(
            Array.from(files).map(file => resizeImage(file))
        );

        if (isGallery) {
            setGalleryImages(prev => [...prev, ...resizedImages]);
        } else if (resizedImages.length > 0) {
            setCoverImage(resizedImages[0]);
        }
    };

    const handleProfilePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        const resizedImage = await resizeImage(files[0]);
        setSettingsForm(prev => ({ ...prev, profilePhoto: resizedImage }));
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const openAddModal = () => {
        setEditingProject(null);
        setTitle('');
        setCategory('');
        setSummary('');
        setCoverImage('');
        setGalleryImages([]);
        setShowAddModal(true);
    };

    const handleEditProject = (project: Project) => {
        setEditingProject(project);
        setTitle(project.title);
        setCategory(project.category);
        setSummary(project.summary);
        setCoverImage(project.coverImage);
        setGalleryImages(project.images || []);
        setShowAddModal(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !category || !summary || !coverImage) {
            alert('Please fill in all required fields');
            return;
        }

        try {
            setIsSubmitting(true);

            let finalCoverImage = coverImage;
            let finalGalleryImages = [...galleryImages];

            // If editing, we need to upload any new Base64 images
            if (editingProject) {
                // Upload cover if base64
                if (coverImage.startsWith('data:')) {
                    finalCoverImage = await uploadImage(coverImage, `projects/${Date.now()}_cover_upd.jpg`);
                }

                // Upload gallery images if base64
                const uploadedGallery = await Promise.all(galleryImages.map(async (img, idx) => {
                    if (img.startsWith('data:')) {
                        return await uploadImage(img, `projects/${Date.now()}_${idx}_upd.jpg`);
                    }
                    return img; // Keep existing URL
                }));
                finalGalleryImages = uploadedGallery;

                await updateProject({
                    ...editingProject,
                    title,
                    category,
                    summary,
                    coverImage: finalCoverImage,
                    images: finalGalleryImages
                });
                alert('Project updated successfully!');
            } else {
                // Add new project (service handles uploads from base64)
                await addProject({
                    title,
                    category,
                    summary,
                    coverImage,
                    images: galleryImages.length > 0 ? galleryImages : [coverImage]
                });
                alert('Project created successfully!');
            }

            // Reset and close
            setTitle('');
            setCategory('');
            setSummary('');
            setCoverImage('');
            setGalleryImages([]);
            setEditingProject(null);
            setShowAddModal(false);
        } catch (error) {
            console.error('Error saving project:', error);
            alert('Failed to save project. Check console for details.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSettingsSave = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            await updateSettings(settingsForm);
            alert('Settings saved successfully!');
        } catch (error) {
            console.error('Error saving settings:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const removeGalleryImage = (index: number) => {
        setGalleryImages(prev => prev.filter((_, i) => i !== index));
    };

    if (!isLoggedIn) {
        return (
            <div className="admin-page container">
                <div className="login-container">
                    <h1 className="serif">Admin Login</h1>
                    <form className="login-form" onSubmit={handleLogin}>
                        <div className="form-group">
                            <label className="mono">Email</label>
                            <input
                                type="email"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="mono">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary" disabled={loginLoading}>
                            {loginLoading ? 'Logging in...' : 'Enter'}
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-page container">
            <header className="admin-header">
                <div>
                    <h1 className="serif">Dashboard</h1>
                    <p className="mono">Manage your portfolio</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button
                            className={`btn-tab ${activeTab === 'projects' ? 'active' : ''}`}
                            onClick={() => setActiveTab('projects')}
                        >
                            Projects
                        </button>
                        <button
                            className={`btn-tab ${activeTab === 'settings' ? 'active' : ''}`}
                            onClick={() => setActiveTab('settings')}
                        >
                            <Settings size={16} style={{ marginRight: '8px', display: 'inline' }} />
                            Settings
                        </button>
                    </div>
                    <button
                        className="btn-tab"
                        onClick={handleLogout}
                        style={{ marginLeft: '1rem', borderColor: '#ff4444', color: '#ff4444' }}
                    >
                        Logout
                    </button>
                </div>
            </header>

            {activeTab === 'projects' && (
                <>
                    <div style={{ marginBottom: '2rem' }}>
                        <button className="btn-primary" onClick={openAddModal}>
                            <Plus size={16} style={{ marginRight: '8px', display: 'inline' }} />
                            New Project
                        </button>
                    </div>

                    <div className="projects-list">
                        {projects.map(project => (
                            <div key={project.id} className="admin-project-item">
                                <div className="project-info">
                                    <h3 className="serif">{project.title}</h3>
                                    <span className="mono">{project.category}</span>
                                </div>
                                <div className="project-actions">
                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEditProject(project)}
                                        style={{ marginRight: '10px', background: 'none', border: 'none', cursor: 'pointer', color: '#aaa' }}
                                        title="Edit Project"
                                    >
                                        <Edit2 size={20} />
                                    </button>
                                    <button
                                        className="delete-btn"
                                        onClick={() => {
                                            if (window.confirm('Delete this project? This cannot be undone.')) {
                                                deleteProject(project.id);
                                            }
                                        }}
                                        title="Delete Project"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {activeTab === 'settings' && (
                <div className="settings-section">
                    <h2 className="serif" style={{ marginBottom: '2rem' }}>Contact Page Settings</h2>
                    <form className="project-form" onSubmit={handleSettingsSave}>
                        <div className="form-group">
                            <label className="mono">Profile Photo</label>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <button type="button" className="btn-secondary" onClick={() => profilePhotoInputRef.current?.click()}>
                                    <Upload size={14} style={{ marginRight: '5px' }} /> Upload Photo
                                </button>
                                <input
                                    type="file"
                                    ref={profilePhotoInputRef}
                                    style={{ display: 'none' }}
                                    accept="image/*"
                                    onChange={handleProfilePhotoUpload}
                                />
                            </div>
                            {settingsForm.profilePhoto && (
                                <img src={settingsForm.profilePhoto} alt="Profile Preview" className="preview-image" style={{ width: '150px', height: '150px', marginTop: '1rem' }} />
                            )}
                        </div>

                        <div className="form-group">
                            <label className="mono">Home Screen Title</label>
                            <input
                                value={settingsForm.homeTitle || ''}
                                placeholder="Bharadwaj"
                                onChange={e => setSettingsForm(prev => ({ ...prev, homeTitle: e.target.value }))}
                            />
                            <small style={{ color: '#666', marginTop: '5px', display: 'block' }}>This is the large title shown on the main landing page.</small>
                        </div>

                        <div className="form-group">
                            <label className="mono">Contact Name</label>
                            <input
                                value={settingsForm.name}
                                onChange={e => setSettingsForm(prev => ({ ...prev, name: e.target.value }))}
                                required
                            />
                            <small style={{ color: '#666', marginTop: '5px', display: 'block' }}>This name appears on the Contact page.</small>
                        </div>

                        <div className="form-group">
                            <label className="mono">Description</label>
                            <textarea
                                rows={4}
                                value={settingsForm.description}
                                onChange={e => setSettingsForm(prev => ({ ...prev, description: e.target.value }))}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="mono">WhatsApp Link</label>
                            <input
                                type="url"
                                placeholder="https://wa.me/1234567890"
                                value={settingsForm.whatsapp}
                                onChange={e => setSettingsForm(prev => ({ ...prev, whatsapp: e.target.value }))}
                            />
                        </div>

                        <div className="form-group">
                            <label className="mono">Instagram Link</label>
                            <input
                                type="url"
                                placeholder="https://instagram.com/username"
                                value={settingsForm.instagram}
                                onChange={e => setSettingsForm(prev => ({ ...prev, instagram: e.target.value }))}
                            />
                        </div>

                        <div className="form-group">
                            <label className="mono">Phone</label>
                            <input
                                type="tel"
                                placeholder="tel:+1234567890"
                                value={settingsForm.phone}
                                onChange={e => setSettingsForm(prev => ({ ...prev, phone: e.target.value }))}
                            />
                        </div>

                        <div className="form-group">
                            <label className="mono">Email</label>
                            <input
                                type="email"
                                placeholder="mailto:your@email.com"
                                value={settingsForm.email}
                                onChange={e => setSettingsForm(prev => ({ ...prev, email: e.target.value }))}
                            />
                        </div>

                        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save Settings'}
                        </button>
                    </form>
                </div>
            )}

            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal-content-admin" data-lenis-prevent>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <h2 className="serif">{editingProject ? 'Edit Project' : 'Add New Project'}</h2>
                            <button onClick={() => setShowAddModal(false)}><X /></button>
                        </div>

                        <form className="project-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="mono">Title</label>
                                <input value={title} onChange={e => setTitle(e.target.value)} required />
                            </div>

                            <div className="form-group">
                                <label className="mono">Category</label>
                                <input value={category} onChange={e => setCategory(e.target.value)} required />
                            </div>

                            <div className="form-group">
                                <label className="mono">Summary</label>
                                <textarea rows={4} value={summary} onChange={e => setSummary(e.target.value)} required />
                            </div>

                            <div className="form-group">
                                <label className="mono">Cover Image</label>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <button type="button" className="btn-secondary" onClick={() => coverInputRef.current?.click()}>
                                        <Upload size={14} style={{ marginRight: '5px' }} /> Upload Cover
                                    </button>
                                    <input
                                        type="file"
                                        ref={coverInputRef}
                                        style={{ display: 'none' }}
                                        accept="image/*"
                                        onChange={(e) => handleImageUpload(e, false)}
                                    />
                                </div>
                                {coverImage && <img src={coverImage} alt="Cover Preview" className="preview-image" />}
                            </div>

                            <div className="form-group">
                                <label className="mono">Gallery Images</label>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <button type="button" className="btn-secondary" onClick={() => galleryInputRef.current?.click()}>
                                        <Upload size={14} style={{ marginRight: '5px' }} /> Add Photos
                                    </button>
                                    <input
                                        type="file"
                                        ref={galleryInputRef}
                                        style={{ display: 'none' }}
                                        accept="image/*"
                                        multiple
                                        onChange={(e) => handleImageUpload(e, true)}
                                    />
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                    {galleryImages.map((img, idx) => (
                                        <div key={idx} style={{ position: 'relative' }}>
                                            <img src={img} alt={`Gallery ${idx}`} className="preview-image" />
                                            <button
                                                type="button"
                                                onClick={() => removeGalleryImage(idx)}
                                                style={{ position: 'absolute', top: 5, right: 5, background: 'black', color: 'white', borderRadius: '50%', padding: '2px' }}
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
                                {isSubmitting ? (editingProject ? 'Updating...' : 'Publishing...') : (editingProject ? 'Update Project' : 'Publish Project')}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;
