import React from 'react';
import { Navigation } from './Navigation';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      <Navigation />
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {children}
      </main>
    </div>
  );
}
