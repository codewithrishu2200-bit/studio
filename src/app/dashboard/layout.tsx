'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Book, Home, LogOut, Search } from 'lucide-react';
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
  { href: '/dashboard', icon: <Home />, label: 'Dashboard' },
  { href: '/dashboard/books', icon: <Search />, label: 'Browse Books' },
];

function StudentSidebar() {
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

export default function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout sidebar={<StudentSidebar />}>{children}</AppLayout>;
}
