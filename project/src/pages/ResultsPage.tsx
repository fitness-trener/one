import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  MapPin, 
  AlertTriangle,
  TrendingUp,
  Eye,
  Trash2,
  ArrowLeft
} from 'lucide-react';

const ResultsPage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(42);
  const [duration] = useState(120);

  // Mock detection data
  const detectionResults = {
    totalItems: 23,
    confidence: 94,
    categories: [
      { name: 'Plastic Bottles', count: 8, color: 'bg-red-500' },
      { name: 'Plastic Bags', count: 7, color: 'bg-orange-500' },
      { name: 'Food Containers', count: 5, color: 'bg-yellow-500' },
      { name: 'Other Plastics', count: 3, color: 'bg-purple-500' }
    ],
    timeline: [
      { time: 15, items: 3, type: 'bottles' },
      { time: 32, items: 5, type: 'bags' },
      { time: 47, items: 2, type: 'containers' },
      { time: 68, items: 4, type: 'bottles' },
      { time: 89, items: 6, type: 'mixed' },
      { time: 105, items: 3, type: 'bags' }
    ]
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/upload"
            className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Upload
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Analysis Results
          </h1>
          <p className="text-lg text-gray-600">
            AI detection completed • video_sample_river_01.mp4
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Video Area */}
              <div className="relative bg-gray-900 aspect-video">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-green-600/20">
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-white">
                      <div className="text-6xl mb-4">🎥</div>
                      <p className="text-lg opacity-80">Video with AI Detections</p>
                      <p className="text-sm opacity-60">Highlighted plastic areas in real-time</p>
                    </div>
                  </div>
                </div>
                
                {/* Detection Overlays */}
                <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                  PLASTIC DETECTED
                </div>
                <div className="absolute top-1/3 right-1/4 w-16 h-16 border-2 border-red-500 rounded-full animate-pulse"></div>
                <div className="absolute bottom-1/3 left-1/3 w-12 h-8 border-2 border-orange-500 rounded"></div>
              </div>

              {/* Video Controls */}
              <div className="p-4 bg-gray-50">
                <div className="flex items-center space-x-4 mb-3">
                  <button
                    onClick={togglePlayback}
                    className="flex items-center justify-center w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full relative"
                        style={{ width: `${(currentTime / duration) * 100}%` }}
                      >
                        <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow"></div>
                      </div>
                    </div>
                  </div>

                  <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                {/* Timeline Detections */}
                <div className="relative">
                  <div className="text-xs text-gray-600 mb-2">Detection Timeline</div>
                  <div className="flex space-x-1">
                    {Array.from({ length: 24 }, (_, i) => {
                      const hasDetection = detectionResults.timeline.some(
                        item => Math.floor(item.time / 5) === i
                      );
                      return (
                        <div
                          key={i}
                          className={`h-2 flex-1 rounded-sm ${
                            hasDetection ? 'bg-red-500' : 'bg-gray-200'
                          }`}
                        ></div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 mt-6">
              <button className="flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors">
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </button>
              <button className="flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors">
                <MapPin className="h-4 w-4 mr-2" />
                View on Map
              </button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            {/* Summary Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Detection Summary</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-red-50 rounded-xl border border-red-100">
                  <div className="text-2xl font-bold text-red-600 mb-1">
                    {detectionResults.totalItems}
                  </div>
                  <div className="text-sm text-red-800">Items Found</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {detectionResults.confidence}%
                  </div>
                  <div className="text-sm text-green-800">Confidence</div>
                </div>
              </div>

              <div className="space-y-3">
                {detectionResults.categories.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                      <span className="text-sm text-gray-700">{category.name}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {category.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Environmental Impact */}
            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center mb-4">
                <AlertTriangle className="h-6 w-6 mr-2" />
                <h2 className="text-lg font-semibold">Environmental Impact</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Pollution Level</span>
                  <span className="font-bold">HIGH</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div className="bg-white h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
                <p className="text-xs opacity-80">
                  This area shows significant plastic contamination. Immediate cleanup recommended.
                </p>
              </div>
            </div>

            {/* Detection Metrics */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                AI Metrics
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Eye className="h-4 w-4 text-blue-600" />
                    <span className="text-sm text-gray-700">Processing Time</span>
                  </div>
                  <span className="text-sm font-medium">2.3s</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Frame Analysis</span>
                  </div>
                  <span className="text-sm font-medium">30 FPS</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Trash2 className="h-4 w-4 text-orange-600" />
                    <span className="text-sm text-gray-700">Coverage Area</span>
                  </div>
                  <span className="text-sm font-medium">1.2 km²</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;