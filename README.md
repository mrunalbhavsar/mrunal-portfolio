# Personal Portfolio — Initial Structure

This is the foundational structure for a responsive personal portfolio website built with React and Vite, using zero extra UI dependencies and neutral placeholder styling ready for the visual design phase.

## Sections (in order)

1. **Loading Screen** (`src/components/LoadingScreen.jsx`)
2. **Navigation Bar** (`src/components/Navbar.jsx`) — Home, About, Skills, Work, Contact
3. **Hero Section** (`src/components/Hero.jsx`)
4. **About Me** (`src/components/About.jsx`)
5. **Skills** (`src/components/Skills.jsx`)
6. **My Work / Projects** (`src/components/Projects.jsx`)
7. **Contact Me** (`src/components/Contact.jsx`)
8. **Footer** (`src/components/Footer.jsx`)

## Customize Content

Edit `src/data/portfolioData.js` to replace all placeholder text, social links, skills, and project cards. To add more projects, duplicate an object inside `projectsData.items`.

## Customize Theme / Visual Identity

Foundational CSS custom properties are defined in `src/styles/variables.css`.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
