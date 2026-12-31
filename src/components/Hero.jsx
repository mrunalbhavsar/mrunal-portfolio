import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { heroData } from '../data/portfolioData';
import RotatingText from './RotatingText';
import Magnet from './Magnet';
import VenomButton from './VenomButton';
import './Hero.css';

const wordVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: i * 0.065,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Hero() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 76]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);

  return (
    <section ref={sectionRef} id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container grid-12 hero-grid">
        <motion.div
          className="hero-content"
          style={
            reduceMotion
              ? undefined
              : {
                  y: contentY,
                  scale: contentScale,
                  opacity: contentOpacity,
                  transformOrigin: 'left center',
                }
          }
        >
          <h1 id="hero-heading" className="hero-name">
            <motion.span
              className="hero-name-line"
              custom={0}
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              variants={wordVariants}
            >
              {heroData.greeting}
            </motion.span>
            <motion.span
              className="hero-name-line hero-name-rotate-row"
              custom={1}
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              variants={wordVariants}
            >
              <span>Mrunal</span>
              <RotatingText
                texts={['Bhavsar.', 'Developer.', 'Designer.', 'Creator.']}
                effect="slide"
                direction="up"
                staggerFrom="last"
                staggerDuration={0.025}
                rotationInterval={2400}
                mainClassName="hero-rotating-text"
                splitLevelClassName="hero-rotating-mask"
              />
            </motion.span>
          </h1>

          <motion.p
            className="hero-subtext"
            custom={2}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
            variants={wordVariants}
          >
            {heroData.introductionLines[0]}
          </motion.p>

          <motion.div
            className="hero-actions"
            custom={3}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
            variants={wordVariants}
          >
            <Magnet padding={48} magnetStrength={4} maxOffset={9} scale={1.02}>
              <VenomButton
                as={Link}
                to={heroData.primaryCta.href}
                color="#1b2234"
                sheenColor="rgba(138, 120, 240, 0.58)"
                className="btn btn-primary hero-primary-cta"
              >
                <span>{heroData.primaryCta.label}</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </VenomButton>
            </Magnet>

            <a href={heroData.secondaryCta.href} className="hero-secondary-link">
              {heroData.secondaryCta.label}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
