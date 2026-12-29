import { useEffect, useRef, useState } from 'react';
import { projectsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Projects.css';

function ProjectItem({ project, index, isVisible }) {
  const hasLinks = Boolean(project.liveDemoUrl || project.viewProjectUrl);
  const side = index % 2 === 1 ? 'right' : 'left';

  return (
    <article
      className={`project-ghost project-ghost--${side} project-ghost--${project.accent}${isVisible ? ' is-materialized' : ''}`}
      style={{ '--ghost-delay': `${index * 480}ms` }}
    >
      <div className="project-ghost-meta">
        <span className="project-ghost-index">{project.index}</span>
        <span className="project-ghost-dot" aria-hidden="true">·</span>
        <span className="project-ghost-category">{project.category}</span>
      </div>

      <h3 className="project-ghost-title">{project.title}</h3>
      <p className="project-ghost-description">{project.description}</p>

      {hasLinks && (
        <div className="project-ghost-links">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              className="btn btn-primary project-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a>
          )}
          {project.viewProjectUrl && (
            <a
              href={project.viewProjectUrl}
              className="btn btn-secondary project-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const [headerRef, headerVisible] = useReveal();
  const listRef = useRef(null);
  const [listVisible, setListVisible] = useState(false);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setListVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setListVisible(true);
        } else {
          // Reset only once the entire list has left the viewport
          setListVisible(false);
        }
      },
      { threshold: 0, rootMargin: '0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" className="section projects-section" aria-labelledby="work-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header projects-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-eyebrow">{projectsData.eyebrow}</span>
          <h2 id="work-heading" className="section-title">
            {projectsData.heading}
          </h2>
        </div>

        <div ref={listRef} className="projects-diagonal">
          {projectsData.items.map((project, index) => (
            <ProjectItem
              key={project.id}
              project={project}
              index={index}
              isVisible={listVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
