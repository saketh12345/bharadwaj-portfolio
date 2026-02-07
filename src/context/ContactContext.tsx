import React, { createContext, useContext, useState, useEffect } from 'react';
import * as contactService from '../firebase/contactService';

export interface ContactSettings {
    profilePhoto: string;
    name: string;
    description: string;
    whatsapp: string;
    instagram: string;
    phone: string;
    email: string;
    homeTitle?: string;
}

interface ContactContextType {
    settings: ContactSettings;
    updateSettings: (settings: ContactSettings) => Promise<void>;
    loading: boolean;
}

const ContactContext = createContext<ContactContextType | undefined>(undefined);

export const useContactSettings = () => {
    const context = useContext(ContactContext);
    if (!context) {
        throw new Error('useContactSettings must be used within a ContactProvider');
    }
    return context;
};

const defaultSettings: ContactSettings = {
    profilePhoto: '/assets/images/hero.png',
    name: 'Bharadwaj',
    description: 'A Mumbai-based photographer capturing the intersection of architecture, humanity, and light. Specializing in urban landscapes, portraits, and editorial work that tells stories through a cinematic lens.',
    whatsapp: 'https://wa.me/',
    instagram: 'https://instagram.com/',
    phone: 'tel:',
    email: 'mailto:',
    homeTitle: 'Bharadwaj'
};

export const ContactProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [settings, setSettings] = useState<ContactSettings>(defaultSettings);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            setLoading(true);
            const fetchedSettings = await contactService.getContactSettings();
            if (fetchedSettings) {
                setSettings(fetchedSettings);
            }
        } catch (error) {
            console.error('Error loading contact settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateSettings = async (newSettings: ContactSettings) => {
        try {
            await contactService.updateContactSettings(newSettings);
            setSettings(newSettings);
        } catch (error) {
            console.error('Error updating contact settings:', error);
            alert('Failed to update settings. Please try again.');
            throw error;
        }
    };

    return (
        <ContactContext.Provider value={{ settings, updateSettings, loading }}>
            {children}
        </ContactContext.Provider>
    );
};
