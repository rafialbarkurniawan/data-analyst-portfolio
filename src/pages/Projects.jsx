import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  const filteredProjects = projects.filter((project) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      project.title.toLowerCase().includes(keyword) ||
      project.tools.join(" ").toLowerCase().includes(keyword);

    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="page-container projects-page">
      <div className="page-intro">
        <p className="eyebrow">My Work</p>
        <h1>Data Analytics Projects</h1>
        <p>
          A collection of practical projects covering data analysis,
          visualization, and business storytelling.
        </p>
      </div>

      <div className="project-controls">
        <input
          className="project-search"
          type="search"
          placeholder="Search projects or tools..."
          aria-label="Search projects or tools"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="category-filters" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              className={`filter-button ${selectedCategory === category ? "active" : ""}`}
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <p className="project-count">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      {filteredProjects.length > 0 ? (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No projects found</h2>
          <p>Try another keyword or reset the category filter.</p>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}

export default Projects;
