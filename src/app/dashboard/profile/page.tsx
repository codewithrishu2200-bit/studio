'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mail, User, BadgeInfo } from 'lucide-react';
import type { Student } from '@/lib/definitions';

export default function ProfilePage() {
  const [student, setStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loggedInStudentId = localStorage.getItem('loggedInStudentId');
    const allStudents: Student[] = JSON.parse(localStorage.getItem('students') || '[]');

    if (loggedInStudentId) {
      const foundStudent = allStudents.find((s) => s.id === loggedInStudentId) || null;
      setStudent(foundStudent);
    }
    setIsLoading(false);
  }, []);

  const studentAvatar = PlaceHolderImages.find(p => p.id === student?.avatar);

  if (isLoading) {
    return <div>Loading profile...</div>;
  }
  
  if (!student) {
    return <div>Could not find student profile. Please try logging in again.</div>;
  }


  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold font-headline">My Profile</h1>
      <Card className="max-w-2xl">
        <CardHeader className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
                {studentAvatar && <AvatarImage src={studentAvatar.imageUrl} alt={student.name} data-ai-hint={studentAvatar.imageHint} />}
                <AvatarFallback>{student.name.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-2xl font-headline">{student.name.toUpperCase()}</CardTitle>
            <CardDescription>{student.rollNumber}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-muted-foreground" />
                    <span className="text-foreground">{student.name.toUpperCase()}</span>
                </div>
                <div className="flex items-center gap-3">
                    <BadgeInfo className="w-5 h-5 text-muted-foreground" />
                    <span className="text-foreground">{student.rollNumber}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <span className="text-foreground">{student.email}</span>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
