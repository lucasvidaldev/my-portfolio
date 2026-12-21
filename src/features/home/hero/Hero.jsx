// Import do useEffect e UseRef do React
import { useEffect, useRef } from 'react';
// Import da biblioteca GSAP que está no package.JSON
import { gsap } from 'gsap';
// Import do CSS da Hero
import styles from './Hero.module.css';

export default function Hero() {
  const trackRef = useRef(null);
  const names = Array(4).fill('Lucas Vidal');

  useEffect(() => {
    const el = trackRef.current;
    // animação com gsap
    const animation = gsap.to(el, {
      xPercent: -50,
      duration: 65,
      ease: 'none',
      repeat: -1,
    });

    return () => {
      animation.kill(); // limpa animação
    };
  }, []);
  return (
    <section className={styles.heroBg} id="home">
      <h1 className={styles.heroTitle}>
        <span className={styles.heroTrack} ref={trackRef}>
          {names.map((name, i) => (
            <span key={i}>{name}</span>
          ))}
        </span>
      </h1>

      <div className={styles.heroFooter}>
        <div>
          <a
            href="https://www.linkedin.com/in/lucasgoncalves-dev/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.heroFooterLink}
          >
            Linkedin
          </a>
          <span>São Roque - SP, Brasil</span>
        </div>
        <span className={styles.heroFooterDev}>Desenvolvedor de Software | Web & AI</span>
      </div>
    </section>
  );
}
