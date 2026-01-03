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
  },
  {
    id: 'B032',
    title: 'Thermodynamics: An Engineering Approach',
    author: 'Yunus A. Cengel, Michael A. Boles',
    shelfNumber: 'C1-01',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'A comprehensive book on thermodynamics for engineering students.',
    coverImage: 'book-32'
  },
  {
    id: 'B033',
    title: 'Fluid Mechanics',
    author: 'Frank M. White',
    shelfNumber: 'C1-02',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'A complete guide to fluid mechanics, with numerous examples and problems.',
    coverImage: 'book-33'
  },
  {
    id: 'B034',
    title: 'Materials Science and Engineering: An Introduction',
    author: 'William D. Callister Jr.',
    shelfNumber: 'C1-03',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'An introduction to the major concepts of materials science.',
    coverImage: 'book-34'
  },
  {
    id: 'B035',
    title: 'Fundamentals of Heat and Mass Transfer',
    author: 'Theodore L. Bergman',
    shelfNumber: 'C2-01',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'A comprehensive book on heat and mass transfer.',
    coverImage: 'book-35'
  },
  {
    id: 'B036',
    title: 'Mechanics of Materials',
    author: 'R. C. Hibbeler',
    shelfNumber: 'C2-02',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'A book on the mechanics of materials.',
    coverImage: 'book-36'
  },
  {
    id: 'B037',
    title: 'Theory of Machines and Mechanisms',
    author: 'John J. Uicker Jr.',
    shelfNumber: 'C2-03',
    isAvailable: false,
    branch: 'Mechanical',
    description: 'This book offers a comprehensive and illustrated survey of the theory of machines.',
    coverImage: 'book-37'
  },
  {
    id: 'B038',
    title: 'Power Electronics: Circuits, Devices, and Applications',
    author: 'Muhammad H. Rashid',
    shelfNumber: 'E1-01',
    isAvailable: true,
    branch: 'Electrical',
    description: 'A comprehensive book on power electronics for engineering students.',
    coverImage: 'book-38'
  },
  {
    id: 'B039',
    title: 'Electric Machinery Fundamentals',
    author: 'Stephen J. Chapman',
    shelfNumber: 'E1-02',
    isAvailable: true,
    branch: 'Electrical',
    description: 'A book on the fundamentals of electric machinery.',
    coverImage: 'book-39'
  },
  {
    id: 'B040',
    title: 'Control Systems Engineering',
    author: 'Norman S. Nise',
    shelfNumber: 'E1-03',
    isAvailable: false,
    branch: 'Electrical',
    description: 'An introduction to the theory and practice of control systems engineering.',
    coverImage: 'book-40'
  },
  {
    id: 'B041',
    title: 'Principles of Electromagnetics',
    author: 'Matthew N. O. Sadiku',
    shelfNumber: 'E2-01',
    isAvailable: true,
    branch: 'Electrical',
    description: 'A comprehensive book on the principles of electromagnetics.',
    coverImage: 'book-41'
  },
  {
    id: 'B042',
    title: 'Linear Circuit Analysis',
    author: 'Raymond A. DeCarlo, Pen-Min Lin',
    shelfNumber: 'E2-02',
    isAvailable: true,
    branch: 'Electrical',
    description: 'A book on linear circuit analysis.',
    coverImage: 'book-42'
  },
  {
    id: 'B043',
    title: 'Electronic Devices and Circuit Theory',
    author: 'Robert L. Boylestad, Louis Nashelsky',
    shelfNumber: 'D1-01',
    isAvailable: true,
    branch: 'Electronics',
    description: 'A comprehensive book on electronic devices and circuit theory.',
    coverImage: 'book-43'
  },
  {
    id: 'B044',
    title: 'Communication Systems',
    author: 'Simon Haykin',
    shelfNumber: 'D1-02',
    isAvailable: true,
    branch: 'Electronics',
    description: 'An introduction to the principles and applications of communication systems.',
    coverImage: 'book-44'
  },
  {
    id: 'B045',
    title: 'Digital Design',
    author: 'M. Morris Mano',
    shelfNumber: 'D1-03',
    isAvailable: true,
    branch: 'Electronics',
    description: 'A book on digital design.',
    coverImage: 'book-45'
  },
  {
    id: 'B046',
    title: 'VLSI Design',
    author: 'Debaprasad Das',
    shelfNumber: 'D2-01',
    isAvailable: true,
    branch: 'Electronics',
    description: 'A comprehensive book on VLSI design.',
    coverImage: 'book-46'
  },
  {
    id: 'B047',
    title: 'Embedded Systems Design',
    author: 'Steve Heath',
    shelfNumber: 'D2-02',
    isAvailable: true,
    branch: 'Electronics',
    description: 'A book on embedded systems design.',
    coverImage: 'book-47'
  },
  {
    id: 'B048',
    title: 'Structural Analysis',
    author: 'R. C. Hibbeler',
    shelfNumber: 'F1-01',
    isAvailable: true,
    branch: 'Civil',
    description: 'A book on structural analysis.',
    coverImage: 'book-48'
  },
  {
    id: 'B049',
    title: 'Soil Mechanics and Foundations',
    author: 'B.C. Punmia, Ashok Kumar Jain, Arun Kumar Jain',
    shelfNumber: 'F1-02',
    isAvailable: true,
    branch: 'Civil',
    description: 'A comprehensive book on soil mechanics and foundations.',
    coverImage: 'book-49'
  },
  {
    id: 'B050',
    title: 'Fluid Mechanics and Hydraulic Machines',
    author: 'R.K. Bansal',
    shelfNumber: 'F1-03',
    isAvailable: true,
    branch: 'Civil',
    description: 'A book on fluid mechanics and hydraulic machines.',
    coverImage: 'book-50'
  },
  {
    id: 'B051',
    title: 'Design of Steel Structures',
    author: 'S. K. Duggal',
    shelfNumber: 'F2-01',
    isAvailable: true,
    branch: 'Civil',
    description: 'A comprehensive book on the design of steel structures.',
    coverImage: 'book-51'
  },
  {
    id: 'B052',
    title: 'Concrete Technology',
    author: 'M. S. Shetty',
    shelfNumber: 'F2-02',
    isAvailable: true,
    branch: 'Civil',
    description: 'A book on concrete technology.',
    coverImage: 'book-52'
  },
  {
    id: 'B053',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    shelfNumber: 'G1-01',
    isAvailable: true,
    branch: 'General',
    description: 'A landmark volume in science writing by one of the great minds of our time.',
    coverImage: 'book-53'
  },
  {
    id: 'B054',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    shelfNumber: 'G1-02',
    isAvailable: true,
    branch: 'General',
    description: 'A critical, scientific look at the history of humankind.',
    coverImage: 'book-54'
  },
  {
    id: 'B055',
    title: 'The Power of Habit',
    author: 'Charles Duhigg',
    shelfNumber: 'G1-03',
    isAvailable: true,
    branch: 'General',
    description: 'An exploration of the science of habit formation in our lives, companies, and societies.',
    coverImage: 'book-55'
  },
  {
    id: 'B056',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    shelfNumber: 'G2-01',
    isAvailable: true,
    branch: 'General',
    description: 'A groundbreaking tour of the mind and explains the two systems that drive the way we think.',
    coverImage: 'book-56'
  },
  {
    id: 'B057',
    title: 'Cosmos',
    author: 'Carl Sagan',
    shelfNumber: 'G2-02',
    isAvailable: true,
    branch: 'General',
    description: 'A companion to the landmark television series, it explores 15 billion years of cosmic evolution.',
    coverImage: 'book-57'
  },
  {
    id: 'B058',
    title: 'The Intelligent Investor',
    author: 'Benjamin Graham',
    shelfNumber: 'G2-03',
    isAvailable: true,
    branch: 'General',
    description: 'The classic text on value investing.',
    coverImage: 'book-58'
  },
  {
    id: 'B059',
    title: 'The Lean Startup',
    author: 'Eric Ries',
    shelfNumber: 'G3-01',
    isAvailable: true,
    branch: 'General',
    description: 'How Today\'s Entrepreneurs Use Continuous Innovation to Create Radically Successful Businesses.',
    coverImage: 'book-59'
  },
  {
    id: 'B060',
    title: 'Zero to One: Notes on Startups, or How to Build the Future',
    author: 'Peter Thiel',
    shelfNumber: 'G3-02',
    isAvailable: true,
    branch: 'General',
    description: 'An inside look at Peter Thiel\'s philosophy and strategy for making your startup a success.',
    coverImage: 'book-60'
  },
  {
    id: 'B061',
    title: 'How to Win Friends and Influence People',
    author: 'Dale Carnegie',
    shelfNumber: 'G3-03',
    isAvailable: true,
    branch: 'General',
    description: 'A classic book on self-help and personal development.',
    coverImage: 'book-61'
  },
  {
    id: 'B062',
    title: 'The 7 Habits of Highly Effective People',
    author: 'Stephen R. Covey',
    shelfNumber: 'G4-01',
    isAvailable: true,
    branch: 'General',
    description: 'A holistic, integrated, principle-centered approach for solving personal and professional problems.',
    coverImage: 'book-62'
  },
  {
    id: 'B063',
    title: 'Freakonomics: A Rogue Economist Explores the Hidden Side of Everything',
    author: 'Steven D. Levitt, Stephen J. Dubner',
    shelfNumber: 'G4-02',
    isAvailable: true,
    branch: 'General',
    description: 'A book that explores the hidden side of everything.',
    coverImage: 'book-63'
  },
  {
    id: 'B064',
    title: 'Guns, Germs, and Steel: The Fates of Human Societies',
    author: 'Jared Diamond',
    shelfNumber: 'G4-03',
    isAvailable: true,
    branch: 'General',
    description: 'A book that attempts to explain why Eurasian and North African civilizations have survived and conquered others.',
    coverImage: 'book-64'
  },
  {
    id: 'B065',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    shelfNumber: 'G5-01',
    isAvailable: true,
    branch: 'General',
    description: 'A book about how design serves as the communication between object and user.',
    coverImage: 'book-65'
  },
  {
    id: 'B066',
    title: 'The Man Who Knew Infinity',
    author: 'Robert Kanigel',
    shelfNumber: 'G5-02',
    isAvailable: true,
    branch: 'General',
    description: 'A biography of the Indian mathematician Srinivasa Ramanujan.',
    coverImage: 'book-66'
  },
  {
    id: 'B067',
    title: 'Surely You\'re Joking, Mr. Feynman!',
    author: 'Richard P. Feynman',
    shelfNumber: 'G5-03',
    isAvailable: true,
    branch: 'General',
    description: 'A collection of reminiscences by the Nobel Prize-winning physicist Richard Feynman.',
    coverImage: 'book-67'
  },
  {
    id: 'B068',
    title: 'The Double Helix: A Personal Account of the Discovery of the Structure of DNA',
    author: 'James D. Watson',
    shelfNumber: 'G6-01',
    isAvailable: true,
    branch: 'General',
    description: 'An autobiographical account of the discovery of the double helix structure of DNA.',
    coverImage: 'book-68'
  },
  {
    id: 'B069',
    title: 'Gödel, Escher, Bach: an Eternal Golden Braid',
    author: 'Douglas Hofstadter',
    shelfNumber: 'G6-02',
    isAvailable: true,
    branch: 'General',
    description: 'A book that explores the common themes in the lives and works of logician Kurt Gödel, artist M. C. Escher, and composer Johann Sebastian Bach.',
    coverImage: 'book-69'
  },
  {
    id: 'B070',
    title: 'The Art of Computer Programming',
    author: 'Donald Knuth',
    shelfNumber: 'A6-01',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A comprehensive monography written by Donald Knuth that covers many kinds of programming algorithms and their analysis.',
    coverImage: 'book-70'
  },
  {
    id: 'B071',
    title: 'Compilers: Principles, Techniques, and Tools',
    author: 'Alfred V. Aho, Monica S. Lam, Ravi Sethi, and Jeffrey D. Ullman',
    shelfNumber: 'A6-02',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A classic textbook on compiler construction.',
    coverImage: 'book-71'
  },
  {
    id: 'B072',
    title: 'Computer Networks: A Top-Down Approach',
    author: 'James F. Kurose, Keith W. Ross',
    shelfNumber: 'A6-03',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A top-down approach to computer networking, focusing on the Internet and a modern treatment of networking principles.',
    coverImage: 'book-72'
  },
  {
    id: 'B073',
    title: 'Modern Operating Systems',
    author: 'Andrew S. Tanenbaum',
    shelfNumber: 'A6-04',
    isAvailable: false,
    branch: 'Computer Science',
    description: 'A comprehensive and up-to-date introduction to the principles of modern operating systems.',
    coverImage: 'book-73'
  },
  {
    id: 'B074',
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz, Henry F. Korth, S. Sudarshan',
    shelfNumber: 'A7-01',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A classic text on database systems, providing a solid theoretical foundation and practical concepts.',
    coverImage: 'book-74'
  },
  {
    id: 'B075',
    title: 'Artificial Intelligence: A Modern Approach',
    author: 'Stuart Russell, Peter Norvig',
    shelfNumber: 'A7-02',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'The most comprehensive, up-to-date introduction to the theory and practice of artificial intelligence.',
    coverImage: 'book-75'
  },
  {
    id: 'B076',
    title: 'Manufacturing Engineering and Technology',
    author: 'Serope Kalpakjian, Steven Schmid',
    shelfNumber: 'C3-12',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'A comprehensive text on the subject of manufacturing engineering.',
    coverImage: 'book-76'
  },
  {
    id: 'B077',
    title: 'Fundamentals of Machine Component Design',
    author: 'Robert C. Juvinall, Kurt M. Marshek',
    shelfNumber: 'C4-01',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'Provides a thorough introduction to the concepts and methods of machine component design.',
    coverImage: 'book-77'
  },
  {
    id: 'B078',
    title: 'Signals and Systems',
    author: 'Alan V. Oppenheim, Alan S. Willsky',
    shelfNumber: 'E3-01',
    isAvailable: true,
    branch: 'Electrical',
    description: 'A classic text on signals and systems, covering continuous-time and discrete-time concepts.',
    coverImage: 'book-78'
  },
  {
    id: 'B079',
    title: 'Analog Integrated Circuit Design',
    author: 'Tony Chan Carusone, David A. Johns, Kenneth W. Martin',
    shelfNumber: 'D3-01',
    isAvailable: true,
    branch: 'Electronics',
    description: 'A modern and intuitive treatment of the analysis and design of analog integrated circuits.',
    coverImage: 'book-79'
  },
  {
    id: 'B080',
    title: 'Transportation Engineering: An Introduction',
    author: 'C. Jotin Khisty, B. Kent Lall',
    shelfNumber: 'F3-01',
    isAvailable: true,
    branch: 'Civil',
    description: 'A comprehensive introduction to the field of transportation engineering.',
    coverImage: 'book-80'
  },
  {
    id: 'B081',
    title: 'Water Resources Engineering',
    author: 'Larry W. Mays',
    shelfNumber: 'F3-02',
    isAvailable: true,
    branch: 'Civil',
    description: 'Covers the fundamental principles of water resources engineering.',
    coverImage: 'book-81'
  },
  {
    id: 'B082',
    title: 'The Selfish Gene',
    author: 'Richard Dawkins',
    shelfNumber: 'G7-01',
    isAvailable: true,
    branch: 'General',
    description: 'A classic work on evolutionary biology, arguing for a gene-centered view of evolution.',
    coverImage: 'book-82'
  },
  {
    id: 'B083',
    title: 'The Black Swan: The Impact of the Highly Improbable',
    author: 'Nassim Nicholas Taleb',
    shelfNumber: 'G7-02',
    isAvailable: true,
    branch: 'General',
    description: 'A book that focuses on the extreme impact of rare and unpredictable outlier events.',
    coverImage: 'book-83'
  },
  {
    id: 'B084',
    title: 'Atomic Habits',
    author: 'James Clear',
    shelfNumber: 'G8-01',
    isAvailable: true,
    branch: 'General',
    description: 'An easy and proven way to build good habits and break bad ones.',
    coverImage: 'book-84'
  },
  {
    id: 'B085',
    title: 'Deep Learning',
    author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
    shelfNumber: 'A8-01',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'An introduction to a broad range of topics in deep learning, covering mathematical and conceptual background.',
    coverImage: 'book-85'
  },
  {
    id: 'B086',
    title: 'The Soul of A New Machine',
    author: 'Tracy Kidder',
    shelfNumber: 'G8-02',
    isAvailable: true,
    branch: 'General',
    description: 'A Pulitzer Prize-winning book that chronicles the journey of a team of computer engineers building a new minicomputer.',
    coverImage: 'book-86'
  },
  {
    id: 'B087',
    title: 'Where the Crawdads Sing',
    author: 'Delia Owens',
    shelfNumber: 'G9-01',
    isAvailable: true,
    branch: 'General',
    description: 'A heart-wrenching coming-of-age story and a surprising tale of possible murder.',
    coverImage: 'book-87'
  },
  {
    id: 'B088',
    title: 'Educated: A Memoir',
    author: 'Tara Westover',
    shelfNumber: 'G9-02',
    isAvailable: true,
    branch: 'General',
    description: 'An unforgettable memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University.',
    coverImage: 'book-88'
  },
  {
    id: 'B089',
    title: 'The DevOps Handbook',
    author: 'Gene Kim, Jez Humble, Patrick Debois, John Willis',
    shelfNumber: 'A8-02',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'How to Create World-Class Agility, Reliability, and Security in Technology Organizations.',
    coverImage: 'book-89'
  },
  {
    id: 'B090',
    title: 'Site Reliability Engineering',
    author: 'Niall Richard Murphy, Betsy Beyer, Chris Jones, Jennifer Petoff',
    shelfNumber: 'A8-03',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'How Google Runs Production Systems.',
    coverImage: 'book-90'
  },
  {
    id: 'B091',
    title: 'Fundamentals of HVACR',
    author: 'Carter Stanfield, David Skaves',
    shelfNumber: 'C4-02',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'A comprehensive guide to heating, ventilation, air conditioning, and refrigeration.',
    coverImage: 'book-91'
  },
  {
    id: 'B092',
    title: 'Introduction to Robotics: Mechanics and Control',
    author: 'John J. Craig',
    shelfNumber: 'C4-03',
    isAvailable: true,
    branch: 'Mechanical',
    description: 'A classic textbook on robotics, covering mechanics, dynamics, and control.',
    coverImage: 'book-92'
  },
  {
    id: 'B093',
    title: 'CMOS VLSI Design: A Circuits and Systems Perspective',
    author: 'Neil H.E. Weste, David Money Harris',
    shelfNumber: 'D3-02',
    isAvailable: true,
    branch: 'Electronics',
    description: 'A comprehensive book on CMOS VLSI design, from circuits to systems.',
    coverImage: 'book-93'
  },
  {
    id: 'B094',
    title: 'Computer Architecture: A Quantitative Approach',
    author: 'John L. Hennessy, David A. Patterson',
    shelfNumber: 'A9-01',
    isAvailable: true,
    branch: 'Computer Science',
    description: 'A classic text on computer architecture, focusing on a quantitative approach.',
    coverImage: 'book-94'
  },
  {
    id: 'B095',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    shelfNumber: 'G10-01',
    isAvailable: true,
    branch: 'General',
    description: 'A classic novel of the Jazz Age, exploring themes of wealth, class, and the American Dream.',
    coverImage: 'book-95'
  },
  {
    id: 'B096',
    title: '1984',
    author: 'George Orwell',
    shelfNumber: 'G10-02',
    isAvailable: true,
    branch: 'General',
    description: 'A dystopian novel set in a totalitarian society under constant surveillance.',
    coverImage: 'book-96'
  },
  {
    id: 'B097',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    shelfNumber: 'G10-03',
    isAvailable: true,
    branch: 'General',
    description: 'A powerful story of racial injustice and the loss of innocence in the American South.',
    coverImage: 'book-97'
  },
  {
    id: 'B098',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    shelfNumber: 'G11-01',
    isAvailable: true,
    branch: 'General',
    description: 'A classic romance novel that satirizes the social conventions of 19th-century England.',
    coverImage: 'book-98'
  },
  {
    id: 'B099',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    shelfNumber: 'G11-02',
    isAvailable: true,
    branch: 'General',
    description: 'A controversial novel about teenage angst and alienation.',
    coverImage: 'book-99'
  },
  {
    id: 'B100',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    shelfNumber: 'G11-03',
    isAvailable: true,
    branch: 'General',
    description: 'A fantasy novel about the adventures of hobbit Bilbo Baggins.',
    coverImage: 'book-100'
  },
  {
    id: 'B101',
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    shelfNumber: 'G12-01',
    isAvailable: true,
    branch: 'General',
    description: 'An epic high-fantasy novel, the sequel to The Hobbit.',
    coverImage: 'book-101'
  },
  {
    id: 'B102',
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    shelfNumber: 'G12-02',
    isAvailable: true,
    branch: 'General',
    description: 'The first novel in the Harry Potter series, introducing the magical world of Hogwarts.',
    coverImage: 'book-102'
  },
  {
    id: 'B103',
    title: 'The Chronicles of Narnia',
    author: 'C.S. Lewis',
    shelfNumber: 'G12-03',
    isAvailable: true,
    branch: 'General',
    description: 'A series of seven high-fantasy novels for children.',
    coverImage: 'book-103'
  },
  {
    id: 'B104',
    title: 'Geotechnical Engineering: Principles and Practices',
    author: 'Donald P. Coduto',
    shelfNumber: 'F4-01',
    isAvailable: true,
    branch: 'Civil',
    description: 'A comprehensive guide to geotechnical engineering principles and practices.',
    coverImage: 'book-104'
  },
  {
    id: 'B105',
    title: 'Design of Reinforced Concrete',
    author: 'Jack C. McCormac, Russell H. Brown',
    shelfNumber: 'F4-02',
    isAvailable: true,
    branch: 'Civil',
    description: 'A classic text on reinforced concrete design.',
    coverImage: 'book-105'
  },
  {
    id: 'B106',
    title: 'Introduction to Environmental Engineering',
    author: 'Mackenzie L. Davis, David A. Cornwell',
    shelfNumber: 'F5-01',
    isAvailable: true,
    branch: 'Civil',
    description: 'A comprehensive introduction to environmental engineering.',
    coverImage: 'book-106'
  },
  {
    id: 'B107',
    title: 'Digital Communications',
    author: 'John G. Proakis, Masoud Salehi',
    shelfNumber: 'D4-01',
    isAvailable: true,
    branch: 'Electronics',
    description: 'A classic text on digital communications, covering theory and practice.',
    coverImage: 'book-107'
  },
  {
    id: 'B108',
    title: 'Antenna Theory: Analysis and Design',
    author: 'Constantine A. Balanis',
    shelfNumber: 'D4-02',
    isAvailable: true,
    branch: 'Electronics',
    description: 'A comprehensive book on antenna theory, analysis, and design.',
    coverImage: 'book-108'
  },
  {
    id: 'B109',
    title: 'Power System Analysis and Design',
    author: 'J. Duncan Glover, Thomas Overbye, Mulukutla S. Sarma',
    shelfNumber: 'E4-01',
    isAvailable: true,
    branch: 'Electrical',
    description: 'A comprehensive book on power system analysis and design.',
    coverImage: 'book-109'
  },
  {
    id: 'B110',
    title: 'Electric Power Systems',
    author: 'B. M. Weedy, B. J. Cory, N. Jenkins, J. B. Ekanayake, G. Strbac',
    shelfNumber: 'E4-02',
    isAvailable: true,
    branch: 'Electrical',
    description: 'A classic text on electric power systems.',
    coverImage: 'book-110'
  },
  {
    id: 'B111',
    title: 'The Hitchhiker\'s Guide to the Galaxy',
    author: 'Douglas Adams',
    shelfNumber: 'G13-01',
    isAvailable: true,
    branch: 'General',
    description: 'A comedic science fiction series created by Douglas Adams.',
    coverImage: 'book-111'
  },
  {
    id: 'B112',
    title: 'Dune',
    author: 'Frank Herbert',
    shelfNumber: 'G13-02',
    isAvailable: true,
    branch: 'General',
    description: 'A science fiction novel set in the distant future amidst a feudal interstellar society.',
    coverImage: 'book-112'
  },
  {
    id: 'B113',
    title: 'Fahrenheit 451',
    author: 'Ray Bradbury',
    shelfNumber: 'G13-03',
    isAvailable: true,
    branch: 'General',
    description: 'A dystopian novel about a future American society where books are outlawed and "firemen" burn any that are found.',
    coverImage: 'book-113'
  },
  {
    id: 'B114',
    title: 'Brave New World',
    author: 'Aldous Huxley',
    shelfNumber: 'G14-01',
    isAvailable: true,
    branch: 'General',
    description: 'A dystopian novel which anticipates developments in reproductive technology, sleep-learning, psychological manipulation, and classical conditioning.',
    coverImage: 'book-114'
  },
  {
    id: 'B115',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    shelfNumber: 'G14-02',
    isAvailable: true,
    branch: 'General',
    description: 'A novel that tells the mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure.',
    coverImage: 'book-115'
  },
  {
    id: 'B116',
    title: 'Moby-Dick',
    author: 'Herman Melville',
    shelfNumber: 'G14-03',
    isAvailable: true,
    branch: 'General',
    description: 'The narrative of the sailor Ishmael\'s quest to revenge himself on Moby Dick, a giant white sperm whale that on a previous voyage bit off Captain Ahab\'s leg at the knee.',
    coverImage: 'book-116'
  },
  {
    id: 'B117',
    title: 'War and Peace',
    author: 'Leo Tolstoy',
    shelfNumber: 'G15-01',
    isAvailable: true,
    branch: 'General',
    description: 'A novel that chronicles the history of the French invasion of Russia and the impact of the Napoleonic era on Tsarist society through the stories of five Russian aristocratic families.',
    coverImage: 'book-117'
  },
  {
    id: 'B118',
    title: 'The Adventures of Huckleberry Finn',
    author: 'Mark Twain',
    shelfNumber: 'G15-02',
    isAvailable: true,
    branch: 'General',
    description: 'A novel noted for its colorful description of people and places along the Mississippi River.',
    coverImage: 'book-118'
  },
  {
    id: 'B119',
    title: 'Alice\'s Adventures in Wonderland',
    author: 'Lewis Carroll',
    shelfNumber: 'G15-03',
    isAvailable: true,
    branch: 'General',
    description: 'A story about a young girl named Alice who falls through a rabbit hole into a fantasy world populated by peculiar, anthropomorphic creatures.',
    coverImage: 'book-119'
  },
  {
    id: 'B120',
    title: 'Don Quixote',
    author: 'Miguel de Cervantes',
    shelfNumber: 'G16-01',
    isAvailable: true,
    branch: 'General',
    description: 'The story follows the adventures of a nobleman named Alonso Quixano who reads so many chivalric romances that he loses his sanity and decides to become a knight-errant.',
    coverImage: 'book-120'
  },
  {
    id: 'B121',
    title: 'One Hundred Years of Solitude',
    author: 'Gabriel García Márquez',
    shelfNumber: 'G16-02',
    isAvailable: true,
    branch: 'General',
    description: 'The multi-generational story of the Buendía family, whose patriarch, José Arcadio Buendía, founded the town of Macondo.',
    coverImage: 'book-121'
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
