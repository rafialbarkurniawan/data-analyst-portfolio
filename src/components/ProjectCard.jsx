import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="project-card-link"
      aria-label={`View details for ${project.title}`}
    >
      <article className="project-card">
        <div className="project-card-top">
          <span className="project-category">{project.category}</span>
          <span className="project-card-arrow" aria-hidden="true">↗</span>
        </div>

        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>

        <p className="project-status">Status: {project.status}</p>

        <div className="project-tools">
          {project.tools.map((tool) => (
            <span className="tool-tag" key={tool}>{tool}</span>
          ))}
        </div>

        <span className="project-card-cta">
          View Project <span aria-hidden="true">→</span>
        </span>
      </article>
    </Link>
  );
}

export default ProjectCard;
