import { useState } from 'react';
import styles from './Testimonials.module.css';

import customer1 from '../assets/customer1.jpg';
import customer2 from '../assets/customer2.jpg';
import customer3 from '../assets/customer3.jpg';
import side1 from '../assets/side1.jpg';
import side2 from '../assets/side2.jpg';
import side3 from '../assets/side3.jpg';
import side4 from '../assets/side4.jpg';
import side5 from '../assets/side5.jpg';
import side6 from '../assets/side6.jpg';

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Elementum delivered the site within the timeline they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hadn't used, which have also proved to be easy to use and reliable.",
    name: 'James Whitfield',
    role: 'CEO, TechForward',
    img: customer1,
  },
  {
    id: 2,
    quote:
      "Working with Elementum transformed how we approach digital strategy. Their fearless thinking pushed us beyond our comfort zone, and the results spoke for themselves — a 3x improvement in lead conversion.",
    name: 'Aisha Okonkwo',
    role: 'Head of Marketing, Nexus',
    img: customer2,
  },
  {
    id: 3,
    quote:
      "The Elementum team brought a level of craft and strategic clarity we hadn't seen before. They don't just execute — they think alongside you and challenge assumptions in the best way possible.",
    name: 'Carlos Mendes',
    role: 'Founder, Crestline Studio',
    img: customer3,
  },
];

const SIDE_AVATARS_LEFT  = [side1, side2, side3];
const SIDE_AVATARS_RIGHT = [side4, side5, side6];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const t = TESTIMONIALS[active];

  return (
    <section className={styles.section} id="testimonials">

      {/* Side avatars left */}
      <div className={`${styles.sideAvatars} ${styles.left} reveal-children`}>
        {SIDE_AVATARS_LEFT.map((img, i) => (
          <div key={i} className={styles.sideAvatar}>
            <img src={img} alt={`Customer ${i + 1}`} />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className={styles.content}>
        <div className={`${styles.titleWrap} reveal`}>
          <h2 className={styles.title}>
            What our customer<br />
            says <span className={styles.hlGreen}>About Us</span>
          </h2>
        </div>

        <div className={`${styles.card} reveal`}>
          <span className={styles.quoteOpen} aria-hidden="true">"</span>
          <p key={t.id} className={styles.quoteText}>
            {t.quote}
          </p>
          <span className={styles.quoteClose} aria-hidden="true">"</span>
        </div>

        {/* Dots navigation */}
        <div className={styles.dots} role="tablist" aria-label="Testimonials">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === active}
              aria-label={`Testimonial ${i + 1}`}
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>

        {/* Name and avatar below quote */}
        <div className={styles.attribution}>
          <div className={styles.attrAvatar}>
            <img src={t.img} alt={t.name} />
          </div>
          <div>
            <p className={styles.attrName}>{t.name}</p>
            <p className={styles.attrRole}>{t.role}</p>
          </div>
        </div>
      </div>

      {/* Side avatars right */}
      <div className={`${styles.sideAvatars} ${styles.right} reveal-children`}>
        {SIDE_AVATARS_RIGHT.map((img, i) => (
          <div key={i} className={styles.sideAvatar}>
            <img src={img} alt={`Customer ${i + 4}`} />
          </div>
        ))}
      </div>

    </section>
  );
}