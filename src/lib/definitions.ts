export type Book = {
  id: string;
  title: string;
  author: string;
  shelfNumber: string;
  isAvailable: boolean;
  description: string;
  branch: 'Computer Science' | 'Mechanical' | 'Electronics' | 'Civil' | 'General' | 'Electrical';
  coverImage: string;
};

export type Student = {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  avatar: string;
  branch: 'Computer Science' | 'Mechanical' | 'Electronics' | 'Civil' | 'General' | 'Electrical';
};

export type IssuedBook = {
  id: string;
  bookId: string;
  studentId: string;
  issueDate: Date;
  dueDate: Date;
};

export type BookRequest = {
  id: string;
  bookId: string;
  studentId: string;
  requestDate: string; // Changed to string to be localStorage compatible
  status: 'Pending' | 'Approved' | 'Rejected';
};
