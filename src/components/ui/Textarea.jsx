// src/components/ui/Textarea.jsx
import { forwardRef } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

export const Textarea = forwardRef(({
  label,
  error,
  success,
  helperText,
  maxLength,
  showCounter = false,
  className = '',
  value = '',
  ...props
}, ref) => {
  const baseClasses = 'input resize-none';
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
        <textarea
          ref={ref}
          value={value}
          maxLength={maxLength}
          className={`${baseClasses} ${errorClasses} ${successClasses} ${className}`}
          {...props}
        />

        {error && (
          <AlertCircle className="absolute right-3 top-3 w-5 h-5 text-red-500" />
        )}

        {success && !error && (
          <CheckCircle className="absolute right-3 top-3 w-5 h-5 text-green-500" />
        )}
      </div>

      {showCounter && maxLength && (
        <div className="flex justify-end">
          <span className={`text-sm ${ 
            value.length > maxLength * 0.9 ? 'text-red-500' : 'text-gray-400'
          }`}>
            {value.length}/{maxLength}
          </span>
        </div>
      )}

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

Textarea.displayName = 'Textarea';

export default Textarea;