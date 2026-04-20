import { AppProvider } from '../../context/AppContext';
import { useAppContext } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/header';
import ProgressSection from '../../components/ProgressSection';
import ProjectList from '../../components/ProjectList';
import Leaderboard from '../../components/Leaderboard';
import EditorPanel from '../../components/EditorPanel';

const DashboardContent = () => {
  const { activeMobileView, setActiveMobileView } = useAppContext();

  return (
    <div className="flex h-screen bg-gray-100 lg:bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col bg-cyan-100 lg:bg-gray-100">
        {/* Header */}
        <Header />

        {/* Dashboard Content */}
        <div className="flex-1 p-3 md:p-6 overflow-hidden flex flex-col">
          {/* Progress Section */}
          <ProgressSection />

          {/* Mobile View Toggle Buttons - Rounded Pills */}
          <div className="lg:hidden flex gap-2 mb-4 bg-white rounded-full p-2 shadow-md">
            <button
              onClick={() => setActiveMobileView('projects')}
              className={`flex-1 py-3 px-6 rounded-full font-bold text-sm transition-all ${
                activeMobileView === 'projects'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-transparent text-gray-400'
              }`}
            >
              PROJECTS
            </button>
            <button
              onClick={() => setActiveMobileView('notes')}
              className={`flex-1 py-3 px-6 rounded-full font-bold text-sm transition-all ${
                activeMobileView === 'notes'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-transparent text-gray-400'
              }`}
            >
              NOTES
            </button>
            <button
              onClick={() => setActiveMobileView('leaderboard')}
              className={`flex-1 py-3 px-6 rounded-full font-bold text-sm transition-all ${
                activeMobileView === 'leaderboard'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-transparent text-gray-400'
              }`}
            >
              LEADERBOARD
            </button>
          </div>

          {/* Main Grid - Desktop: 2 columns (Projects wider | Leaderboard), Mobile: 1 column with tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 md:gap-6 flex-1 overflow-hidden">
            {/* Left Panel - Projects (takes 3 columns) */}
            <div className={`lg:col-span-3 h-full overflow-hidden ${
              activeMobileView === 'projects' ? 'block' : 'hidden lg:block'
            }`}>
              <ProjectList />
            </div>

            {/* Right Panel - Leaderboard (takes 2 columns) */}
            <div className={`lg:col-span-2 h-full overflow-hidden ${
              activeMobileView === 'leaderboard' ? 'block' : 'hidden lg:block'
            }`}>
              <Leaderboard />
            </div>

            {/* Notes Panel - Only visible on mobile when NOTES tab is selected */}
            <div className={`h-full overflow-hidden ${
              activeMobileView === 'notes' ? 'block lg:hidden' : 'hidden'
            }`}>
              <EditorPanel />
            </div>
          </div>

          {/* Editor Modal - Desktop Only (outside the grid) */}
          <div className="hidden lg:block">
            <EditorPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
};

export default Dashboard;