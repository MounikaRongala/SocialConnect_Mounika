// src/components/ui/Loading.jsx
import { Loader2 } from 'lucide-react';

export const Loading = ({ size = 'default', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    default: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <Loader2 
      className={`animate-spin ${sizeClasses[size]} ${className}`}
    />
  );
};

export const LoadingScreen = ({ message = 'Loading...' }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <Loading size="lg" className="text-primary-600 mx-auto mb-4" />
        <p className="text-gray-600 text-lg">{message}</p>
      </div>
    </div>
  );
};

export const LoadingButton = ({ 
  children, 
  loading, 
  disabled, 
  className = '',
  ...props 
}) => {
  return (
    <button
      disabled={disabled || loading}
      className={`btn ${className}`}
      {...props}
    >
      {loading && <Loading size="sm" className="mr-2" />}
      {children}
    </button>
  );
};

export default Loading;