import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <Link to="/" className="footer-logo">
          RA<span>.</span>
        </Link>

        <p>Junior Data Analyst Portfolio</p>

        <div className="footer-links">
          <Link className="footer-link-button" to="/projects">Projects</Link>
          <Link className="footer-link-button" to="/skills">Skills</Link>
          <Link className="footer-link-button" to="/contact">Contact</Link>
        </div>

        <p className="footer-copyright">
          © {new Date().getFullYear()} RA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
