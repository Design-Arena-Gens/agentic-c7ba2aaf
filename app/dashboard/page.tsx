'use client';

import React from 'react';
import { Layout } from '@/components/Layout';
import { TaskCard } from '@/components/TaskCard';
import { ProjectCard } from '@/components/ProjectCard';
import { dataService } from '@/lib/data-service';
import { useAsync } from '@/hooks/useAsync';

export default function Dashboard() {
  const { data: projects, loading: projectsLoading } = useAsync(() => dataService.getProjects());
  const { data: tasks, loading: tasksLoading } = useAsync(() => dataService.getTasks());

  return (
    <Layout>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '24px' }}>Dashboard</h1>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px' }}>Recent Tasks</h2>
        {tasksLoading ? (
          <p>Loading tasks...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
            {tasks?.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px' }}>Active Projects</h2>
        {projectsLoading ? (
          <p>Loading projects...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
            {projects?.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
