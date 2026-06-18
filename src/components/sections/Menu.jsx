import { menuCategories } from '../../data/siteData';
import ScrollReveal from '../ui/ScrollReveal';
import './Menu.css';

function Menu() {
  return (
    <section id="menu" className="menu-section">
      <div className="menu-section__header">
        <ScrollReveal>
          <h2 className="menu-section__title">On The Menu</h2>
        </ScrollReveal>
      </div>

      <div className="menu-section__grid">
        {menuCategories.map((category, index) => (
          <ScrollReveal
            key={category.id}
            delay={index * 100}
            className={`menu-card menu-card--${category.span}`}
          >
            <div className="menu-card__image">
              <img src={category.image} alt={category.title} loading="lazy" />
              <div className="menu-card__overlay" />
            </div>
            <div className="menu-card__label">
              <span className="menu-card__circle">
                <span className="menu-card__circle-text">{category.title}</span>
              </span>
            </div>
            <ul className="menu-card__items">
              {category.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default Menu;
