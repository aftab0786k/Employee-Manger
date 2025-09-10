import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft, Map, MapPin, Users, Loader } from 'lucide-react';

const MapView = () => {
  const { employees } = useAuth();
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mapError, setMapError] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null); // <-- Add this

  useEffect(() => {
    let isMounted = true;
    const initializeMap = async () => {
      try {
        setIsLoading(true);
        const L = await import('leaflet');
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);

        if (!isMounted) return;
        const map = L.map(mapRef.current).setView([40.7128, -74.0060], 4);
        mapInstanceRef.current = map;
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        // City coordinates mapping (sample data)
        const cityCoordinates = {
          'New York': [40.7128, -74.0060],
          'Los Angeles': [34.0522, -118.2437],
          'Chicago': [41.8781, -87.6298],
          'Houston': [29.7604, -95.3698],
          'Phoenix': [33.4484, -112.0740],
          'Philadelphia': [39.9526, -75.1652],
          'San Antonio': [29.4241, -98.4936],
          'San Diego': [32.7157, -117.1611],
          'Dallas': [32.7767, -96.7970],
          'San Jose': [37.3382, -121.8863],
          'Austin': [30.2672, -97.7431],
          'Jacksonville': [30.3322, -81.6557],
          'Fort Worth': [32.7555, -97.3308],
          'Columbus': [39.9612, -82.9988],
          'Charlotte': [35.2271, -80.8431],
          'San Francisco': [37.7749, -122.4194],
          'Indianapolis': [39.7684, -86.1581],
          'Seattle': [47.6062, -122.3321],
          'Denver': [39.7392, -104.9903],
          'Boston': [42.3601, -71.0589],
          'El Paso': [31.7619, -106.4850],
          'Detroit': [42.3314, -83.0458],
          'Nashville': [36.1627, -86.7816],
          'Memphis': [35.1495, -90.0490],
          'Portland': [45.5152, -122.6784],
          'Oklahoma City': [35.4676, -97.5164],
          'Las Vegas': [36.1699, -115.1398],
          'Louisville': [38.2527, -85.7585],
          'Baltimore': [39.2904, -76.6122],
          'Milwaukee': [43.0389, -87.9065],
          'Albuquerque': [35.0844, -106.6504],
          'Tucson': [32.2226, -110.9747],
          'Fresno': [36.7378, -119.7871],
          'Sacramento': [38.5816, -121.4944],
          'Mesa': [33.4152, -111.8315],
          'Kansas City': [39.0997, -94.5786],
          'Atlanta': [33.7490, -84.3880],
          'Long Beach': [33.7701, -118.1937],
          'Colorado Springs': [38.8339, -104.8214],
          'Raleigh': [35.7796, -78.6382],
          'Miami': [25.7617, -80.1918],
          'Virginia Beach': [36.8529, -75.9780],
          'Omaha': [41.2565, -95.9345],
          'Oakland': [37.8044, -122.2711],
          'Minneapolis': [44.9778, -93.2650],
          'Tulsa': [36.1539, -95.9928],
          'Arlington': [32.7357, -97.1081],
          'Tampa': [27.9506, -82.4572],
          'New Orleans': [29.9511, -90.0715]
        };

        // Group employees by city
        const employeesByCity = {};
        employees.forEach(emp => {
          const city = emp.city;
          if (city && cityCoordinates[city]) {
            if (!employeesByCity[city]) {
              employeesByCity[city] = [];
            }
            employeesByCity[city].push(emp);
          }
        });

        // Add markers for each city
        Object.keys(employeesByCity).forEach(city => {
          const coords = cityCoordinates[city];
          const cityEmployees = employeesByCity[city];

          if (coords && cityEmployees.length > 0) {
            const marker = L.marker(coords).addTo(map);

            // Employee list with image and click handler
            const employeeList = cityEmployees
              .map(emp => `
                <li style="display: flex; align-items: center; margin-bottom: 8px;">
                  <img 
                    src="${emp.img || '/avatar-img.jpg'}" 
                    alt="avatar" 
                    style="width:32px;height:32px;border-radius:50%;margin-right:8px;cursor:pointer;border:1px solid #eee;" 
                    data-empid="${emp.id}" 
                    class="emp-img-popup"
                  />
                  <div>
                    <strong>${emp.name || 'Unknown'}</strong><br/>
                    <span style="font-size:12px;">${emp.position || 'N/A'}</span>
                  </div>
                </li>
              `)
              .join('');
            
            marker.bindPopup(`
              <div style="min-width: 200px;">
                <h3 style="margin: 0 0 10px 0; color: #1f2937; font-size: 16px; font-weight: bold;">
                  📍 ${city}
                </h3>
                <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 14px;">
                  <strong>${cityEmployees.length}</strong> employee${cityEmployees.length > 1 ? 's' : ''}
                </p>
                <ul style="list-style: none; padding: 0; margin: 0; font-size: 14px;">
                  ${employeeList}
                </ul>
              </div>
            `);

            // Add click event for images in popup
            marker.on('popupopen', function () {
              setTimeout(() => {
                const imgs = document.querySelectorAll('.emp-img-popup');
                imgs.forEach(img => {
                  img.onclick = (e) => {
                    const empId = img.getAttribute('data-empid');
                    const emp = cityEmployees.find(e => String(e.id) === String(empId));
                    if (emp) setSelectedEmployee(emp);
                  };
                });
              }, 100);
            });
          }
        });

        // Fit map to show all markers
        if (Object.keys(employeesByCity).length > 0) {
          const group = new L.featureGroup(
            Object.keys(employeesByCity).map(city => {
              const coords = cityCoordinates[city];
              return L.marker(coords);
            })
          );
          map.fitBounds(group.getBounds().pad(0.1));
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Error initializing map:', error);
        setMapError('Failed to load map. Please try again.');
        setIsLoading(false);
      }
    };

    initializeMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [employees]);

  const cityStats = React.useMemo(() => {
    const cities = {};
    employees.forEach(emp => {
      if (emp.city) {
        cities[emp.city] = (cities[emp.city] || 0) + 1;
      }
    });
    
    return Object.entries(cities)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5);
  }, [employees]);

  // Modal for employee details
  const closeModal = () => setSelectedEmployee(null);

  if (mapError) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <Map className="mx-auto h-12 w-12 text-red-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Map Error</h3>
          <p className="text-gray-600 mb-4">{mapError}</p>
          <Link
            to="/dashboard"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-fade-in">
        <div className="flex items-center">
          <Link
            to="/dashboard"
            className="flex items-center text-gray-600 hover:text-blue-600 transition-colors duration-200 mr-6"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Dashboard
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <Map className="h-8 w-8 mr-3 text-blue-600" />
              Employee Locations
            </h1>
            <p className="text-gray-600 mt-1">Interactive map showing employee distribution across cities</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Map Container */}
        <div className="lg:col-span-3">
          <div className="glass bg-white/70 rounded-2xl shadow-lg overflow-hidden animate-slide-up">
            <div className="relative">
              {isLoading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80">
                  <div className="flex items-center space-x-3">
                    <Loader className="h-6 w-6 text-blue-600 animate-spin" />
                    <span className="text-gray-700 font-medium">Loading map...</span>
                  </div>
                </div>
              )}
              <div 
                ref={mapRef} 
                className="w-full h-96 lg:h-[600px] rounded-2xl"
                style={{ minHeight: '400px' }}
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Map Stats */}
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              Location Overview
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="font-medium text-blue-900">Total Employees</span>
                </div>
                <span className="text-lg font-bold text-blue-700">{employees.length}</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-green-600 mr-2" />
                  <span className="font-medium text-green-900">Cities</span>
                </div>
                <span className="text-lg font-bold text-green-700">{cityStats.length}</span>
              </div>
            </div>
          </div>

          {/* Top Cities */}
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Cities</h3>
            
            <div className="space-y-3">
              {cityStats.map(([city, count], index) => (
                <div key={city} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white mr-3 ${
                      index === 0 ? 'bg-yellow-500' :
                      index === 1 ? 'bg-gray-400' :
                      index === 2 ? 'bg-orange-600' :
                      'bg-blue-500'
                    }`}>
                      {index + 1}
                    </div>
                    <span className="font-medium text-gray-900">{city}</span>
                  </div>
                  <span className="text-sm text-gray-600">{count} employee{count > 1 ? 's' : ''}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map Instructions */}
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">How to Use</h3>
            
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span>Click on map markers to see employee details for each city</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span>Zoom and pan to explore different regions</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span>Markers show the number of employees in each location</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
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
                View Salary Chart
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Employee Detail Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full relative animate-fade-in">
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl font-bold"
              aria-label="Close"
            >
              ×
            </button>
            <div className="flex flex-col items-center">
              <img
                src={selectedEmployee.img || '/avatar-img.jpg'}
                alt={selectedEmployee.name}
                className="w-24 h-24 rounded-full border mb-4"
              />
              <h2 className="text-xl font-bold mb-1">{selectedEmployee.name}</h2>
              <p className="text-gray-600 mb-2">{selectedEmployee.position}</p>
              <div className="text-sm text-gray-500 mb-2">{selectedEmployee.department}</div>
              <div className="text-sm text-gray-500 mb-2">{selectedEmployee.city}</div>
              <div className="text-sm text-gray-500 mb-2">{selectedEmployee.email}</div>
              <div className="text-sm text-gray-500 mb-2">{selectedEmployee.phone}</div>
              <div className="text-sm text-gray-500 mb-2">Joined: {selectedEmployee.joinDate}</div>
              <div className="text-sm text-gray-700 font-semibold mt-2">
                Salary: ${selectedEmployee.salary}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;