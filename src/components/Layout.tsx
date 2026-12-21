'use client';

import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import ThemeToggle from './ThemeToggle';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-navy-900 transition-colors duration-300">
      <ThemeToggle />
      <Sidebar />
      <main className="w-full lg:w-2/3">
        {children}
      </main>
    </div>
  );
}
