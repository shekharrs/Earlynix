import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-mist">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};
