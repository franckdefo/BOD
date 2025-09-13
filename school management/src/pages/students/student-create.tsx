import React, { useState } from 'react';
import { Student, StudentFormData } from '../../types/student';
import { ArrowLeft, Save, X } from 'lucide-react';
import { addStudent, updateStudent } from '../../services/studentService';
import { majors, grades } from '../../data/students';

interface StudentFormProps {
  student?: Student;
  onSave: () => void;
  onCancel: () => void;
}

const StudentCreate: React.FC<StudentFormProps> = ({ student, onSave, onCancel }) => {
  const isEditing = !!student;
  
  const [formData, setFormData] = useState<StudentFormData>(
    student ? {
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      phone: student.phone,
      enrollmentDate: student.enrollmentDate,
      grade: student.grade,
      major: student.major,
      gpa: student.gpa,
      attendance: student.attendance,
      imageUrl: student.imageUrl,
      status: student.status,
    } : {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      enrollmentDate: new Date().toISOString().split('T')[0],
      grade: 'Freshman',
      major: 'Computer Science',
      gpa: 0.0,
      attendance: 0,
      imageUrl: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      status: 'active',
    }
  );
  
  const [errors, setErrors] = useState<Partial<Record<keyof StudentFormData, string>>>({});
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => {
      if (name === 'gpa') {
        const numValue = parseFloat(value);
        return { ...prev, [name]: isNaN(numValue) ? 0 : Math.min(Math.max(numValue, 0), 4) };
      } else if (name === 'attendance') {
        const numValue = parseInt(value, 10);
        return { ...prev, [name]: isNaN(numValue) ? 0 : Math.min(Math.max(numValue, 0), 100) };
      }
      
      return { ...prev, [name]: value };
    });
    
    // Clear error when field is edited
    if (errors[name as keyof StudentFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };
  
  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof StudentFormData, string>> = {};
    
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.enrollmentDate) newErrors.enrollmentDate = 'Enrollment date is required';
    if (formData.gpa < 0 || formData.gpa > 4) newErrors.gpa = 'GPA must be between 0 and 4';
    if (formData.attendance < 0 || formData.attendance > 100) newErrors.attendance = 'Attendance must be between 0 and 100';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    if (isEditing && student) {
      updateStudent(student.id, formData);
    } else {
      addStudent(formData);
    }
    
    onSave();
  };
  
  return (
    <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4 flex justify-between items-center">
        <button
          onClick={onCancel}
          className="inline-flex items-center text-white hover:text-blue-100 transition-colors duration-150"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </button>
        <h2 className="text-lg font-medium text-white">
          {isEditing ? 'Edit Student' : 'Add New Student'}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center text-white hover:text-blue-100 transition-colors duration-150"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                errors.firstName ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>}
          </div>
          
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                errors.lastName ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>}
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                errors.email ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                errors.phone ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
          </div>
          
          <div>
            <label htmlFor="enrollmentDate" className="block text-sm font-medium text-gray-700">Enrollment Date</label>
            <input
              type="date"
              id="enrollmentDate"
              name="enrollmentDate"
              value={formData.enrollmentDate}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                errors.enrollmentDate ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.enrollmentDate && <p className="mt-1 text-sm text-red-600">{errors.enrollmentDate}</p>}
          </div>
          
          <div>
            <label htmlFor="grade" className="block text-sm font-medium text-gray-700">Grade</label>
            <select
              id="grade"
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              {grades.map(grade => (
                <option key={grade} value={grade}>{grade}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="major" className="block text-sm font-medium text-gray-700">Major</label>
            <select
              id="major"
              name="major"
              value={formData.major}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              {majors.map(major => (
                <option key={major} value={major}>{major}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="gpa" className="block text-sm font-medium text-gray-700">GPA (0.0 - 4.0)</label>
            <input
              type="number"
              id="gpa"
              name="gpa"
              min="0"
              max="4"
              step="0.1"
              value={formData.gpa}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                errors.gpa ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.gpa && <p className="mt-1 text-sm text-red-600">{errors.gpa}</p>}
          </div>
          
          <div>
            <label htmlFor="attendance" className="block text-sm font-medium text-gray-700">Attendance (%)</label>
            <input
              type="number"
              id="attendance"
              name="attendance"
              min="0"
              max="100"
              value={formData.attendance}
              onChange={handleChange}
              className={`mt-1 block w-full rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                errors.attendance ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.attendance && <p className="mt-1 text-sm text-red-600">{errors.attendance}</p>}
          </div>
          
          <div>
            <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">Profile Image URL</label>
            <input
              type="text"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
          
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>
        
        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mr-3"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Save className="h-4 w-4 mr-2" />
            {isEditing ? 'Update Student' : 'Add Student'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentCreate