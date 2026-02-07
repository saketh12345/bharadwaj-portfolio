import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from './config';

export interface ContactSettings {
    profilePhoto: string;
    name: string;
    description: string;
    whatsapp: string;
    instagram: string;
    phone: string;
    email: string;
    homeTitle?: string; // Optional for backward compatibility
}

const SETTINGS_DOC = 'settings/contact';

// Helper function to upload image
const uploadImage = async (imageData: string, path: string): Promise<string> => {
    try {
        const response = await fetch(imageData);
        const blob = await response.blob();
        const storageRef = ref(storage, path);
        await uploadBytes(storageRef, blob);
        const downloadURL = await getDownloadURL(storageRef);
        return downloadURL;
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
};

// Get contact settings
export const getContactSettings = async (): Promise<ContactSettings | null> => {
    try {
        const docRef = doc(db, 'settings', 'contact');
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return docSnap.data() as ContactSettings;
        }
        return null;
    } catch (error) {
        console.error('Error getting contact settings:', error);
        return null;
    }
};

// Update contact settings
export const updateContactSettings = async (
    settings: ContactSettings
): Promise<void> => {
    try {
        // Check if profile photo is base64 (needs upload) or already a URL
        let profilePhotoUrl = settings.profilePhoto;

        if (settings.profilePhoto.startsWith('data:')) {
            // Upload new profile photo
            profilePhotoUrl = await uploadImage(
                settings.profilePhoto,
                `contact/profile_${Date.now()}.jpg`
            );
        }

        // Save to Firestore
        const docRef = doc(db, 'settings', 'contact');
        await setDoc(docRef, {
            ...settings,
            profilePhoto: profilePhotoUrl
        });
    } catch (error) {
        console.error('Error updating contact settings:', error);
        throw error;
    }
};
