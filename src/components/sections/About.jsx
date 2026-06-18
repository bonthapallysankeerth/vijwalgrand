import ScrollReveal from '../ui/ScrollReveal';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="about__inner container">
        <ScrollReveal direction="left">
          <h2 className="about__title">Our Story</h2>
        </ScrollReveal>
        <ScrollReveal direction="right" delay={150}>
          <div className="about__text">
            <p>
              Vijwal Grand Restaurant brings together authentic Middle Eastern cuisine
              and multicuisine favourites in a welcoming atmosphere. Our goal is to serve
              delicious food, memorable experiences and excellent hospitality.
            </p>
            <p className="about__position">
              Middle East and multicuisine restaurant serving delicious food with a
              premium dining experience.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default About;
