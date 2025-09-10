import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { ArrowLeft, BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BarChart = () => {
  const { employees } = useAuth();

  const chartData = useMemo(() => {
    // Get first 10 employees with salary data
    const employeesWithSalary = employees
      .filter(emp => emp.salary && parseFloat(emp.salary) > 0)
      .slice(0, 10);

    const labels = employeesWithSalary.map(emp => 
      emp.name ? emp.name.split(' ')[0] : 'Unknown'
    );
    
    const salaries = employeesWithSalary.map(emp => parseFloat(emp.salary));

    return {
      labels,
      datasets: [
        {
          label: 'Salary ($)',
          data: salaries,
          backgroundColor: [
            'rgba(59, 130, 246, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(249, 115, 22, 0.8)',
            'rgba(139, 92, 246, 0.8)',
            'rgba(236, 72, 153, 0.8)',
            'rgba(6, 182, 212, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(239, 68, 68, 0.8)',
            'rgba(34, 197, 94, 0.8)',
            'rgba(168, 85, 247, 0.8)',
          ],
          borderColor: [
            'rgba(59, 130, 246, 1)',
            'rgba(16, 185, 129, 1)',
            'rgba(249, 115, 22, 1)',
            'rgba(139, 92, 246, 1)',
            'rgba(236, 72, 153, 1)',
            'rgba(6, 182, 212, 1)',
            'rgba(245, 158, 11, 1)',
            'rgba(239, 68, 68, 1)',
            'rgba(34, 197, 94, 1)',
            'rgba(168, 85, 247, 1)',
          ],
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    };
  }, [employees]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 14,
            weight: 'bold',
          },
          color: '#374151',
        },
      },
      title: {
        display: true,
        text: 'Employee Salary Distribution (Top 10)',
        font: {
          size: 18,
          weight: 'bold',
        },
        color: '#111827',
        padding: 20,
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#111827',
        bodyColor: '#374151',
        borderColor: '#E5E7EB',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function(context) {
            return `Salary: $${context.parsed.y.toLocaleString()}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          font: {
            size: 12,
          },
          color: '#6B7280',
          callback: function(value) {
            return '$' + value.toLocaleString();
          }
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 12,
            weight: 'bold',
          },
          color: '#374151',
          maxRotation: 45,
        },
      },
    },
  };

  const stats = useMemo(() => {
    const salaries = employees
      .filter(emp => emp.salary && parseFloat(emp.salary) > 0)
      .map(emp => parseFloat(emp.salary));
    
    if (salaries.length === 0) return null;

    const total = salaries.reduce((sum, salary) => sum + salary, 0);
    const average = total / salaries.length;
    const highest = Math.max(...salaries);
    const lowest = Math.min(...salaries);

    return { total, average, highest, lowest, count: salaries.length };
  }, [employees]);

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
              <BarChart3 className="h-8 w-8 mr-3 text-blue-600" />
              Salary Analytics
            </h1>
            <p className="text-gray-600 mt-1">Salary distribution analysis for top 10 employees</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Employees</p>
                <p className="text-2xl font-bold text-gray-900">{stats.count}</p>
              </div>
            </div>
          </div>

          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Average Salary</p>
                <p className="text-2xl font-bold text-gray-900">${stats.average.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
              </div>
            </div>
          </div>

          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Highest Salary</p>
                <p className="text-2xl font-bold text-gray-900">${stats.highest.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Lowest Salary</p>
                <p className="text-2xl font-bold text-gray-900">${stats.lowest.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chart Container */}
      <div className="glass bg-white/70 rounded-2xl shadow-lg p-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
        {chartData.labels.length > 0 ? (
          <div className="h-96">
            <Bar data={chartData} options={options} />
          </div>
        ) : (
          <div className="text-center py-12">
            <BarChart3 className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No salary data available</h3>
            <p className="text-gray-600">Please ensure employee data contains salary information</p>
          </div>
        )}
      </div>

      {/* Additional Info */}
      <div className="mt-8 glass bg-white/70 rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.5s' }}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Chart Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">About this chart</h4>
            <ul className="space-y-1">
              <li>• Shows salary data for the first 10 employees</li>
              <li>• Only includes employees with valid salary information</li>
              <li>• Colors are automatically assigned for better visualization</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Quick Actions</h4>
            <div className="space-y-2">
              <Link
                to="/employees"
                className="block text-blue-600 hover:text-blue-700 font-medium"
              >
                → View all employees
              </Link>
              <Link
                to="/map"
                className="block text-purple-600 hover:text-purple-700 font-medium"
              >
                → View location map
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarChart;