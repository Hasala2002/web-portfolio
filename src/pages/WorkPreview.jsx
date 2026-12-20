import React from "react";
import styles from "./styles/WorkPreview.module.scss";
import { IoCloseCircle } from "react-icons/io5";

const tagColors = {
  ["node js"]: "#0F9D58",
  ["adobe dimension"]: "#0F9D58",
  ["ejs"]: "#F4B400",
  ["javascript"]: "#F4B400",
  ["jquery"]: "#F4B400",
  ["socket io"]: "#DB4437",
  ["figma"]: "#DB4437",
  ["peer js"]: "#DB4437",
  ["react"]: "#4285F4",
  ["react native"]: "#4285F4",
  ["css"]: "#4285F4",
  ["redux"]: "#3b5bdb",
  ["parcel js"]: "#3b5bdb",
  ["firebase"]: "#f25a51",
  ["html"]: "#f16529",
  ["ionic capacitor"]: "#3880FF",
  ["scss"]: "#E3056C",
  ["wordpress"]: "#1e1e1e",
  ["tauri"]: "#ffc131",
  ["typescript"]: "#377cc8",
  ["flask"]: "#080808",
  ["python"]: "#3d74a3",
  ["serial"]: "#5f6368",
  ["fastify"]: "#1e1e1e",
  ["postgres"]: "#336791",
  ["redis"]: "#d82c20",
  ["web sockets"]: "#DB4437",
  ["express js"]: "#1e1e1e",
  ["sass"]: "#E3056C",
  ["sqlite3"]: "#0f80cc",
};

const WorkPreview = ({ work, setWork }) => {
  return (
    <>
      <div className={styles.mainTitle}>
        <h1>{work.title}</h1>
        <div
          className={styles.closeIcon}
          onClick={() => {
            setWork(undefined);
          }}
        >
          <IoCloseCircle />
        </div>
      </div>
      {work.img && (
        <img className={styles.articleImg} src={work.img} alt={work.title} />
      )}
      <span className={styles.title}>description</span>
      <p className={styles.text}>{work.desc}</p>
      <p className={`${styles.text} ${styles.time}`}>{work.time}</p>
      <span className={styles.title}>technologies used</span>
      <div className={styles.tags}>
        {work.tags &&
          work.tags.map((tag) => {
            return (
              <div
                key={tag}
                style={{ backgroundColor: tagColors[`${tag}`] }}
                className={styles.tag}
              >
                {tag}
              </div>
            );
          })}
      </div>
      {work.links && (
        <>
          <span className={styles.title}>useful links</span>
          {work.links.map((link) => {
            return (
              <a
                key={link}
                className={styles.linkForWork}
                href={link}
                target="_blank"
                rel="noreferrer"
              >
                {link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
              </a>
            );
          })}
        </>
      )}
    </>
  );
};

export default WorkPreview;
