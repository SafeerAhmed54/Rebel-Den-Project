import { useAppContext } from '../../context/AppContext';
import ProgressBar from '../ProgressBar';
import DoctorLeft from '../../media/logo/Doctor-Left.png';
import DoctorRight from '../../media/logo/Doctor-Right.png';

const ProgressSection = () => {
  const { user, loading } = useAppContext();

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="h-6 w-32 bg-gray-200 rounded animate-pulse mb-4"></div>
        <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="relative bg-gradient-to-r from-blue-400 to-blue-800 rounded-2xl shadow-lg mb-6 text-white overflow-visible h-32">
      {/* Doctor Image - Left (Bottom aligned, hidden on mobile) */}
      <img 
        src={DoctorLeft} 
        alt="Doctor Left" 
        className="hidden md:block absolute left-2 bottom-0 h-28 w-auto object-contain z-20"
      />

      {/* Progress Content - Center */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-32">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm md:text-lg font-bold">Your Progress</h3>
          <span className="text-xs bg-white/30 px-3 md:px-4 py-1 md:py-1.5 rounded-full font-semibold">
            Level {Math.floor((user?.xp || 0) / 20) + 1}
          </span>
        </div>

        {/* Progress Bar Component with Bootstrap Striped */}
        <ProgressBar 
          current={user?.xp || 0}
          max={user?.maxXp || 100}
          showLabels={true}
          showIcon={true}
          icon="🔥"
          height="h-5"
          animated={true}
          striped={true}
          variant="warning"
        />
        
        <p className="text-xs text-white/90 mt-2">
          {user?.maxXp - user?.xp} XP to next level
        </p>
      </div>

      {/* Doctor Image - Right (Bottom aligned, hidden on mobile) */}
      <img 
        src={DoctorRight} 
        alt="Doctor Right" 
        className="hidden md:block absolute right-2 bottom-0 h-28 w-auto object-contain z-20"
      />
    </div>
  );
};

export default ProgressSection;
