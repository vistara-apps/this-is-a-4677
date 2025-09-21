import React from 'react';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';

export function EthicalChecklistItem({ item, variant = 'checked' }) {
  const getStatusIcon = () => {
    switch (item.status) {
      case 'compliant':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'required':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      default:
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getStatusColor = () => {
    switch (item.status) {
      case 'compliant':
        return 'border-green-200 bg-green-50';
      case 'required':
        return 'border-yellow-200 bg-yellow-50';
      default:
        return 'border-blue-200 bg-blue-50';
    }
  };

  const getStatusBadge = () => {
    switch (item.status) {
      case 'compliant':
        return 'bg-green-100 text-green-800';
      case 'required':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className={`border rounded-lg p-4 ${getStatusColor()} transition-all duration-200 hover:shadow-md`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          {getStatusIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
            <h5 className="font-medium text-gray-900">{item.category}</h5>
            <span className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusBadge()}`}>
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </span>
          </div>
          <p className="text-sm text-gray-700 mt-1 mb-3">{item.description}</p>
          <div className="bg-white rounded-md p-3 border">
            <p className="text-xs font-medium text-gray-900 mb-1">Required Action:</p>
            <p className="text-xs text-gray-600">{item.requirement}</p>
          </div>
        </div>
      </div>
    </div>
  );
}