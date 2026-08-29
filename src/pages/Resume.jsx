import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { BookOpen, Briefcase, ArrowUpRight, ChevronDown, ChevronUp, Download, ExternalLink } from "lucide-react";
import { educationData, experienceData } from "../data/resumeData";

/* Colored bullet dot component */
const Dot = ({ color = "#0071e3" }) => (
  <span className="mt-[6px] w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
);

const Resume = () => {
  const [expandedJobs, setExpandedJobs] = useState({});
  const toggle = (i) => setExpandedJobs((p) => ({ ...p, [i]: !p[i] }));

  return (
    <div className="enter space-y-6">

      <Helmet>
        <title>Resume — Subhash Sagar Singh | Full Stack Developer</title>
        <meta name="description" content="Download the resume of Subhash Sagar Singh, a MERN Stack Developer with experience in building production web applications." />
        <link rel="canonical" href="https://portfolio-subhash-ecru.vercel.app/resume" />
        <meta property="og:title" content="Resume — Subhash Sagar Singh" />
        <meta property="og:description" content="Download the resume of Subhash Sagar Singh, a MERN Stack Developer with experience in building production web applications." />
        <meta property="og:url" content="https://portfolio-subhash-ecru.vercel.app/resume" />
        <meta property="og:image" content="https://portfolio-subhash-ecru.vercel.app/src/assets/portfolio/profile-1.png" />
      </Helmet>

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="t-label text-[#0071e3] dark:text-[#2997ff]">Career</span>
          <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">Resume</h1>
        </div>
        <a href="https://drive.google.com/file/d/15kiXIdXHPNmYPCbRIc7KSCCegNnyXXkQ/view?usp=sharing"
           target="_blank" rel="noopener noreferrer" className="btn-primary">
          <Download size={12} /> Download CV
        </a>
      </div>

      {/* Resume preview */}
      <div className="card card-hover p-4 flex gap-4 items-center">
        <div className="w-14 h-16 rounded-[8px] flex items-center justify-center flex-shrink-0 border border-[#e5e5ea] dark:border-[#2d2d2f] bg-[#f5f5f7] dark:bg-[#2c2c2e]">
          <svg viewBox="0 0 40 50" className="w-9" fill="none">
            <rect width="40" height="50" rx="4" fill="#e8f0fb"/>
            <rect x="6" y="10" width="28" height="2.5" rx="1.2" fill="#0071e3" opacity=".8"/>
            <rect x="6" y="17" width="20" height="2" rx="1" fill="#c7c7cc"/>
            <rect x="6" y="23" width="24" height="2" rx="1" fill="#c7c7cc"/>
            <rect x="6" y="29" width="18" height="2" rx="1" fill="#c7c7cc"/>
            <rect x="6" y="35" width="22" height="2" rx="1" fill="#c7c7cc"/>
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="t-callout text-[#1d1d1f] dark:text-[#f5f5f7]">Subhash Sagar — Resume</h3>
          <p className="t-caption text-[#6e6e73] dark:text-[#98989f]">MERN Stack Developer · Updated 2026</p>
          <div className="flex gap-2 mt-2">
              <a href="https://drive.google.com/file/d/15kiXIdXHPNmYPCbRIc7KSCCegNnyXXkQ/view?usp=sharing"
                 target="_blank" rel="noopener noreferrer" className="btn-primary">
                <ExternalLink size={11} /> View
              </a>
              <a href="https://drive.google.com/file/d/15kiXIdXHPNmYPCbRIc7KSCCegNnyXXkQ/view?usp=sharing"
                 target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <Download size={11} /> Download
              </a>
          </div>
        </div>
      </div>

{/* Experience */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Briefcase size={15} className="text-[#0071e3] dark:text-[#2997ff]" />
          <h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7]">Experience</h2>
        </div>
        <div className="relative pl-9 space-y-2">
          <div className="timeline-line" />
          {experienceData.map((job, i) => {
            const expanded = expandedJobs[i];
            const tasks = expanded ? job.responsibilities : job.responsibilities.slice(0, 4);
            const dotColors = ["#0071e3","#1d9e49","#6e3fdb"];
            const dotColor = dotColors[i % dotColors.length];
            return (
              <div key={i} className="relative">
                <div className="absolute -left-9 top-3.5 w-4 h-4 rounded-full
                  border-2 border-[#0071e3] dark:border-[#2997ff]
                  bg-white dark:bg-[#1c1c1e]" />
                <div className="card card-hover px-4 py-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="t-callout text-[#1d1d1f] dark:text-[#f5f5f7]">{job.role}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <img src={job.logo} alt={job.company} className="w-3.5 h-3.5 rounded object-cover" />
                        <a href={job.website} target="_blank" rel="noopener noreferrer"
                           className="inline-flex items-center gap-0.5 t-caption text-[#0071e3] dark:text-[#2997ff] hover:underline">
                          {job.company} <ArrowUpRight size={10} />
                        </a>
                        <span className="badge">{job.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="badge badge-blue">{job.type}</span>
                      <span className="t-footnote">{job.duration}</span>
                    </div>
                  </div>
                  <div className="sep mb-2" />
                  <ul className="space-y-1">
                    {tasks.map((task, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <Dot color={dotColor} />
                        <span className="t-caption text-[#6e6e73] dark:text-[#98989f]">{task}</span>
                      </li>
                    ))}
                  </ul>
                  {job.responsibilities.length > 4 && (
                    <button onClick={() => toggle(i)}
                            className="mt-2 flex items-center gap-1 t-caption text-[#0071e3] dark:text-[#2997ff] hover:underline">
                      {expanded ? <><ChevronUp size={11}/>Less</> : <><ChevronDown size={11}/>{job.responsibilities.length-4} more</>}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>


      {/* Education */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <BookOpen size={15} className="text-[#0071e3] dark:text-[#2997ff]" />
          <h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7]">Education</h2>
        </div>
        <div className="relative pl-9 space-y-2">
          <div className="timeline-line" />
          {educationData.map((edu, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-9 top-3.5 w-4 h-4 rounded-full
                border-2 border-[#0071e3] dark:border-[#2997ff]
                bg-white dark:bg-[#1c1c1e]" />
              <div className="card card-hover px-4 py-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="t-callout text-[#1d1d1f] dark:text-[#f5f5f7]">{edu.title}</h3>
                    <a href={edu.website} target="_blank" rel="noopener noreferrer"
                       className="inline-flex items-center gap-0.5 t-caption text-[#0071e3] dark:text-[#2997ff] hover:underline mt-0.5">
                      {edu.institute} <ArrowUpRight size={10} />
                    </a>
                    <p className="t-caption text-[#6e6e73] dark:text-[#98989f] mt-1">{edu.description}</p>
                  </div>
                  <span className="badge badge-blue flex-shrink-0">{edu.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Resume;
