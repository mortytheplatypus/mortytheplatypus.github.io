import React, { useState } from "react";
import PropTypes from "prop-types";
import "./Career.css";

const experienceData = [
  {
    period: "June 2024 - Present",
    isCurrent: true,
    position: "Software Engineer II",
    company: "Synesis IT PLC",
    description:
      "Software engineer on Convay, a video conferencing platform, and one of the main contributors to the services behind large-meeting live streaming: a gated HLS delivery platform load-tested at 10k concurrent viewers, a race-safe streaming server allocator, chat and presence services, and usage billing.",
    techStack: [
      "Java",
      "Spring Boot",
      "Go",
      "Docker",
      "WebSocket",
      "Liquibase",
      "MySQL",
      "Cassandra",
      "Redis",
      "Kafka",
      "RabbitMQ",
      "Cloudflare R2",
      "Prometheus",
      "Coroot",
    ],
  },
  {
    period: "Dec 2023 - May 2024",
    isCurrent: false,
    position: "Frontend Engineer",
    company: "Sentien IO",
    description:
      "Led frontend development and UI/UX design for an AI-driven interview preparation platform. Shipped key flows and analytics-heavy views that improved usability and actionable user feedback.",
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
    ],
  },
  {
    period: "May 2023 - June 2023",
    isCurrent: false,
    position: "Health Analytics Intern",
    company: "MYSOFT LIMITED",
    description:
      "Built a dashboard showing regional and seasonal disease trends in hospital data, broken down by age, gender and location.",
    techStack: [
      "Flask",
      "Angular",
      "PostgreSQL",
    ],
  },
];

const educationData = [
  {
    period: "2019 - 2024",
    badgeType: "achievement",
    badgeText: "Bachelor's",
    institution: "Bangladesh University of Engineering and Technology (BUET)",
    degree: "Bachelor of Science in Computer Science and Engineering",
    description:
      "Completed my undergraduate degree at Bangladesh's premier engineering institution. This transformative period laid the foundation for my technical expertise and professional development, marking the most impactful phase of my academic journey.",
    highlights: [
      {
        label: "Focus",
        value: "Software Engineering & Data Structures",
      },
    ],
  },
  {
    period: "2016 - 2018",
    badgeType: "level",
    badgeText: "HSC",
    institution: "Dinajpur Government College",
    degree: "Higher Secondary Certificate (HSC)",
    description:
      "Completed higher secondary education with specialization in Science stream, building strong fundamentals in mathematics, physics, and chemistry that prepared me for engineering studies.",
  },
  {
    period: "2008 - 2016",
    badgeType: "level",
    badgeText: "SSC",
    institution: "Dinajpur Zilla School",
    degree: "Secondary School Certificate (SSC)",
    description:
      "Spent my formative academic years from Class 3 to 10, developing strong analytical thinking and problem-solving skills that became the cornerstone of my educational foundation.",
  },
];

const badgeUrl = ([label, color, logo, logoColor = "white"]) => {
  const text = encodeURIComponent(label.replace(/-/g, "--").replace(/_/g, "__").replace(/ /g, "_"));
  const logoParams = logo ? `&logo=${encodeURIComponent(logo)}&logoColor=${logoColor}` : "";
  return `https://img.shields.io/badge/${text}-${color}.svg?style=for-the-badge${logoParams}`;
};

const skillsData = [
  {
    category: "Languages",
    icon: "code",
    skills: [
      ["Java", "ED8B00", "openjdk"],
      ["Go", "00ADD8", "go"],
      ["Python", "3670A0", "python", "ffdd54"],
      ["JavaScript", "323330", "javascript", "F7DF1E"],
      ["TypeScript", "007ACC", "typescript"],
      ["SQL", "4479A1"],
      ["C++", "00599C", "c++"],
      ["Bash", "121011", "gnu-bash"],
    ],
  },
  {
    category: "Frameworks",
    icon: "layers",
    skills: [
      ["Spring Boot", "6DB33F", "springboot"],
      ["React", "20232a", "react", "61DAFB"],
      ["Next.js", "000000", "nextdotjs"],
      ["Express.js", "404d59", "express", "61DAFB"],
      ["Flask", "000000", "flask"],
    ],
  },
  {
    category: "Databases",
    icon: "database",
    skills: [
      ["MySQL", "4479A1", "mysql"],
      ["PostgreSQL", "316192", "postgresql"],
      ["Cassandra", "1287B1", "apachecassandra"],
      ["MongoDB", "4ea94b", "mongodb"],
      ["Redis", "DD0031", "redis"],
    ],
  },
  {
    category: "Infrastructure",
    icon: "server",
    skills: [
      ["Nginx", "009639", "nginx"],
      ["Docker", "2496ED", "docker"],
      ["Kafka", "000000", "apachekafka"],
      ["RabbitMQ", "FF6600", "rabbitmq"],
      ["Eureka", "6DB33F"],
      ["Consul", "F24C53", "consul"],
      ["Cloudflare R2/CDN", "F38020", "cloudflare"],
    ],
  },
  {
    category: "Tools",
    icon: "tool",
    skills: [
      ["Git", "F05032", "git"],
      ["Liquibase", "2962FF", "liquibase"],
      ["Locust", "3E863D", "locust"],
      ["Prometheus", "E6522C", "prometheus"],
      ["Coroot", "2F3A4B"],
      ["Tailwind CSS", "38B2AC", "tailwind-css"],
      ["Redux", "593d88", "redux"],
    ],
  },
  {
    category: "Communication & Delivery",
    icon: "radio",
    skills: [
      ["REST", "0F766E"],
      ["WebSocket/STOMP", "010101"],
      ["JWT", "000000", "jsonwebtokens"],
      ["HLS", "5A2D81"],
      ["RTMP", "B91C1C"],
    ],
  },
];

