// src/components/ui/Avatar.jsx
export const Avatar = ({ 
  user, 
  size = 'default', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    default: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
  };

  const initials = user?.firstName && user?.lastName 
    ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
    : user?.username?.[0]?.toUpperCase() || '?';

  return (
    <div 
      className={`
        avatar 
        ${sizeClasses[size]} 
        ${className}
      `}
      title={user?.firstName ? `${user.firstName} ${user.lastName}` : user?.username}
    >
      {initials}
    </div>
  );
};

export default Avatar;