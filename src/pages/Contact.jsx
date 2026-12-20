import PageWrapper from "../utilities/PageWrapper"
import styles from "./styles/Contact.module.scss"
import { TbMail, TbBrandLinkedin, TbBrandGithub, TbMapPin, TbArrowUpRight } from "react-icons/tb"


const Contact = () => {
  return (
    <PageWrapper>
        <div className={styles.contactPage}>
            <h1>Get in touch.</h1>
            <div className="kaomoji">Love to hear from you! („• ᴗ •„)</div>
            <div className={styles.layout}>
                <form action="https://formsubmit.co/4b72abe7bde050d0c75c609feebab7d9" method="POST">
                    <input type="hidden" name="_next" value="https://hasala2002.netlify.app/contact" />
                    <input type="hidden" name="_subject" value="New submission!" />
                    <input type="text" name="_honey" style={{display: "none"}} />
                    <div className={styles.inputs}>
                        <div className={styles.input}>
                            <label htmlFor="name">Full Name</label>
                            <input type="text" name="name" id="name" placeholder="John Smith" required />
                        </div>
                        <div className={styles.input}>
                            <label htmlFor="email">Email</label>
                            <input type="email" name="email" id="email" placeholder="john@example.com" required />
                        </div>
                    </div>
                    <div className={styles.input}>
                        <label htmlFor="message">Message</label>
                        <textarea name="message" id="message" placeholder="Type out your message here..." required></textarea>
                    </div>
                    <button type="submit" className="btn">Submit Message</button>
                </form>
                <aside className={styles.direct}>
                    <span className="label">or find me here</span>
                    <a href="mailto:hhasala2002@gmail.com">
                        <TbMail /> <span>hhasala2002@gmail.com</span> <TbArrowUpRight />
                    </a>
                    <a href="https://www.linkedin.com/in/hasala-heiyanthuduwa/" target="_blank" rel="noreferrer">
                        <TbBrandLinkedin /> <span>in/hasala-heiyanthuduwa</span> <TbArrowUpRight />
                    </a>
                    <a href="https://github.com/Hasala2002" target="_blank" rel="noreferrer">
                        <TbBrandGithub /> <span>Hasala2002</span> <TbArrowUpRight />
                    </a>
                    <div className={styles.place}>
                        <TbMapPin /> Sugar Land, Texas
                    </div>
                </aside>
            </div>
        </div>
    </PageWrapper>
  )
}

export default Contact
