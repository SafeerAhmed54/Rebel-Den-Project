import { useEffect, useState } from 'react';
import { ProgressBar as BootstrapProgressBar } from 'react-bootstrap';
import { LoaderPinwheel } from 'lucide-react';

const ProgressBar = ({ 
  current = 0, 
  max = 100, 
  showLabels = true,
  showIcon = true,
  icon = <LoaderPinwheel size={12} />,
  height = 'h-5',
  animated = true,
  striped = true,
  variant = 'warning',
  className = ''
}) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  const percentage = (current / max) * 100;

  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setAnimatedValue(percentage);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setAnimatedValue(percentage);
    }
  }, [percentage, animated]);

  return (
    <div className={`relative ${className}`}>
      {showLabels && (
        <div className="flex justify-between text-xs mb-1">
          <span className="font-semibold">{current} XP</span>
          <span className="font-semibold">{max} XP</span>
        </div>
      )}
      
      <div className={`${height} rounded-full overflow-hidden position-relative`} style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}>
        <BootstrapProgressBar 
          now={animatedValue}
          striped={striped}
          animated={animated}
          variant={variant}
          className="h-100"
          style={{ transition: 'width 1s ease-out' }}
        />
        {showIcon && animatedValue > 5 && (
          <div className="position-absolute top-50 end-0 translate-middle-y pe-2" style={{ zIndex: 10 }}>
            <span className="text-sm">{icon}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressBar;
