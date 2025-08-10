// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { Shield, Zap, Users, CheckCircle, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';

export const Home = () => {
  const features = [
    {
      icon: Shield,
      title: 'Algorithmic Intelligence',
      description: 'Advanced machine learning algorithms detect and prevent hate speech in real-time, keeping your community safe.',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Worried about speed? Don’t be. Our platform is engineered for instant performance built with React, Vite, and optimized libraries for real-time detection.',
    },
    {
      icon: Users,
      title: 'Safe Communities',
      description: 'Worried about inappropriate messages or kids seeing harmful text? Forget it. Our platform keeps communities safe filtering and blocking bad content in real time so everyone feels welcome and protected.',
    },
  ];

  const benefits = [
    'Real-time hate speech detection',
    'Automatic user protection',
    'Smart content analysis',
    'Community safety first',
    'Zero tolerance for toxicity',
    'Advanced Trained algorithms',
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Social Media, <span className="text-primary-200">Reimagined</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Experience the future of social networking with Highly trained speech detection model 
              that keeps communities safe and welcoming for everyone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 text-lg">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 text-lg">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r from-gray-200 via-blue-100 to-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Powered by Advanced Speach Detection designed by Group A team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our cutting-edge machine learning algorithms work 24/7 to protect your community
              from hate speech and toxic content.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-8 text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-r from-gray-200 via-blue-100 to-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose SocialConnect?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We believe everyone deserves a safe space to express themselves. Our platform
                combines the best of social networking with intelligent content moderation.
                Share honest college reviews - safe, respectful, 
                and real-time moderated for a better campus conversation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link to="/register">
                  <Button size="lg" className="px-8">
                    Join Our Community
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-white">
                <div className="mb-6">
                  <Shield className="w-12 h-12 mb-4" />
                  <h3 className="text-2xl font-bold mb-2">100% Safe</h3>
                  <p className="text-primary-100">
                    Our Speech Detection model analyzes every post and comment in real-time to ensure 
                    your community stays safe and welcoming.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span>Hate Speech Detection</span>
                      <span className="text-green-200">Active</span>
                    </div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span>Real-time Analysis</span>
                      <span className="text-green-200">99.9%</span>
                    </div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span>Community Safety</span>
                      <span className="text-green-200">Guaranteed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Experience Safe Social Media?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Be among the first to experience a safer, more positive way to share and connect.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-primary-600 hover:bg-primary-700 px-8 py-4 text-lg">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/login">
              <Button
    variant="secondary"
    size="lg"
    className="
    bg-white 
    text-black
    border-gray-600 
    hover:bg-gray-800 
    hover:text-white
    px-8 py-4 
    text-lg
    transition
    duration-200
    "
    >   
  Sign In Now
  </Button>

            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
