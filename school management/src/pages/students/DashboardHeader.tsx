import React from 'react';
import { Search, UserPlus, GraduationCap, Download } from 'lucide-react';

interface DashboardHeaderProps {
  title: string;
  searchQuery: string;
  onSearch: (query: string) => void;
  onAddStudent: () => void;
  showAddButton: boolean;
  studentsCount: number;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  title,
  searchQuery,
  onSearch,
  onAddStudent,
  showAddButton,
  studentsCount,
}) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <h1 className="ml-3 text-2xl font-semibold text-gray-900">{title}</h1>
            <span className="ml-4 px-2.5 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {studentsCount} Students
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
              />
            </div>
            
            <button
              className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
            
            {showAddButton && (
              <button
                onClick={onAddStudent}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Add Student
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;