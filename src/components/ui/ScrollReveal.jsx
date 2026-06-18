import { useScrollReveal } from '../../hooks/useScrollReveal';
import './ScrollReveal.css';

function ScrollReveal({ children, className = '', delay = 0, direction = 'up' }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`scroll-reveal scroll-reveal--${direction} ${isVisible ? 'scroll-reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default ScrollReveal;
