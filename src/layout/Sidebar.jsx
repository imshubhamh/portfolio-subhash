import { Mail, Phone, MapPin, X, Download, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import avatar from "../assets/portfolio/profile-1.png";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => (
  <aside
    className={`
      fixed top-0 left-0 h-full w-[280px] z-50
      bg-white dark:bg-[#161616]
       border-[#d2d2d7] dark:border-[#2d2d2f]
      transition-all duration-300 ease-out
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0
      flex flex-col overflow-y-auto no-scrollbar
    `}
    // style={{ boxShadow: "2px 0 20px rgba(0,0,0,0.06)" }}
  >
    {/* Mobile close */}
    <div className="flex justify-end p-4 lg:hidden">
      <button
        onClick={() => setSidebarOpen(false)}
        className="w-8 h-8 flex items-center justify-center rounded-full
          bg-[#f5f5f7] dark:bg-[#2c2c2e]
          text-[#1d1d1f] dark:text-[#f5f5f7]
          hover:bg-[#e8e8ed] dark:hover:bg-[#3a3a3c] transition"
      >
        <X size={15} />
      </button>
    </div>

    {/* Profile block */}
    <div className="flex flex-col items-center px-6 pt-8 pb-6">
      {/* Avatar ring */}
      <div className="relative p-0.5 rounded-[22px] bg-gradient-to-br from-[#0071e3] via-[#34aadc] to-[#5ac8fa] mb-4"
           style={{ boxShadow: "0 4px 20px rgba(0,113,227,0.2)" }}>
        <div className="w-24 h-24 rounded-[20px] overflow-hidden">
          <a href="https://www.linkedin.com/in/subhash-sagar-817882321/" target="_blank" rel="noopener noreferrer">
            <img src={avatar} alt="Portrait of Subhash Sagar Singh, Full Stack Developer" className="w-full h-full object-cover" />
          </a>
        </div>
        {/* Status dot */}
        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#30d158] rounded-full border-2 border-white dark:border-[#161616]"
              style={{ boxShadow: "0 0 8px rgba(48,209,88,0.5)" }} />
      </div>

      <h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] text-center">Subhash Sagar</h2>
      <span className="badge badge-blue mt-2">MERN Stack Developer</span>

      <div className="flex items-center gap-1.5 mt-3">
        <span className="w-2 h-2 rounded-full bg-[#30d158] animate-pulse-dot" />
        <span className="t-caption text-[#1d9e49] dark:text-[#30d158] font-medium">Available for work</span>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-2 w-full mt-5">
        {[["2.5y","Exp"],["350+","Interviews"],["10+","Projects"]].map(([v,l]) => (
          <div key={l} className="text-center py-2.5 rounded-[12px] bg-[#f5f5f7] dark:bg-[#2c2c2e]">
            <div className="font-bold text-[15px] text-[#0071e3] dark:text-[#2997ff] tracking-tight">{v}</div>
            <div className="t-footnote mt-0.5">{l}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="sep mx-6" />

    {/* Contact */}
    <div className="px-6 py-5 space-y-3.5">
      {[
        { icon: Mail, label: "Email", val: "subhashsagar.dev@gmail.com", href: "mailto:subhashsagar.dev@gmail.com" },
        { icon: Phone, label: "Phone", val: "+91 6395401189", href: "tel:+916395401189" },
        { icon: MapPin, label: "Location", val: "Chandigarh, India", href: null },
      ].map(({ icon: Icon, label, val, href }) => (
        <div key={label} className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-[10px] bg-[#f5f5f7] dark:bg-[#2c2c2e] flex items-center justify-center flex-shrink-0">
            <Icon size={13} className="text-[#0071e3] dark:text-[#2997ff]" />
          </div>
          <div className="min-w-0">
            <p className="t-label text-[#6e6e73] dark:text-[#98989f] mb-0.5">{label}</p>
            {href
              ? <a href={href} className="t-caption text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#2997ff] transition truncate block">{val}</a>
              : <p className="t-caption text-[#1d1d1f] dark:text-[#f5f5f7]">{val}</p>
            }
          </div>
        </div>
      ))}
    </div>

    <div className="sep mx-6" />

    {/* Social */}
    <div className="px-6 py-5">
      <p className="t-label text-[#6e6e73] dark:text-[#98989f] mb-3">Connect</p>
      <div className="flex gap-2">
        {[
          { icon: FaGithub, href: "https://github.com/imshubhamh", label: "GitHub" },
          { icon: FaLinkedin, href: "https://www.linkedin.com/in/subhash-sagar-817882321/", label: "LinkedIn" },
          { icon: FaInstagram, href: "https://www.instagram.com/shubhamh__", label: "Instagram" },
        ].map(({ icon: Icon, href, label }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label}
             className="w-10 h-10 flex items-center justify-center rounded-[12px]
               bg-[#f5f5f7] dark:bg-[#2c2c2e]
               text-[#1d1d1f] dark:text-[#f5f5f7]
               hover:bg-[#e8e8ed] dark:hover:bg-[#3a3a3c] transition">
            <Icon size={16} />
          </a>
        ))}
      </div>
    </div>

    {/* Resume CTA */}
    <div className="px-6 mt-auto pb-6">
      <a href="https://drive.google.com/file/d/15kiXIdXHPNmYPCbRIc7KSCCegNnyXXkQ/view?usp=sharing"
         target="_blank" rel="noopener noreferrer"
         className="btn-primary w-full justify-center text-[14px] py-3">
        <Download size={13} />
        Download Resume
      </a>
    </div>
  </aside>
);

export default Sidebar;
