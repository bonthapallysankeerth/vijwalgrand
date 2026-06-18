import { restaurant, images } from '../../data/siteData';
import Button from '../ui/Button';
import ScrollReveal from '../ui/ScrollReveal';
import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__top">
        <div className="hero__top-inner container">
          <ScrollReveal className="hero__content" direction="left">
            <div className="hero__decor hero__decor--top" aria-hidden="true" />
            <h1 className="hero__title">
              <span>VIJWAL</span>
              <span>GRAND</span>
            </h1>
            <p className="hero__tagline oval-badge">{restaurant.tagline.toLowerCase()}</p>
            <p className="hero__description">{restaurant.description}</p>
            <div className="hero__actions">
              <Button href="#reservation" variant="filled">
                Reserve Table
              </Button>
              <Button href="#menu" variant="outline">
                View Menu
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal className="hero__image-wrap" direction="right" delay={200}>
            <div className="hero__image-frame">
              <img
                src={images.heroFood}
                alt="Signature Arabian rice dish at Vijwal Grand"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="hero__badge">
              <div className="hero__stars" aria-label="4.5 star rating">
                ★★★★★
              </div>
              <p className="hero__badge-rating">4.5+ Rated Restaurant</p>
              <p className="hero__badge-reviews">{restaurant.reviewCount} Reviews</p>
            </div>
            <div className="hero__decor hero__decor--gold" aria-hidden="true" />
          </ScrollReveal>
        </div>
      </div>

      <div className="hero__banner">
        <img
          src={images.heroBanner}
          alt="Traditional Arabian curries served in copper pots"
          loading="eager"
        />
        <div className="hero__banner-overlay" />
      </div>
    </section>
  );
}

export default Hero;
