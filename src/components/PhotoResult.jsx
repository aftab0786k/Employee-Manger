import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  ArrowLeft, 
  Download, 
  Share2, 
  RotateCcw, 
  Check,
  Camera 
} from 'lucide-react';

const PhotoResult = () => {
  const navigate = useNavigate();
  const { capturedPhoto, setCapturedPhoto } = useAuth();

  const downloadPhoto = () => {
    if (capturedPhoto) {
      const link = document.createElement('a');
      link.href = capturedPhoto;
      link.download = `employee-photo-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const sharePhoto = async () => {
    if (capturedPhoto && navigator.share) {
      try {
        // Convert data URL to blob
        const response = await fetch(capturedPhoto);
        const blob = await response.blob();
        const file = new File([blob], 'employee-photo.jpg', { type: 'image/jpeg' });

        await navigator.share({
          title: 'Employee Photo',
          files: [file]
        });
      } catch (error) {
        console.error('Error sharing photo:', error);
        // Fallback - copy to clipboard or show share dialog
        alert('Sharing not supported on this device');
      }
    } else {
      alert('Sharing not supported on this browser');
    }
  };

  const retakePhoto = () => {
    setCapturedPhoto(null);
    navigate(-1); // Go back to previous page
  };

  if (!capturedPhoto) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <Camera className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No photo captured</h3>
          <p className="text-gray-600 mb-6">Please capture a photo first</p>
          <Link
            to="/employees"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Employees
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-fade-in">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-blue-600 transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Photo Result</h1>
        <div></div> {/* Spacer for centering */}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Photo Display */}
        <div className="lg:col-span-2">
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-8 animate-slide-up">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Photo Captured Successfully!</h2>
              <p className="text-gray-600 mb-6">Your photo has been captured and is ready for use.</p>
              
              <div className="relative inline-block">
                <img
                  src={capturedPhoto}
                  alt="Captured employee photo"
                  className="max-w-full h-auto rounded-lg shadow-lg border-4 border-white"
                  style={{ maxHeight: '400px' }}
                />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions Panel */}
        <div className="lg:col-span-1 space-y-6">
          {/* Photo Actions */}
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Camera className="h-5 w-5 mr-2" />
              Photo Actions
            </h3>
            
            <div className="space-y-3">
              <button
                onClick={downloadPhoto}
                className="w-full flex items-center justify-center py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-105"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Photo
              </button>
              
              <button
                onClick={sharePhoto}
                className="w-full flex items-center justify-center py-3 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 transform hover:scale-105"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share Photo
              </button>
              
              <button
                onClick={retakePhoto}
                className="w-full flex items-center justify-center py-3 px-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-lg hover:from-orange-700 hover:to-orange-800 transition-all duration-200 transform hover:scale-105"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Retake Photo
              </button>
            </div>
          </div>

          {/* Photo Info */}
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Photo Information</h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Captured:</span>
                <span className="font-medium text-gray-900">
                  {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Format:</span>
                <span className="font-medium text-gray-900">JPEG</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Quality:</span>
                <span className="font-medium text-gray-900">High</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Navigation</h3>
            
            <div className="space-y-3">
              <Link
                to="/employees"
                className="w-full block text-center py-2 px-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200"
              >
                View All Employees
              </Link>
              <Link
                to="/dashboard"
                className="w-full block text-center py-2 px-4 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoResult;