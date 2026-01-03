'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Book,
  HandPlatter,
  Home,
  LogOut,
  Users,
  BookCopy,
} from 'lucide-react';
import Logo from '@/components/Logo';
import { AppLayout } from '@/components/layout/AppLayout';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/admin', icon: <Home />, label: 'Dashboard' },
  { href: '/admin/books', icon: <Book />, label: 'Books' },
  { href: '/admin/students', icon: <Users />, label: 'Students' },
  { href: '/admin/issued', icon: <BookCopy />, label: 'Issued Records' },
];

function AdminSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <SidebarMenu>
           <SidebarMenuItem>
             <Link href="/">
                <SidebarMenuButton tooltip={{children: 'Logout'}}>
                  <LogOut />
                  <span>Logout</span>
                </SidebarMenuButton>
             </Link>
           </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout sidebar={<AdminSidebar />}>{children}</AppLayout>;
}
