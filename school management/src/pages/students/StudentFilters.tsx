import React, { useState } from 'react';
import { StudentFilterOptions } from '../../types/student';
import { majors, grades } from '../../data/students';
import { Filter, X, ChevronDown } from 'lucide-react';

interface StudentFiltersProps {
  filters: Partial<StudentFilterOptions>;
  onFiltersChange: (filters: Partial<StudentFilterOptions>) => void;
}

const StudentFilters: React.FC<StudentFiltersProps> = ({ filters, onFiltersChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' },
  ];

  const handleStatusChange = (status: string) => {
    const newStatus = [...(filters.status || [])];
    const index = newStatus.indexOf(status as any);
    
    if (index === -1) {
      newStatus.push(status as any);
    } else {
      newStatus.splice(index, 1);
    }
    
    onFiltersChange({
      ...filters,
      status: newStatus as any,
    });
  };

  const handleMajorChange = (major: string) => {
    const newMajors = [...(filters.major || [])];
    const index = newMajors.indexOf(major);
    
    if (index === -1) {
      newMajors.push(major);
    } else {
      newMajors.splice(index, 1);
    }
    
    onFiltersChange({
      ...filters,
      major: newMajors,
    });
  };

  const handleGradeChange = (grade: string) => {
    const newGrades = [...(filters.grade || [])];
    const index = newGrades.indexOf(grade);
    
    if (index === -1) {
      newGrades.push(grade);
    } else {
      newGrades.splice(index, 1);
    }
    
    onFiltersChange({
      ...filters,
      grade: newGrades,
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      status: ['active', 'inactive', 'suspended'],
      major: [],
      grade: [],
    });
  };

  const hasActiveFilters = 
    (filters.status && filters.status.length !== 3) || 
    (filters.major && filters.major.length > 0) || 
    (filters.grade && filters.grade.length > 0);

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-6">
      <div 
        className="flex items-center justify-between p-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center">
          <Filter className="h-5 w-5 text-gray-500 mr-2" />
          <h3 className="text-lg font-medium text-gray-900">Filters</h3>
          {hasActiveFilters && (
            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Active
            </span>
          )}
        </div>
        <div className="flex items-center">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                clearFilters();
              }}
              className="mr-4 text-sm text-gray-600 hover:text-gray-900"
            >
              Clear all
            </button>
          )}
          <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
        </div>
      </div>
      
      {isOpen && (
        <div className="border-t border-gray-200 p-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Status</h4>
              <div className="space-y-2">
                {statusOptions.map((option) => (
                  <label key={option.value} className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                      checked={(filters.status || []).includes(option.value as any)}
                      onChange={() => handleStatusChange(option.value)}
                    />
                    <span className="ml-2 text-sm text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Major</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {majors.map((major) => (
                  <label key={major} className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                      checked={(filters.major || []).includes(major)}
                      onChange={() => handleMajorChange(major)}
                    />
                    <span className="ml-2 text-sm text-gray-700">{major}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Grade</h4>
              <div className="space-y-2">
                {grades.map((grade) => (
                  <label key={grade} className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                      checked={(filters.grade || []).includes(grade)}
                      onChange={() => handleGradeChange(grade)}
                    />
                    <span className="ml-2 text-sm text-gray-700">{grade}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentFilters;