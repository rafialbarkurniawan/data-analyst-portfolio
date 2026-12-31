import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import "./ProjectScreenshot.css";

function ProjectScreenshot({ images = [] }) {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;

    // Simpan posisi scroll sebelum lightbox dibuka
    const scrollY = window.scrollY;

    // Simpan style body sebelumnya
    const previousBodyStyle = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
    };

    // Kunci halaman agar tidak ikut scroll
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    // Tutup dengan tombol Escape
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      // Kembalikan style body seperti semula
      document.body.style.position = previousBodyStyle.position;
      document.body.style.top = previousBodyStyle.top;
      document.body.style.left = previousBodyStyle.left;
      document.body.style.right = previousBodyStyle.right;
      document.body.style.width = previousBodyStyle.width;
      document.body.style.overflow = previousBodyStyle.overflow;

      // Kembalikan pengguna ke posisi scroll sebelumnya
      window.scrollTo(0, scrollY);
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

      {selectedImage &&
        createPortal(
          <div
            className="screenshot-lightbox"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot preview"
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
          </div>,
          document.body,
        )}
    </section>
  );
}

export default ProjectScreenshot;
