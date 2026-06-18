import { useState } from 'react';
import { restaurant } from '../../data/siteData';
import Button from '../ui/Button';
import ScrollReveal from '../ui/ScrollReveal';
import './Reservation.css';

function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    guests: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Reservation Request\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date}\nGuests: ${form.guests}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/919059693328?text=${text}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="reservation" className="reservation">
      <div className="reservation__split">
        <div className="reservation__info">
          <ScrollReveal direction="left">
            <h2 className="reservation__title">
              Experience Excellent
              <br />
              Dining at
              <br />
              Vijwal Grand
            </h2>
            <p className="reservation__address">{restaurant.address.full}</p>
            <p className="reservation__hours">{restaurant.hours}</p>
            <Button href="#reservation-form" variant="white-outline" className="reservation__cta">
              Make A Reservation Today
            </Button>
          </ScrollReveal>
        </div>

        <div className="reservation__form-side" id="reservation-form">
          <ScrollReveal direction="right">
            <form className="reservation__form" onSubmit={handleSubmit}>
              <h3 className="reservation__form-title">Reserve Your Table</h3>

              <div className="reservation__field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
              </div>

              <div className="reservation__field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                />
              </div>

              <div className="reservation__row">
                <div className="reservation__field">
                  <label htmlFor="date">Date</label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    value={form.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="reservation__field">
                  <label htmlFor="guests">Number of Guests</label>
                  <select
                    id="guests"
                    name="guests"
                    required
                    value={form.guests}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="reservation__field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="3"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Any special requests?"
                />
              </div>

              <Button type="submit" variant="cream">
                Reserve Your Table
              </Button>

              {submitted && (
                <p className="reservation__success" role="status">
                  Thank you! Your reservation request has been sent via WhatsApp.
                </p>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default Reservation;
