import { useState } from "react";
import {
  SiReact, SiNextdotjs, SiJavascript, SiTailwindcss,
  SiHtml5, SiNodedotjs, SiExpress, SiMongodb,
  SiDocker, SiPostman, SiGit, SiTypescript, SiGithub,
} from "react-icons/si";
import { FaCss3Alt, FaCode } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { TbApi } from "react-icons/tb";
import { BsShieldLock } from "react-icons/bs";
import { Helmet } from "react-helmet-async";

const allSkills = [
  /* Frontend */
  { name: "React.js",     icon: <SiReact />,       color: "#61dafb", cat: "Frontend" },
  { name: "Next.js",      icon: <SiNextdotjs />,   color: "#1d1d1f", cat: "Frontend" },
  { name: "JavaScript",   icon: <SiJavascript />,  color: "#f7df1e", cat: "Frontend" },
  { name: "TypeScript",   icon: <SiTypescript />,  color: "#3178c6", cat: "Frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38bdf8", cat: "Frontend" },
  { name: "HTML5",        icon: <SiHtml5 />,       color: "#e34f26", cat: "Frontend" },
  { name: "CSS3",         icon: <FaCss3Alt />,     color: "#1572b6", cat: "Frontend" },
  /* Backend */
  { name: "Node.js",      icon: <SiNodedotjs />,   color: "#3c873a", cat: "Backend" },
  { name: "Express.js",   icon: <SiExpress />,     color: "#888",    cat: "Backend" },
  { name: "REST APIs",    icon: <TbApi />,          color: "#0071e3", cat: "Backend" },
  { name: "JWT Auth",     icon: <BsShieldLock />,  color: "#6e3fdb", cat: "Backend" },
  /* Database */
  { name: "MongoDB",      icon: <SiMongodb />,     color: "#47a248", cat: "Database" },
  /* Tools */
  { name: "Git",          icon: <SiGit />,         color: "#f05033", cat: "Tools" },
  { name: "GitHub",       icon: <SiGithub />,      color: "#1d1d1f", cat: "Tools" },
  { name: "Postman",      icon: <SiPostman />,     color: "#ff6c37", cat: "Tools" },
  { name: "Docker",       icon: <SiDocker />,      color: "#2496ed", cat: "Tools" },
  { name: "VS Code",      icon: <VscVscode />,     color: "#007acc", cat: "Tools" },
];

const cats = ["All", "Frontend", "Backend", "Database", "Tools"];

const catColors = {
  Frontend: { active: "#0071e3", badge: "badge-blue" },
  Backend:  { active: "#1d9e49", badge: "badge-green" },
  Database: { active: "#1d9e49", badge: "badge-green" },
  Tools:    { active: "#bf4800", badge: "badge-orange" },
};

const Skills = () => {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? allSkills : allSkills.filter(s => s.cat === active);

  return (
    <div className="enter space-y-5">

      <Helmet>
        <title>Skills — Subhash Sagar Singh | MERN Stack Developer</title>
        <meta name="description" content="Technical skills and expertise of Subhash Sagar Singh — React, Node.js, MongoDB, Tailwind CSS, and more." />
        <link rel="canonical" href="https://portfolio-subhash-ecru.vercel.app/skills" />
        <meta property="og:title" content="Skills — Subhash Sagar Singh" />
        <meta property="og:description" content="Technical skills and expertise of Subhash Sagar Singh — React, Node.js, MongoDB, Tailwind CSS, and more." />
        <meta property="og:url" content="https://portfolio-subhash-ecru.vercel.app/skills" />
        <meta property="og:image" content="https://portfolio-subhash-ecru.vercel.app/src/assets/portfolio/profile-1.png" />
      </Helmet>

      {/* Header */}
      <div>
        <span className="t-label text-[#0071e3] dark:text-[#2997ff]">Expertise</span>
        <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">Technical Skills</h1>
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-1.5">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-all duration-100 ${
              active === c
                ? "bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-[#1d1d1f] border-transparent"
                : "bg-white dark:bg-[#1c1c1e] border-[#e5e5ea] dark:border-[#2d2d2f] text-[#1d1d1f] dark:text-[#ebebf0] hover:border-[#c7c7cc] dark:hover:border-[#3a3a3c]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Icon grid — NO progress bars */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-2">
        {visible.map(({ name, icon, color }) => (
          <div
            key={name}
            className="flex flex-col items-center gap-2 py-3 px-1 rounded-[12px]
              bg-white dark:bg-[#1c1c1e]
              border border-[#e5e5ea] dark:border-[#2d2d2f]
              hover:border-[#c7c7cc] dark:hover:border-[#3a3a3c]
              transition-colors duration-100 text-center"
          >
            <span className="text-[24px] leading-none" style={{ color }}>{icon}</span>
            <span className="text-[10px] font-medium text-[#1d1d1f] dark:text-[#ebebf0] leading-tight">
              {name}
            </span>
          </div>
        ))}
      </div>

      {/* Category breakdown cards */}
      <div className="bento grid-cols-1 sm:grid-cols-2">
        {[
          {
            title: "Frontend",
            badge: "badge-blue",
            color: "#0071e3",
            items: ["React.js","Next.js","JavaScript","TypeScript","Tailwind CSS","HTML5","CSS3"],
          },
          {
            title: "Backend & Database",
            badge: "badge-green",
            color: "#1d9e49",
            items: ["Node.js","Express.js","REST APIs","JWT Auth","MongoDB","Schema Design"],
          },
          {
            title: "Tools & DevOps",
            badge: "badge-orange",
            color: "#bf4800",
            items: ["Git","GitHub","Postman","Docker (basic)","VS Code","VPS Deployment","CI/CD"],
          },
          {
            title: "Soft Skills",
            badge: "badge-purple",
            color: "#6e3fdb",
            items: ["350+ Technical Interviews","Code Review","Mentoring","Client Communication","Requirement Analysis","System Design"],
          },
        ].map(({ title, badge, color, items }) => (
          <div key={title} className="card card-hover p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="t-callout text-[#1d1d1f] dark:text-[#f5f5f7]">{title}</h3>
              <span className={`badge ${badge}`}>{items.length}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {items.map((item) => (
                <span key={item} className="badge text-[11px]">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* LeetCode stats panel */}
      {/* <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7]">Coding Stats</h3>
          <span className="badge badge-orange">LeetCode</span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {[
            { val: "150+",  label: "Solved", color: "#0071e3",  dark: "#2997ff"  },
            { val: "90+",   label: "Easy",   color: "#1d9e49",  dark: "#30d158"  },
            { val: "50+",   label: "Medium", color: "#bf4800",  dark: "#ff9f0a"  },
            { val: "10+",   label: "Hard",   color: "#6e3fdb",  dark: "#bf5af2"  },
            { val: "Active",label: "Status", color: "#1d9e49",  dark: "#30d158"  },
          ].map(({ val, label, color }) => (
            <div key={label}
                 className="text-center py-4 rounded-[10px] bg-[#f5f5f7] dark:bg-[#2c2c2e]">
              <div
                className="font-bold text-[17px] tracking-tight"
                style={{ color }}
              >
                {val}
              </div>
              <div className="t-footnote mt-0.5">{label}</div>
            </div>
          ))}
        </div>
        <p className="t-footnote mt-3 text-center">
          Live data integration available on request.
        </p>
      </div> */}

    </div>
  );
};

export default Skills;
