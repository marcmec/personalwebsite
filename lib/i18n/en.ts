import type { Dictionary } from './types'

export const en: Dictionary = {
  meta: {
    title: 'Marcos Vinícius Bento, software engineer and professor',
    description:
      'Fullstack software engineer, creator of Nosso Chef and Divisus, frontend technical lead and university professor based in Maceió, Brazil.',
  },
  skipToContent: 'Skip to content',
  nav: {
    label: 'Sections',
    products: 'Products',
    experience: 'Experience',
    quests: 'Quest log',
    skills: 'Skills',
  },
  otherLanguage: { short: 'PT', label: 'Ver este site em português' },
  hero: {
    modeLabel: 'Choose a mode',
    modes: {
      dev: {
        label: 'Dev',
        headline: 'I build web and mobile products, from idea to deploy.',
        text: "I've been a software engineer for over 6 years, focused on TypeScript, React and Next.js. I lead frontend at Impulsa Educacional and created Nosso Chef and Divisus.",
        sceneLabel: '3D model of a sci-fi computer',
      },
      professor: {
        label: 'Professor',
        headline: 'I teach the people who will build the next software.',
        text: "I have taught at UNIMA/AFYA since 2024, covering software engineering, artificial intelligence and data structures. I'm also a PhD student in Computer Science at UFPE.",
        sceneLabel: '3D model of a classroom',
      },
    },
    sceneError: 'The 3D scene could not be loaded in this browser.',
    sceneHint: 'Drag to rotate',
  },
  products: {
    title: 'Products',
    intro: 'Two products I created and maintain, from the code to the business decisions.',
    roleLabel: 'My role',
    items: [
      {
        id: 'nosso-chef',
        name: 'Nosso Chef',
        tagline: 'What to cook with what you already have',
        description:
          'A kitchen assistant ("Our Chef" in Portuguese) that starts from your pantry and the people eating to suggest recipes, plan the menu and prepare the shopping list.',
        highlights: [
          'Allergies, intolerances and diets are checked on every recipe by rules written in code. The AI proposes swaps and the domain layer decides what is allowed.',
          'The same TypeScript rules package runs in both the app and the API.',
          'Guided cooking with timers, plus offline use with sync.',
        ],
        role: 'Creator and developer',
        stack: ['TypeScript', 'React Native', 'Expo', 'Node.js', 'Hono', 'PostgreSQL', 'Claude API'],
        links: [{ label: 'Open Nosso Chef', href: 'https://nossochef.com.br' }],
      },
      {
        id: 'divisus',
        name: 'Divisus',
        tagline: 'Splitting the bill without the argument',
        description:
          'A real-time platform for bars and restaurants to manage tables and orders, and for groups of friends to split the bill.',
        highlights: [
          'Tables, orders and bills update in real time for everyone at the table.',
          'Works for the venue and in a personal mode that needs no partner restaurant.',
          'Won a local startup acceleration program.',
        ],
        role: 'Founder, CEO and lead developer',
        stack: ['TypeScript', 'Next.js', 'React Native', 'Firebase', 'WebSockets', 'Vercel'],
        links: [
          { label: 'Visit the site', href: 'https://www.divisus.com.br' },
          { label: 'View on Google Play', href: 'https://play.google.com/store/apps/details?id=com.billController' },
        ],
      },
    ],
    othersTitle: 'Earlier projects',
    others: [
      {
        name: 'PianoGo',
        description: "A music app for Professor Waldenberg's masterclass. The address now leads to Pianisy.",
        href: 'https://pianogo.app',
        linkLabel: 'Visit',
      },
      {
        name: 'Smzinho',
        description:
          'My first Android app, with over a thousand downloads. It connected a streamer with their audience through playlists and new video alerts. Discontinued.',
        href: 'https://github.com/marcmec/Smzinho',
        linkLabel: 'View the code',
      },
    ],
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        period: 'Dec 2024 to present',
        role: 'Software developer and frontend technical lead',
        company: 'Impulsa Educacional',
        points: [
          'I lead frontend architecture and UI/UX implementation.',
          'I run code reviews and testing, and mentor junior developers.',
          "I defined the team's GitFlow, apply Extreme Programming and manage deployments on AWS Amplify.",
        ],
      },
      {
        period: 'Jan 2024 to present',
        role: 'University professor',
        company: 'UNIMA / AFYA',
        points: [
          'I teach Software Engineering, Artificial Intelligence, Advanced Data Structures, Algorithm Analysis, Computer Organization and Programming Fundamentals.',
          'I supervise undergraduate theses in Computer Science.',
        ],
      },
      {
        period: 'Sep 2023 to present',
        role: 'Founder, CEO and lead developer',
        company: 'Divisus',
        points: ['I own the product vision, the fullstack architecture and production deployments.'],
      },
      {
        period: 'Dec 2020 to Jan 2023',
        role: 'Frontend developer',
        company: 'Next Opinion',
        points: [
          'I built web and mobile education platforms, including Stepforma and NextHome, with React, React Native and TypeScript.',
        ],
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        period: '2026 to present',
        role: 'PhD in Computer Science',
        company: 'Informatics Center, Federal University of Pernambuco (CIn/UFPE)',
        points: [
          'I research the evaluation of critical systems through modeling, focusing on reliability, availability and dependability.',
          'I am part of the MoDCS group, advised by Professor Paulo Maciel.',
        ],
      },
      {
        period: '2020 to 2022',
        role: "Master's in Informatics",
        company: 'Federal University of Alagoas (UFAL)',
        points: ['Research on machine learning for the prognosis of patients with sepsis.'],
      },
      {
        period: '2014 to 2019',
        role: "Bachelor's in Mechatronics Engineering",
        company: 'Tiradentes University Center (UNIT)',
        points: ['Final project on remote temperature monitoring with ESP8266 and IIoT.'],
      },
    ],
  },
  quests: {
    title: 'Quest log',
    intro: 'The quests that brought me here.',
    inProgressLabel: 'in progress',
    items: [
      { year: '2013', text: 'First contact with programming, using Lego Mindstorms' },
      { year: '2017', text: 'Published my first Android app, Smzinho' },
      { year: '2019', text: 'Graduated in Mechatronics Engineering' },
      { year: '2020', text: 'Started in web development' },
      { year: '2022', text: "Completed my Master's in Informatics at UFAL" },
      { year: '2024', text: 'Became a computer science professor at UNIMA' },
      { year: '2025', text: 'Published my first SaaS, Divisus, and won a local acceleration program' },
      { year: '2026', text: 'Launched Nosso Chef' },
      { year: '2026', text: 'PhD in Computer Science at CIn/UFPE', inProgress: true },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Kotlin'] },
      { name: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Chakra UI', 'Ant Design', 'Three.js'] },
      { name: 'Mobile', items: ['React Native', 'Expo', 'Native Android'] },
      { name: 'Backend and data', items: ['Node.js', 'Hono', 'Express', 'Firebase', 'WebSockets', 'PostgreSQL', 'MySQL', 'MongoDB'] },
      {
        name: 'AI engineering',
        items: [
          'Claude API',
          'Structured output with Zod',
          'Code-based validation of model responses',
          'Prompt caching',
          'Cost control',
          'Machine learning in Python',
        ],
      },
      { name: 'Delivery', items: ['Git', 'CI/CD', 'Docker', 'Vercel', 'AWS Amplify', 'Scrum and XP'] },
    ],
  },
  about: {
    title: 'Away from code',
    text: "I was born in Maceió, in northeastern Brazil. I enjoy pizza, coffee, music, films, games, football, the gym and drawing. I've trained jiu-jitsu since March 2025 and I'm a two-stripe white belt.",
    photoAlt: 'Marcos Vinícius smiling with a glowing blue drink',
  },
  footer: {
    title: "Let's talk",
    text: 'LinkedIn is the best way to reach me.',
    credits: '3D models',
    by: 'by',
    newTab: 'opens in a new tab',
  },
}
