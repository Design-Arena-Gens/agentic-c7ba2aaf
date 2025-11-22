import React from 'react';
import { ROUTES } from '@/lib/constants';

export function Navigation() {
  return (
    <nav style={{
      backgroundColor: '#1f2937',
      color: 'white',
      padding: '16px 24px',
      marginBottom: '24px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Complex App Demo</h1>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href={ROUTES.HOME} style={{ color: 'white', textDecoration: 'none' }}>Home</a>
          <a href={ROUTES.DASHBOARD} style={{ color: 'white', textDecoration: 'none' }}>Dashboard</a>
          <a href={ROUTES.PROJECTS} style={{ color: 'white', textDecoration: 'none' }}>Projects</a>
          <a href={ROUTES.TASKS} style={{ color: 'white', textDecoration: 'none' }}>Tasks</a>
        </div>
      </div>
    </nav>
  );
}
