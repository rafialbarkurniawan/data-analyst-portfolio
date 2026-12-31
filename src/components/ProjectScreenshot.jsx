import { useState, useEffect } from "react";
import "./ProjectScreenshot.css";

function ProjectScreenshot({ images = [] }) {
  const [selectedImage, setSelectedImage] = useState(null);

  // Close preview using Escape key
  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <section className="screenshot-section">
      <div className="screenshot-grid">
        {images.map((image, index) => (
          <button
            className="screenshot-card"
            key={image.src || index}
            onClick={() => setSelectedImage(image)}
            aria-label={`View ${image.alt}`}
            type="button"
          >
            <img src={image.src} alt={image.alt} loading="lazy" />

            <span className="screenshot-overlay">View Full Image</span>
          </button>
        ))}
      </div>

      {selectedImage && (
        <div
          className="screenshot-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            aria-label="Close image preview"
            onClick={() => setSelectedImage(null)}
            type="button"
          >
            ×
          </button>

          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

export default ProjectScreenshot;
