import { Student, StudentFormData, StudentFilterOptions, StudentSort } from '..//types/student';
import { students as initialStudents } from '../data/students';

let students = [...initialStudents];

export const getStudents = (
  search: string = '',
  sort: StudentSort | null = null,
  filters: Partial<StudentFilterOptions> = {}
): Student[] => {
  let filteredStudents = [...students];

  // Apply search
  if (search) {
    const searchLower = search.toLowerCase();
    filteredStudents = filteredStudents.filter(
      student =>
        student.firstName.toLowerCase().includes(searchLower) ||
        student.lastName.toLowerCase().includes(searchLower) ||
        student.email.toLowerCase().includes(searchLower) ||
        student.major.toLowerCase().includes(searchLower)
    );
  }

  // Apply filters
  if (filters.status && filters.status.length > 0) {
    filteredStudents = filteredStudents.filter(student => 
      filters.status!.includes(student.status)
    );
  }

  if (filters.major && filters.major.length > 0) {
    filteredStudents = filteredStudents.filter(student => 
      filters.major!.includes(student.major)
    );
  }

  if (filters.grade && filters.grade.length > 0) {
    filteredStudents = filteredStudents.filter(student => 
      filters.grade!.includes(student.grade)
    );
  }

  // Apply sort
  if (sort) {
    filteredStudents.sort((a, b) => {
      const aValue = a[sort.field];
      const bValue = b[sort.field];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sort.direction === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      // Numeric comparison
      return sort.direction === 'asc'
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    });
  }

  return filteredStudents;
};

export const getStudentById = (id: string): Student | undefined => {
  return students.find(student => student.id === id);
};

export const addStudent = (studentData: StudentFormData): Student => {
  const newStudent: Student = {
    ...studentData,
    id: Date.now().toString(),
  };
  
  students = [...students, newStudent];
  return newStudent;
};

export const updateStudent = (id: string, studentData: Partial<StudentFormData>): Student | null => {
  const index = students.findIndex(student => student.id === id);
  
  if (index === -1) return null;
  
  const updatedStudent = {
    ...students[index],
    ...studentData,
  };
  
  students = [
    ...students.slice(0, index),
    updatedStudent,
    ...students.slice(index + 1)
  ];
  
  return updatedStudent;
};

export const deleteStudent = (id: string): boolean => {
  const index = students.findIndex(student => student.id === id);
  
  if (index === -1) return false;
  
  students = [
    ...students.slice(0, index),
    ...students.slice(index + 1)
  ];
  
  return true;
};