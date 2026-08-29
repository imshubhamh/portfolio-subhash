import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { experienceData } from "../data/resumeData";

/* Dot */
const Dot = ({ color = "#0071e3" }) => (
  <span
    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
    style={{ background: color }}
  />
);

/* Growth context per stage (NO repetition) */
const getGrowthContext = (i) => {
  const stories = [
    "At this stage, I was just getting comfortable with writing code and understanding how web applications actually work.",
    "Here I started moving beyond tutorials — focusing on real projects and how frontend and backend communicate.",
    "This phase helped me understand architecture, APIs, and how real-world systems are structured.",
    "Now my focus is on writing scalable, maintainable code and thinking in terms of production systems.",
  ];

  return stories[i] || stories[stories.length - 1];
};

const Experience = () => {
  const colors = ["#0071e3", "#1d9e49", "#6e3fdb", "#bf4800"];

  return (
    <div className="enter space-y-10">

      <Helmet>
        <title>Experience — Subhash Sagar Singh</title>
        <meta name="description" content="Professional experience and developer growth timeline of Subhash Sagar Singh, MERN Stack Developer." />
        <link rel="canonical" href="https://portfolio-subhash-ecru.vercel.app/experience" />
        <meta property="og:title" content="Experience — Subhash Sagar Singh" />
        <meta property="og:description" content="Professional experience and developer growth timeline of Subhash Sagar Singh." />
        <meta property="og:url" content="https://portfolio-subhash-ecru.vercel.app/experience" />
        <meta property="og:image" content="https://portfolio-subhash-ecru.vercel.app/src/assets/portfolio/profile-1.png" />
      </Helmet>

      {/* Header */}
      <div>
        <span className="t-label text-[#0071e3] dark:text-[#2997ff]">
          Developer Growth Timeline
        </span>

        <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">
          Experience
        </h1>

        <p className="t-caption text-[#6e6e73] dark:text-[#98989f] mt-2 leading-relaxed">
          I started as someone learning basic syntax and small projects.
          Over time, I evolved into building real applications, understanding system design,
          and thinking like a developer who ships production-ready software.
        </p>
      </div>

      {/* Timeline */}
      <section className="relative pl-10">
        <div className="timeline-line" />

        <div className="space-y-6">
          {experienceData.map((job, i) => {
            const color = colors[i % colors.length];

            return (
              <div key={i} className="relative">

                {/* Dot */}
                <div
                  className="absolute -left-10 top-5 w-4 h-4 rounded-full border-2 border-white dark:border-[#1c1c1e]"
                  style={{ background: color }}
                />

                {/* Card */}
                <div className="card card-hover p-4">

                  {/* Top section */}
                  <div className="flex flex-wrap items-start justify-between gap-3">

                    <div>
                      <h3 className="t-callout text-[#1d1d1f] dark:text-[#f5f5f7]">
                        {job.role}
                      </h3>

                      {/* Growth story (dynamic, no repetition) */}
                      <p className="t-caption text-[#6e6e73] dark:text-[#98989f] mt-1 leading-relaxed">
                        {getGrowthContext(i)}
                      </p>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-2 mt-2">

                        <a
                          href={job.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 t-caption text-[#0071e3] dark:text-[#2997ff] hover:underline"
                        >
                          {job.company}
                          <ArrowUpRight size={10} />
                        </a>

                        <span className="badge">
                          <MapPin size={10} className="mr-1" />
                          {job.location}
                        </span>

                        <span className="badge badge-blue">
                          <Calendar size={10} className="mr-1" />
                          {job.duration}
                        </span>

                      </div>
                    </div>

                    <span className="badge badge-orange">
                      {job.type}
                    </span>

                  </div>

                  <div className="sep my-3" />

                  {/* Responsibilities */}
                  <ul className="space-y-2">
                    {job.responsibilities.slice(0, 4).map((task, j) => (
                      <li key={j} className="flex gap-2">
                        <Dot color={color} />
                        <span className="t-caption text-[#6e6e73] dark:text-[#98989f] leading-relaxed">
                          {task}
                        </span>
                      </li>
                    ))}
                  </ul>

                </div>
              </div>
            );
          })}
        </div>
      </section>

   

    </div>
  );
};

export default Experience;