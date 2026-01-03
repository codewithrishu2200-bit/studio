import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { books, issuedBooks, students } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { differenceInDays } from 'date-fns';

export default function AdminIssuedPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold font-headline">Issued Records</h1>
      <div className="rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Book Title</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {issuedBooks.map((record) => {
              const book = books.find((b) => b.id === record.bookId);
              const student = students.find((s) => s.id === record.studentId);
              if (!book || !student) return null;

              const daysRemaining = differenceInDays(record.dueDate, new Date());
              let status: 'due' | 'overdue' | 'safe' = 'safe';
              let statusText = `${daysRemaining} days left`;
              if (daysRemaining < 0) {
                status = 'overdue';
                statusText = `Overdue by ${Math.abs(daysRemaining)} days`;
              } else if (daysRemaining <= 3) {
                status = 'due';
                statusText = `Due in ${daysRemaining} days`;
              }


              return (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{book.title}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {student.name}
                  </TableCell>
                  <TableCell>{formatDate(record.issueDate)}</TableCell>
                  <TableCell>{formatDate(record.dueDate)}</TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant={status === 'overdue' ? 'destructive' : 'secondary'}
                      className={
                        status === 'due' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' : 
                        status === 'safe' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : ''
                      }
                    >
                      {statusText}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
