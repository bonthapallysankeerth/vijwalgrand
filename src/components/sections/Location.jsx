import { restaurant } from '../../data/siteData';
import Button from '../ui/Button';
import ScrollReveal from '../ui/ScrollReveal';
import './Location.css';

function Location() {
  return (
    <section id="contact" className="location">
      <div className="location__grid">
        <div className="location__map">
          <iframe
            title="Vijwal Grand Restaurant location on Google Maps"
            src="https://maps.google.com/maps?q=Vijwal+Grand+Restaurant+Suraram+Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="location__info">
          <ScrollReveal>
            <h2 className="location__title">{restaurant.name}</h2>
            <p className="location__address">{restaurant.address.short}</p>
            <p className="location__category">{restaurant.category}</p>
            <p className="location__price">{restaurant.priceRange}</p>

            <div className="location__actions">
              <Button
                href={restaurant.address.mapsUrl}
                variant="filled"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </Button>
              <Button href={restaurant.phoneLink} variant="outline">
                Call Now
              </Button>
            </div>

            <div className="location__details">
              <div className="location__detail">
                <span className="location__detail-label">Phone</span>
                <a href={restaurant.phoneLink}>{restaurant.phone}</a>
              </div>
              <div className="location__detail">
                <span className="location__detail-label">Hours</span>
                <span>{restaurant.hours}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default Location;
