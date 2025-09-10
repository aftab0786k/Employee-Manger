import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  BarChart3, 
  Map, 
  TrendingUp, 
  MapPin, 
  Calendar,
  ArrowRight
} from 'lucide-react';

const Dashboard = () => {
  const { employees } = useAuth();

  const stats = [
    {
      name: 'Total Employees',
      value: employees.length,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      link: '/employees'
    },
    {
      name: 'Analytics',
      value: 'View Charts',
      icon: BarChart3,
      color: 'from-green-500 to-green-600',
      link: '/chart'
    },
    {
      name: 'Locations',
      value: 'View Map',
      icon: Map,
      color: 'from-purple-500 to-purple-600',
      link: '/map'
    }
  ];

  const quickActions = [
    {
      title: 'View All Employees',
      description: 'Browse through the complete employee directory',
      icon: Users,
      link: '/employees',
      color: 'bg-blue-50 hover:bg-blue-100 text-blue-700'
    },
    {
      title: 'Salary Analytics',
      description: 'View salary distribution in interactive charts',
      icon: TrendingUp,
      link: '/chart',
      color: 'bg-green-50 hover:bg-green-100 text-green-700'
    },
    {
      title: 'Location Map',
      description: 'Explore employee locations on an interactive map',
      icon: MapPin,
      link: '/map',
      color: 'bg-purple-50 hover:bg-purple-100 text-purple-700'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to your employee management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Link
            key={stat.name}
            to={stat.link}
            className="group relative glass bg-white/70 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="p-6">
              <div className="flex items-center">
                <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4 flex-1">
                  <div className="text-sm font-medium text-gray-500">{stat.name}</div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors duration-200" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 animate-fade-in">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <Link
              key={action.title}
              to={action.link}
              className={`group block p-6 rounded-2xl transition-all duration-300 transform hover:scale-105 animate-slide-up ${action.color}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-3">
                <action.icon className="h-8 w-8 mr-3" />
                <h3 className="text-lg font-semibold">{action.title}</h3>
              </div>
              <p className="text-sm opacity-80 mb-3">{action.description}</p>
              <div className="flex items-center text-sm font-medium">
                <span>Get started</span>
                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-fade-in">
        <div className="flex items-center mb-4">
          <Calendar className="h-6 w-6 text-blue-600 mr-3" />
          <h2 className="text-xl font-bold text-gray-900">System Status</h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              <span className="text-green-800">Employee data loaded successfully</span>
            </div>
            <span className="text-green-600 text-sm font-medium">Active</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              <span className="text-blue-800">Analytics ready</span>
            </div>
            <span className="text-blue-600 text-sm font-medium">Ready</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
              <span className="text-purple-800">Map services online</span>
            </div>
            <span className="text-purple-600 text-sm font-medium">Online</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;