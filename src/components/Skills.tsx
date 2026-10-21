import { Code2, Database, Server, Settings2, type LucideIcon } from "lucide-react";
import { skillGroups, type SkillGroupId } from "../data/skills";
import "./Skills.css";

const icons: Record<SkillGroupId, LucideIcon> = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  devops: Settings2,
};

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <header className="center">
        <p className="eyebrow">Technical skills</p>
        <h2 id="skills-title">Full Stack expertise across the entire development lifecycle</h2>
        <p>
          Proficiency in modern frontend and backend technologies, databases, DevOps tools, and best practices for
          building production-ready applications.
        </p>
      </header>
      <div className="skills__grid">
        {skillGroups.map((group) => {
          const Icon = icons[group.id];
          return (
            <article className="skill-card panel" key={group.id}>
              <div className="skill-card__title">
                <span>
                  <Icon size={18} />
                </span>
                <h3>{group.title}</h3>
              </div>
              {group.skills.map((skill) => (
                <div className="skill-row" key={skill.name}>
                  <div className="skill-row__label">
                    <span>{skill.name}</span>
                    <b>{skill.level}%</b>
                  </div>
                  <div className="skill-row__track" aria-hidden="true">
                    <i style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </article>
          );
        })}
      </div>
    </section>
  );
}
