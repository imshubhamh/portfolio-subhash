import { Code2, Server, Smartphone, Users, ArrowUpRight, Terminal, GitBranch, MapPin, Mail, Phone, Download } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import avatar from "../assets/portfolio/profile-1.png";

const stats = [
  { val:"2.5+", label:"Years exp",       color:"#0071e3", darkColor:"#2997ff" },
  { val:"350+", label:"Interviews",       color:"#1d9e49", darkColor:"#30d158" },
  { val:"10+",  label:"Projects",         color:"#6e3fdb", darkColor:"#bf5af2" },
  { val:"30%",  label:"Perf gain",        color:"#bf4800", darkColor:"#ff9f0a" },
];

const specializations = [
  { icon:Code2,     color:"#0071e3", bg:"#e8f0fb", dbg:"rgba(41,151,255,0.12)",   title:"Frontend",   desc:"React · Next.js · TypeScript · Tailwind — pixel-perfect UIs.",       tags:["React","Next.js","Tailwind"] },
  { icon:Server,    color:"#1d9e49", bg:"#e3f4e8", dbg:"rgba(48,209,88,0.1)",     title:"Backend",    desc:"Node.js · Express · REST APIs · JWT auth · Role-based access.",      tags:["Node.js","Express","JWT"] },
  { icon:Smartphone,color:"#6e3fdb", bg:"#f0ebfd", dbg:"rgba(191,90,242,0.1)",   title:"Full-Stack", desc:"End-to-end MERN apps with MongoDB, scalable schemas, deployments.",   tags:["MongoDB","MERN","VPS"] },
  { icon:Users,     color:"#bf4800", bg:"#fdf0e8", dbg:"rgba(255,159,10,0.1)",   title:"Leadership", desc:"350+ technical interviews. Junior dev mentoring.",   tags:["Interviews","CI/CD","Mentor"] },
];

