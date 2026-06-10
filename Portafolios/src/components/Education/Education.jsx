import React from 'react';
import './Education.css';

const educationData = [
  {
    year: '2024 - Presente',
    title: 'Desarrollo de Software',
    institution: 'Universidad Tecnológica',
    description: 'Formación integral en ingeniería de software, arquitecturas modernas y metodologías ágiles.',
    highlights: ['Arquitectura de Software', 'Bases de Datos Avanzadas', 'Ingeniería de Requisitos'],
  },
  {
    year: '2023 - 2024',
    title: 'Técnico en Programación',
    institution: 'Instituto Tecnológico',
    description: 'Fundamentos de programación, estructuras de datos y desarrollo web.',
    highlights: ['Programación Orientada a Objetos', 'Estructuras de Datos', 'Desarrollo Web'],
  },
  {
    year: '2022 - 2023',
    title: 'Introducción a la Programación',
    institution: 'Platzi / Coursera',
    description: 'Cursos intensivos de lógica de programación y fundamentos de desarrollo.',
    highlights: ['Lógica de Programación', 'Algoritmos Básicos', 'Introducción a la Web'],
  },
];

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="education-container">
        <div className="section-label">Formación</div>
        <h2 className="section-title">Mi educación</h2>

        <div className="education-grid">
          {educationData.map((item, i) => (
            <div key={i} className="education-card">
              <span className="education-year">{item.year}</span>
              <h3 className="education-title">{item.title}</h3>
              <span className="education-institution">{item.institution}</span>
              <p className="education-description">{item.description}</p>
              <div className="education-highlights">
                {item.highlights.map((h) => (
                  <span key={h} className="highlight-tag">{h}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
