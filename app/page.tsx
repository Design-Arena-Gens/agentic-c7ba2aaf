'use client';

import React from 'react';
import { Layout } from '@/components/Layout';
import { Card, CardHeader, CardContent } from '@/components/Card';
import { Button } from '@/components/Button';
import { dataService } from '@/lib/data-service';
import { useAsync } from '@/hooks/useAsync';

export default function Home() {
  const { data: projects, loading: projectsLoading } = useAsync(() => dataService.getProjects());
  const { data: tasks, loading: tasksLoading } = useAsync(() => dataService.getTasks());

  return (
    <Layout>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '16px' }}>
          Welcome to Complex App Demo
        </h1>
        <p style={{ fontSize: '18px', color: '#6b7280', marginBottom: '24px' }}>
          This application demonstrates best practices for building complex, modular applications
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <Card>
          <CardHeader>Modular Architecture</CardHeader>
          <CardContent>
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>
              Code is organized into reusable modules: components, hooks, utilities, types, and services
            </p>
            <ul style={{ color: '#6b7280', paddingLeft: '20px' }}>
              <li>Separation of concerns</li>
              <li>Reusable components</li>
              <li>Type safety with TypeScript</li>
              <li>Custom hooks for logic</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>Path Aliases</CardHeader>
          <CardContent>
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>
              Clean imports using TypeScript path aliases (@/ prefix)
            </p>
            <code style={{
              backgroundColor: '#f3f4f6',
              padding: '8px',
              borderRadius: '4px',
              display: 'block',
              fontSize: '12px',
              marginTop: '8px'
            }}>
              import &#123; Card &#125; from '@/components/Card'
            </code>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>Design Patterns</CardHeader>
          <CardContent>
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>
              Industry-standard patterns for scalable applications
            </p>
            <ul style={{ color: '#6b7280', paddingLeft: '20px' }}>
              <li>Singleton for services</li>
              <li>Component composition</li>
              <li>Custom React hooks</li>
              <li>Type-safe utilities</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <Card>
          <CardHeader>Quick Stats</CardHeader>
          <CardContent>
            {projectsLoading || tasksLoading ? (
              <p>Loading...</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#6b7280' }}>Total Projects:</span>
                  <span style={{ fontWeight: 'bold', color: '#3b82f6' }}>{projects?.length || 0}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#6b7280' }}>Total Tasks:</span>
                  <span style={{ fontWeight: 'bold', color: '#3b82f6' }}>{tasks?.length || 0}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#6b7280' }}>Completed:</span>
                  <span style={{ fontWeight: 'bold', color: '#10b981' }}>
                    {tasks?.filter(t => t.status === 'completed').length || 0}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>Code Organization</CardHeader>
          <CardContent>
            <ul style={{ color: '#6b7280', paddingLeft: '20px' }}>
              <li><strong>/components</strong> - Reusable UI components</li>
              <li><strong>/lib</strong> - Business logic & services</li>
              <li><strong>/hooks</strong> - Custom React hooks</li>
              <li><strong>/types</strong> - TypeScript type definitions</li>
              <li><strong>/utils</strong> - Helper functions</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div style={{ marginTop: '32px', textAlign: 'center' }}>
        <Button variant="primary" size="lg" onClick={() => window.location.href = '/dashboard'}>
          View Dashboard
        </Button>
      </div>
    </Layout>
  );
}
