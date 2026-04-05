import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useNavigate } from 'react-router-dom'
import { storage } from '../firebase'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'

const AdminDashboard = () => {
    const { logout } = useAuth()
    const { 
        projects, addProject, deleteProject, 
        clients, addClient, deleteClient, 
        services, addService, deleteService,
        gallery, addGalleryImage, deleteGalleryImage,
        seedDatabase
    } = useData()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('projects')
    const [uploading, setUploading] = useState(false)
    const [uploadProgress, setUploadProgress] = useState(0)

    // Form states
    const [newProject, setNewProject] = useState({ title: '', category: 'Industrial', description: '', image: '' })
    const [newClient, setNewClient] = useState({ name: '', logo: '' })
    const [newService, setNewService] = useState({ title: '', description: '', icon: '', image: '' })
    const [newGalleryImage, setNewGalleryImage] = useState({ title: '', url: '' })

    const handleLogout = async () => {
        await logout()
        navigate('/')
    }

    const handleAddProject = async (e) => {
        e.preventDefault()
        await addProject(newProject)
        setNewProject({ title: '', category: 'Industrial', description: '', image: '' })
    }

    const handleAddClient = async (e) => {
        e.preventDefault()
        await addClient(newClient)
        setNewClient({ name: '', logo: '' })
    }

    const handleAddService = async (e) => {
        e.preventDefault()
        await addService(newService)
        setNewService({ title: '', description: '', icon: '', image: '' })
    }

    const handleAddGalleryImage = async (e) => {
        e.preventDefault()
        await addGalleryImage(newGalleryImage)
        setNewGalleryImage({ title: '', url: '' })
    }

    const handleImageUpload = (e, stateUpdater, currentState, key) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const storageRef = ref(storage, `zeta/${Date.now()}_${file.name}`);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on('state_changed', 
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(progress);
            }, 
            (error) => {
                console.error("Upload failed:", error);
                setUploading(false);
                alert("Upload failed. Check your Firebase Storage rules.");
            }, 
            () => {
                getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
                    stateUpdater({ ...currentState, [key]: downloadURL });
                    setUploading(false);
                    setUploadProgress(0);
                });
            }
        );
    };

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="sidebar-brand">
                    <h3 style={{ color: 'var(--primary)', letterSpacing: '0.1rem' }}>ZETA COMMAND</h3>
                    <p style={{ opacity: 0.6, fontSize: '0.8rem' }}>Admin Superuser</p>
                </div>
                <nav className="sidebar-nav">
                    <button className={`sidebar-btn ${activeTab === 'projects' ? 'active' : ''}`} onClick={() => setActiveTab('projects')}><i className="fa-solid fa-building"></i> Projects</button>
                    <button className={`sidebar-btn ${activeTab === 'clients' ? 'active' : ''}`} onClick={() => setActiveTab('clients')}><i className="fa-solid fa-users"></i> Clients</button>
                    <button className={`sidebar-btn ${activeTab === 'services' ? 'active' : ''}`} onClick={() => setActiveTab('services')}><i className="fa-solid fa-briefcase"></i> Services</button>
                    <button className={`sidebar-btn ${activeTab === 'gallery' ? 'active' : ''}`} onClick={() => setActiveTab('gallery')}><i className="fa-solid fa-images"></i> Gallery</button>
                    <div className="divider opacity-20 my-3"></div>
                    <button className="sidebar-btn" onClick={seedDatabase} title="Only use this if your database is empty"><i className="fa-solid fa-seedling"></i> Seed Initial Data</button>
                </nav>
                <button onClick={handleLogout} className="sidebar-btn logout-btn"><i className="fa-solid fa-arrow-right-from-bracket"></i> Terminate Session</button>
            </aside>

            <main className="admin-main">
                {uploading && (
                    <div className="upload-overlay" style={{
                        position: 'fixed', top: 0, left: 0, width: '100%', height: '5px', 
                        background: 'rgba(255,255,255,0.1)', zIndex: 9999
                    }}>
                        <div className="progress-bar" style={{
                            width: `${uploadProgress}%`, height: '100%', background: 'var(--primary)',
                            transition: 'width 0.3s ease'
                        }}></div>
                    </div>
                )}

                <div className="admin-main-header">
                    <h2>{activeTab.toUpperCase()} OVERVIEW</h2>
                    <div className="divider"></div>
                </div>

                <div className="admin-stats-row">
                    <div className="admin-stat-card">
                        <i className="fa-solid fa-chart-line"></i>
                        <div>
                            <h4>Total Projects</h4>
                            <h2>{projects.length}</h2>
                        </div>
                    </div>
                    <div className="admin-stat-card">
                        <i className="fa-solid fa-users-gear"></i>
                        <div>
                            <h4>Active Clients</h4>
                            <h2>{clients.length}</h2>
                        </div>
                    </div>
                    <div className="admin-stat-card">
                        <i className="fa-solid fa-images"></i>
                        <div>
                            <h4>Gallery Assets</h4>
                            <h2>{gallery.length}</h2>
                        </div>
                    </div>
                </div>

                <div className="tab-content mt-4">
                    {activeTab === 'projects' && (
                        <div className="admin-panel animate-fade">
                            <div className="admin-card">
                                <h3>Add New Project</h3>
                                <form onSubmit={handleAddProject} className="admin-form-modern mt-3">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Project Title</label>
                                            <input type="text" value={newProject.title} onChange={(e) => setNewProject({...newProject, title: e.target.value})} placeholder="e.g. Waterfront Hub" required className="modern-input light" />
                                        </div>
                                        <div className="form-group">
                                            <label>Category</label>
                                            <select value={newProject.category} onChange={(e) => setNewProject({...newProject, category: e.target.value})} className="modern-input light">
                                                <option value="Industrial">Industrial</option>
                                                <option value="Civil">Civil</option>
                                                <option value="Infrastructure">Infrastructure</option>
                                                <option value="Commercial">Commercial</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-group mt-3">
                                        <label>Description</label>
                                        <input type="text" value={newProject.description} onChange={(e) => setNewProject({...newProject, description: e.target.value})} placeholder="e.g. Modern structural engineering project" required className="modern-input light" />
                                    </div>
                                    <div className="form-group mt-3">
                                        <label>Project Image (URL or Cloud Upload)</label>
                                        <div className="d-flex align-items-center" style={{ gap: '10px' }}>
                                            <input type="text" value={newProject.image} onChange={(e) => setNewProject({...newProject, image: e.target.value})} placeholder="Paste URL..." required className="modern-input light" style={{flex: 1}} />
                                            <strong style={{color:'#64748b'}}>OR</strong>
                                            <div className="file-input-wrapper" style={{flex: 1}}>
                                                <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setNewProject, newProject, 'image')} className="modern-input light" style={{width: '100%', padding: '0.8rem'}} />
                                            </div>
                                        </div>
                                        {newProject.image && <small style={{color:'var(--primary)', marginTop:'5px', fontWeight:'600'}}>✓ Image ready for cloud storage.</small>}
                                    </div>
                                    <button type="submit" disabled={uploading} className="btn btn-primary mt-4">
                                        {uploading ? 'UPLOADING...' : 'ADD PROJECT'}
                                    </button>
                                </form>
                            </div>

                            <div className="items-list mt-5">
                                <h3>Existing Projects ({projects.length})</h3>
                                <div className="admin-list">
                                    {projects.map(project => (
                                        <div key={project.id} className="admin-item-row">
                                            <div className="d-flex align-items-center">
                                                <img src={project.image} alt="" className="admin-row-img" />
                                                <div className="admin-row-info">
                                                    <strong>{project.title}</strong><br/>
                                                    <span className="badge">{project.category}</span>
                                                </div>
                                            </div>
                                            <button onClick={() => deleteProject(project.id)} className="btn-delete"><i className="fa-solid fa-trash"></i> DELETE</button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'clients' && (
                        <div className="admin-panel animate-fade">
                            <div className="admin-card">
                                <h3>Add New Client</h3>
                                <form onSubmit={handleAddClient} className="admin-form-modern mt-3">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Client/Company Name</label>
                                            <input type="text" value={newClient.name} onChange={(e) => setNewClient({...newClient, name: e.target.value})} placeholder="e.g. Global Infra" required className="modern-input light" />
                                        </div>
                                        <div className="form-group">
                                            <label>Client Logo (URL or Cloud Upload)</label>
                                            <div className="d-flex align-items-center" style={{ gap: '10px' }}>
                                                <input type="text" value={newClient.logo} onChange={(e) => setNewClient({...newClient, logo: e.target.value})} placeholder="URL..." required className="modern-input light" style={{flex: 1}} />
                                                <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setNewClient, newClient, 'logo')} className="modern-input light" style={{flex: 1, padding: '0.8rem'}} />
                                            </div>
                                        </div>
                                    </div>
                                    <button type="submit" disabled={uploading} className="btn btn-primary mt-4">ADD CLIENT</button>
                                </form>
                            </div>

                            <div className="items-list mt-5">
                                <h3>Existing Clients ({clients.length})</h3>
                                <div className="admin-list">
                                    {clients.map(client => (
                                        <div key={client.id} className="admin-item-row">
                                            <div className="d-flex align-items-center">
                                                <img src={client.logo} alt="" className="admin-row-img contain bg-white" />
                                                <div className="admin-row-info">
                                                    <strong>{client.name}</strong>
                                                </div>
                                            </div>
                                            <button onClick={() => deleteClient(client.id)} className="btn-delete"><i className="fa-solid fa-trash"></i> DELETE</button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'services' && (
                        <div className="admin-panel animate-fade">
                            <div className="admin-card">
                                <h3>Add New Service</h3>
                                <form onSubmit={handleAddService} className="admin-form-modern mt-3">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Service Title</label>
                                            <input type="text" value={newService.title} onChange={(e) => setNewService({...newService, title: e.target.value})} placeholder="e.g. Turnkey Construction" required className="modern-input light" />
                                        </div>
                                        <div className="form-group">
                                            <label>Icon Class (e.g. fa-building)</label>
                                            <input type="text" value={newService.icon} onChange={(e) => setNewService({...newService, icon: e.target.value})} placeholder="fa-solid fa-hammer" required className="modern-input light" />
                                        </div>
                                    </div>
                                    <div className="form-group mt-3">
                                        <label>Description</label>
                                        <input type="text" value={newService.description} onChange={(e) => setNewService({...newService, description: e.target.value})} placeholder="Short summary of the service" required className="modern-input light" />
                                    </div>
                                    <div className="form-group mt-3">
                                        <label>Banner Image (URL or Cloud Upload)</label>
                                        <div className="d-flex align-items-center" style={{ gap: '10px' }}>
                                            <input type="text" value={newService.image} onChange={(e) => setNewService({...newService, image: e.target.value})} placeholder="Paste URL..." required className="modern-input light" style={{flex: 1}} />
                                            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setNewService, newService, 'image')} className="modern-input light" style={{flex: 1, padding: '0.8rem'}} />
                                        </div>
                                    </div>
                                    <button type="submit" disabled={uploading} className="btn btn-primary mt-4">ADD SERVICE</button>
                                </form>
                            </div>

                            <div className="items-list mt-5">
                                <h3>Existing Services ({services.length})</h3>
                                <div className="admin-list">
                                    {services.map(service => (
                                        <div key={service.id} className="admin-item-row">
                                            <div className="d-flex align-items-center">
                                                <div className="admin-icon-wrapper">
                                                    <i className={service.icon}></i>
                                                </div>
                                                <div className="admin-row-info">
                                                    <strong>{service.title}</strong>
                                                </div>
                                            </div>
                                            <button onClick={() => deleteService(service.id)} className="btn-delete"><i className="fa-solid fa-trash"></i> DELETE</button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'gallery' && (
                        <div className="admin-panel animate-fade">
                            <div className="admin-card">
                                <h3>Add Gallery Asset</h3>
                                <form onSubmit={handleAddGalleryImage} className="admin-form-modern mt-3">
                                    <div className="form-group">
                                        <label>Asset Title/Tag (Optional)</label>
                                        <input type="text" value={newGalleryImage.title} onChange={(e) => setNewGalleryImage({...newGalleryImage, title: e.target.value})} placeholder="e.g. Site Visit April" className="modern-input light" />
                                    </div>
                                    <div className="form-group mt-3">
                                        <label>Asset Image (URL or Cloud Upload)</label>
                                        <div className="d-flex align-items-center" style={{ gap: '10px' }}>
                                            <input type="text" value={newGalleryImage.url} onChange={(e) => setNewGalleryImage({...newGalleryImage, url: e.target.value})} placeholder="Paste URL..." required className="modern-input light" style={{flex: 1}} />
                                            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setNewGalleryImage, newGalleryImage, 'url')} className="modern-input light" style={{flex: 1, padding: '0.8rem'}} />
                                        </div>
                                    </div>
                                    <button type="submit" disabled={uploading} className="btn btn-primary mt-4">ADD TO GALLERY</button>
                                </form>
                            </div>

                            <div className="items-list mt-5">
                                <h3>Gallery Assets ({gallery.length})</h3>
                                <div className="admin-list grid-view">
                                    {gallery.map(img => (
                                        <div key={img.id} className="admin-gallery-item">
                                            <img src={img.url} alt="" />
                                            <div className="item-controls">
                                                <button onClick={() => deleteGalleryImage(img.id)} className="btn-icon-delete"><i className="fa-solid fa-trash"></i></button>
                                            </div>
                                        </div>
                                    ))}
                                    {gallery.length === 0 && <p className="text-center w-100 opacity-50 pb-5">No dynamic assets found. Upload your first image above.</p>}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

export default AdminDashboard
