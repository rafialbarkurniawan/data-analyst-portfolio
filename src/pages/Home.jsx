import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page-container hero">
      <p className="eyebrow">Junior Data Analyst Portfolio</p>

      <h1>
        Turning Data Into
        <span> Meaningful Insights.</span>
      </h1>

      <p>
        Exploring data analytics through practical projects,
        visualization, and business-focused analysis.
      </p>

      <div className="hero-actions">
        <Link to="/projects" className="btn btn-primary">
          Explore Projects
        </Link>

        <Link to="/about" className="btn btn-secondary">
          About Me
        </Link>
      </div>
    </section>
  );
}

export default Home;