const About = () => (
  <div className="enter space-y-4">
    <Helmet>
      <title>Subhash Sagar Singh — Full Stack Developer | MERN Stack Developer</title>
      <meta name="description" content="Subhash Sagar Singh is a Full Stack Developer specializing in MERN stack applications, building scalable REST APIs and polished user interfaces." />
      <link rel="canonical" href="https://portfolio-subhash-ecru.vercel.app/" />
      <meta property="og:title" content="Subhash Sagar Singh — Full Stack Developer" />
      <meta property="og:description" content="Full Stack Developer specializing in MERN stack applications, building scalable REST APIs and polished user interfaces." />
      <meta property="og:url" content="https://portfolio-subhash-ecru.vercel.app/" />
      <meta property="og:image" content="https://portfolio-subhash-ecru.vercel.app/src/assets/portfolio/profile-1.png" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>

    {/* ── LinkedIn-style profile card ─── */}
    <div className="card overflow-hidden">
      {/* Banner */}
      <div className="h-24 w-full" style={{ background:"linear-gradient(120deg,#0071e3 0%,#34aadc 55%,#5ac8fa 100%)" }} />

      <div className="px-5 pb-5">
        {/* Avatar + CTAs */}
        <div className="flex items-end justify-between -mt-7 mb-3">
          <div className="relative">
            <div className="w-[82px] h-[82px]  md:h-[80px] md:w-[80px] lg:h-[90px] lg:w-[90px] rounded-[14px] overflow-hidden"
                 style={{ border:"3px solid white", boxShadow:"0 1px 4px rgba(0,0,0,0.12)" }}>
              <img src={avatar} alt="Portrait of Subhash Sagar Singh, Full Stack Developer" className="w-full h-full object-cover" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#30d158] rounded-full border-2 border-white dark:border-[#1c1c1e]" />
          </div>
          <div className="flex gap-2">
            <a href="mailto:subhashsagar.dev@gmail.com" className="btn-secondary">
              <Mail size={11}/> Contact
            </a>
            <a href="https://drive.google.com/file/d/15kiXIdXHPNmYPCbRIc7KSCCegNnyXXkQ/view?usp=sharing"
               target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Download size={11}/> Resume
            </a>
          </div>
        </div>

        {/* Name */}
        <h1 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-0.5">Subhash Sagar Singh</h1>
        <p className="t-callout text-[#6e6e73] dark:text-[#98989f] mb-2">
          Full Stack Developer (MERN)
        </p>

        {/* Meta */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
          <span className="flex items-center gap-1 t-caption text-[#6e6e73] dark:text-[#98989f]">
            <MapPin size={11}/> Chandigarh, India
          </span>
          <a href="mailto:subhashsagar.dev@gmail.com"
             className="flex items-center gap-1 t-caption text-[#0071e3] dark:text-[#2997ff] hover:underline">
            <Mail size={11}/> subhashsagar.dev@gmail.com
          </a>
          <a href="tel:+916395401189"
             className="flex items-center gap-1 t-caption text-[#0071e3] dark:text-[#2997ff] hover:underline">
            <Phone size={11}/> +91 6395401189
          </a>
        </div>

        {/* Availability + socials */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge badge-green inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#30d158]" />
            Available for work
          </span>
          {[
            { icon:FaGithub,   href:"https://github.com/imshubhamh",                         label:"GitHub" },
            { icon:FaLinkedin, href:"https://www.linkedin.com/in/subhash-sagar-817882321/",  label:"LinkedIn" },
            { icon:FaInstagram,  href:"https://www.instagram.com/shubhamh__",               label:"Instagram" },
          ].map(({ icon:Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label}
               className="w-7 h-7 flex items-center justify-center rounded-full
                 bg-[#f5f5f7] dark:bg-[#2c2c2e]
                 text-[#1d1d1f] dark:text-[#ebebf0]
                 hover:bg-[#e5e5ea] dark:hover:bg-[#3a3a3c] transition">
              <Icon size={13}/>
            </a>
          ))}
        </div>
      </div>
    </div>

    {/* ── Stats strip ─── */}
    <div className="grid grid-cols-4 gap-2">
      {stats.map(({ val, label, color }) => (
        <div key={label} className="card card-hover py-3 px-2 text-center">
          <div className="font-bold text-[20px] tracking-tight text-[#0071e3] dark:text-[#2997ff]">{val}</div>
          <div className="t-footnote mt-0.5 leading-tight">{label}</div>
        </div>
      ))}
    </div>

    {/* ── About text + current role ─── */}
    <div className="bento grid-cols-1 md:grid-cols-2">
      {/* About text */}
      <div className="card p-5">
        <h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-3">About</h2>
        <p className="t-body text-[#6e6e73] dark:text-[#98989f] mb-2">
          Full-stack developer specialising in the MERN stack — from REST APIs to polished,
          responsive interfaces. I care about clean code, developer experience, and products that ship.
        </p>
        <p className="t-body text-[#6e6e73] dark:text-[#98989f]">
          Also conducted{" "}
          <a href="https://drive.google.com/file/d/1QHoe-FrZkMAEufS1j2YYCJ8sbWWNccw7/view"
             target="_blank" rel="noopener noreferrer"
             className="text-[#0071e3] dark:text-[#2997ff] hover:underline inline-flex items-center gap-0.5 font-medium">
            350+ technical interviews <ArrowUpRight size={11}/>
          </a>{" "}
          in JavaScript, React, Node.js, MongoDB and system design.
        </p>
      </div>

      {/* Current role card */}
      <div className="rounded-xl p-5 bg-[#e3eff8] dark:bg-[#1c2a3a]">
        <div className="flex items-center gap-2 mb-3">
          <Terminal size={13} className="text-[rgb(0,113,227)] dark:text-[#2997ff]"/>
          <span className="t-label text-[#0071e3] dark:text-[#2997ff]">Currently at</span>
        </div>
        <h3 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-0.5">AllHeartWeb</h3>
        <p className="t-caption text-[#6e6e73] dark:text-[#98989f] mb-3">MERN Stack Developer · Full-Time</p>
        <ul className="space-y-1.5">
          {[
            "Production MERN stack apps",
            "REST API & CI/CD architecture",
            "350+ technical interviews",
            "Junior developer mentoring",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 t-caption text-[#1d1d1f] dark:text-[#ebebf0]"><span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#0071e3] dark:bg-[#2997ff] flex-shrink-0" />{item}</li>
          ))}
        </ul>
      </div>

    </div>

    {/* ── What I Do ─── */}
    <div>
      <h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-3">What I Do</h2>
      <div className="bento grid-cols-1 sm:grid-cols-2">
        {specializations.map(({ icon:Icon, title, desc, tags }) => (
          <div key={title} className="card card-hover p-4 flex gap-4">
            <div className="w-8 h-8 rounded-[9px] flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon size={15} />
            </div>
            <div>
              <h3 className="t-callout text-[#1d1d1f] dark:text-[#f5f5f7] mb-1">{title}</h3>
              <p className="t-caption text-[#6e6e73] dark:text-[#98989f] mb-2 leading-relaxed">{desc}</p>
              <div className="flex flex-wrap gap-1">{tags.map((t) => <span key={t} className="badge">{t}</span>)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* ── Developer stats ─── */}
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-4"><GitBranch size={14} className="text-[#0071e3] dark:text-[#2997ff]" /><h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7]">Developer Stats</h2></div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { val: "10+", label: "Repositories", note: "Public & private" },
          { val: "350+", label: "Interviews", note: "As interviewer" },
          { val: "2.5y", label: "Experience", note: "Professional" },
          { val: "30%", label: "Perf gained", note: "At Connect4" },
        ].map(({ val, label, note }) => (
          <div key={label} className="text-center py-3.5 rounded-[10px] bg-[#f5f5f7] dark:bg-[#2c2c2e]"><div className="font-bold text-[19px] text-[#0071e3] dark:text-[#2997ff] tracking-tight">{val}</div><div className="t-callout text-[#1d1d1f] dark:text-[#ebebf0] mt-0.5">{label}</div><div className="t-footnote">{note}</div></div>
        ))}
      </div>
    </div>

  </div>
);

export default About;
