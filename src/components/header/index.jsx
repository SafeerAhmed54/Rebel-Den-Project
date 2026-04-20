import { useAppContext } from '../../context/AppContext';
import {User , Star, Menu, X} from 'lucide-react'

const Header = () => {
  const { user, loading, sidebarOpen, setSidebarOpen } = useAppContext();

  if (loading) {
    return (
      <div className="w-full h-20 bg-white shadow-md flex items-center justify-between px-8">
        <div className="h-6 w-32 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="w-full h-16 md:h-20 bg-white shadow-md flex items-center justify-between px-4 md:px-8">
      {/* Hamburger Menu (Mobile Only) */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
        aria-label="Toggle menu"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Greeting */}
      <div className="flex-1 ml-2 md:ml-0">
        <h2 className="text-lg md:text-2xl font-bold text-gray-800 flex gap-2 items-center">
          <span className="hidden sm:inline">Hello, {user?.name || 'User'}!</span>
          <span className="sm:hidden">{user?.name || 'User'}</span>
          <User className="hidden sm:block" />
        </h2>
        <p className="text-xs md:text-sm text-gray-500 hidden sm:block">Welcome back to your dashboard</p>
      </div>

      {/* User Info */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Points Badge */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-2 py-1 md:px-4 md:py-2 rounded-full shadow-lg">
          <span className="text-white text-xs md:text-base font-bold flex items-center gap-1 md:gap-2">
            <Star size={16} className="md:w-5 md:h-5" />
            <span className="hidden sm:inline">{user?.points || 0} pts</span>
            <span className="sm:hidden">{user?.points || 0}</span>
          </span>
        </div>

        {/* Avatar */}
        <img
          src={user?.avatar || 'https://ui-avatars.com/api/?name=User&background=6366f1&color=fff'}
          alt="User Avatar"
          className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-indigo-500 shadow-lg hover:scale-110 transition-transform duration-200 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Header;