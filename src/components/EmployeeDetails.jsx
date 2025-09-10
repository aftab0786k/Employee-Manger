import React, { useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  ArrowLeft,
  Camera,
  User,
  Mail,
  Phone,
  MapPin,
  DollarSign,
  Calendar,
  Building,
  Info
} from 'lucide-react';

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employees, setCapturedPhoto } = useAuth();
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const employee = employees[parseInt(id)] || employees.find(emp => emp.id === id);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: 640, 
          height: 480,
          facingMode: 'user'
        } 
      });
      
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCapturing(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please check permissions.');
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const photoDataUrl = canvas.toDataURL('image/jpeg', 0.8);
      setCapturedPhoto(photoDataUrl);
      
      // Stop the camera stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      
      setIsCapturing(false);
      navigate('/photo-result');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setIsCapturing(false);
  };

  if (!employee) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <User className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Employee not found</h3>
          <Link
            to="/employees"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Back to Employee List
          </Link>
        </div>
      </div>
    );
  }

  const details = [
    { label: 'Email', value: employee.email, icon: Mail },
    { label: 'Phone', value: employee.phone, icon: Phone },
    { label: 'City', value: employee.city, icon: MapPin },
    { label: 'Salary', value: employee.salary ? `$${parseFloat(employee.salary).toLocaleString()}` : 'N/A', icon: DollarSign },
    { label: 'Department', value: employee.department || 'N/A', icon: Building },
    { label: 'Join Date', value: employee.joinDate || 'N/A', icon: Calendar },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center mb-8 animate-fade-in">
        <Link
          to="/employees"
          className="flex items-center text-gray-600 hover:text-blue-600 transition-colors duration-200 mr-4"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Employees
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Employee Information */}
        <div className="lg:col-span-2">
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-8 animate-slide-up">
            {/* Profile Header */}
            <div className="flex items-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mr-6">
                <User className="h-10 w-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {employee.name || 'N/A'}
                </h1>
                <p className="text-xl text-gray-600">
                  {employee.position || 'Position not specified'}
                </p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {details.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">{label}</p>
                    <p className="text-lg text-gray-900">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            {employee.bio && (
              <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                <div className="flex items-center mb-3">
                  <Info className="h-5 w-5 text-blue-600 mr-2" />
                  <h3 className="text-lg font-semibold text-blue-900">About</h3>
                </div>
                <p className="text-blue-800">{employee.bio}</p>
              </div>
            )}
          </div>
        </div>

        {/* Camera Section */}
        <div className="lg:col-span-1">
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Camera className="h-6 w-6 mr-2" />
              Photo Capture
            </h2>

            {!isCapturing ? (
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="h-12 w-12 text-gray-400" />
                </div>
                <p className="text-gray-600 mb-4">Capture a photo for this employee record</p>
                <button
                  onClick={startCamera}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Start Camera
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <video
                    ref={videoRef}
                    className="w-full rounded-lg"
                    autoPlay
                    playsInline
                    muted
                  />
                  <canvas ref={canvasRef} className="hidden" />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={capturePhoto}
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center"
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Capture
                  </button>
                  <button
                    onClick={stopCamera}
                    className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 mt-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                to="/employees"
                className="w-full block text-center py-2 px-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200"
              >
                View All Employees
              </Link>
              <Link
                to="/chart"
                className="w-full block text-center py-2 px-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors duration-200"
              >
                View Analytics
              </Link>
              <Link
                to="/map"
                className="w-full block text-center py-2 px-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors duration-200"
              >
                View on Map
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;