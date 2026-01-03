'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Student } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useEffect, useState } from 'react';

export default function AdminStudentsPage() {
  const [allStudents, setAllStudents] = useState<Student[]>([]);

  useEffect(() => {
    const storedStudents: Student[] = JSON.parse(localStorage.getItem('students') || '[]');
    setAllStudents(storedStudents);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold font-headline">
        Student Management
      </h1>
      <div className="rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Roll Number</TableHead>
              <TableHead>Email</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allStudents.map((student) => {
               const studentAvatar = PlaceHolderImages.find(p => p.id === student.avatar);
               return (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        {studentAvatar && <AvatarImage src={studentAvatar.imageUrl} alt={student.name} data-ai-hint={studentAvatar.imageHint} />}
                        <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{student.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {student.rollNumber}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{student.email}</TableCell>
                </TableRow>
               );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
