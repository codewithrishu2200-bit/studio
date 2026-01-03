'use client';

import { students } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mail, Phone, User } from 'lucide-react';

export default function ProfilePage() {
  // Assuming a logged-in student with id 'S001' for demonstration.
  // In a real app, you would get the logged-in user's ID.
  const student = students.find((s) => s.id === 'S001');
  const studentAvatar = PlaceHolderImages.find(p => p.id === student?.avatar);

  if (!student) {
    return <div>Student not found.</div>;
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold font-headline">My Profile</h1>
      <Card className="max-w-2xl">
        <CardHeader className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
                {studentAvatar && <AvatarImage src={studentAvatar.imageUrl} alt={student.name} data-ai-hint={studentAvatar.imageHint} />}
                <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-2xl font-headline">{student.name}</CardTitle>
            <CardDescription>{student.rollNumber}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-muted-foreground" />
                    <span className="text-foreground">{student.name}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <span className="text-foreground">{student.email}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-muted-foreground" />
                    <span className="text-muted-foreground italic">(Contact number not available)</span>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}