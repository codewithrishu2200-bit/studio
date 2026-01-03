'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { books } from '@/lib/data';
import {
  Card,
  CardContent,
  CardFooter
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Search } from 'lucide-react';
import type { Book } from '@/lib/definitions';

function BookCard({ book }: { book: Book }) {
  const coverImage = PlaceHolderImages.find(p => p.id === book.coverImage);

  return (
    <Link href={`/dashboard/books/${book.id}`}>
      <Card className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="aspect-[2/3] w-full overflow-hidden">
            {coverImage && (
              <Image
                src={coverImage.imageUrl}
                alt={book.title}
                width={400}
                height={600}
                className="w-full h-full object-cover transition-transform hover:scale-105"
                data-ai-hint={coverImage.imageHint}
              />
            )}
          </div>
        </CardContent>
        <CardFooter className="p-4 flex-col items-start">
            <Badge variant={book.isAvailable ? 'secondary' : 'outline'} className="mb-2">
                {book.isAvailable ? 'Available' : 'Issued'}
            </Badge>
            <h3 className="font-headline font-semibold truncate w-full">{book.title}</h3>
            <p className="text-sm text-muted-foreground">{book.author}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}

export default function BooksPage() {
    const [searchTerm, setSearchTerm] = useState('');
    
    const filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold font-headline">Browse Books</h1>
      <p className="text-muted-foreground mb-6">
        Search for books by title or author.
      </p>

      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input 
            type="search" 
            placeholder="Search for titles, authors..." 
            className="w-full max-w-lg pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}
