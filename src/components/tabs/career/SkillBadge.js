import PropTypes from "prop-types";

const BADGES = {
  "Java": ["ED8B00", "openjdk"],
  "Go": ["00ADD8", "go"],
  "Python": ["3670A0", "python", "ffdd54"],
  "JavaScript": ["323330", "javascript", "F7DF1E"],
  "TypeScript": ["007ACC", "typescript"],
  "SQL": ["4479A1"],
  "C++": ["00599C", "c++"],
  "Bash": ["121011", "gnu-bash"],
  "Spring Boot": ["6DB33F", "springboot"],
  "React": ["20232a", "react", "61DAFB"],
  "Next.js": ["000000", "nextdotjs"],
  "Express.js": ["404d59", "express", "61DAFB"],
  "Flask": ["000000", "flask"],
  "MySQL": ["4479A1", "mysql"],
  "PostgreSQL": ["316192", "postgresql"],
  "Cassandra": ["1287B1", "apachecassandra"],
  "MongoDB": ["4ea94b", "mongodb"],
  "Redis": ["DD0031", "redis"],
  "Nginx": ["009639", "nginx"],
  "Docker": ["2496ED", "docker"],
  "Kafka": ["000000", "apachekafka"],
  "RabbitMQ": ["FF6600", "rabbitmq"],
  "Eureka": ["6DB33F"],
  "Consul": ["F24C53", "consul"],
  "Cloudflare R2/CDN": ["F38020", "cloudflare"],
  "Git": ["F05032", "git"],
  "Liquibase": ["2962FF", "liquibase"],
  "Locust": ["3E863D", "locust"],
  "Prometheus": ["E6522C", "prometheus"],
  "Coroot": ["2F3A4B"],
  "Tailwind CSS": ["38B2AC", "tailwind-css"],
  "Redux": ["593d88", "redux"],
  "REST": ["0F766E"],
  "WebSocket/STOMP": ["010101"],
  "JWT": ["000000", "jsonwebtokens"],
  "HLS": ["5A2D81"],
  "RTMP": ["B91C1C"],
  "WebSocket": ["010101"],
  "Cloudflare R2": ["F38020", "cloudflare"],
  "Recharts": ["22B5BF"],
  "Angular": ["DD0031", "angular"],
  "Node.js": ["6DA55F", "node.js"],
  "MUI": ["0081CB", "mui"],
  "Supabase": ["3ECF8E", "supabase"],
  "Oracle 19c": ["F80000"],
  "PLSQL": ["F80000"],
  "SSE": ["0F766E"],
};

const FALLBACK_COLOR = "555555";

const badgeUrl = (name) => {
  const [color = FALLBACK_COLOR, logo, logoColor = "white"] = BADGES[name] || [];
  const text = encodeURIComponent(name.replace(/-/g, "--").replace(/_/g, "__").replace(/ /g, "_"));
  const logoParams = logo ? `&logo=${encodeURIComponent(logo)}&logoColor=${logoColor}` : "";
  return `https://img.shields.io/badge/${text}-${color}.svg?style=for-the-badge${logoParams}`;
};

export const SkillBadge = ({ name }) => (
  <img src={badgeUrl(name)} alt={name} className="skill-badge" loading="lazy" />
);

SkillBadge.propTypes = {
  name: PropTypes.string.isRequired,
};
