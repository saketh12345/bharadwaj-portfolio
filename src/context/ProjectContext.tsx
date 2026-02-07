import React, { createContext, useContext, useState, useEffect } from 'react';
import * as projectService from '../firebase/projectService';

export interface Project {
    id: string;
    title: string;
    category: string;
    summary: string;
    coverImage: string;
    images: string[];
}

interface ProjectContextType {
    projects: Project[];
    addProject: (project: Omit<Project, 'id'>) => Promise<void>;
    deleteProject: (id: string) => Promise<void>;
    updateProject: (project: Project) => Promise<void>;
    loading: boolean;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const useProjects = () => {
    const context = useContext(ProjectContext);
    if (!context) {
        throw new Error('useProjects must be used within a ProjectProvider');
    }
    return context;
};

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    // Load projects from Firebase on mount
    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            setLoading(true);
            const fetchedProjects = await projectService.getProjects();
            setProjects(fetchedProjects);
        } catch (error) {
            console.error('Error loading projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const addProject = async (projectData: Omit<Project, 'id'>) => {
        try {
            await projectService.addProject(projectData);
            // Reload projects after adding
            await loadProjects();
        } catch (error) {
            console.error('Error adding project:', error);
            alert('Failed to add project. Please try again.');
            throw error;
        }
    };

    const deleteProject = async (id: string) => {
        try {
            await projectService.deleteProject(id);
            // Update local state
            setProjects(prev => prev.filter(p => p.id !== id));
        } catch (error) {
            console.error('Error deleting project:', error);
            alert('Failed to delete project. Please try again.');
            throw error;
        }
    };

    const updateProject = async (updatedProject: Project) => {
        try {
            await projectService.updateProject(updatedProject.id, updatedProject);
            // Update local state
            setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
        } catch (error) {
            console.error('Error updating project:', error);
            alert('Failed to update project. Please try again.');
            throw error;
        }
    };

    return (
        <ProjectContext.Provider value={{ projects, addProject, deleteProject, updateProject, loading }}>
            {children}
        </ProjectContext.Provider>
    );
};
