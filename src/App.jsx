import { Routes, Route, useLocation, NavLink } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./layout/Navbar";
import About from "./pages/About";
import Resume from "./pages/Resume";
import Portfolio from "./pages/Portfolio";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blog";
import Experience from "./pages/Experience";
import Services from "./pages/Services";
// import Now from "./pages/Now";

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#0d0d0d] transition-colors duration-300">
      <Navbar />

      <main className="pt-[56px] max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <Routes>
          <Route path="/"          element={<About />} />
          <Route path="/resume"    element={<Resume />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/skills"    element={<Skills />} />
          <Route path="/contact"   element={<Contact />} />
          <Route path="/gallery"   element={<Gallery />} />
          <Route path="/articles"   element={<Blog />} />
          <Route path="/experience"   element={<Experience />} />
          {/* <Route path="/now"   element={<Now />} /> */}
          <Route path="/services"   element={<Services />} />

        </Routes>
      </main>
   
      {/* Footer — Apple.com multi-column style */}
      <footer className="border-t border-[#e5e5ea] dark:border-[#2d2d2f] mt-10 py-10 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">

          {/* Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-6">

            {
              [
                {
                  h: "Developer",
                  links: [
                    ["About", "/"],
                    ["Resume", "/resume"],
                    ["Skills", "/skills"],
                    // ["Journey", "/journey"],  
                  ],
                },
                {
                  h: "Work",
                  links: [
                    ["Portfolio", "/portfolio"],
                    // ["Gallery", "/gallery"],
                    ["Articles", "/articles"],
                    ["Contact", "/contact"],
                  ],
                },
                {
                  h: "Life",
                  links: [
                    ["Experience", "/experience"], 
                    ["Services", "/services"], 
                    // ["Now", "/now"],              
                  ],
                },
                {
                  h: "Connect",
                  links: [
                    ["GitHub", "https://github.com/imshubhamh"],
                    ["LinkedIn", "https://www.linkedin.com/in/subhash-sagar-817882321/"],
                    ["Instagram", "https://www.instagram.com/shubhamh__"],
                    ["WhatsApp", "https://wa.me/916395401189"],
                  ],
                },
              ].map(({ h, links }) => (
                <div key={h}>
                  <p className="t-label text-[#6e6e73] mb-3">{h}</p>

                  <ul className="space-y-1.5">
                    {links.map(([label, href]) => {
                      const isInternal = href.startsWith("/");

                      return (
                        <li key={label}>
                          {isInternal ? (
                            <NavLink
                              to={href}
                              className={({ isActive }) =>
                                `t-caption transition ${
                                  isActive
                                    ? "text-[#0071e3] dark:text-[#2997ff] font-medium"
                                    : "text-[#1d1d1f] dark:text-[#ebebf0] hover:text-[#0071e3] dark:hover:text-[#2997ff]"
                                }`
                              }
                            >
                              {label}
                            </NavLink>
                          ) : (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="t-caption text-[#1d1d1f] dark:text-[#ebebf0] hover:text-[#0071e3] dark:hover:text-[#2997ff] transition"
                            >
                              {label}
                            </a>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            }

          </div>

          <div className="sep mb-5" />

          {/* Bottom row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">

            <p className="t-footnote">
              © 2026 Subhash Sagar. All rights reserved.
            </p>

            <p className="t-footnote text-[#6e6e73] dark:text-[#98989f]">
              Open to freelance projects • Full-time opportunities
            </p>

          </div>

        </div>
      </footer>
    </div>
  );
}

export default App;
