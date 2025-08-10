// src/pages/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Shield, User, Lock } from 'lucide-react';
import useAuthStore from '../store/authStore';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

export const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username or email is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const result = await login(formData.username, formData.password);

      if (result.success) {
        toast.success(`Welcome back, ${result.user.firstName}!`);
        navigate('/dashboard');
      } else {
        toast.error(result.error);
        setErrors({ general: result.error });
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      setErrors({ general: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (username, password) => {
    setFormData({ username, password });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-200 via-blue-100 to-gray-300 flex items-center justify-center py-12 px-4">
        
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
          <p className="mt-2 text-gray-600">Sign in to your SocialConnect account</p>
        </div>

        {/* Demo Credentials */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">Demo Accounts</h3>
          <div className="space-y-2">
            <button
              onClick={() => fillDemo('demo', 'demo123')}
              className="w-full text-left p-2 bg-white rounded border border-blue-200 hover:border-blue-300 transition-colors"
            >
              <div className="text-sm">
                <div className="font-medium text-blue-900">Demo User</div>
                <div className="text-blue-600">Username: demo | Password: demo123</div>
              </div>
            </button>
            {/* <button
              onClick={() => fillDemo('admin', 'admin123')}
              className="w-full text-left p-2 bg-white rounded border border-blue-200 hover:border-blue-300 transition-colors"
            >
              <div className="text-sm">
                <div className="font-medium text-blue-900">Admin User</div>
                <div className="text-blue-600">Username: admin | Password: admin123</div>
              </div>
            </button> */}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="card p-8">
            <div className="space-y-6">
              {/* Username */}
              <div className="relative">
                <Input
                  name="username"
                  type="text"
                  placeholder="Username or email"
                  value={formData.username}
                  onChange={handleChange}
                  error={errors.username}
                  className="pl-12"
                  disabled={loading}
                />
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>

              {/* Password */}
              <div className="relative">
                <Input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  className="pl-12 pr-12"
                  disabled={loading}
                />
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* General Error */}
              {errors.general && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm text-red-600">{errors.general}</p>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                className="w-full"
                disabled={loading}
              >
                Sign In
              </Button>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="text-center space-y-4">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
              Create one now
            </Link>
          </p>

          <div className="text-xs text-gray-500">
            <p>Protected by advanced AI moderation</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
