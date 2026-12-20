import arke from "../img/work/arke.png";
import bomlivescore from "../img/work/bomlivescore.png";
import c19st from "../img/work/c19st.png";
import catalyst from "../img/work/catalyst.png";
import catalystfusion from "../img/work/catalystfusion.png";
import chronos from "../img/work/chronos.png";
import eve from "../img/work/eve.png";
import mythicon from "../img/work/mythicon.png";
import nytevision from "../img/work/nytevision.png";
import panthera from "../img/work/panthera.png";
import parceljsboilerplate from "../img/work/parceljsboilerplate.png";
import prizegiving from "../img/work/prizegiving.png";
import telegramtextformatter from "../img/work/telegramtextformatter.png";
import wanderer from "../img/work/wanderer.png";
import graphisort from "../img/work/graphisort.png";
import crtrctprcl from "../img/work/crtrctprcl.png";
import techrev from "../img/work/techrev.png";
import mihrealty from "../img/work/mihrealty.png";
import costa from "../img/work/costa.png";
import primestar from "../img/work/primestar.png";
import skylounge from "../img/work/skylounge.png";
import koolkarni from "../img/work/koolkarni.png";
import lablink from "../img/work/lablink.svg";
import sightscreen from "../img/work/sightscreen.svg";

export const WorkDB = {
  fullstack: {
    title: "Full Stack Projects",
    work: [
      {
        title: "Sightscreen",
        img: sightscreen,
        desc: "See the game clearly. Sightscreen is a multi-tenant live cricket scoring platform: cricket clubs subscribe, manage their teams and fixtures, and score matches live from a web console, while fans discover, pin and follow those matches in the mobile app with realtime updates and push notifications. It grew out of the single-match live score app I used to build for my school's annual cricket match, rebuilt from the ground up as a monorepo with one shared scoring engine.",
        tags: ["typescript", "react", "react native", "fastify", "postgres", "redis"],
        time: "Aug 2026 - present",
      },
      {
        title: "Lab Automation Terminal",
        img: lablink,
        desc: "A custom software terminal for an oil analysis laboratory that integrates and automates multiple fuel oil testing devices over serial. It has its own authentication system and API integration for generating and uploading test reports, and runs on a small Python + React framework I put together for a modern, user-friendly UI.",
        tags: ["python", "serial", "react"],
        time: "Jul 2025",
      },
      {
        title: "SkyLounge",
        img: skylounge,
        desc: "SkyLounge is a in-flight entertainment system built for the aviation industry which includes a multiple features targeted toward a premium user experience. It was built by a team of 4 for the TAMUHack 2025 hackathon",
        tags: ["tauri", "typescript", "flask", "python", "react", "sqlite3"],
        links: [
          "https://devpost.com/software/american-airlines-in-flight-entertainment",
          "https://github.com/Dynamic6448/tamuhack-2025",
        ],
        time: "Jan 2025",
      },
      {
        title: "Arkē",
        img: arke,
        desc: "With Arkē Chat you can create your own disposable chatroom, invite other people to chat with you and not worry about anyone else snooping into your conversation. Messages are end-to-end encrypted with a custom architecture, and nothing is saved.",
        tags: ["react", "web sockets", "express js"],
        links: ["https://arkechat.live", "https://github.com/Hasala2002/arke"],
        time: "Jun 2021 - present",
      },
      {
        title: "BOM Live Score App",
        img: bomlivescore,
        desc: "With another partner, I built the 2021 new rendition of an yearly tradition to make a live scoreboard app for my school's annual cricket tournament. Though it was never released because of the pandemic (> _ <). I was also a junior developer in the 2020 rendition.",
        tags: ["node js", "react native", "firebase"],
        links: [
          "https://play.google.com/store/apps/details?id=io.acicts.live.bom",
        ],
        time: "Mar 2021",
      },
      {
        title: "Catalyst Fusion",
        img: catalystfusion,
        desc: "Zoom Clone I build specifically to be used as alternative in my LMS i built for an Hackathon, had a built in chatbox and basic video call features",
        tags: ["node js", "ejs", "socket io", "peer js"],
        time: "Jan 2021",
      },
      {
        title: "Catalyst.LMS",
        img: catalyst,
        desc: "CATALYST.LMS Learning Management System is an easy-to-use LMS designed for easy management of online classes and assignments, for both the teachers and the students. We hope to create a free flowing UI/UX that improves the efficiency and speed of work done by online schools. It was built by a team of 5 for School Hackathon",
        tags: ["node js", "react", "redux", "firebase"],
        links: ["https://untitledlms-5029c.web.app"],
        time: "Oct 2020",
      },
      {
        title: "Prize Giving Presentation",
        img: prizegiving,
        desc: "In wake of not being able to use powerpoint due a constant animated backgroud and the sheer number of students in our school, I built a dashboard/display of sorts to control and display name and prize titles with everthing being customizable via a simple and easy to use dashboard",
        tags: ["jquery", "sass", "firebase"],
        links: ["https://ibb.co/5xjW0rw"],
        time: "Sep 2020",
      },
      {
        title: "Eve",
        img: eve,
        desc: "Eve is a event planning and sharing app I made for personal use, also as a learning project for React. Also included weather information via APIs",
        tags: ["node js", "react", "redux", "firebase"],
        time: "Jun 2020",
      },
    ],
  },
  uiux: {
    title: "UI/UX Designs",
    work: [
      {
        title: "Nytevision",
        img: nytevision,
        desc: "The perfect site for Cyber Security software. Designed in Figma and Coded for school website competition.",
        tags: ["html", "css", "javascript", "figma"],
        links: [
          "https://nytevision.netlify.app/",
          "https://github.com/Hasala2002/NyteVision-Static",
        ],
        time: "Mar 2021",
      },
      {
        title: "Mythicon",
        img: mythicon,
        desc: "Imaginary site for toy company. Designed in Figma and Coded for school website competition.",
        tags: ["html", "css", "javascript", "figma"],
        links: [
          "https://hasala2002.github.io/Mythicon/",
          "https://github.com/Hasala2002/Mythicon",
        ],
        time: "Nov 2020",
      },
      {
        title: "The Wanderer",
        img: wanderer,
        desc: "The ultimate professional travel blog site. Designed in Figma and Coded for school website competition.",
        tags: ["html", "css", "javascript", "figma"],
        links: [
          "https://the-wanderer-travelling-blog.netlify.app/",
          "https://github.com/Hasala2002/the-wanderer",
        ],
        time: "Oct 2021",
      },
      {
        title: "Arkē",
        img: arke,
        desc: "With Arkē Chat you can create your own disposable chatroom, invite other people to chat with you and not worry about anyone else snooping into your conversation. Messages are end-to-end encrypted with a custom architecture, and nothing is saved.",
        tags: ["react", "web sockets", "express js"],
        links: ["https://arkechat.live", "https://github.com/Hasala2002/arke"],
        time: "Jun 2021 - present",
      },
    ],
  },
  webtools: {
    title: "Web Tools",
    work: [
      {
        title: "Chronos",
        img: chronos,
        desc: "Chronos is a light weight time and date string manipulation function. It is more or less a clone of moment js, and I built it to understand npm packages more. Its the first open source npm package I made.",
        tags: ["node js"],
        links: [
          "https://www.npmjs.com/package/@hasala2002/chronos",
          "https://github.com/Hasala2002/chronos",
        ],
        time: "Dec 2020",
      },
      {
        title: "create-react-parcel",
        img: crtrctprcl,
        desc: "This is a simple Parcel React JS boilerplate project for anyone to use. I got tired of the bulky and ever so annoying create-react-app, so I built my own using the Parcel bundler system, and shared it to the world as an open source npm project",
        tags: ["node js", "parcel js"],
        links: [
          "https://www.npmjs.com/package/@hasala2002/create-react-parcel",
          "https://github.com/Hasala2002/create-react-parcel",
        ],
        time: "Aug 2022",
      },
      {
        title: "Parcel JS Boilerplate",
        img: parceljsboilerplate,
        desc: "This is a simple Parcel JS boilerplate project for anyone to use. I built to learn more about Parcel JS and ended up sharing this very basic setup boilerplate as an open source repository",
        tags: ["node js", "parcel js"],
        links: ["https://github.com/Hasala2002/parcel-boilerplate"],
        time: "Oct 2021",
      },
      {
        title: "C19ST",
        img: c19st,
        desc: "Covid 19 status tracker I build for Sri Lanka, while stuck in the pandemic.",
        tags: ["html", "css", "jquery"],
        links: [
          "https://c19st.netlify.app",
          "https://github.com/Hasala2002/c19st",
        ],
        time: "May 2021",
      },
      {
        title: "Graphisort",
        img: graphisort,
        desc: "Website that visualizes sorting algorithms, that I built to understand the algorithms a bit more.",
        tags: ["html", "css", "jquery"],
        links: [
          "https://graphisort.netlify.app",
          "https://github.com/Hasala2002/graphisort",
        ],
        time: "Aug 2021",
      },
      {
        title: "Telegram Text Formatter",
        img: telegramtextformatter,
        desc: "A very niche use case site, where you can edit text messages in the native Telegram markdown text format",
        tags: ["html", "css", "jquery"],
        links: [
          "https://telegram-format.netlify.app/",
          "https://github.com/Hasala2002/Telegram-Text-Formatter",
        ],
        time: "Jun 2021",
      },
    ],
  },
  freelance: {
    title: "Freelance",
    work: [
      {
        title: "Panthera",
        img: panthera,
        desc: "Webapp / Android app designed and built for local Leo Club. It was a simple social media app with a live chat room, event posts and other information about the club",
        tags: ["react", "scss", "ionic capacitor"],
        links: [
          "https://play.google.com/store/apps/details?id=io.ionic.panthera21",
        ],
        time: "Dec 2020",
      },
      {
        title: "Technology Revolutions",
        img: techrev,
        desc: "Company site built for Technology Revolutions company",
        tags: ["html", "css", "adobe dimension"],
        links: ["http://techrevinc.com"],
        time: "Jun 2022",
      },
      {
        title: "MIHRealty",
        img: mihrealty,
        desc: "Company site built for MIHRealty company",
        tags: ["react", "parcel js", "scss"],
        links: ["http://mihrealty.com"],
        time: "Jul 2022",
      },
      {
        title: "PrimeStar Mortgage",
        img: primestar,
        desc: "Company site built for Primestar Mortgage company",
        tags: ["wordpress"],
        links: ["https://primestarmortgage.com"],
        time: "Jun 2023",
      },
      {
        title: "COSTA",
        img: costa,
        desc: "Company site built for Costa Spring Water company",
        tags: ["react", "parcel js", "scss"],
        links: ["https://costaspringwater.com"],
        time: "Jul 2022",
      },
      {
        title: "KoolKarni Consulting",
        img: koolkarni,
        desc: "Company site built for KoolKarni Consulting LLC company. Design was provided by the Chamidu (Linked below) ",
        tags: ["wordpress"],
        links: [
          "https://koolkarniconsulting.com/",
          "https://www.linkedin.com/in/chamidu-amarasinghe/",
        ],
        time: "Jan 2025",
      },
    ],
  },
};

