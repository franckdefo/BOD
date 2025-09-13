import React, { useState } from 'react';
import StudentList from './student-list';
import StudentDetail from './StudentDetail';
import StudentForm from './StudentForm';
import StudentFilters from './StudentFilters';
import DashboardHeader from './DashboardHeader';
import { Student, StudentFilterOptions, StudentSort } from '../../types/student';
import { getStudents } from '../../services/studentService';
import Layout from '../../partials/Layout';

const StudentDashboard: React.FC = () => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [isEditingStudent, setIsEditingStudent] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sort, setSort] = useState<StudentSort>({ field: 'lastName', direction: 'asc' });
  const [filters, setFilters] = useState<Partial<StudentFilterOptions>>({
    status: ['active', 'inactive', 'suspended'],
    major: [],
    grade: []
  });
  
  const students = getStudents(searchQuery, sort, filters);
  
  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    setIsAddingStudent(false);
    setIsEditingStudent(false);
  };
  
  const handleAddStudent = () => {
    setSelectedStudent(null);
    setIsAddingStudent(true);
    setIsEditingStudent(false);
  };
  
  const handleEditStudent = (student: Student) => {
    setSelectedStudent(student);
    setIsAddingStudent(false);
    setIsEditingStudent(true);
  };
  
  const handleStudentSaved = () => {
    setIsAddingStudent(false);
    setIsEditingStudent(false);
  };
  
  const handleCancelForm = () => {
    setIsAddingStudent(false);
    setIsEditingStudent(false);
  };
  
  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };
  
  const handleSortChange = (newSort: StudentSort) => {
    setSort(newSort);
  };
  
  const handleFiltersChange = (newFilters: Partial<StudentFilterOptions>) => {
    setFilters(newFilters);
  };

  const renderContent = () => {
    if (isAddingStudent) {
      return <StudentForm onSave={handleStudentSaved} onCancel={handleCancelForm} />;
    }
    
    if (isEditingStudent && selectedStudent) {
      return <StudentForm student={selectedStudent} onSave={handleStudentSaved} onCancel={handleCancelForm} />;
    }
    
    if (selectedStudent) {
      return <StudentDetail student={selectedStudent} onEdit={() => handleEditStudent(selectedStudent)} onBack={() => setSelectedStudent(null)} />;
    }
    
    return (
      <>
       
             <StudentFilters 
          filters={filters} 
          onFiltersChange={handleFiltersChange}
        />
        <StudentList 
          students={students} 
          onSelectStudent={handleSelectStudent} 
          onEditStudent={handleEditStudent}
          sort={sort}
          onSortChange={handleSortChange}
        />    
       
   
      </>
    );
  };

  return ( 
<Layout>
  <div className="flex flex-col w-full min-h-full">
    <DashboardHeader 
      title="Student Management"
      searchQuery={searchQuery}
      onSearch={handleSearch}
      onAddStudent={handleAddStudent}
      showAddButton={!isAddingStudent && !isEditingStudent}
      studentsCount={students.length}
    />
    <main className="flex-1 overflow-y-auto overflow-x-auto px-6 py-4">
      <div className="max-w-7xl mx-auto">
        {renderContent()}
      </div>
    </main>
  </div>
</Layout>

  );
};

export default StudentDashboard;