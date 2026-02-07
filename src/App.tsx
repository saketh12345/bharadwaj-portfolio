import React, { createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import './index.css';
import { ProjectProvider } from './context/ProjectContext';
import { ContactProvider } from './context/ContactContext';

interface AppContextType {
  isSplashComplete: boolean;
}

const AppContext = createContext<AppContextType>({ isSplashComplete: false });

export const useApp = () => useContext(AppContext);

const App: React.FC = () => {
  return (
    <AppContext.Provider value={{ isSplashComplete: true }}>
      <ContactProvider>
        <ProjectProvider>
          <Router>
            <SmoothScroll>
              <div className="app-content ready">
                <Navbar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/admin" element={<Admin />} />
                </Routes>
              </div>
            </SmoothScroll>
          </Router>
        </ProjectProvider>
      </ContactProvider>
    </AppContext.Provider>
  );
};

export default App;
