const Card = ({ 
  children, 
  onClick, 
  variant = 'default',
  isSelected = false,
  className = '',
  hover = true
}) => {
  const variants = {
    default: 'bg-white',
    primary: 'bg-indigo-50',
    gradient: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white',
    blue: 'bg-gradient-to-t from-blue-500 to-blue-900',
  };

  const hoverEffect = hover ? 'hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]' : '';

  return (
    <div
      onClick={onClick}
      className={`rounded-lg p-3 shadow-md transition-all duration-300 ease-out ${hoverEffect} ${variants[variant]} ${
        isSelected ? 'ring-2 ring-indigo-500 bg-indigo-50 shadow-lg scale-[1.02]' : ''
      } ${onClick ? 'cursor-pointer active:scale-95' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
