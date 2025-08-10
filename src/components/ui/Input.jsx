// src/components/ui/Input.jsx
import { forwardRef } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

export const Input = forwardRef(({
  label,
  error,
  success,
  helperText,
  className = '',
  ...props
}, ref) => {
  const baseClasses = 'input';
  const errorClasses = error ? 'input-error' : '';
  const successClasses = success ? 'border-green-300 focus:ring-green-500' : '';

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          ref={ref}
          className={`${baseClasses} ${errorClasses} ${successClasses} ${className}`}
          {...props}
        />

        {error && (
          <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-500" />
        )}

        {success && !error && (
          <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-500" />
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600 flex items-center">
          <AlertCircle className="w-4 h-4 mr-1" />
          {error}
        </p>
      )}

      {success && !error && (
        <p className="text-sm text-green-600 flex items-center">
          <CheckCircle className="w-4 h-4 mr-1" />
          {success}
        </p>
      )}

      {helperText && !error && !success && (
        <p className="text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;