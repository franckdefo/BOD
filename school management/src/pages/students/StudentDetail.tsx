import React from 'react';
import { Student } from '../../types/student';
import { ArrowLeft, Mail, Phone, Calendar, BookOpen, Pencil, Award, Clock } from 'lucide-react';
import StudentStatusBadge from './StudentStatusBadge';

interface StudentDetailProps {
  student: Student;
  onEdit: () => void;
  onBack: () => void;
}

const StudentDetail: React.FC<StudentDetailProps> = ({ student, onEdit, onBack }) => {
  return (
    <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4">
        <button
          onClick={onBack}
          className="inline-flex items-center text-white hover:text-blue-100 transition-colors duration-150"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to List
        </button>
      </div>
      
      <div className="px-6 py-8">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3 mb-6 md:mb-0 flex flex-col items-center">
            <div className="relative">
              <img 
                src={student.imageUrl} 
                alt={`${student.firstName} ${student.lastName}`}
                className="h-48 w-48 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <StudentStatusBadge status={student.status} />
            </div>
            
            <h1 className="mt-4 text-2xl font-bold text-gray-900 text-center">
              {student.firstName} {student.lastName}
            </h1>
            <p className="text-gray-600 text-center">{student.grade} - {student.major}</p>
            
            <button
              onClick={onEdit}
              className="mt-6 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150"
            >
              <Pencil className="h-4 w-4 mr-2" />
              Edit Profile
            </button>
          </div>
          
          <div className="md:w-2/3 md:pl-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-700">
                    <Mail className="h-5 w-5 text-gray-500 mr-3" />
                    <span>{student.email}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="h-5 w-5 text-gray-500 mr-3" />
                    <span>{student.phone}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Calendar className="h-5 w-5 text-gray-500 mr-3" />
                    <span>Enrolled on {new Date(student.enrollmentDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Academic Information</h2>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-700">
                    <BookOpen className="h-5 w-5 text-gray-500 mr-3" />
                    <span>Major: <strong>{student.major}</strong></span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Award className="h-5 w-5 text-gray-500 mr-3" />
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span>GPA: <strong>{student.gpa.toFixed(1)}</strong></span>
                        <span className={`text-sm font-medium ${
                          student.gpa >= 3.5 ? 'text-green-700' : 
                          student.gpa >= 3.0 ? 'text-blue-700' : 
                          student.gpa >= 2.5 ? 'text-yellow-700' : 
                          'text-red-700'
                        }`}>
                          {student.gpa >= 3.5 ? 'Excellent' : 
                           student.gpa >= 3.0 ? 'Good' : 
                           student.gpa >= 2.5 ? 'Average' : 
                           'Needs Improvement'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            student.gpa >= 3.5 ? 'bg-green-500' : 
                            student.gpa >= 3.0 ? 'bg-blue-500' : 
                            student.gpa >= 2.5 ? 'bg-yellow-500' : 
                            'bg-red-500'
                          }`} 
                          style={{ width: `${(student.gpa / 4) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Clock className="h-5 w-5 text-gray-500 mr-3" />
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span>Attendance: <strong>{student.attendance}%</strong></span>
                        <span className={`text-sm font-medium ${
                          student.attendance >= 90 ? 'text-green-700' : 
                          student.attendance >= 80 ? 'text-blue-700' : 
                          student.attendance >= 70 ? 'text-yellow-700' : 
                          'text-red-700'
                        }`}>
                          {student.attendance >= 90 ? 'Excellent' : 
                           student.attendance >= 80 ? 'Good' : 
                           student.attendance >= 70 ? 'Average' : 
                           'Needs Improvement'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            student.attendance >= 90 ? 'bg-green-500' : 
                            student.attendance >= 80 ? 'bg-blue-500' : 
                            student.attendance >= 70 ? 'bg-yellow-500' : 
                            'bg-red-500'
                          }`} 
                          style={{ width: `${student.attendance}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Student Performance</h2>
              <div className="h-64 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                <p className="text-gray-500">Performance chart will go here</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;