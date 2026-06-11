import { NavLink } from "react-router-dom";
import { Sun, Moon, Download, Menu, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useState } from "react";

const navItems = [
  { name: "About",     path: "/" },
  { name: "Resume",    path: "/resume" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Skills",    path: "/skills" },
  { name: "Articles", path: "/articles" },
  { name: "Contact",   path: "/contact" },
];

const Navbar = () => {
  const { dark, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50
      bg-white/85 dark:bg-[#111111]/85
      backdrop-blur-xl
      border-b border-[#e5e5ea] dark:border-[#2d2d2f]
      transition-colors duration-300">

      {/* Single row */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 h-[52px] flex items-center justify-between">

        {/* Logo / name */}
        <span className="font-semibold text-[14px] text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight">
          Subhash Sagar
        </span>

        {/* Desktop nav pills */}
        <nav className="hidden sm:flex items-center gap-0.5">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-full text-[13px] font-normal transition-all duration-100 ${
                  isActive
                    ? "bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-[#1d1d1f] font-medium"
                    : "text-[#1d1d1f] dark:text-[#ebebf0] hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="w-8 h-8 flex items-center justify-center rounded-full
              text-[#1d1d1f] dark:text-[#ebebf0]
              hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Resume CTA */}
          <a
            href="https://drive.google.com/file/d/1NvIHdQA4n38xX9npnDv1NH4Kf_675a69/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex btn-primary"
          >
            <Download size={12} />
            Resume
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="sm:hidden w-8 h-8 flex items-center justify-center rounded-full
              text-[#1d1d1f] dark:text-[#ebebf0]
              hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-[#e5e5ea] dark:border-[#2d2d2f]
          bg-white dark:bg-[#111111] px-4 py-3 flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2 rounded-[10px] text-[14px] transition ${
                  isActive
                    ? "bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] font-medium"
                    : "text-[#1d1d1f] dark:text-[#ebebf0]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <a
            href="https://drive.google.com/file/d/1QHoe-FrZkMAEufS1j2YYCJ8sbWWNccw7/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-1 justify-center"
          >
            <Download size={12} /> Download Resume
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
