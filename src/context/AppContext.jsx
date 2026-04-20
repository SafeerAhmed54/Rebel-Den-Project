import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [notes, setNotes] = useState('');
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMobileView, setActiveMobileView] = useState('projects'); // projects, notes, leaderboard
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [savedNotes, setSavedNotes] = useState(() => {
    // Load saved notes from localStorage on init
    const stored = localStorage.getItem('projectNotes');
    return stored ? JSON.parse(stored) : {};
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const data = await api.fetchAllData();
      
      setUser(data.user);
      setProjects(data.projects);
      setLeaderboard(data.leaderboard);
      setError(null);
    } catch (err) {
      console.error('❌ Error in AppContext:', err);
      setError(err.message);
    } finally {
      setLoading(false);
      console.log('✔️ Loading complete');
    }
  };

  const handleSubmitNotes = async (projectId, noteContent) => {
    const result = await api.submitNotes(projectId, noteContent);
    
    if (result.success) {
      // Save note to localStorage
      const newNote = {
        id: Date.now(),
        projectId,
        content: noteContent,
        timestamp: new Date().toISOString(),
      };
      
      const updatedNotes = {
        ...savedNotes,
        [projectId]: [...(savedNotes[projectId] || []), newNote],
      };
      
      setSavedNotes(updatedNotes);
      localStorage.setItem('projectNotes', JSON.stringify(updatedNotes));
    }
    
    return result;
  };

  const deleteNote = (projectId, noteId) => {
    const updatedNotes = {
      ...savedNotes,
      [projectId]: savedNotes[projectId].filter(note => note.id !== noteId),
    };
    
    setSavedNotes(updatedNotes);
    localStorage.setItem('projectNotes', JSON.stringify(updatedNotes));
  };

  const getProjectNotes = (projectId) => {
    return savedNotes[projectId] || [];
  };

  const value = {
    user,
    projects,
    leaderboard,
    selectedProject,
    setSelectedProject,
    notes,
    setNotes,
    activeMenu,
    setActiveMenu,
    sidebarOpen,
    setSidebarOpen,
    activeMobileView,
    setActiveMobileView,
    loading,
    error,
    submitNotes: handleSubmitNotes,
    savedNotes,
    getProjectNotes,
    deleteNote,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