const ICON_PATHS = {
  zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
  briefcase: (
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </>
  ),
  graduation: (
    <>
      <path d="M22 10L12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c3 2 9 2 12 0v-5" />
    </>
  ),
  code: (
    <>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </>
  ),
  layers: (
    <>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </>
  ),
  server: (
    <>
      <rect x="2" y="2" width="20" height="8" rx="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </>
  ),
  tool: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  radio: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
    </>
  ),
};

const Icon = ({ name, className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {ICON_PATHS[name]}
  </svg>
);

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  className: PropTypes.string,
};

const ExperienceCard = ({ experience, isFeatured = false }) => {
  return (
    <div className={`experience-card ${isFeatured ? "featured" : ""}`}>
      <div className="card-layout">
        <div className="company-info">
          <h3 className="company-name">{experience.company}</h3>
          <p className="job-title">{experience.position}</p>
          <p className="period-text">{experience.period}</p>
        </div>

        <div className="description-section">
          <p className="description">{experience.description}</p>
          <div className="tech-stack-box">
            <div className="tech-stack">
              {experience.techStack.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ExperienceCard.propTypes = {
  experience: PropTypes.object.isRequired,
  isFeatured: PropTypes.bool,
};

const EducationCard = ({ education, isFeatured = false }) => {
  return (
    <div className={`education-card ${isFeatured ? "featured" : ""}`}>
      <div className="card-content">
        <h3>{education.institution}</h3>
        <p className="degree">{education.degree}</p>
        <div className="period">{education.period}</div>
        <p className="description">{education.description}</p>
      </div>
    </div>
  );
};

EducationCard.propTypes = {
  education: PropTypes.object.isRequired,
  isFeatured: PropTypes.bool,
};

const SkillCategory = ({ skillCategory, isFeatured = false }) => {
  return (
    <div className={`skill-category-card ${isFeatured ? "featured" : ""}`}>
      <div className="skill-category-header">
        <Icon name={skillCategory.icon} className="category-icon" />
        <h3 className="category-title">{skillCategory.category}</h3>
      </div>
      <div className="career-skills-grid">
        {skillCategory.skills.map((skill) => (
          <img
            key={skill[0]}
            src={badgeUrl(skill)}
            alt={skill[0]}
            className="skill-badge"
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
};

SkillCategory.propTypes = {
  skillCategory: PropTypes.object.isRequired,
  isFeatured: PropTypes.bool,
};

export const Career = () => {
  const [activeTab, setActiveTab] = useState("skills");

  return (
    <div className="academics-container">
      <div className="journey-content">
        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-button ${activeTab === "skills" ? "active" : ""}`}
            onClick={() => setActiveTab("skills")}
          >
            <Icon name="zap" className="tab-icon" />
            <span>Skills</span>
          </button>
          <button
            className={`tab-button ${
              activeTab === "experience" ? "active" : ""
            }`}
            onClick={() => setActiveTab("experience")}
          >
            <Icon name="briefcase" className="tab-icon" />
            <span>Work Experience</span>
          </button>
          <button
            className={`tab-button ${
              activeTab === "education" ? "active" : ""
            }`}
            onClick={() => setActiveTab("education")}
          >
            <Icon name="graduation" className="tab-icon" />
            <span>Education</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === "skills" && (
            <section className="section-block">
              <div className="skills-timeline">
                {skillsData.map((skillCategory) => (
                  <SkillCategory
                    key={skillCategory.category}
                    skillCategory={skillCategory}
                  />
                ))}
              </div>
            </section>
          )}

          {activeTab === "experience" && (
            <section className="section-block">
              <div className="timeline">
                {experienceData.map((experience, index) => (
                  <ExperienceCard
                    key={experience.company}
                    experience={experience}
                    isFeatured={index === 0}
                  />
                ))}
              </div>
            </section>
          )}

          {activeTab === "education" && (
            <section className="section-block">
              <div className="timeline">
                {/* BUET - standalone */}
                <EducationCard
                  key={educationData[0].badgeText}
                  education={educationData[0]}
                  isFeatured={true}
                />

                {/* HSC and SSC - side by side */}
                <div className="education-row">
                  <EducationCard
                    key={educationData[1].badgeText}
                    education={educationData[1]}
                    isFeatured={false}
                  />
                  <EducationCard
                    key={educationData[2].badgeText}
                    education={educationData[2]}
                    isFeatured={false}
                  />
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
