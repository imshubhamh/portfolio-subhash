import { useState } from "react";
import { Search, ExternalLink, Github } from "lucide-react";
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiNextdotjs,
  SiTailwindcss, SiJavascript, SiHtml5, SiPhp,
} from "react-icons/si";
import { FaCertificate } from "react-icons/fa";
import portfolioData from "../data/portfolioData";
import { Helmet } from "react-helmet-async";

const cats = ["All", "Web development", "UI/UX", "Certificates"];

const techIconMap = {
  "React":     <SiReact style={{ color: "#61dafb" }} />,
  "React.js":  <SiReact style={{ color: "#61dafb" }} />,
  "Node.js":   <SiNodedotjs style={{ color: "#3c873a" }} />,
  "Nodejs":    <SiNodedotjs style={{ color: "#3c873a" }} />,
  "Express":   <SiExpress style={{ color: "#888" }} />,
  "MongoDB":   <SiMongodb style={{ color: "#47a248" }} />,
  "Next.js":   <SiNextdotjs style={{ color: "#555" }} />,
  "Tailwind":  <SiTailwindcss style={{ color: "#38bdf8" }} />,
  "JavaScript":<SiJavascript style={{ color: "#f7df1e" }} />,
  "HTML":      <SiHtml5 style={{ color: "#e34f26" }} />,
  "PHP":       <SiPhp style={{ color: "#8892be" }} />,
  "CSS": null, "JS": null,
};

const catStyle = {
  "Web development": { badge: "badge-blue",   label: "Web App"     },
  "UI/UX":           { badge: "badge-purple", label: "UI/UX"       },
  "Certificates":    { badge: "badge-orange", label: "Certificate" },
};

const Portfolio = () => {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const visible = portfolioData.filter((p) => {
    const matchCat = filter === "All" || p.category === filter;
    const q = query.toLowerCase();
    const matchQ = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="enter space-y-5">

      <Helmet>
        <title>Portfolio — Subhash Sagar Singh | Full Stack Developer</title>
        <meta name="description" content="Selected projects and case studies by Subhash Sagar Singh — MERN Stack Developer. Includes web apps, UI/UX, and deployments." />
        <link rel="canonical" href="https://portfolio-subhash-ecru.vercel.app/portfolio" />
        <meta property="og:title" content="Portfolio — Subhash Sagar Singh" />
        <meta property="og:description" content="Selected projects and case studies by Subhash Sagar Singh — MERN Stack Developer." />
        <meta property="og:url" content="https://portfolio-subhash-ecru.vercel.app/portfolio" />
        <meta property="og:image" content="https://portfolio-subhash-ecru.vercel.app/src/assets/portfolio/profile-1.png" />
      </Helmet>

      {/* Header */}
      <div>
        <span className="t-label text-[#0071e3] dark:text-[#2997ff]">Work</span>
        <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">Portfolio</h1>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-2">
        {/* Search */}
        <div className="relative flex-1">
          {/* <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e6e73]" /> */}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects…"
            className="input pl-9 py-2 text-[13px]"
          />
        </div>

        {/* Filter pills */}
        <div className="flex items-center gap-1 bg-white dark:bg-[#1c1c1e]
          border border-[#e5e5ea] dark:border-[#2d2d2f]
          rounded-full px-1.5 py-1 overflow-x-auto no-scrollbar">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3 py-1 rounded-full transition text-[12px] whitespace-nowrap font-medium ${
                filter === c
                  ? "bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-[#1d1d1f]"
                  : "text-[#6e6e73] dark:text-[#98989f] hover:text-[#1d1d1f] dark:hover:text-[#ebebf0]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="t-caption text-[#6e6e73] dark:text-[#98989f]">
        {visible.length} project{visible.length !== 1 ? "s" : ""}
        {filter !== "All" ? ` in ${filter}` : ""}
        {query ? ` matching "${query}"` : ""}
      </p>

      {/* Grid */}
      {visible.length === 0 ? (
        <div className="card py-14 text-center">
          <p className="t-caption text-[#6e6e73] dark:text-[#98989f]">No projects match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {visible.map((item) => {
            const cs = catStyle[item.category] || { badge: "badge", label: item.category };
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-md
                  bg-white dark:bg-[#1c1c1e]
                  border border-[#e5e5ea] dark:border-[#2d2d2f]
                  hover:border-[#c7c7cc] dark:hover:border-[#3a3a3c]
                  transition-colors duration-150"
              >
                {/* Image */}
                <div className="relative overflow-hidden bg-[#f5f5f7] dark:bg-[#2c2c2e]"
                     style={{ aspectRatio: "16/9" }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                  />
                  {/* Category badge */}
                  <div className="absolute top-2 left-2">
                    <span className={`badge ${cs.badge}`}>
                      {item.category === "Certificates" && <FaCertificate size={8} />}
                      {cs.label}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="t-callout text-[#1d1d1f] dark:text-[#f5f5f7] mb-1 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="t-caption text-[#6e6e73] dark:text-[#98989f] mb-3 flex-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Tech stack */}
                  {item.tech?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.tech.slice(0, 4).map((t) => (
                        <span key={t} className="badge inline-flex items-center gap-0.5">
                          {techIconMap[t] && (
                            <span className="text-[10px] leading-none">{techIconMap[t]}</span>
                          )}
                          {t}
                        </span>
                      ))}
                      {item.tech.length > 4 && (
                        <span className="badge">+{item.tech.length - 4}</span>
                      )}
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-2 pt-3 border-t border-[#f5f5f7] dark:border-[#2c2c2e]">
                    {item.live && (
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex-1 justify-center"
                      >
                        <ExternalLink size={11} />
                        {item.category === "Certificates" ? "View" : "Live Demo"}
                      </a>
                    )}
                    {item.github && (
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                      >
                        <Github size={11} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Portfolio;
