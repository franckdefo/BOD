export interface Student {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    enrollmentDate: string;
    grade: string;
    major: string;
    gpa: number;
    attendance: number;
    imageUrl: string;
    status: 'active' | 'inactive' | 'suspended';
  }
  
  export interface StudentFormData extends Omit<Student, 'id'> {}
  
  export type SortField = keyof Student;
  export type SortDirection = 'asc' | 'desc';
  
  export interface StudentFilterOptions {
    status: Array<Student['status']>;
    major: string[];
    grade: string[];
  }
  
  export interface StudentSort {
    field: SortField;
    direction: SortDirection;
  }