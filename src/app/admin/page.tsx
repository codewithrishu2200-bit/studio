'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { initialBookRequests, books } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { formatDate } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { BookRequest, Student } from '@/lib/definitions';

function RequestCard({ request, onUpdateStatus, students }: { request: BookRequest, onUpdateStatus: (requestId: string, status: 'Approved' | 'Rejected') => void, students: Student[] }) {
  const student = students.find((s) => s.id === request.studentId);
  const book = books.find((b) => b.id === request.bookId);
  const studentAvatar = PlaceHolderImages.find(p => p.id === student?.avatar);
  const { toast } = useToast();

  if (!student || !book) return null;

  const handleReject = () => {
    onUpdateStatus(request.id, 'Rejected');
    toast({
      variant: 'destructive',
      title: 'Request Denied',
      description: `Access for "${book.title}" has been denied for ${student.name}. The student has been notified.`,
    });
  };

  const handleApprove = () => {
    onUpdateStatus(request.id, 'Approved');
    toast({
      title: 'Request Approved',
      description: `"${book.title}" has been issued to ${student.name}. The student has been notified to pick up the book.`,
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
        <Avatar className="h-12 w-12">
          {studentAvatar && <AvatarImage src={studentAvatar.imageUrl} alt={student.name} data-ai-hint={studentAvatar.imageHint} />}
          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="font-headline text-lg">
            {student.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {student.rollNumber} • Requested on {formatDate(new Date(request.requestDate))}
          </p>
        </div>
        <Badge variant={book.isAvailable ? 'secondary' : 'destructive'}>
          {book.isAvailable ? 'Available' : 'Unavailable'}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4">
          <div className="w-24 flex-shrink-0">
             <Image
                src={PlaceHolderImages.find(p => p.id === book.coverImage)?.imageUrl || ''}
                alt={book.title}
                width={80}
                height={120}
                className="rounded-md object-cover"
                data-ai-hint={PlaceHolderImages.find(p => p.id === book.coverImage)?.imageHint}
              />
          </div>
          <div>
            <h3 className="font-semibold">{book.title}</h3>
            <p className="text-sm text-muted-foreground">{book.author}</p>
            <p className="mt-2 text-sm">Shelf: <strong>{book.shelfNumber}</strong></p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline" size="sm" onClick={handleReject}><X className="mr-1" /> Reject</Button>
        <Button size="sm" disabled={!book.isAvailable} onClick={handleApprove}><Check className="mr-1" /> Approve & Issue</Button>
      </CardFooter>
    </Card>
  );
}

export default function AdminDashboardPage() {
  const [bookRequests, setBookRequests] = useState<BookRequest[]>([]);
  const [allStudents, setAllStudents] = useState<Student[]>([]);

  useEffect(() => {
    // Load students from localStorage
    const storedStudents: Student[] = JSON.parse(localStorage.getItem('students') || '[]');
    setAllStudents(storedStudents);

    // On initial load, merge initial mock data into localStorage if it's not already there.
    const storedRequests: BookRequest[] = JSON.parse(localStorage.getItem('bookRequests') || '[]');
    
    // Create a map of stored requests for efficient lookup
    const storedRequestsMap = new Map(storedRequests.map(req => [req.id, req]));

    // Filter out initial requests that are already in localStorage
    const newInitialRequests = initialBookRequests.filter(req => !storedRequestsMap.has(req.id));

    if (newInitialRequests.length > 0) {
      const allRequests = [...storedRequests, ...newInitialRequests];
      localStorage.setItem('bookRequests', JSON.stringify(allRequests));
      setBookRequests(allRequests.filter(r => r.status === 'Pending'));
    } else {
      setBookRequests(storedRequests.filter(r => r.status === 'Pending'));
    }
  }, []);

  const handleRequestUpdate = (requestId: string, status: 'Approved' | 'Rejected') => {
    // Update the request in localStorage
    const storedRequests: BookRequest[] = JSON.parse(localStorage.getItem('bookRequests') || '[]');
    const updatedStoredRequests = storedRequests.map(req => 
      req.id === requestId ? { ...req, status: status } : req
    );
    localStorage.setItem('bookRequests', JSON.stringify(updatedStoredRequests));

    // Update the local state to remove the processed request from the UI
    setBookRequests(currentRequests => currentRequests.filter(req => req.id !== requestId));
  };

  return (
    <div className="container mx-auto">
      <h1 className="mb-6 text-3xl font-bold font-headline">Student Requests</h1>
      {bookRequests.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bookRequests.map((request) => (
            <RequestCard 
              key={request.id} 
              request={request} 
              onUpdateStatus={handleRequestUpdate}
              students={allStudents}
            />
          ))}
        </div>
      ) : (
        <Card>
            <CardContent className="pt-6">
                <p className="text-muted-foreground text-center">There are no pending student requests.</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
