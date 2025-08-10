// src/components/layout/Footer.jsx
import { Shield, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className=" border-t border-white py-2 bg-gradient-to-r from-gray-200 via-blue-100 to-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gradient">SocialConnect</h2>
                <p className="text-sm text-gray-500">Team - Group A Vignan Women’s SafeSocial</p>
              </div>
            </div>
            <p className="text-gray-600 mb-4 max-w-md">
              A modern social media platform with advanced Speech Detection Model content moderation 
              to keep communities safe and welcoming for everyone.
            </p>
            <div className="flex items-center text-sm text-gray-500">
              Made with <Heart className="w-4 h-4 mx-1 text-red-500" /> for safer communities
              
            
               
            </div>
            <div className="flex items-center text-sm text-gray-500">
               - Created by Vignan Women’s Group A Team. 
 
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Features</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Real-time Moderation</li>
              <li>Safe Communities</li>
              <li>Smart Detection</li>
              <li>User Protection</li>
              <li>Content Analysis</li>
            </ul>
          </div>

          {/* Safety */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Safety</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Community Guidelines</li>
              <li>Report System</li>
              <li>Privacy Protection</li>
              <li>Data Security</li>
              <li>Help Center</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-6 mt-7">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-500">
              © 2024 SocialConnect. All rights reserved.
            </div>

            <div className="flex items-center space-x-6 mt-4 md:mt-0 text-sm text-gray-500">
              <a href="#" className="hover:text-primary-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary-600 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary-600 transition-colors">
                Community Guidelines
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;