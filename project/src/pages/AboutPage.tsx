import React from 'react';
import { 
  Brain, 
  Camera, 
  Globe, 
  Recycle, 
  Users, 
  Award,
  Leaf,
  Waves,
  Zap,
  Shield
} from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About AquaClean AI
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed opacity-90">
            Pioneering the future of ocean conservation through advanced artificial intelligence 
            and computer vision technology to detect and track plastic pollution.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              To protect our planet's water ecosystems by providing cutting-edge tools 
              that enable researchers, organizations, and governments to identify and combat plastic pollution.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                The Problem We're Solving
              </h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Over 8 million tons of plastic waste enter our oceans every year, 
                  threatening marine life and disrupting entire ecosystems. Traditional 
                  monitoring methods are slow, expensive, and often miss critical pollution hotspots.
                </p>
                <p>
                  Our AI-powered solution can analyze hours of footage in minutes, 
                  providing accurate, real-time detection of plastic waste with 95%+ accuracy, 
                  enabling faster response times and more effective cleanup efforts.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">8M+</div>
                  <div className="text-sm text-gray-600">Tons of plastic in oceans yearly</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
                  <div className="text-sm text-gray-600">Detection accuracy</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">100x</div>
                  <div className="text-sm text-gray-600">Faster than manual analysis</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
                  <div className="text-sm text-gray-600">Countries using our tech</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Advanced AI Technology
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our system combines state-of-the-art computer vision with machine learning 
              to deliver unparalleled accuracy in plastic waste detection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: 'Neural Networks',
                description: 'Deep learning models trained on millions of images to recognize different types of plastic waste with high precision.',
                color: 'bg-purple-100 text-purple-600'
              },
              {
                icon: Camera,
                title: 'Computer Vision',
                description: 'Advanced image processing algorithms that can detect plastic objects in various lighting and water conditions.',
                color: 'bg-blue-100 text-blue-600'
              },
              {
                icon: Zap,
                title: 'Real-time Processing',
                description: 'Optimized algorithms that process video footage quickly while maintaining high accuracy and detailed analysis.',
                color: 'bg-green-100 text-green-600'
              }
            ].map((tech, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${tech.color} mb-6`}>
                  <tech.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{tech.title}</h3>
                <p className="text-gray-600 leading-relaxed">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Global Impact
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Working with organizations worldwide to create measurable environmental impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Globe,
                title: 'Research Institutions',
                description: '120+ universities using our platform for marine research',
                color: 'text-blue-600'
              },
              {
                icon: Recycle,
                title: 'Cleanup Organizations',
                description: '80+ NGOs leveraging AI for efficient cleanup operations',
                color: 'text-green-600'
              },
              {
                icon: Shield,
                title: 'Government Agencies',
                description: '25+ environmental agencies monitoring water quality',
                color: 'text-purple-600'
              },
              {
                icon: Users,
                title: 'Community Groups',
                description: '500+ local groups contributing to ocean conservation',
                color: 'text-orange-600'
              }
            ].map((impact, index) => (
              <div key={index} className="text-center group">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 ${impact.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <impact.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{impact.title}</h3>
                <p className="text-sm text-gray-600">{impact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Recognition & Awards
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Our commitment to innovation and environmental protection has been recognized globally.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'UN Environmental Award',
                year: '2024',
                description: 'Best AI Innovation for Ocean Conservation'
              },
              {
                icon: Leaf,
                title: 'Green Tech Prize',
                year: '2023',
                description: 'Outstanding Environmental Technology Solution'
              },
              {
                icon: Waves,
                title: 'Ocean Hero Award',
                year: '2023',
                description: 'Excellence in Marine Protection Technology'
              }
            ].map((award, index) => (
              <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <award.icon className="h-16 w-16 mx-auto mb-4 opacity-80" />
                <h3 className="text-xl font-semibold mb-2">{award.title}</h3>
                <div className="text-lg font-medium mb-2 opacity-90">{award.year}</div>
                <p className="text-sm opacity-80">{award.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Join the Movement
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Whether you're a researcher, environmental organization, or concerned citizen, 
            you can help protect our oceans with AquaClean AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
              Start Analyzing Videos
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-full hover:border-blue-600 hover:text-blue-600 transition-colors">
              Partner With Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;