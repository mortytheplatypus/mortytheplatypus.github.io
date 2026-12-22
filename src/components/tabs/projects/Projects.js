import './Projects.css';

const ExternalLinkIcon = () => (
  <svg
    className="project-arrow"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

export const Projects = () => {
  const projects = [
    {
      title: "Gozzle",
      description: "Log ingestion service with a write-ahead log per service and bounded queues that push back when full. Supports offset-based reads, live tailing over SSE, and log rotation and retention.",
      tech: ["Go", "Docker", "SSE"],
      github: "https://github.com/mortytheplatypus/gozzle",
      type: "Backend"
    },
    {
      title: "JWT Authenticator",
      description: "Registration and JWT session handling, built as a starting point for new web apps.",
      tech: ["React", "Spring Boot", "Java 17", "PostgreSQL", "JWT"],
      github: "https://github.com/mortytheplatypus/jwt-authenticator",
      type: "Full Stack"
    },
    {
      title: "Pasteruf",
      description: "A pastebin and URL shortener in one: saves text snippets and redirects short links.",
      tech: ["React", "Flask", "Python", "PostgreSQL"],
      github: "https://github.com/mortytheplatypus/pasteruf",
      type: "Full Stack"
    },
    {
      title: "Find My Apartment",
      description: "A comprehensive full-stack platform designed to streamline apartment hunting, allowing users to filter listings by type, location, budget, and facilities.",
      tech: ["ExpressJS", "NextJS", "PostgreSQL", "Supabase", "TailwindCSS", "MUI"],
      github: "https://github.com/mortytheplatypus/find-my-apartment",
      type: "Full Stack"
    },
    {
      title: "Fantasy Premier League",
      description: "A feature-rich fantasy football platform supporting user management, custom team creation, and real-time match score tracking powered by an Oracle database.",
      tech: ["JavaScript", "Node.js", "Oracle 19c", "PLSQL", "React"],
      github: "https://github.com/mortytheplatypus/FantasyPremierLeagueCSE216",
      type: "Database Application"
    }
  ];

  return (
    <div className="projects-container">
      <div className="projects-list">
        {projects.map((project, index) => (
          <a
            key={project.title}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-row"
            title={project.github}
          >
            <span className="project-index">{String(index + 1).padStart(2, '0')}</span>

            <div className="project-body">
              <div className="project-header">
                <h2>{project.title}</h2>
                <span className="project-type">{project.type}</span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((techTag) => (
                  <span key={techTag} className="tech-tag">
                    {techTag}
                  </span>
                ))}
              </div>
            </div>

            <ExternalLinkIcon />
          </a>
        ))}
      </div>
    </div>
  );
};
