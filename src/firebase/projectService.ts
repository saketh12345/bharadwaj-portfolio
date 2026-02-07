import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    updateDoc,
    serverTimestamp,
    query,
    orderBy
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from './config';

export interface Project {
    id: string;
    title: string;
    category: string;
    summary: string;
    coverImage: string;
    images: string[];
    createdAt?: any;
}

const PROJECTS_COLLECTION = 'projects';

// Helper function to upload image to Firebase Storage
export const uploadImage = async (imageData: string, path: string): Promise<string> => {
    try {
        // Convert base64 to blob
        const response = await fetch(imageData);
        const blob = await response.blob();

        // Create storage reference
        const storageRef = ref(storage, path);

        // Upload file
        await uploadBytes(storageRef, blob);

        // Get download URL
        const downloadURL = await getDownloadURL(storageRef);
        return downloadURL;
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
};

// Get all projects
export const getProjects = async (): Promise<Project[]> => {
    try {
        const projectsRef = collection(db, PROJECTS_COLLECTION);
        const q = query(projectsRef, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        const projects: Project[] = [];
        querySnapshot.forEach((doc) => {
            projects.push({
                id: doc.id,
                ...doc.data()
            } as Project);
        });

        return projects;
    } catch (error) {
        console.error('Error getting projects:', error);
        return [];
    }
};

// Add new project
export const addProject = async (
    projectData: Omit<Project, 'id' | 'createdAt'>
): Promise<string> => {
    try {
        // Upload cover image
        const coverImageUrl = await uploadImage(
            projectData.coverImage,
            `projects/${Date.now()}_cover.jpg`
        );

        // Upload gallery images
        const imageUrls = await Promise.all(
            projectData.images.map((img, index) =>
                uploadImage(img, `projects/${Date.now()}_${index}.jpg`)
            )
        );

        // Add project to Firestore
        const docRef = await addDoc(collection(db, PROJECTS_COLLECTION), {
            title: projectData.title,
            category: projectData.category,
            summary: projectData.summary,
            coverImage: coverImageUrl,
            images: imageUrls,
            createdAt: serverTimestamp()
        });

        return docRef.id;
    } catch (error) {
        console.error('Error adding project:', error);
        throw error;
    }
};

// Delete project
export const deleteProject = async (projectId: string): Promise<void> => {
    try {
        await deleteDoc(doc(db, PROJECTS_COLLECTION, projectId));
    } catch (error) {
        console.error('Error deleting project:', error);
        throw error;
    }
};

// Update project
export const updateProject = async (
    projectId: string,
    projectData: Partial<Project>
): Promise<void> => {
    try {
        const projectRef = doc(db, PROJECTS_COLLECTION, projectId);
        await updateDoc(projectRef, projectData);
    } catch (error) {
        console.error('Error updating project:', error);
        throw error;
    }
};
