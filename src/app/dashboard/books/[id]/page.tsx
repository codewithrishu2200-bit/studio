'use client';

import { books } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Bookmark, Layers } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { use } from 'react';
import type { BookRequest } from '@/lib/definitions';

export default function BookDetailPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const { toast } = useToast();
  const params = use(paramsPromise);
  const book = books.find((b) => b.id === params.id);

  if (!book) {
    notFound();
  }
  
  const coverImage = PlaceHolderImages.find(p => p.id === book.coverImage);

  const handleRequest = () => {
    const studentId = localStorage.getItem('loggedInStudentId');
    if (!studentId) {
      toast({
        variant: 'destructive',
        title: 'Not Logged In',
        description: 'You must be logged in to request a book.',
      });
      return;
    }
    
    const newRequest: BookRequest = {
      id: `R${Date.now()}`,
      bookId: book.id,
      studentId: studentId,
      requestDate: new Date().toISOString(),
      status: 'Pending',
    };

    const existingRequests: BookRequest[] = JSON.parse(localStorage.getItem('bookRequests') || '[]');
    
    // Check if a pending request for this book by this student already exists
    const hasPendingRequest = existingRequests.some(
      req => req.bookId === book.id && req.studentId === studentId && req.status === 'Pending'
    );

    if (hasPendingRequest) {
      toast({
        variant: 'default',
        title: 'Request Already Sent',
        description: `You have already requested "${book.title}". Please wait for librarian approval.`,
      });
      return;
    }
    
    const updatedRequests = [...existingRequests, newRequest];
    localStorage.setItem('bookRequests', JSON.stringify(updatedRequests));

    toast({
      title: 'Request Sent!',
      description: `Your request for "${book.title}" has been sent to the librarian.`,
    });
  };

  return (
    <div>
        <Link href="/dashboard/books" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to All Books
        </Link>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <div className="md:col-span-1">
                {coverImage &&
                <div className="aspect-[2/3] w-full overflow-hidden rounded-lg shadow-lg">
                    <Image
                        src={coverImage.imageUrl}
                        alt={book.title}
                        width={400}
                        height={600}
                        className="object-cover w-full h-full"
                        data-ai-hint={coverImage.imageHint}
                    />
                </div>
                }
                 <div className="mt-4">
                    <Button 
                        className="w-full" 
                        disabled={!book.isAvailable}
                        onClick={handleRequest}
                    >
                        Request this Book
                    </Button>
                 </div>
            </div>
            <div className="md:col-span-2">
                <Badge variant={book.isAvailable ? 'secondary' : 'destructive'} className={book.isAvailable ? 'bg-green-100 text-green-800' : ''}>
                    {book.isAvailable ? 'Available' : 'Issued'}
                </Badge>
                <h1 className="font-headline text-4xl font-bold mt-2">{book.title}</h1>
                <p className="text-xl text-muted-foreground mt-1">by {book.author}</p>
                
                <Separator className="my-6" />

                <p className="text-foreground/80 leading-relaxed">{book.description}</p>

                <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Layers className="w-5 h-5 text-primary"/>
                        <div>
                            <span className="text-muted-foreground">Shelf</span>
                            <p className="font-semibold">{book.shelfNumber}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Bookmark className="w-5 h-5 text-primary"/>
                        <div>
                            <span className="text-muted-foreground">Branch</span>
                            <p className="font-semibold">{book.branch}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
