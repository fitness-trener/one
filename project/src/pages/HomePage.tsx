import React from 'react';
import { Link } from 'react-router-dom';
import { Upload, Eye, BarChart3, Recycle } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Protecting Our{' '}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Oceans
              </span>{' '}
              with AI
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Advanced computer vision technology to detect and track plastic waste in rivers and oceans. 
              Upload your drone or camera footage and let our AI identify pollution hotspots.
            </p>
            <Link
              to="/upload"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-green-600 rounded-full hover:from-blue-700 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Upload className="mr-2 h-6 w-6" />
              Upload Video
            </Link>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <div className="w-32 h-32 bg-blue-200 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <div className="w-40 h-40 bg-green-200 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our advanced AI system uses computer vision to analyze your footage and identify plastic waste with high accuracy.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Upload,
                title: 'Upload Video',
                description: 'Drag and drop your drone or camera footage. We support various video formats.',
                color: 'text-blue-600'
              },
              {
                icon: Eye,
                title: 'AI Analysis',
                description: 'Our AI processes the video using advanced computer vision and machine learning.',
                color: 'text-green-600'
              },
              {
                icon: BarChart3,
                title: 'Get Results',
                description: 'View highlighted plastic areas, detailed statistics, and location data.',
                color: 'text-blue-600'
              }
            ].map((step, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${
                    step.color === 'text-blue-600' ? 'from-blue-100 to-blue-200' : 'from-green-100 to-green-200'
                  } mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className={`h-8 w-8 ${step.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-8 md:p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Making a Real Impact</h2>
              <p className="text-xl opacity-90 max-w-3xl mx-auto">
                Join thousands of researchers, environmentalists, and organizations using AquaClean AI to protect our waters.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { number: '50,000+', label: 'Videos Analyzed', icon: Eye },
                { number: '2.5M+', label: 'Plastic Items Detected', icon: Recycle },
                { number: '150+', label: 'Countries Using Our Tech', icon: BarChart3 }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="h-12 w-12 mx-auto mb-4 opacity-80" />
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                  <div className="text-lg opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;