import type { Book, Student, IssuedBook, BookRequest } from './definitions';
import { addDays, subDays } from 'date-fns';

export const students: Student[] = [
  { id: 'S001', name: 'Adarsh', rollNumber: 'CS101', email: 'adarsh1122@gmail.com', avatar: 'user-avatar-1' },
  { id: 'S002', name: 'Bob Williams', rollNumber: 'ME202', email: 'bob@example.com', avatar: 'user-avatar-2' },
  { id: 'S003', name: 'Charlie Brown', rollNumber: 'EE303', email: 'charlie@example.com', avatar: 'user-avatar-3' },
];

export const books: Book[] = [
  {
    id: 'B001',
    title: 'Fundamentals of Wavelets',
    author: 'Goswami, Jaideva',
    shelfNumber: 'A1-01',
    isAvailable: false,
    branch: 'Computer Science',
    description: 'A comprehensive guide to the theory and application of wavelets.',
    coverImage: 'book-1'
  },
  {
    id: 'B002',
    title: 'Data Structures',
    author: 'Sartaj Sahni',
    shelfNumber: 'A1-02',
    isAvailable: false,
    branch: 'Computer Science',
    description: 'An in-depth look at data structures and their implementation.',
    coverImage: 'book-2'
  },
  {
    id: 'B003',
    title: 'The Maker\'s Guide to the Zombie Apocalypse',
    author: 'Simon Monk',
    shelfNumber: 'B2-05',
    isAvailable: true,
    branch: 'General',
    description: 'A fun, practical guide to surviving a zombie apocalypse with maker skills.',
    coverImage: 'book-3'
  },
  {
    id: 'B004',
    title: 'Introduction to Mechanics',
    author: 'John Smith',
    shelfNumber: 'C3-10',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'Core concepts of classical mechanics for engineering students.',
    coverImage: 'book-4'
  },
  {
    id: 'B005',
    title: 'Digital Signal Processing',
    author: 'Jane Doe',
    shelfNumber: 'D4-15',
    isAvailable: true,
    branch: 'Electronics',
    description: 'Principles of digital signal processing and its applications.',
    coverImage: 'book-5'
  },
  {
    id: 'B006',
    title: 'Operating System Concepts',
    author: 'Abraham Silberschatz',
    shelfNumber: 'A1-03',
    isAvailable: false,
    branch: 'Computer Science',
    description: 'The fundamental concepts of operating systems. A classic textbook.',
    coverImage: 'book-6'
  },
  {
    id: 'B007',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    shelfNumber: 'A1-04',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A comprehensive and rigorous introduction to modern algorithms.',
    coverImage: 'book-7'
  },
  {
    id: 'B008',
    title: 'Shigley\'s Mechanical Engineering Design',
    author: 'Richard Budynas',
    shelfNumber: 'C3-11',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'The standard for mechanical engineering design education.',
    coverImage: 'book-8'
  },
  {
    id: 'B009',
    title: 'Fundamentals of Electric Circuits',
    author: 'Charles Alexander',
    shelfNumber: 'E5-01',
    isAvailable: true,
    branch: 'Electrical',
    description: 'A clear introduction to the fundamentals of electric circuits.',
    coverImage: 'book-9'
  },
  {
    id: 'B010',
    title: 'Microelectronic Circuits',
    author: 'Sedra & Smith',
    shelfNumber: 'D4-16',
    isAvailable: true,
    branch: 'Electronics',
    description: 'A classic text on microelectronic circuits, covering analysis and design.',
    coverImage: 'book-10'
  },
  {
    id: 'B011',
    title: 'The C Programming Language',
    author: 'Brian W. Kernighan',
    shelfNumber: 'A1-05',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'The original and definitive book on the C programming language.',
    coverImage: 'book-11'
  }
];

const now = new Date();

export const issuedBooks: IssuedBook[] = [
  { id: 'I001', bookId: 'B001', studentId: 'S001', issueDate: subDays(now, 10), dueDate: addDays(now, 18) },
  { id: 'I002', bookId: 'B002', studentId: 'S001', issueDate: subDays(now, 26), dueDate: addDays(now, 2) },
  { id: 'I003', bookId: 'B006', studentId: 'S002', issueDate: subDays(now, 5), dueDate: addDays(now, 23) },
];

export const bookRequests: BookRequest[] = [
  { id: 'R001', bookId: 'B003', studentId: 'S002', requestDate: subDays(now, 1), status: 'Pending' },
  { id: 'R002', bookId: 'B004', studentId: 'S003', requestDate: subDays(now, 2), status: 'Pending' },
];
