import styles from "./styles/Home.module.scss";
import PageWrapper from "../utilities/PageWrapper";
import Chat from "./herocards/Chat";
import Dash from "./herocards/Dash";
import Shop from "./herocards/Shop";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { TbArrowRight } from "react-icons/tb";
import { Featured } from "../utilities/Data.js";

function useInterval(callback, delay) {
  const savedCallback = useRef();

  // Remember the latest callback.
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up the interval.
  useEffect(() => {
    let id = setInterval(() => {
      savedCallback.current();
    }, delay);
    return () => clearInterval(id);
  }, [delay]);
}

const stats = [
  { big: "10+", unit: "years", text: "of writing code, and still not bored of it" },
  { big: "Summa", unit: "cum laude", text: "B.S. in Computer Information Systems, University of Houston" },
  { big: "1st", unit: "place", text: "UH Cloudathon 2025, cybersecurity track" },
  { big: "1st", unit: "place", text: "HCC Computer Science Association Hackathon 2023" },
];

const Home = () => {
  const [heroCardNo, setHeroCardNo] = useState(0);

  useInterval(() => {
    if (heroCardNo !== 2) {
      setHeroCardNo(heroCardNo + 1);
    } else {
      setHeroCardNo(0);
    }
  }, 5000);

  return (
    <PageWrapper>
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h3>Hello, I'm Hasala</h3>
          <h1>
            <span className={styles.squiggle}>
              Full Stack
              <svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 9 C 28 2, 46 13, 72 7 S 118 2, 146 8 S 196 13, 222 6 S 272 3, 297 8" />
              </svg>
            </span>{" "}
            Developer,
          </h1>
          <h4>
            <span>
              <span>U</span>
              <span>I</span>&nbsp;&&nbsp;<span>U</span>
              <span>X</span>&nbsp;
            </span>
            Designer, & in general, a nerd.
          </h4>
          <div className={styles.heroActions}>
            <Link to="/work" className="btn">
              See my work <TbArrowRight />
            </Link>
            <Link to="/contact" className="btn ghost">
              Say hello
            </Link>
          </div>
        </div>
        <div className={styles.heroAnim}>
          <div className={styles.heroCard}>
            <AnimatePresence mode="wait">
              {heroCardNo === 0 && <Chat />}
              {heroCardNo === 1 && <Dash />}
              {heroCardNo === 2 && <Shop />}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>The short version</h2>
          <span className="kaomoji">numbers, because why not (•̀ᴗ•́)و</span>
        </div>
        <div className={styles.stats}>
          {stats.map((stat) => (
            <div className={styles.stat} key={stat.text}>
              <div className={styles.statBig}>
                {stat.big}
                <span>{stat.unit}</span>
              </div>
              <p>{stat.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Lately I've been building</h2>
          <Link to="/work" className={styles.more}>
            all work <TbArrowRight />
          </Link>
        </div>
        <div className={styles.featured}>
          {Featured.map((work) => (
            <Link to="/work/fullstack" className={styles.featureCard} key={work.title}>
              {work.img ? (
                <div
                  className={styles.featureImg}
                  style={{ backgroundImage: `url(${work.img})` }}
                ></div>
              ) : (
                <div className={`${styles.featureImg} ${styles.noImg}`}>
                  <span>&gt;_ {work.title.toLowerCase()}</span>
                </div>
              )}
              <div className={styles.featureBody}>
                <div className={styles.featureTitle}>
                  <span>{work.title}</span>
                  <span className="label">{work.time}</span>
                </div>
                <p>{work.desc}</p>
                <div className={styles.featureTags}>
                  {work.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
};

export default Home;
