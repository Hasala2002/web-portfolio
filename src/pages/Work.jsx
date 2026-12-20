import styles from './styles/Work.module.scss'
import PageWrapper from '../utilities/PageWrapper'
import { Link } from "react-router-dom";
import { TbArrowUpRight } from "react-icons/tb";
import { WorkDB } from '../utilities/Data.js'
import { photos } from '../img/graphic/photos';

const categories = [
  { id: "fullstack", title: "Full Stack Projects" },
  { id: "uiux", title: "UI/UX Designs" },
  { id: "webtools", title: "Web Tools" },
  { id: "freelance", title: "Freelance Projects" },
  { id: "graphicdesign", title: "Graphic Design" },
]

const countFor = (id) =>
  id === "graphicdesign" ? `${photos.length} pieces` : `${WorkDB[id].work.length} projects`

const Work = () => {
  return (
    <PageWrapper>
        <div className={styles.workPage}>
            <h1>[Selected] Work</h1>
            <div className="kaomoji">I work sometimes (*˘︶˘*)</div>
            <div className={styles.workGrid}>
                {categories.map(category => (
                    <Link to={`/work/${category.id}`} className={styles.workCard} key={category.id}>
                        <div className={styles.workCardHead}>
                            <span>{category.title}</span>
                            <span className="label">{countFor(category.id)} <TbArrowUpRight /></span>
                        </div>
                        <div data-id={category.id} className={styles.workPreview}></div>
                    </Link>
                ))}
            </div>
        </div>
    </PageWrapper>
  )
}

export default Work
