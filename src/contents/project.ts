import { Project } from '@/types';


export const projects: Project[] = [
    {
        title: 'E-commerce Platform',
        description: 'A full-stack e-commerce platform built with Node.js, Express, MongoDB, and Tailwind CSS.',
        technologies: ['Node.js','MongoDB' ,'Tailwind CSS', 'Stripe'],
        githubLink: 'https://github.com/AhmedHawash321/E-Commerce',
        demoLink: 'https://demo.com',
        image: '/projects/e-commerce-website.png',
      },
      {
        title: 'Netflix Clone',
        description: 'A collaborative task management application with real-time updates.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
        githubLink: 'https://github.com/AhmedHawash321/Netflix_clone',
        demoLink: 'https://demo.com',
        image: '/projects/Screenshot 2025.png',
      },
      {
        title: 'Portfolio Website',
        description: 'My personal portfolio website showcasing my projects and skills.',
        technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
        githubLink: '',
        demoLink: 'https://demo.com',
        image: '/projects/portfolio-website.jpg',
      },
      {
        title: 'Chat Application',
        description: 'A real-time chat application using WebSocket technology.',
        technologies: ['React', 'Node.js', 'Socket.io'],
        githubLink: 'https://github.com/AhmedHawash321/CHAT-APP',
        demoLink: 'https://demo.com',
        image: '/projects/chat-app.png',
      }
  ];