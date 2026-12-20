import React from 'react'
import { SiGithub, SiInstagram, SiBehance, SiLinkedin } from "react-icons/si";

const Footer = () => {
  return (
    <footer>
       <span className="title">Hasala Heiyanthuduwa</span>
       <a className="email" href="mailto:hhasala2002@gmail.com">hhasala2002@gmail.com</a>

       <div className="socials">
            <a href="https://github.com/Hasala2002" target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub /></a>
            <a href="https://www.linkedin.com/in/hasala-heiyanthuduwa/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><SiLinkedin /></a>
            <a href="https://www.instagram.com/hasala2002/" target="_blank" rel="noreferrer" aria-label="Instagram"><SiInstagram /></a>
            <a href="https://behance.net/gallery/135267581/Portfolio" target="_blank" rel="noreferrer" aria-label="Behance"><SiBehance /></a>
       </div>
       <div className="disclaimer with-tooltip" data-tooltip-content="Well, Obviously...">Made by me. ٩(˘◡˘)۶</div>
    </footer>
  )
}

export default Footer
