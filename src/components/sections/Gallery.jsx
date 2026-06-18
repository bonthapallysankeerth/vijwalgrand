import { galleryImages } from '../../data/siteData';
import ScrollReveal from '../ui/ScrollReveal';
import './Gallery.css';

function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="gallery__header container">
        <ScrollReveal>
          <span className="section-label">Visual Journey</span>
          <h2 className="gallery__title">Gallery</h2>
        </ScrollReveal>
      </div>

      <div className="gallery__masonry">
        {galleryImages.map((image, index) => (
          <ScrollReveal
            key={image.alt}
            delay={index * 80}
            className={`gallery__item gallery__item--${image.size}`}
          >
            <div className="gallery__item-inner">
              <img src={image.src} alt={image.alt} loading="lazy" />
              <div className="gallery__item-overlay">
                <span>{image.alt}</span>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
