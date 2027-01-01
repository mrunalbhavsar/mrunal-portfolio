/**
 * Single source of truth for Mrunal Bhavsar's portfolio.
 * Extracted strictly from existing site content (no invented data).
 * Empty strings/arrays mark fields awaiting real owner data — see MISSING_DATA.md.
 */

export const siteData = {
  meta: {
    brandName: 'Mrunal Bhavsar',
    wordmark: 'Mrunal.',
    title: 'Mrunal Bhavsar — Portfolio',
    description:
      'Mrunal Bhavsar — Frontend developer and designer focused on clean, creative web experiences.',
    copyrightYear: new Date().getFullYear(),
    closingLine:
      'Designed with curiosity, creativity, and a love for clean interfaces.',
  },

  owner: {
    name: 'Mrunal Bhavsar',
    greeting: "Hey, I'm",
    role: 'Frontend developer & designer',
    rotatingRoles: ['Bhavsar.', 'Developer.', 'Designer.', 'Creator.'],
    tagline: 'Creative mind. Digital experiences.',
    location: 'Shirpur',
    email: 'mrunalbhavsar555@gmail.com',
    avatar: '', // Missing — see MISSING_DATA.md
    resumeUrl: '', // Missing — see MISSING_DATA.md
    bioShort:
      "I'm a frontend developer & designer passionate about crafting clean, interactive web experiences.",
    bioLines: [
      "I'm a frontend developer & designer passionate about crafting clean, interactive web experiences.",
      'I love transforming ideas into modern, engaging, and user-friendly digital experiences.',
    ],
    aboutHeadingTop: '2 years of creating',
    aboutHeadingBottom: 'digital vibes',
    aboutSubheading: 'Who is Mrunal?',
    aboutParagraphs: [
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
  },

  navigation: [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/projects' },
    { label: 'Lab', to: '/lab' },
    { label: 'Journal', to: '/journal' },
    { label: 'Now', to: '/now' },
    { label: 'Uses', to: '/uses' },
    { label: 'Achievements', to: '/achievements' },
    { label: 'Playground', to: '/playground' },
    { label: 'Contact', to: '/#contact' },
  ],

  skills: [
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

  // Technical stack list not explicitly stated in site content yet
  toolsAndTechnologies: [],

  projects: [
    {
      id: 'resume-website',
      index: 'Project 01',
      title: 'Resume Website',
      category: 'Web Design & Frontend Development',
      accent: 'lavender',
      description:
        'A modern and professional resume website designed to showcase personal information, skills, education, and professional details in an attractive way.',
      tech: [],
      image: '',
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
      tech: [],
      image: '',
      liveDemoUrl: '',
      viewProjectUrl: '',
    },
    {
      id: '3d-website',
      index: 'Project 03',
      title: '3D Website',
      category: 'Creative Web Development',
      accent: 'pink',
      experimental: true,
      status: 'Prototype',
      description:
        'An interactive 3D website focused on creative visuals, engaging interactions, and an immersive browsing experience.',
      tech: [],
      image: '',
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
      tech: [],
      image: '',
      liveDemoUrl: 'https://kanchipuram-saree-heritage.vercel.app',
      viewProjectUrl: '',
    },
  ],

  education: [
    {
      id: 'school',
      index: 'Education 01',
      stage: 'Schooling',
      institution: 'Swami Vivekanand English Medium School',
      qualification: '10th Grade',
      accent: 'lavender',
      period: '',
      status: '',
      highlights: [{ label: 'Percentage', value: '82.20%' }],
    },
    {
      id: 'junior-college',
      index: 'Education 02',
      stage: 'Junior College',
      institution: 'RDMP High School',
      qualification: '12th Grade',
      accent: 'sky',
      period: '',
      status: '',
      highlights: [{ label: 'Percentage', value: '79.00%' }],
    },
    {
      id: 'bca',
      index: 'Education 03',
      stage: "Bachelor's Degree",
      institution: 'IMRD College, Shirpur',
      qualification: 'Bachelor of Computer Applications (BCA)',
      accent: 'pink',
      period: '',
      status: '',
      highlights: [{ label: 'First Year', value: '9.82 CGPA' }],
    },
  ],

  experience: [
    {
      id: 'infosys-internship',
      index: 'Experience 04',
      stage: 'Internship',
      organization: 'Infosys',
      title: 'Infosys Internship',
      role: 'Frontend Development and UI/UX',
      accent: 'mint',
      period: '',
      description: '',
      certificateUrl: '/certificates/infosys-certificate.pdf',
      certificateImageUrl: '/certificates/infosys-certificate.webp',
      certificateWidth: 1920,
      certificateHeight: 1357,
      certificateFileName: 'Infosys-Internship-Certificate.pdf',
    },
  ],

  certifications: [
    {
      id: 'infosys-internship-cert',
      title: 'Infosys Internship Certificate',
      issuer: 'Infosys',
      domain: 'Frontend Development and UI/UX',
      date: '',
      fileUrl: '/certificates/infosys-certificate.pdf',
      previewUrl: '/certificates/infosys-certificate.webp',
      fileName: 'Infosys-Internship-Certificate.pdf',
    },
  ],

  // No data currently present on the site — intentionally left empty (see MISSING_DATA.md)
  achievements: [],
  testimonials: [],
  clients: [],

  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/mrunalbhavsar' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mrunal-bhavsar-b1b178399',
    },
  ],

  contact: {
    heading: "Let's Connect!",
    description:
      "Have a project in mind or just want to say hello? Feel free to reach out. I'd love to connect with you!",
    email: 'mrunalbhavsar555@gmail.com',
  },
};

export default siteData;
