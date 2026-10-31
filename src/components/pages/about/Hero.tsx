import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="about-hero-heading">
      <div className={`xag-section-inner ${styles.inner}`}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>About XAG Properties</span>
          <h1 id="about-hero-heading">
            Local insight.
            <br />A broader vision.
          </h1>
        </div>
        <div className={styles.art} aria-hidden="true">
          <div className={styles.mark} />
        </div>
        <p className={styles.introduction}>
          We connect people, properties, and possibilities. XAG Properties
          brings local market knowledge and a thoughtful approach to commercial
          real estate across Houston and Southeast Texas.
        </p>
        <dl className={styles.facts}>
          <div>
            <dt>Our focus</dt>
            <dd>
              Commercial
              <br />
              real estate
            </dd>
          </div>
          <div>
            <dt>Our market</dt>
            <dd>
              Houston &amp;
              <br />
              Southeast Texas
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
