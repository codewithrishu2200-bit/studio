# **App Name**: Student Library

## Core Features:

- Book Search & Shelf Locator: Allow students to search for books by title or author and display book title, author, shelf number, and availability status.
- Student & Book Issue Management: Maintain a database of students with ID, name, roll number, and email. Allow librarians to issue books by associating student ID and book ID, saving the issue date and automatically calculating the due date (28 days from issue date), and updating book availability in Firestore.
- Automatic Renewal Notification System: Send notifications to students 3 days before the book due date reminding them to renew or return the book, using Firebase Cloud Functions and Firebase Cloud Messaging (FCM).
- Real-time Availability Updates: Provide real-time updates when book availability changes, reflecting immediately on the user interface.
- Student Dashboard: Display a student dashboard showing issued books, due dates, and notification alerts. After login, display all books related to engineering branches. Clicking any book provides information about that book and an option to request the book. This sends a request to the admin portal.
- Admin/Librarian Panel: Provide an admin/librarian panel for adding books, managing shelves, and viewing issued records.
- Admin Login & Dashboard: Implement an admin login on the home page where the admin can sign in with their email and password. Upon successful login, open the admin dashboard displaying all the requests from students.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) for a professional and trustworthy feel.
- Background color: Light gray (#F5F5F5) to ensure readability and a clean look.
- Accent color: Teal (#009688) for highlighting interactive elements and important information.
- Body font: 'Inter', a sans-serif font, for clear and modern body text.
- Headline font: 'Space Grotesk', a sans-serif font, used for impactful headlines. If longer text is anticipated, use 'Inter' for body text with 'Space Grotesk' for headlines
- Use flat, minimalist icons for categories, actions, and alerts.
- Subtle transitions and animations to enhance user experience when navigating and updating data.