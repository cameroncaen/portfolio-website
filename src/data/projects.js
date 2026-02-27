/**
 * Add your projects here.
 * Fields:
 *   title       - project name
 *   description - 1-2 sentence summary
 *   tags        - tech stack labels
 *   github      - GitHub repo URL  (set to null to hide button)
 *   live        - live demo URL    (set to null to hide button)
 *   featured    - show larger card at top (first featured project)
 */
export const projects = [
  {
    title: 'Course Enrollment App',
    description:
      'A full-stack Flask web application for managing student course enrollment with role-based access, SQLAlchemy ORM, and Bootstrap UI. Built using the MVC pattern with Blueprint subsystems.',
    tags: ['Python', 'Flask', 'SQLAlchemy', 'Bootstrap', 'SQLite'],
    github: 'https://github.com/',
    live: null,
    featured: true,
  },
  {
    title: 'Portfolio Website',
    description:
      'This site — a responsive, animated portfolio built with React + Vite featuring smooth scroll, gradient design, and a projects showcase.',
    tags: ['React', 'Vite', 'CSS'],
    github: 'https://github.com/',
    live: null,
    featured: false,
  },
  {
    title: 'Project Three',
    description:
      'Short description of what this project does, the problem it solves, and any interesting technical details worth highlighting.',
    tags: ['C++', 'Data Structures'],
    github: 'https://github.com/',
    live: null,
    featured: false,
  },
]
