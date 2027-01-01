import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteData } from '../data/site-data';
import { applyRouteSeo } from '../utils/seo';
import './PageShell.css';

export default function PageShell({
  title,
  description,
  breadcrumbs = [],
  heading,
  subtitle,
  robots,
  jsonLd,
  children,
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteData.meta.brandName}`
      : siteData.meta.title;
    applyRouteSeo({
      title: fullTitle,
      description: description || siteData.meta.description,
      path: pathname,
      robots,
      breadcrumbs,
      jsonLd,
    });
  }, [title, description, pathname, robots, breadcrumbs, jsonLd]);

  return (
    <section className="page-shell" aria-labelledby="page-shell-heading">
      <div className="container">
        {breadcrumbs.length > 0 && (
          <nav className="page-breadcrumbs" aria-label="Breadcrumb">
            <ol className="page-breadcrumbs-list">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.label}-${index}`} className="page-breadcrumbs-item">
                    {isLast || !crumb.to ? (
                      <span aria-current="page" className="page-breadcrumbs-current">
                        {crumb.label}
                      </span>
                    ) : (
                      <>
                        <Link to={crumb.to} className="page-breadcrumbs-link">
                          {crumb.label}
                        </Link>
                        <span className="page-breadcrumbs-sep" aria-hidden="true">/</span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <header className="page-shell-header">
          <h1 id="page-shell-heading" className="page-shell-title">
            {heading || title}
          </h1>
          {subtitle && <p className="page-shell-subtitle">{subtitle}</p>}
        </header>

        {children && <div className="page-shell-body">{children}</div>}
      </div>
    </section>
  );
}
