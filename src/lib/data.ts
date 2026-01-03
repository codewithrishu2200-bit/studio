import type { Book, Student, IssuedBook, BookRequest } from './definitions';
import { addDays, subDays } from 'date-fns';

export const students: Student[] = [
  { id: 'S001', name: 'adarsh', rollNumber: '25CSE420', email: 'adarsh1122@gmail.com', avatar: 'user-avatar-1', branch: 'Computer Science' },
  { id: 'S002', name: 'jay', rollNumber: '25EC444', email: 'jay2233@gmail.com', avatar: 'user-avatar-2', branch: 'Electronics' },
  { id: 'S003', name: 'rishu', rollNumber: 'IT404', email: 'rishubest2233@gmail.com', avatar: 'user-avatar-3', branch: 'Computer Science' },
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
  },
  {
    id: 'B012',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    shelfNumber: 'A2-01',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A must-read for any software professional. It instills the values of a software craftsman.',
    coverImage: 'book-12'
  },
  {
    id: 'B013',
    title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
    author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
    shelfNumber: 'A2-02',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A catalog of simple and succinct solutions to commonly occurring design problems.',
    coverImage: 'book-13'
  },
  {
    id: 'B014',
    title: 'The Pragmatic Programmer: Your Journey to Mastery',
    author: 'David Thomas, Andrew Hunt',
    shelfNumber: 'A2-03',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'Examines the core of what it means to be a modern programmer, exploring topics from personal responsibility to career development.',
    coverImage: 'book-14'
  },
  {
    id: 'B015',
    title: 'Structure and Interpretation of Computer Programs (SICP)',
    author: 'Harold Abelson, Gerald Jay Sussman',
    shelfNumber: 'A2-04',
    isAvailable: false,
    branch: 'Computer Science',
    description: 'This book has had a dramatic impact on computer science curricula over the past decade.',
    coverImage: 'book-15'
  },
  {
    id: 'B016',
    title: 'Code Complete: A Practical Handbook of Software Construction',
    author: 'Steve McConnell',
    shelfNumber: 'A2-05',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'Widely considered one of the best practical guides to programming, this book is packed with timeless tips.',
    coverImage: 'book-16'
  },
  {
    id: 'B017',
    title: 'Refactoring: Improving the Design of Existing Code',
    author: 'Martin Fowler',
    shelfNumber: 'A3-01',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'The book that brought the practice of refactoring into the mainstream.',
    coverImage: 'book-17'
  },
  {
    id: 'B018',
    title: 'Grokking Algorithms: An illustrated guide for programmers and other curious people',
    author: 'Aditya Bhargava',
    shelfNumber: 'A3-02',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A fully illustrated, friendly guide that teaches you how to apply common algorithms to practical problems.',
    coverImage: 'book-18'
  },
  {
    id: 'B019',
    title: 'Head First Design Patterns: A Brain-Friendly Guide',
    author: 'Eric Freeman, Bert Bates, Kathy Sierra, Elisabeth Robson',
    shelfNumber: 'A3-03',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'Uses a visually rich format to engage your brain, rather than a text-heavy approach that puts you to sleep.',
    coverImage: 'book-19'
  },
  {
    id: 'B020',
    title: 'Clean Architecture: A Craftsman\'s Guide to Software Structure and Design',
    author: 'Robert C. Martin',
    shelfNumber: 'A3-04',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'Direct, no-nonsense answers to crucial questions about software architecture.',
    coverImage: 'book-20'
  },
  {
    id: 'B021',
    title: 'You Don\'t Know JS Yet: Get Started',
    author: 'Kyle Simpson',
    shelfNumber: 'A3-05',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A deep dive into the core mechanisms of JavaScript.',
    coverImage: 'book-21'
  },
  {
    id: 'B022',
    title: 'Python Crash Course, 2nd Edition: A Hands-On, Project-Based Introduction to Programming',
    author: 'Eric Matthes',
    shelfNumber: 'A4-01',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A fast-paced, thorough introduction to Python that will have you writing programs, solving problems, and making things that work in no time.',
    coverImage: 'book-22'
  },
  {
    id: 'B023',
    title: 'Eloquent JavaScript, 3rd Edition: A Modern Introduction to Programming',
    author: 'Marijn Haverbeke',
    shelfNumber: 'A4-02',
    isAvailable: false,
    branch: 'Computer Science',
    description: 'A modern introduction to programming, focusing on the essential concepts of programming.',
    coverImage: 'book-23'
  },
  {
    id: 'B024',
    title: 'Learning Java: An Introduction to Real-World Programming with Java',
    author: 'Marc Loy, Patrick Niemeyer, Daniel Leuck',
    shelfNumber: 'A4-03',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A comprehensive introduction to the Java language, from the basics to advanced topics.',
    coverImage: 'book-24'
  },
  {
    id: 'B025',
    title: 'Cracking the Coding Interview: 189 Programming Questions and Solutions',
    author: 'Gayle Laakmann McDowell',
    shelfNumber: 'A4-04',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A must-have for anyone preparing for a software engineering interview.',
    coverImage: 'book-25'
  },
  {
    id: 'B026',
    title: 'Automate the Boring Stuff with Python',
    author: 'Al Sweigart',
    shelfNumber: 'A4-05',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'Practical programming for total beginners: learn to automate tasks, from sending emails to scraping websites.',
    coverImage: 'book-26'
  },
  {
    id: 'B027',
    title: 'JavaScript: The Good Parts',
    author: 'Douglas Crockford',
    shelfNumber: 'A5-01',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'An essential guide that unearths the elegant and powerful features of JavaScript.',
    coverImage: 'book-27'
  },
  {
    id: 'B028',
    title: 'Programming Pearls',
    author: 'Jon Bentley',
    shelfNumber: 'A5-02',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A collection of essays on programming, problem-solving, and design.',
    coverImage: 'book-28'
  },
  {
    id: 'B029',
    title: 'The Mythical Man-Month: Essays on Software Engineering',
    author: 'Frederick P. Brooks Jr.',
    shelfNumber: 'A5-03',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A classic work on software project management, blending software engineering facts with insightful opinions.',
    coverImage: 'book-29'
  },
  {
    id: 'B030',
    title: 'Domain-Driven Design: Tackling Complexity in the Heart of Software',
    author: 'Eric Evans',
    shelfNumber: 'A5-04',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A systematic approach to domain-driven design, presenting a framework of best practices.',
    coverImage: 'book-30'
  },
  {
    id: 'B031',
    title: 'Working Effectively with Legacy Code',
    author: 'Michael Feathers',
    shelfNumber: 'A5-05',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'Strategies for working with large, untested legacy code bases.',
    coverImage: 'book-31'
  }
];

const now = new Date();

export const issuedBooks: IssuedBook[] = [
  { id: 'I001', bookId: 'B001', studentId: 'S001', issueDate: subDays(now, 10), dueDate: addDays(now, 18) },
  { id: 'I002', bookId: 'B002', studentId: 'S001', issueDate: subDays(now, 26), dueDate: addDays(now, 2) },
  { id: 'I003', bookId: 'B006', studentId: 'S002', issueDate: subDays(now, 5), dueDate: addDays(now, 23) },
];

export const initialBookRequests: BookRequest[] = [
  { id: 'R001', bookId: 'B003', studentId: 'S002', requestDate: subDays(now, 1).toISOString(), status: 'Pending' },
  { id: 'R002', bookId: 'B004', studentId: 'S003', requestDate: subDays(now, 2).toISOString(), status: 'Pending' },
];
