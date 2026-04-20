import { useAppContext } from '../../context/AppContext';
import { Trophy, ChevronDown } from "lucide-react";
import Card from '../Card';
import { useRef, useState, useEffect } from 'react';

const Leaderboard = () => {
  const { leaderboard, loading, error } = useAppContext();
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
  }, [leaderboard]);

  const scrollDown = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        top: 300,
        behavior: 'smooth'
      });
    }
  };

  const getRankBadge = (rank) => `#${rank}`;

  if (loading) {
    return (
      <div className="bg-gray-50 rounded-xl p-6 h-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Leaderboard</h2>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Card key={i}>
              <div className="h-5 w-full bg-gray-200 rounded animate-pulse"></div>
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
    <div className="bg-gray-50 rounded-[10%] md:rounded-xl p-4 md:p-6 h-full flex flex-col bg-gradient-to-t from-blue-500 to-blue-900 overflow-hidden relative">
      <div>
        <h2 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 md:mb-4 flex items-center justify-center gap-2 text-white py-3 md:py-4 border border-white rounded-lg">
          <Trophy size={20} className="md:w-6 md:h-6" /> Leaderboard
        </h2>
      </div>
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto space-y-2 md:space-y-3 custom-scrollbar px-1"
      >
        {leaderboard.map((user) => (
          <Card
            key={user.id}
            variant={user.rank === 1 ? 'gradient' : 'default'}
            className="p-2 md:p-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base md:text-lg font-bold">
                  {getRankBadge(user.rank)}
                </span>
                
                {/* Profile Image */}
                <img 
                  src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`}
                  alt={user.name}
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full object-cover border-2 ${
                    user.rank === 1 ? 'border-white' : 'border-indigo-500'
                  } shadow-md`}
                />
                
                <div>
                  <h3
                    className={`text-xs md:text-sm font-bold ${
                      user.rank === 1 ? 'text-white' : 'text-gray-800'
                    }`}
                  >
                    {user.name}
                  </h3>
                  <p
                    className={`text-xs ${
                      user.rank === 1 ? 'text-white/80' : 'text-gray-500'
                    }`}
                  >
                    Rank {user.rank}
                  </p>
                </div>
              </div>
              <div
                className={`text-right ${
                  user.rank === 1 ? 'text-white' : 'text-indigo-600'
                }`}
              >
                <p className="text-lg md:text-xl font-bold">{user.score}</p>
                <p
                  className={`text-xs ${
                    user.rank === 1 ? 'text-white/80' : 'text-gray-500'
                  }`}
                >
                  points
                </p>
              </div>
            </div>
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

export default Leaderboard;
