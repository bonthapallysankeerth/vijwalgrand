import { featuredHighlights, images } from '../../data/siteData';
import ScrollReveal from '../ui/ScrollReveal';
import './Featured.css';

function Featured() {
  return (
    <section className="featured">
      <div className="featured__image-wrap">
        <img
          src={images.featured}
          alt="Authentic Arabian curry at Vijwal Grand"
          loading="lazy"
        />
        <div className="featured__overlay" />
      </div>

      <div className="featured__content container">
        <ScrollReveal>
          <h2 className="featured__title">
            Authentic Taste.
            <br />
            Premium Experience.
          </h2>
        </ScrollReveal>

        <div className="featured__highlights">
          {featuredHighlights.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 120}>
              <div className="featured__highlight">
                <span className="featured__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.title}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Featured;
