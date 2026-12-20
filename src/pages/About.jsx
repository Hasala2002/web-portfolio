import React from 'react'
import PageWrapper from '../utilities/PageWrapper'
import styles from './styles/About.module.scss'
// the photo lives in /public, so it is served from the site root
const profile = '/Media.jpg'
import { Link } from "react-router-dom";
import { IoRocket } from 'react-icons/io5';
import { TbMapPin, TbSchool, TbTrophy } from 'react-icons/tb';
import { Journey, Wins } from '../utilities/Data.js'

const About = () => {
  return (
    <PageWrapper>
        <div className={styles.aboutPage}>
            <h1>About me</h1>
            <span className="kaomoji">Hello there ( ﾟ▽ﾟ )/</span>
            <div className={styles.info}>
                <div className={styles.image}>
                    <img src={profile} alt="Hasala Heiyanthuduwa" />
                    <div className={styles.facts}>
                        <span><TbMapPin /> Sugar Land, Texas</span>
                        <span><TbSchool /> University of Houston '26</span>
                    </div>
                </div>
                <div className={styles.paras}>
                <p>I've been coding and programming for 10+ years and dabbled in a lot different technologies. It started in an amazing ICT society at my school in Sri Lanka, where I went from building the live score app for our annual cricket match to running the whole society as its president, and where I got to apply, improve and evolve my skills in Programming, Web Design & Development and UI/UX Designs.</p>
                <p>These days I'm in Texas, freshly graduated from the University of Houston with a B.S. in Computer Information Systems, and building things like an automation terminal for a fuel oil testing lab and an end-to-end encrypted chat app.</p>
                <p>I also do freelance work occasionally.</p>
                </div>
            </div>

            <section className={styles.section}>
              <div className={styles.sectionHead}>
                <h2>Small wins</h2>
                <span className="kaomoji">humble brag corner ヽ(•‿•)ノ</span>
              </div>
              <div className={styles.wins}>
                {Wins.map(win => (
                  <div className={styles.win} key={win.title}>
                    <div className={styles.winPlace}><TbTrophy /> {win.place} place</div>
                    <div className={styles.winTitle}>{win.title}</div>
                    <div className={styles.winNote}>{win.note}</div>
                  </div>
                ))}
                <div className={styles.win}>
                  <div className={styles.winPlace}><TbSchool /> Class of 2026</div>
                  <div className={styles.winTitle}>Summa Cum Laude</div>
                  <div className={styles.winNote}>B.S. Computer Information Systems, University of Houston</div>
                </div>
              </div>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHead}>
                <h2>How I got here</h2>
                <span className="kaomoji">the scenic route (￣▽￣)ノ</span>
              </div>
              <ol className={styles.journey}>
                {Journey.map(step => (
                  <li key={step.title}>
                    <span className={`label ${styles.time}`}>{step.time}</span>
                    <div className={styles.step}>
                      <div className={styles.stepTitle}>{step.title}</div>
                      <div className={styles.stepRole}>{step.role} · {step.place}</div>
                      <p>{step.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <div className={styles.freelance}>
              <div className={styles.heroTitle}>Got a new idea?</div>
              <div className={styles.content}>but finding it difficult to get started? Let me help you with the nitty gritty technical work.</div>
              <Link to="/contact">Let's talk <IoRocket /></Link>
            </div>
        </div>
    </PageWrapper>
  )
}

export default About
