'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { books, issuedBooks } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { differenceInDays } from 'date-fns';
import { Bell, Book, Calendar, Clock } from 'lucide-react';
import type { Student, IssuedBook } from '@/lib/definitions';


function IssuedBookCard({ record }: { record: (typeof issuedBooks)[0] }) {
  const book = books.find((b) => b.id === record.bookId);
  if (!book) return null;

  const daysRemaining = differenceInDays(record.dueDate, new Date());
  const isDueSoon = daysRemaining <= 3 && daysRemaining >= 0;

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row gap-4 items-start">
        <Image
          src={PlaceHolderImages.find(p => p.id === book.coverImage)?.imageUrl || ''}
          alt={book.title}
          width={80}
          height={120}
          className="rounded-md object-cover"
          data-ai-hint={PlaceHolderImages.find(p => p.id === book.coverImage)?.imageHint}
        />
        <div className="flex-1">
          <CardTitle className="text-lg font-headline">{book.title}</CardTitle>
          <CardDescription>{book.author}</CardDescription>
          {isDueSoon && (
             <Badge variant="destructive" className="mt-2 animate-pulse bg-yellow-400 text-yellow-900 hover:bg-yellow-500">
               <Bell className="mr-1 h-3 w-3" />
               Renewal Reminder
             </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-sm text-muted-foreground space-y-2">
            <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Issued: {formatDate(record.issueDate)}</span>
            </div>
            <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Due: {formatDate(record.dueDate)}</span>
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="outline">Renew Book</Button>
      </CardFooter>
    </Card>
  );
}

export default function StudentDashboardPage() {
  const [loggedInStudent, setLoggedInStudent] = useState<Student | null>(null);
  const [myIssuedBooks, setMyIssuedBooks] = useState<IssuedBook[]>([]);

  useEffect(() => {
    const studentId = localStorage.getItem('loggedInStudentId');
    const allStudents: Student[] = JSON.parse(localStorage.getItem('students') || '[]');

    if (studentId) {
      const student = allStudents.find(s => s.id === studentId) || null;
      setLoggedInStudent(student);
      if (student) {
        setMyIssuedBooks(issuedBooks.filter(b => b.studentId === student.id));
      }
    }
  }, []);

  const recommendedBooks = loggedInStudent 
    ? books.filter(b => b.branch === loggedInStudent.branch && b.isAvailable)
    : [];


  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold font-headline">
            Welcome, {loggedInStudent?.name.split(' ')[0] || 'Student'}!
        </h1>
        <p className="text-muted-foreground mt-1 mb-8">
            &ldquo;A reader lives a thousand lives before he dies . . . The man who never reads lives only one.&rdquo;
        </p>
        <h2 className="mb-6 text-2xl font-bold font-headline">My Issued Books</h2>
        {myIssuedBooks.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {myIssuedBooks.map((record) => (
              <IssuedBookCard key={record.id} record={record} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-6">
                <p className="text-muted-foreground text-center">You have no books issued currently. Why not browse the library?</p>
                <div className="text-center mt-4">
                    <Button asChild>
                        <Link href="/dashboard/books">
                            <Book className="mr-2"/>
                            Browse Books
                        </Link>
                    </Button>
                </div>
            </CardContent>
          </Card>
        )}
      </div>
      <div>
        <h2 className="mb-6 text-2xl font-bold font-headline">Recommended For You</h2>
        <div className="space-y-4">
            {recommendedBooks.slice(0, 3).map(book => (
                <Link href={`/dashboard/books/${book.id}`} key={book.id}>
                    <div className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted transition-colors">
                        <Image
                            src={PlaceHolderImages.find(p => p.id === book.coverImage)?.imageUrl || ''}
                            alt={book.title}
                            width={40}
                            height={60}
                            className="rounded-sm object-cover"
                            data-ai-hint={PlaceHolderImages.find(p => p.id === book.coverImage)?.imageHint}
                        />
                        <div>
                            <p className="font-semibold text-sm">{book.title}</p>
                            <p className="text-xs text-muted-foreground">{book.author}</p>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
