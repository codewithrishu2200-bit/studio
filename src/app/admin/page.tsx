import Image from 'next/image';
import { bookRequests, books, students } from '@/lib/data';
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

function RequestCard({ request }: { request: (typeof bookRequests)[0] }) {
  const student = students.find((s) => s.id === request.studentId);
  const book = books.find((b) => b.id === request.bookId);
  const studentAvatar = PlaceHolderImages.find(p => p.id === student?.avatar);

  if (!student || !book) return null;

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
            {student.rollNumber} • Requested on {formatDate(request.requestDate)}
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
        <Button variant="outline" size="sm"><X className="mr-1" /> Reject</Button>
        <Button size="sm" disabled={!book.isAvailable}><Check className="mr-1" /> Approve & Issue</Button>
      </CardFooter>
    </Card>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto">
      <h1 className="mb-6 text-3xl font-bold font-headline">Student Requests</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {bookRequests.filter(r => r.status === 'Pending').map((request) => (
          <RequestCard key={request.id} request={request} />
        ))}
      </div>
    </div>
  );
}
