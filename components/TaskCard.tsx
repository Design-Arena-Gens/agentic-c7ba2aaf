import React from 'react';
import { Task } from '@/types';
import { Card, CardHeader, CardContent } from './Card';
import { Badge } from './Badge';
import { formatRelativeTime } from '@/utils/formatters';
import { PRIORITY_COLORS } from '@/lib/constants';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const statusVariant = {
    pending: 'default',
    'in-progress': 'warning',
    completed: 'success',
  } as const;

  const priorityVariant = {
    low: 'default',
    medium: 'warning',
    high: 'danger',
  } as const;

  return (
    <Card>
      <CardHeader>{task.title}</CardHeader>
      <CardContent>
        <p style={{ color: '#6b7280', marginBottom: '12px' }}>{task.description}</p>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          <Badge variant={statusVariant[task.status]}>{task.status}</Badge>
          <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
        </div>
        <p style={{ fontSize: '12px', color: '#9ca3af' }}>
          Updated {formatRelativeTime(task.updatedAt)}
        </p>
      </CardContent>
    </Card>
  );
}
