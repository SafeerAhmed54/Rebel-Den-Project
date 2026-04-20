import { useAppContext } from '../../context/AppContext';
import { LayoutDashboard, FolderKanban, Trophy, Settings, LogOut, X } from 'lucide-react';
import Button from '../Button';

const Sidebar = () => {
  const { activeMenu, setActiveMenu, sidebarOpen, setSidebarOpen } = useAppContext();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard /> },
    { id: 'projects', label: 'Projects', icon: <FolderKanban /> },
    { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy /> },
    { id: 'settings', label: 'Settings', icon: <Settings /> },
  ];

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        w-64 lg:w-64 bg-transparent h-screen flex flex-col fixed left-0 top-0 shadow-xl z-50
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Close Button (Mobile Only) */}
        <div className="lg:hidden absolute top-4 right-4 z-50">
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Close menu"
          >
            <X size={24} className="text-white" />
          </button>
        </div>

        {/* Logo - Hidden on mobile when sidebar is open */}
        <div className="hidden lg:block p-4 md:p-6 bg-white">
          <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2 text-black">
            <img src="./src/media/logo/logo.png" alt="logo" className='w-[24px] md:w-[32px]'/>
            <span className="text-3xl"></span>
            Rebel's Den
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-16 lg:py-12 bg-gradient-to-b from-blue-500 to-blue-800 lg:rounded-tr-[50px]">
          <ul className="space-y-3 md:space-y-4">
            {menuItems.map((item) => (
              <li key={item.id}>
                <Button
                  onClick={() => {
                    setActiveMenu(item.id);
                    setSidebarOpen(false); // Close sidebar on mobile after selection
                  }}
                  variant={activeMenu === item.id ? 'active' : 'default'}
                  icon={item.icon}
                >
                  {item.label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-indigo-700 bg-blue-800">
          <Button
            onClick={handleLogout}
            variant="danger"
            icon={<LogOut />}
          >
            Logout
          </Button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
