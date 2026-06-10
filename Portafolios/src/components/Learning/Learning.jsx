import React from 'react';
import './Learning.css';

const learningItems = [
  {
    title: 'React Avanzado',
    description: 'Hooks personalizados, Context API, patrones avanzados y optimización de rendimiento.',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    title: 'APIs REST',
    description: 'Diseño e implementación de APIs RESTful con Node.js, Express y autenticación JWT.',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    title: 'Bases de Datos',
    description: 'Modelado de datos, consultas complejas y optimización en SQL y NoSQL.',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  },
  {
    title: 'TypeScript',
    description: 'Tipado estático, interfaces, genéricos e integración con React.',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
];

export default function Learning() {
  return (
    <section className="learning-section">
      <div className="learning-container">
        <div className="section-label">Aprendiendo</div>
        <h2 className="section-title">Actualmente estoy aprendiendo</h2>

        <div className="learning-grid">
          {learningItems.map((item) => (
            <div key={item.title} className="learning-card">
              <div className="learning-icon-box">
                <img src={item.icon} alt={item.title} className="learning-icon" />
              </div>
              <h3 className="learning-title">{item.title}</h3>
              <p className="learning-description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}