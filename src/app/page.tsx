'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Building2, User } from 'lucide-react';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { students as initialStudents } from '@/lib/data';
import type { Student } from '@/lib/definitions';

function StudentSignUpForm({
  onLoginClick,
}: {
  onLoginClick: () => void;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    
    const allStudents: Student[] = JSON.parse(localStorage.getItem('students') || '[]');

    if (allStudents.some(s => s.email === email)) {
        toast({
            variant: 'destructive',
            title: 'Account Already Exists',
            description: 'A student with this email already exists. Please log in.',
        });
        return;
    }
    
    const newStudent: Student = {
        id: `S${Date.now()}`,
        name,
        rollNumber,
        email,
        avatar: `user-avatar-${(allStudents.length % 3) + 1}`, // Cycle through avatars
        branch: 'Computer Science', // Default branch for new signups
    };
    
    const updatedStudents = [...allStudents, newStudent];
    localStorage.setItem('students', JSON.stringify(updatedStudents));
    localStorage.setItem('loggedInStudentId', newStudent.id);

    toast({
      title: 'Sign Up Successful',
      description: 'Redirecting to your dashboard...',
    });
    router.push('/dashboard');
  };

  return (
    <Card className="border-0 shadow-none">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          Create Student Account
        </CardTitle>
        <CardDescription>
          Enter your details to get started.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="signup-name">Full Name</Label>
            <Input
              id="signup-name"
              type="text"
              placeholder="John Doe"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-roll">Roll Number</Label>
            <Input
              id="signup-roll"
              type="text"
              placeholder="CS101"
              required
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-email">Email</Label>
            <Input
              id="signup-email"
              type="email"
              placeholder="student@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-password">Password</Label>
            <Input
              id="signup-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full">
            Sign Up
          </Button>
          <Button variant="link" className="w-full" onClick={onLoginClick}>
            Already have an account? Login
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [isSigningUp, setIsSigningUp] = useState(false);
  const heroImage = PlaceHolderImages.find(p => p.id === 'library-hero');

  useEffect(() => {
    // On first load, check if students are in localStorage. If not, add the initial ones.
    const storedStudents = localStorage.getItem('students');
    if (!storedStudents) {
      localStorage.setItem('students', JSON.stringify(initialStudents));
    }
  }, []);

  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const allStudents: Student[] = JSON.parse(localStorage.getItem('students') || '[]');
    const student = allStudents.find(s => s.email === studentEmail);

    if (student) {
      // In a real app, you'd validate credentials here.
      // For this prototype, we'll just find the student by email.
      localStorage.setItem('loggedInStudentId', student.id);
      toast({
        title: 'Login Successful',
        description: `Welcome ${student.name}! Redirecting to your dashboard...`,
      });
      router.push('/dashboard');
    } else {
        toast({
            variant: 'destructive',
            title: 'Login Failed',
            description: 'No student found with that email. Please sign up.',
        });
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminEmail === 'abhishek1122@gmail.com' && adminPassword === 'abhishek') {
      toast({
        title: 'Admin Login Successful',
        description: 'Redirecting to the admin panel...',
      });
      router.push('/admin');
    } else {
      toast({
        variant: 'destructive',
        title: 'Invalid Credentials',
        description: 'Please check your email and password.',
      });
    }
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:grid-cols-5">
      <div className="relative hidden bg-muted lg:block xl:col-span-3">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt="A beautiful library"
            fill
            className="object-cover opacity-80"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="relative z-10 flex h-full flex-col justify-between bg-gradient-to-t from-black/80 via-black/30 to-transparent p-10">
          <Logo className="text-white" />
          <div className="text-white max-w-xl animate-slide-in-from-left">
            <h2 className="text-5xl font-bold font-headline leading-tight animate-hero-glow">
              Unlock Worlds of Knowledge.
            </h2>
            <p className="mt-4 text-lg max-w-prose opacity-80 animate-fade-in animate-delay-200">
              Your gateway to countless books, easy management, and a seamless library experience.
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 xl:col-span-2">
        <main className="w-full max-w-md space-y-6">
           <div className="lg:hidden mb-8 animate-fade-in">
             <Logo isCentered />
           </div>
          <div className="animate-fade-in animate-delay-300">
            <Tabs defaultValue="student" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="student">
                  <User className="mr-2" />
                  Student
                </TabsTrigger>
                <TabsTrigger value="admin">
                  <Building2 className="mr-2" />
                  Admin
                </TabsTrigger>
              </TabsList>
              <TabsContent value="student">
                {isSigningUp ? (
                  <StudentSignUpForm onLoginClick={() => setIsSigningUp(false)} />
                ) : (
                  <Card className="border-0 shadow-none">
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl">
                        Student Portal
                      </CardTitle>
                      <CardDescription>
                        Access your issued books and manage your account.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleStudentLogin} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="student-email">Email</Label>
                          <Input
                            id="student-email"
                            type="email"
                            placeholder="student@example.com"
                            required
                            value={studentEmail}
                            onChange={(e) => setStudentEmail(e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="student-password">Password</Label>
                          <Input
                            id="student-password"
                            type="password"
                            required
                            value={studentPassword}
                            onChange={(e) => setStudentPassword(e.target.value)}
                          />
                        </div>
                        <Button type="submit" className="w-full">
                          Login
                        </Button>
                        <Button
                          variant="link"
                          className="w-full"
                          onClick={() => setIsSigningUp(true)}
                        >
                          Don&apos;t have an account? Sign Up
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
              <TabsContent value="admin">
                <Card className="border-0 shadow-none">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">
                      Librarian Portal
                    </CardTitle>
                    <CardDescription>
                      Manage books, students, and requests.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleAdminLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="admin-email">Email</Label>
                        <Input
                          id="admin-email"
                          type="email"
                          placeholder="admin@library.com"
                          required
                          value={adminEmail}
                          onChange={(e) => setAdminEmail(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="admin-password">Password</Label>
                        <Input
                          id="admin-password"
                          type="password"
                          required
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                        />
                      </div>
                      <Button type="submit" className="w-full">
                        Login as Admin
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
           <footer className="text-center text-sm text-muted-foreground animate-fade-in animate-delay-500">
            © {new Date().getFullYear()} Student Library. All Rights Reserved.
          </footer>
        </main>
      </div>
    </div>
  );
}