import css from "../img/skills/css.png";
import figma from "../img/skills/figma.png";
import firebase from "../img/skills/firebase.png";
import gatsby from "../img/skills/gatsby.png";
import github from "../img/skills/github.png";
import html from "../img/skills/html.png";
import js from "../img/skills/js.png";
import jquery from "../img/skills/jquery.png";
import socket from "../img/skills/socket.png";
import python from "../img/skills/python.png";
import node from "../img/skills/node.png";
import parcel from "../img/skills/parcel.png";
import react from "../img/skills/react.png";
import sass from "../img/skills/sass.png";
import sql from "../img/skills/sql.png";
import photoshop from "../img/skills/photoshop.png";
import dimensions from "../img/skills/dimensions.png";
import astro from "../img/skills/astro.png";
import flask from "../img/skills/flask.png";
import ts from "../img/skills/ts.png";
import turbo from "../img/skills/turbo.png";

import {
  SiCplusplus,
  SiCsharp,
  SiDjango,
  SiExpress,
  SiThreedotjs,
  SiPostgresql,
  SiMongodb,
  SiLinux,
  SiGit,
  SiWebrtc,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import { TbApi, TbBrandOauth, TbSparkles } from "react-icons/tb";

// A skill has either an `img` (the original hand-picked icons) or an
// `Icon` component with a brand `color`.
export const SkillGroups = [
  {
    title: "Languages",
    note: "the ones I think in",
    skills: [
      { title: "PYTHON", img: python },
      { title: "JS/ES", img: js },
      { title: "TYPESCRIPT", img: ts },
      { title: "JAVA", Icon: FaJava, color: "#e76f00" },
      { title: "C++", Icon: SiCplusplus, color: "#00599c" },
      { title: "C#", Icon: SiCsharp, color: "#68217a" },
      { title: "SQL/GRAPHQL", img: sql },
      { title: "HTML5", img: html },
      { title: "CSS3", img: css },
      { title: "SASS", img: sass },
    ],
  },
  {
    title: "Frameworks & Libraries",
    note: "the ones I build with",
    skills: [
      { title: "REACT", img: react },
      { title: "NODE JS", img: node },
      { title: "EXPRESS", Icon: SiExpress },
      { title: "DJANGO", Icon: SiDjango, color: "#0c9d6c" },
      { title: "FLASK", img: flask },
      { title: "ASTRO", img: astro },
      { title: "TURBO", img: turbo },
      { title: "THREE JS", Icon: SiThreedotjs },
      { title: "SOCKET IO", img: socket },
      { title: "JQUERY", img: jquery },
      { title: "GATSBY", img: gatsby },
      { title: "PARCEL", img: parcel },
    ],
  },
  {
    title: "Tools & Technologies",
    note: "everything around the code",
    skills: [
      { title: "GIT", Icon: SiGit, color: "#f05032" },
      { title: "GITHUB", img: github },
      { title: "LINUX", Icon: SiLinux },
      { title: "POSTGRES", Icon: SiPostgresql, color: "#4169e1" },
      { title: "MONGODB", Icon: SiMongodb, color: "#47a248" },
      { title: "FIREBASE", img: firebase },
      { title: "AWS", Icon: FaAws, color: "#ff9900" },
      { title: "REST APIS", Icon: TbApi, color: "#4285f4" },
      { title: "OAUTH", Icon: TbBrandOauth },
      { title: "WEBRTC", Icon: SiWebrtc, color: "#db4437" },
      { title: "FIGMA", img: figma },
      { title: "PHOTOSHOP", img: photoshop },
      { title: "DIMENSIONS", img: dimensions },
      { title: "CLAUDE", Icon: TbSparkles, color: "#d97757" },
    ],
  },
];

// ---- About page ----
export const Journey = [
  {
    time: "2024 - 2026",
    title: "University of Houston",
    role: "B.S. in Computer Information Systems",
    note: "Summa Cum Laude",
    place: "Houston, Texas",
  },
  {
    time: "2022 - 2024",
    title: "Houston Community College",
    role: "A.A. in Computer Information Systems",
    note: "Highest Honors",
    place: "Houston, Texas",
  },
  {
    time: "2018 - 2022",
    title: "Freelance Web Developer",
    role: "Self employed",
    note: "A fuel lab automation terminal with DHL & FedEx shipment tracking, a social app for the regional Leo Club (306 C2), and a bunch of company websites.",
    place: "Colombo, Sri Lanka",
  },
  {
    time: "2018 - 2022",
    title: "BPI Cybernetics",
    role: "Junior Developer / Graphic Designer",
    note: "Company website, social media content, and internal demo tools for marketing and sales.",
    place: "Colombo, Sri Lanka",
  },
  {
    time: "2016 - 2021",
    title: "Ananda College ICT Society",
    role: "Member, then President (2020 - 2021)",
    note: "Main developer of the cricket live score app for 3 years, built the prize giving control panel, taught programming to younger students, and led a board of 20+.",
    place: "Colombo, Sri Lanka",
  },
];

export const Wins = [
  {
    place: "1st",
    title: "UH Cloudathon 2025",
    note: "Cybersecurity track, hosted by Confluent",
  },
  {
    place: "1st",
    title: "HCC Hackathon 2023",
    note: "Computer Science Association, Houston Community College",
  },
];

// ---- Home page ----
const pick = (title) => WorkDB.fullstack.work.find((w) => w.title === title);
export const Featured = ["Sightscreen", "Lab Automation Terminal", "Arkē"].map(pick);
