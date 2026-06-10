import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about} id="studio">
      <div className={styles.container}>

        {/* Block 1 — left text, right image */}
        <div className={`${styles.block} reveal`}>
          <div className={styles.textCol}>
            <h2 className={styles.heading}>
              Tomorrow should<br />
              be better than <span className={styles.hlYellow}>today</span>
            </h2>
            <p className={styles.body}>
              We are a team of strategists, designers, communicators, and researchers.
              Together, we believe that progress only happens when you refuse to play things safe.
            </p>
            <a href="#services" className={styles.readMore}>
              Read more
              <span className={styles.readLine} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.imageCol}>
            {/* Red triangle decoration */}
            <div className={`${styles.triangle} ${styles.triangleTopRight}`} aria-hidden="true" />
            <div className={styles.circleImg}>
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop"
                alt="Business meeting"
              />
            </div>
          </div>
        </div>

        {/* Curved connector line */}
        <div className={styles.curveWrap} aria-hidden="true">
          <svg viewBox="0 0 600 120" fill="none" className={styles.curveSvg}>
            <path
              d="M 0 80 Q 150 0, 300 60 Q 450 120, 600 40"
              stroke="#ef4444"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              style={{
                strokeDasharray: 700,
                strokeDashoffset: 700,
                animation: 'drawLine 2s ease 0.3s forwards',
              }}
            />
          </svg>
        </div>

        {/* Block 2 — left image, right text */}
        <div className={`${styles.block} ${styles.blockReverse} reveal`}>
          <div className={styles.imageCol}>
            <div className={`${styles.triangle} ${styles.triangleBottomLeft}`} aria-hidden="true" />
            <div className={styles.circleImg}>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop"
                alt="Team collaborating"
              />
            </div>
            <div className={`${styles.triangle} ${styles.triangleBottomRight}`} aria-hidden="true" />
          </div>

          <div className={styles.textCol}>
            <h2 className={styles.heading}>
              See <span className={styles.hlUnderline}>how we can</span><br />
              help you progress
            </h2>
            <p className={styles.body}>
              We add a layer of fearless insights and action that allows change makers
              to accelerate their progress in areas such as brand, design, digital,
              comms, and social research.
            </p>
            <a href="#services" className={styles.readMore}>
              Read more
              <span className={styles.readLine} aria-hidden="true" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
