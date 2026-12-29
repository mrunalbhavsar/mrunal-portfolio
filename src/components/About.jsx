import { aboutData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import DecryptedText from './DecryptedText';
import './About.css';

export default function About() {
  const [headerRef, headerVisible] = useReveal();
  const [leftRef, leftVisible] = useReveal();
  const [rightRef, rightVisible] = useReveal();

  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header about-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-eyebrow">{aboutData.eyebrow}</span>
          <h2 id="about-heading" className="section-title about-headline">
            <span className="about-headline-top">
              <DecryptedText
                text={aboutData.headingTop}
                animateOn="inViewHover"
                effect="scramble"
                sequential
                revealDirection="start"
                speed={45}
                scrambleColor="#8b6fe6"
              />
            </span>
            <span className="about-headline-bottom">
              <DecryptedText
                text={aboutData.headingBottom}
                animateOn="inViewHover"
                effect="scramble"
                sequential
                revealDirection="start"
                speed={50}
                scrambleColor="#8b6fe6"
              />
            </span>
          </h2>
        </div>

        <div className="about-grid">
          <div
            ref={leftRef}
            className={`about-left reveal${leftVisible ? ' is-visible' : ''}`}
          >
            <h3 className="about-subheading">{aboutData.subheading}</h3>
            <div className="about-paragraphs">
              {aboutData.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === aboutData.paragraphs.length - 1
                      ? 'about-paragraph about-paragraph-closing'
                      : 'about-paragraph'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div
            ref={rightRef}
            className={`about-right reveal${rightVisible ? ' is-visible' : ''}`}
            style={{ '--reveal-delay': '45ms' }}
          >
            <ul className="about-interests" aria-label="Areas of interest">
              {aboutData.interests.map((item, index) => (
                <li
                  key={item}
                  className="about-interest-row"
                  style={{ '--reveal-delay': `${index * 40}ms` }}
                >
                  <span className="about-interest-label">{item}</span>
                  <span className="about-interest-dot" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
