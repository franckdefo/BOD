import React from 'react';
import { Student } from '../../types/student';
import { UserCheck, AlertTriangle, UserX } from 'lucide-react';

interface StudentStatusBadgeProps {
  status: Student['status'];
}

const StudentStatusBadge: React.FC<StudentStatusBadgeProps> = ({ status }) => {
  const statusConfig = {
    active: {
      bgColor: 'bg-green-100',
      textColor: 'text-green-800',
      icon: <UserCheck className="h-4 w-4 text-green-500 mr-1" />,
      label: 'Active',
    },
    inactive: {
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-800',
      icon: <UserX className="h-4 w-4 text-gray-500 mr-1" />,
      label: 'Inactive',
    },
    suspended: {
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-800',
      icon: <AlertTriangle className="h-4 w-4 text-yellow-500 mr-1" />,
      label: 'Suspended',
    },
  };

  const config = statusConfig[status];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bgColor} ${config.textColor}`}>
      {config.icon}
      {config.label}
    </span>
  );
};

export default StudentStatusBadge;