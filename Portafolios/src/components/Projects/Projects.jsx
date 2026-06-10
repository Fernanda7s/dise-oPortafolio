import React from 'react';
import './Projects.css';

const projects = [
  {
    title: 'E-Commerce App',
    description: 'Plataforma de comercio electrónico completa con carrito de compras, autenticación y panel de administración.',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Task Manager',
    description: 'Aplicación de gestión de tareas con drag & drop, filtros y colaboración en tiempo real.',
    tags: ['React', 'Firebase', 'Tailwind'],
  },
  {
    title: 'Weather Dashboard',
    description: 'Dashboard climático interactivo con visualización de datos, pronósticos y mapas meteorológicos.',
    tags: ['JavaScript', 'API REST', 'Chart.js'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="section-label">Proyectos</div>
        <h2 className="section-title">Mis trabajos recientes</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.title} className="project-card">
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
