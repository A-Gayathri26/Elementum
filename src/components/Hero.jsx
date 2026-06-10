import styles from './Hero.module.css';

import Person1 from '../assets/Person1.jpg';
import Person2 from '../assets/Person2.jpg';
import Person3 from '../assets/Person3.jpg';
import Person4 from '../assets/Person4.jpg';
import Person5 from '../assets/Person5.jpg';
import Person6 from '../assets/Person6.jpg';
import Person7 from '../assets/Person7.jpg';

const AVATARS = [
  { id: 1, img: Person1, alt: 'Team member 1', style: styles.avatar1 },
  { id: 2, img: Person2, alt: 'Team member 2', style: styles.avatar2 },
  { id: 3, img: Person3, alt: 'Team member 3', style: styles.avatar3 },
  { id: 4, img: Person4, alt: 'Team member 4', style: styles.avatar4 },
  { id: 5, img: Person5, alt: 'Team member 5', style: styles.avatar5 },
  { id: 6, img: Person6, alt: 'Team member 6', style: styles.avatar6 },
  { id: 7, img: Person7, alt: 'Team member 7', style: styles.avatar7 },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      {/* Decorative blobs */}
      <div className={styles.blobPink} aria-hidden="true" />
      <div className={styles.blobYellow} aria-hidden="true" />

      {/* Decorative squiggle SVG left */}
      <svg className={styles.squiggle} viewBox="0 0 60 120" fill="none" aria-hidden="true">
        <path d="M30 10 C10 30, 50 50, 30 70 C10 90, 50 110, 30 130"
          stroke="#111" strokeWidth="2.5" fill="none"
          strokeLinecap="round"
          style={{ strokeDasharray: 300, strokeDashoffset: 300, animation: 'drawLine 1.8s ease 0.5s forwards' }}
        />
      </svg>

      {/* Purple teardrop */}
      <div className={styles.tearDrop} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Headline */}
        <div className={styles.headlineWrap}>
          <h1 className={styles.headline}>
            The thinkers and doers{' '}
            <span className={styles.hlPink}>were changing</span>{' '}
            the <span className={styles.hlGreen}>status</span> Quo with
          </h1>
          <p className={styles.sub}>
            We are a team of strategists, designers, communicators, and researchers.
            Together, we believe progress only happens when you refuse to play things safe.
          </p>
        </div>

        {/* Floating avatars */}
        <div className={styles.avatarField} aria-label="Our team members">
          {AVATARS.map((av) => (
            <div key={av.id} className={`${styles.avatarWrap} ${av.style}`}>
              <img
                src={av.img}
                alt={av.alt}
                className={styles.avatarImg}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
