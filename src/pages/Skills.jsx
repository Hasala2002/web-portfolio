import React from 'react'
import PageWrapper from '../utilities/PageWrapper'
import styles from './styles/Skills.module.scss'

import { SkillGroups } from "../utilities/Data.js"

const Skills = () => {
    return (
    <PageWrapper>
        <div className={styles.skillsPage}>
            <h1>What I can do</h1>
            <span className="kaomoji">Wait, what can I do? (￣ロ￣;)</span>
            {SkillGroups.map(group => (
                <section className={styles.group} key={group.title}>
                    <div className={styles.groupHead}>
                        <h2>{group.title}</h2>
                        <span className="label">{group.note}</span>
                    </div>
                    <div className={styles.skillsGrid}>
                        {group.skills.map(skill => {
                            const Icon = skill.Icon
                            return (
                                <div className={styles.skillsCard} key={skill.title}>
                                    {skill.img
                                        ? <img src={skill.img} alt="" />
                                        : <div className={styles.icon} style={skill.color ? {color: skill.color} : undefined}><Icon /></div>
                                    }
                                    <span>{skill.title}</span>
                                </div>
                            )
                        })}
                    </div>
                </section>
            ))}
        </div>
    </PageWrapper>
  )
}

export default Skills
