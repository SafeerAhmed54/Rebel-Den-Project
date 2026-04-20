import { useAppContext } from '../../context/AppContext';
import { useRef, useState, useEffect } from 'react';
import Card from '../Card';
import { ChevronDown } from 'lucide-react';

const ProjectList = () => {
  const { projects, loading, error, selectedProject, setSelectedProject, setActiveMobileView } = useAppContext();
  const scrollContainerRef = useRef(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      // Show button if not at bottom
      setShowScrollButton(scrollTop + clientHeight < scrollHeight - 10);
    };

    // Check initially
    handleScroll();

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [projects]);

  const scrollDown = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        top: 300,
        behavior: 'smooth'
      });
    }
  };

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    // On mobile, switch to notes tab when project is selected
    if (window.innerWidth < 1024) { // lg breakpoint
      setActiveMobileView('notes');
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 rounded-xl p-6 h-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Projects</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse mb-2"></div>
              <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 rounded-xl p-6 h-full">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className=" rounded-lg md:rounded-xl md:p-6 h-full flex flex-col overflow-hidden relative">
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto space-y-3 md:space-y-3 custom-scrollbar px-1"
      >
        {projects.map((project) => (
          <Card
            key={project.id}
            onClick={() => handleProjectClick(project)}
            isSelected={selectedProject?.id === project.id}
            className="bg-gray-50 lg:bg-white"
          >
            <h3 className="text-base font-bold text-blue-500 mb-2 text-center md:text-left">{project.title}</h3>
            <p className="text-xs md:text-sm text-gray-400 text-center md:text-left leading-relaxed">{project.description}</p>
            {selectedProject?.id === project.id && (
              <div className="mt-3 flex justify-center md:justify-start">
                <div className="bg-blue-500 rounded-full p-2 shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Scroll Down Button - Mobile Only */}
      {showScrollButton && (
        <button
          onClick={scrollDown}
          className="lg:hidden absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white border-2 border-blue-500 rounded-full p-3 shadow-lg hover:bg-blue-50 transition-all z-10"
          aria-label="Scroll down"
        >
          <div className="bg-blue-500 rounded-full p-2">
            <ChevronDown className="w-5 h-5 text-white" />
          </div>
        </button>
      )}
    </div>
  );
};

export default ProjectList;
