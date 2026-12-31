import { memo, useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { siteData } from '../data/site-data';
import HalftoneWordmarkFooter from './ui/HalftoneWordmarkFooter';

const FOOTER_PALETTE = {
  background: '#e9edf5',
  ink: '#1b2234',
  warm: '#5f46e0',
};

function Footer() {
  const curtainRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: curtainRef,
    offset: ['start end', 'end end'],
  });

  // Rising curtain sheet glides smoothly up over the section above it
  const curtainY = useTransform(scrollYProgress, [0, 1], [36, 0]);

  const columns = useMemo(() => {
    const github = siteData.socials.find((s) => s.id === 'github')?.url;
    const linkedin = siteData.socials.find((s) => s.id === 'linkedin')?.url;

    return [
      {
        title: 'Work',
        links: [
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: 'Lab', to: '/lab' },
          { label: 'Playground', to: '/playground' },
        ],
      },
      {
        title: 'Explore',
        links: [
          { label: 'Journal', to: '/journal' },
          { label: 'Now', to: '/now' },
          { label: 'Uses', to: '/uses' },
          { label: 'Achievements', to: '/achievements' },
        ],
      },
      {
        title: 'Connect',
        className: 'hwf-col--contact',
        links: [
          {
            label: siteData.contact.email,
            href: `mailto:${siteData.contact.email}`,
            className: 'hwf-email',
          },
          ...(github ? [{ label: 'GitHub', href: github, external: true }] : []),
          ...(linkedin ? [{ label: 'LinkedIn', href: linkedin, external: true }] : []),
          { label: 'Contact', to: '/#contact' },
        ],
      },
    ];
  }, []);

  return (
    <div ref={curtainRef} className="footer-parallax-curtain">
      <motion.div
        className="footer-parallax-sheet"
        style={
          reduceMotion
            ? undefined
            : {
                y: curtainY,
                willChange: 'transform',
              }
        }
      >
        <HalftoneWordmarkFooter
          wordmark="mrunal"
          label={siteData.meta.brandName}
          meta={`©${siteData.meta.copyrightYear} · ${siteData.owner.location}`}
          description={siteData.meta.closingLine}
          columns={columns}
          preset="paper"
          palette={FOOTER_PALETTE}
          dotGap={6}
          radius={90}
          crop={0.18}
          grain={0.32}
          fontWeight={800}
          height="clamp(440px, 42vw, 540px)"
        />
      </motion.div>
    </div>
  );
}

export default memo(Footer);
