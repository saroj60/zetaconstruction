import React, { createContext, useContext, useState, useEffect } from 'react'
import { db, isFirebaseConfigured } from '../firebase'
import { 
    collection, 
    onSnapshot, 
    addDoc, 
    deleteDoc, 
    doc, 
    query, 
    orderBy,
    setDoc,
    getDocs
} from 'firebase/firestore'
import { siteData as initialData } from '../data/siteData'

const DataContext = createContext()

export const DataProvider = ({ children }) => {
    // Standard data states
    const [projects, setProjects] = useState([])
    const [clients, setClients] = useState([])
    const [services, setServices] = useState([])
    const [gallery, setGallery] = useState([])
    const [loading, setLoading] = useState(true)

    // Data synchronization
    useEffect(() => {
        if (!isFirebaseConfigured) {
            // FALLBACK: Load from localStorage or initialData
            const savedProjects = localStorage.getItem('zeta_projects')
            const savedClients = localStorage.getItem('zeta_clients')
            const savedServices = localStorage.getItem('zeta_services')
            const savedGallery = localStorage.getItem('zeta_gallery')

            setProjects(savedProjects ? JSON.parse(savedProjects) : initialData.projects)
            setClients(savedClients ? JSON.parse(savedClients) : initialData.clients)
            setServices(savedServices ? JSON.parse(savedServices) : initialData.services)
            setGallery(savedGallery ? JSON.parse(savedGallery) : [])
            setLoading(false)
            return;
        }

        const qProjects = query(collection(db, 'projects'), orderBy('createdAt', 'desc'))
        const unsubscribeProjects = onSnapshot(qProjects, (snapshot) => {
            setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
        })

        const qClients = query(collection(db, 'clients'), orderBy('createdAt', 'desc'))
        const unsubscribeClients = onSnapshot(qClients, (snapshot) => {
            setClients(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
        })

        const qServices = query(collection(db, 'services'), orderBy('createdAt', 'desc'))
        const unsubscribeServices = onSnapshot(qServices, (snapshot) => {
            setServices(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
        })

        const qGallery = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'))
        const unsubscribeGallery = onSnapshot(qGallery, (snapshot) => {
            setGallery(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
        })

        setLoading(false)

        return () => {
            unsubscribeProjects()
            unsubscribeClients()
            unsubscribeServices()
            unsubscribeGallery()
        }
    }, [])

    // Actions
    const addProject = async (project) => {
        if (!isFirebaseConfigured) {
            const newProjects = [{ ...project, id: projects.length + 1 }, ...projects]
            setProjects(newProjects)
            localStorage.setItem('zeta_projects', JSON.stringify(newProjects))
            return;
        }
        await addDoc(collection(db, 'projects'), {
            ...project,
            createdAt: new Date().toISOString()
        })
    }

    const deleteProject = async (id) => {
        if (!isFirebaseConfigured) {
            const newProjects = projects.filter(p => p.id !== id)
            setProjects(newProjects)
            localStorage.setItem('zeta_projects', JSON.stringify(newProjects))
            return;
        }
        await deleteDoc(doc(db, 'projects', id))
    }

    const addClient = async (client) => {
        if (!isFirebaseConfigured) {
            const newClients = [{ ...client, id: clients.length + 1 }, ...clients]
            setClients(newClients)
            localStorage.setItem('zeta_clients', JSON.stringify(newClients))
            return;
        }
        await addDoc(collection(db, 'clients'), {
            ...client,
            createdAt: new Date().toISOString()
        })
    }

    const deleteClient = async (id) => {
        if (!isFirebaseConfigured) {
            const newClients = clients.filter(c => c.id !== id)
            setClients(newClients)
            localStorage.setItem('zeta_clients', JSON.stringify(newClients))
            return;
        }
        await deleteDoc(doc(db, 'clients', id))
    }

    const addService = async (service) => {
        if (!isFirebaseConfigured) {
            const newServices = [{ ...service, id: services.length + 1 }, ...services]
            setServices(newServices)
            localStorage.setItem('zeta_services', JSON.stringify(newServices))
            return;
        }
        await addDoc(collection(db, 'services'), {
            ...service,
            createdAt: new Date().toISOString()
        })
    }

    const deleteService = async (id) => {
        if (!isFirebaseConfigured) {
            const newServices = services.filter(s => s.id !== id)
            setServices(newServices)
            localStorage.setItem('zeta_services', JSON.stringify(newServices))
            return;
        }
        await deleteDoc(doc(db, 'services', id))
    }

    const addGalleryImage = async (image) => {
        if (!isFirebaseConfigured) {
            const newGallery = [{ ...image, id: Date.now() }, ...gallery]
            setGallery(newGallery)
            localStorage.setItem('zeta_gallery', JSON.stringify(newGallery))
            return;
        }
        await addDoc(collection(db, 'gallery'), {
            ...image,
            createdAt: new Date().toISOString()
        })
    }

    const deleteGalleryImage = async (id) => {
        if (!isFirebaseConfigured) {
            const newGallery = gallery.filter(img => img.id !== id)
            setGallery(newGallery)
            localStorage.setItem('zeta_gallery', JSON.stringify(newGallery))
            return;
        }
        await deleteDoc(doc(db, 'gallery', id))
    }

    // Seed data if Firestore is empty
    const seedDatabase = async () => {
        if (!isFirebaseConfigured) return;
        const projectSnap = await getDocs(collection(db, 'projects'))
        if (projectSnap.empty) {
            initialData.projects.forEach(p => addProject(p))
            initialData.clients.forEach(c => addClient(c))
            initialData.services.forEach(s => addService(s))
        }
    }

    return (
        <DataContext.Provider value={{ 
            projects, addProject, deleteProject,
            clients, addClient, deleteClient,
            services, addService, deleteService,
            gallery, addGalleryImage, deleteGalleryImage,
            categories: initialData.categories,
            loading,
            seedDatabase,
            isFirebaseConfigured
        }}>
            {!loading && children}
        </DataContext.Provider>
    )
}

export const useData = () => useContext(DataContext)
