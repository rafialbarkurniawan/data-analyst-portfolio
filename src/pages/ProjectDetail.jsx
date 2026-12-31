import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectScreenshot from "../components/ProjectScreenshot";

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((item) => String(item.id) === String(id));

  if (!project) {
    return (
      <section className="page-container not-found">
        <p className="eyebrow">Project not found</p>
        <h1>We couldn't find this project.</h1>
        <p>
          Check the project URL or return to the complete project collection.
        </p>
        <Link to="/projects" className="btn btn-primary">
          Back to Projects
        </Link>
      </section>
    );
  }

  const renderList = (items) => {
    if (!items || items.length === 0) {
      return <p className="muted-copy">Documentation not added yet.</p>;
    }

    return (
      <ul>
        {items.map((item, index) => (
          <li key={`${index}-${item}`}>{item}</li>
        ))}
      </ul>
    );
  };

  return (
    <section className="page-container project-detail">
      <Link to="/projects" className="btn btn-ghost back-link">
        <span aria-hidden="true">←</span> Back to Projects
      </Link>

      <header className="detail-header">
        <span className="project-category">{project.category}</span>
        <h1>{project.title}</h1>
        <p>{project.shortDescription}</p>
        <span className="detail-status">Status: {project.status}</span>
      </header>

      <div className="detail-layout">
        <div className="detail-main">
          <section className="detail-section">
            <h2>Business Problem</h2>
            <p>
              {project.businessProblem ||
                "Business problem documentation has not been added yet."}
            </p>
          </section>

          <section className="detail-section">
            <h2>Objectives</h2>
            {renderList(project.objectives)}
          </section>

          <section className="detail-section">
            <h2>Business Questions</h2>
            {renderList(project.businessQuestions)}
          </section>

          <section className="detail-section">
            <h2>Analysis Process</h2>
            {renderList(project.process)}
          </section>

          <section className="detail-section">
            <h2>Key Insights</h2>
            {renderList(project.insights)}
          </section>

          <section className="detail-section">
            <h2>Limitations</h2>
            {renderList(project.limitations)}
          </section>

          <section className="detail-section">
            <h2>Project Screenshots</h2>

            {project.screenshots?.length > 0 ? (
              <ProjectScreenshot
                images={project.screenshots.map((image) => ({
                  src: image.src,
                  alt: `${project.title} - ${image.caption}`,
                }))}
              />
            ) : (
              <p className="muted-copy">Screenshots have not been added yet.</p>
            )}
          </section>
        </div>

        <aside className="detail-sidebar">
          <section className="detail-section">
            <h2>Project Information</h2>
            <p>
              <strong>Dataset:</strong>
              <br />
              {project.dataset || "Not specified"}
            </p>
            <p>
              <strong>Source:</strong>
              <br />
              {project.source || "Not specified"}
            </p>
            <p>
              <strong>License:</strong>
              <br />
              {project.license || "Not specified"}
            </p>
          </section>

          <section className="detail-section">
            <h2>Tools & Technologies</h2>
            <div className="project-tools">
              {project.tools.map((tool) => (
                <span className="tool-tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h2>Project Repository</h2>
            {project.repository ? (
              <a
                className="btn btn-primary btn-block"
                href={project.repository}
                target="_blank"
                rel="noreferrer"
              >
                View Repository <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p className="muted-copy">
                Repository link has not been added yet.
              </p>
            )}
          </section>
        </aside>
      </div>
    </section>
  );
}

export default ProjectDetail;
