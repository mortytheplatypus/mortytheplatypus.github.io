import "./Home.css";
import { Avatar } from "@mui/material";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 7l-10 6L2 7" />
  </svg>
);

const links = [
  { label: "GitHub", href: "https://github.com/mortytheplatypus", Icon: GithubIcon },
  { label: "LinkedIn", href: "https://linkedin.com/in/mortytheplatypus", Icon: LinkedinIcon },
  { label: "Email", href: "mailto:mortytheplatypus@gmail.com", Icon: MailIcon },
];

export const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Hey, there! This is Al Amru Bil Maruf!</h1>
          <p className="hero-role">Full Stack Engineer · Dhaka, Bangladesh</p>

          <p>
            I am one of the main contributors to the live-streaming backend of Convay, a video conferencing platform.
            I helped scale it to handle 10k users for a single meeting, incorporated abuse-resilience, and was heavily involved in the integration of authenticated live streaming.
          </p>

          <div className="hero-links">
            {links.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                className="hero-link"
                aria-label={label}
                title={label}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="profile-image">
          <Avatar
            src="./images/al-amru-bil-maruf.jpg"
            alt="Al Amru Bil Maruf"
            sx={{ width: 280, height: 280 }}
          />
        </div>
      </section>

      <p className="batman">Have you ever wondered why you haven't seen the Batman and me in the same room? 🦇</p>
    </div>
  );
};
