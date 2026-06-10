import styles from './Services.module.css';

const SERVICES = [
  {
    id: 1,
    tag: 'Office of multiple interest content',
    title: 'Collaborative & partnership',
    href: '#',
  },
  {
    id: 2,
    tag: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
    href: '#',
  },
  {
    id: 3,
    tag: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
    href: '#',
  },
  {
    id: 4,
    tag: 'Brand strategy and identity',
    title: 'Building brands that endure',
    href: '#',
  },
  {
    id: 5,
    tag: 'Research & insights',
    title: 'Data-driven decision making',
    href: '#',
  },
];

export default function Services() {
  return (
    <section className={styles.section} id="services">
      {/* Curved decorative line top-right */}
      <svg className={styles.decoLine} viewBox="0 0 200 120" fill="none" aria-hidden="true">
        <path
          d="M 180 10 Q 160 60, 120 90 Q 80 120, 30 100"
          stroke="#ef4444"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          style={{
            strokeDasharray: 400,
            strokeDashoffset: 400,
            animation: 'drawLine 1.8s ease 0.2s forwards',
          }}
        />
      </svg>

      <div className={styles.container}>
        <div className={`${styles.titleWrap} reveal`}>
          <h2 className={styles.title}>
            What we <span className={styles.hlGreen}>can</span><br />
            offer <span className={styles.underlined}>you!</span>
          </h2>
        </div>

        <div className={styles.list}>
          {SERVICES.map((s, i) => (
            <a
              key={s.id}
              href={s.href}
              className={`${styles.row} reveal`}
              style={{ transitionDelay: `${i * 0.08}s` }}
              aria-label={s.title}
            >
              <span className={styles.tag}>{s.tag}</span>
              <span className={styles.rowTitle}>{s.title}</span>
              <span className={styles.arrow} aria-hidden="true">
                <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
                  <path d="M0 8H20M13 1L20 8L13 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
