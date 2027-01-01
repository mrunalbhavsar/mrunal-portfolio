/**
 * Centralized portfolio content for Mrunal Bhavsar.
 * Replace empty URL strings whenever you are ready to link live projects or social profiles.
 */

export const siteMeta = {
  brandName: 'Mrunal Bhavsar',
  wordmark: 'Mrunal.',
  copyrightYear: new Date().getFullYear(),
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const heroData = {
  greeting: "Hey, I'm",
  name: 'Mrunal Bhavsar.',
  tagline: 'Creative mind. Digital experiences.',
  introductionLines: [
    "I'm a frontend developer & designer passionate about crafting clean, interactive web experiences.",
    'I love transforming ideas into modern, engaging, and user-friendly digital experiences.',
  ],
  primaryCta: {
    label: 'View My Work',
    href: '/projects',
  },
  secondaryCta: {
    label: 'Contact Me',
    href: '#contact',
  },
};

export const aboutData = {
  eyebrow: 'About',
  headingTop: '2 years of creating',
  headingBottom: 'digital vibes',
  subheading: 'Who is Mrunal?',
  paragraphs: [
    "Hey! I'm Mrunal Bhavsar, a frontend developer and UI designer with a creative mindset and a strong interest in building modern web experiences.",
    'I enjoy exploring new ideas, experimenting with designs, and creating beautiful, user-friendly websites. I love being creative, learning new things, and turning simple ideas into meaningful digital experiences.',
    'For me, creativity is not just about how things look, but also about how they work and make people feel.',
  ],
  interests: [
    'FRONTEND DEVELOPMENT',
    'UI DESIGN & CREATIVITY',
    'CREATIVE THINKING',
    'RESPONSIVE WEB DESIGN',
    'PROBLEM SOLVING',
  ],
};

export const educationData = {
  eyebrow: 'Education',
  heading: 'My Education',
  items: [
    {
      id: 'school',
      index: 'Education 01',
      stage: 'Schooling',
      institution: 'Swami Vivekanand English Medium School',
      qualification: '10th Grade',
      accent: 'lavender',
      highlights: [{ label: 'Percentage', value: '82.20%' }],
    },
    {
      id: 'junior-college',
      index: 'Education 02',
      stage: 'Junior College',
      institution: 'RDMP High School',
      qualification: '12th Grade',
      accent: 'sky',
      highlights: [{ label: 'Percentage', value: '79.00%' }],
    },
    {
      id: 'bca',
      index: 'Education 03',
      stage: "Bachelor's Degree",
      institution: 'IMRD College, Shirpur',
      qualification: 'Bachelor of Computer Applications (BCA)',
      accent: 'pink',
      highlights: [{ label: 'First Year', value: '9.82 CGPA' }],
    },
    {
      id: 'infosys-internship',
      index: 'Experience 04',
      stage: 'Internship',
      institution: 'Infosys',
      title: 'Infosys Internship',
      qualification: 'Frontend Development and UI/UX',
      accent: 'mint',
      isInternship: true,
      certificateUrl: '/certificates/infosys-certificate.pdf',
      certificateImageUrl: '/certificates/infosys-certificate.webp',
      certificateWidth: 1920,
      certificateHeight: 1357,
      certificateFileName: 'Infosys-Internship-Certificate.pdf',
      highlights: [],
    },
  ],
};

export const skillsData = {
  eyebrow: 'Capabilities',
  heading: 'My Skills',
  items: [
    {
      id: 'frontend',
      icon: 'code',
      accent: 'lavender',
      title: 'Frontend Development',
      description: 'Building attractive and responsive website interfaces.',
    },
    {
      id: 'ui-design',
      icon: 'palette',
      accent: 'pink',
      title: 'UI Design & Creativity',
      description: 'Creating clean, modern, and visually appealing designs.',
    },
    {
      id: 'creative-thinking',
      icon: 'spark',
      accent: 'peach',
      title: 'Creative Thinking',
      description: 'Turning ideas into unique and meaningful experiences.',
    },
    {
      id: 'responsive-design',
      icon: 'devices',
      accent: 'sky',
      title: 'Responsive Web Design',
      description: 'Designing websites for mobile, tablet, and desktop screens.',
    },
    {
      id: 'problem-solving',
      icon: 'puzzle',
      accent: 'mint',
      title: 'Problem Solving',
      description: 'Finding smart and practical solutions to challenges.',
    },
  ],
};

export const projectsData = {
  eyebrow: 'Selected Projects',
  heading: 'My Work',
  items: [
    {
      id: 'resume-website',
      index: 'Project 01',
      title: 'Resume Website',
      category: 'Web Design & Frontend Development',
      accent: 'lavender',
      description:
        'A modern and professional resume website designed to showcase personal information, skills, education, and professional details in an attractive way.',
      liveDemoUrl: 'https://resumzy.vercel.app',
      viewProjectUrl: '',
    },
    {
      id: 'answer-ai',
      index: 'Project 02',
      title: 'Answer.ai – Study App',
      category: 'Educational Technology',
      accent: 'sky',
      description:
        'An AI-powered study application designed to help students learn, explore questions, and make studying easier through a digital experience.',
      liveDemoUrl: '',
      viewProjectUrl: '',
    },
    {
      id: '3d-website',
      index: 'Project 03',
      title: '3D Website',
      category: 'Creative Web Development',
      accent: 'pink',
      description:
        'An interactive 3D website focused on creative visuals, engaging interactions, and an immersive browsing experience.',
      liveDemoUrl: 'https://chicken-dum-biryani-3d.vercel.app',
      viewProjectUrl: '',
    },
    {
      id: 'kanchipuram-saree-heritage',
      index: 'Project 04',
      title: 'Kanchipuram Saree Heritage',
      category: 'Creative Web Development',
      accent: 'peach',
      description:
        'An interactive heritage storytelling website celebrating Kanchipuram silk sarees, featuring a 3D welcome doorway animation, silk-making journey, circular collection gallery, and legacy showcase.',
      liveDemoUrl: 'https://kanchipuram-saree-heritage.vercel.app',
      viewProjectUrl: '',
    },
  ],
};

export const contactData = {
  eyebrow: 'Contact',
  heading: "Let's Connect!",
  description:
    "Have a project in mind or just want to say hello? Feel free to reach out. I'd love to connect with you!",
  email: 'mrunalbhavsar555@gmail.com',
  socialLinks: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/mrunalbhavsar' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/mrunal-bhavsar-b1b178399' },
  ],
};

export const footerData = {
  closing: 'Designed with curiosity, creativity, and a love for clean interfaces.',
};
