import React from 'react';
import { Project } from '@/types';
import { Card, CardHeader, CardContent } from './Card';
import { formatDate } from '@/utils/formatters';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card>
      <CardHeader>{project.name}</CardHeader>
      <CardContent>
        <p style={{ color: '#6b7280', marginBottom: '12px' }}>{project.description}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
          <span style={{ color: '#9ca3af' }}>Created: {formatDate(project.createdAt)}</span>
          <span style={{ color: '#3b82f6', fontWeight: 500 }}>
            {project.tasks.length} tasks
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
