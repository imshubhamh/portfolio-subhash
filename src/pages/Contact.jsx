import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Globe } from "lucide-react";
import {
  FaGithub, FaLinkedin, FaTwitter, FaWhatsapp,
  FaInstagram, FaFacebook, FaYoutube, FaTelegram,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Helmet } from "react-helmet-async";

/* All social platform cards */
const platforms = [
  { icon: FaGithub,   label:"GitHub",    href:"https://github.com/imshubhamh",                           color:"#1d1d1f", darkColor:"#ebebf0" },
  { icon: FaLinkedin, label:"LinkedIn",  href:"https://www.linkedin.com/in/subhash-sagar-817882321/",    color:"#0a66c2" },
  { icon: FaInstagram,label:"Instagram", href:"https://www.instagram.com/shubhamh__",                   color:"#E1306C" },
  { icon: FaWhatsapp, label:"WhatsApp",  href:"https://wa.me/916395401189",                              color:"#25d366" },
  { icon: MdEmail,    label:"Gmail",     href:"mailto:subhashsagar.dev@gmail.com",                         color:"#ea4335" },
  { icon: FaFacebook, label:"Facebook",  href:"https://facebook.com",                                    color:"#1877f3" },
  { icon: FaYoutube,  label:"YouTube",   href:"https://youtube.com/sseffort",                            color:"#ff0000" },
  { icon: FaTelegram, label:"Telegram",  href:"https://t.me",                                            color:"#2ca5e0" },
  { icon: Globe,      label:"Website",   href:"https://portfolio.spyiweb.com",                           color:"#0071e3" },
];

const Contact = () => {
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [sent, setSent] = useState(false);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name:"", email:"", message:"" });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="enter space-y-5">
      <Helmet>
        <title>Contact — Subhash Sagar Singh</title>
        <meta name="description" content="Contact Subhash Sagar Singh for freelance projects, full-time roles, or collaborations. Email: subhashsagar.dev@gmail.com" />
        <link rel="canonical" href="https://portfolio-subhash-ecru.vercel.app/contact" />
        <meta property="og:title" content="Contact — Subhash Sagar Singh" />
        <meta property="og:description" content="Contact Subhash Sagar Singh for freelance projects, full-time roles, or collaborations." />
        <meta property="og:url" content="https://portfolio-subhash-ecru.vercel.app/contact" />
        <meta property="og:image" content="https://portfolio-subhash-ecru.vercel.app/src/assets/portfolio/profile-1.png" />
      </Helmet>
      <div>
        <span className="t-label text-[#0071e3] dark:text-[#2997ff]">Let's connect</span>
        <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">Contact</h1>
      </div>

      {/* CTA banner */}
      <div className="rounded-[14px] px-6 py-7 text-center" style={{ background:"#1d1d1f" }}>
        <h2 className="t-title text-white mb-1.5">Open to great opportunities.</h2>
        <p className="t-caption mb-4 max-w-sm mx-auto" style={{ color:"#98989f" }}>
          Full-time roles, freelance projects, or interesting collaborations.
        </p>
        <a href="mailto:subhashsagar.dev@gmail.com" className="btn-primary justify-center">
          <Mail size={12} /> Email me directly
        </a>
      </div>

      {/* Contact info cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {[
          { icon:Mail,   label:"Email",    val:"subhashsagar.dev@gmail.com", href:"mailto:subhashsagar.dev@gmail.com" },
          { icon:Phone,  label:"Phone",    val:"+91 6395401189",     href:"tel:+916395401189" },
          { icon:MapPin, label:"Location", val:"Chandigarh, India",  href:null },
        ].map(({ icon:Icon, label, val, href }) => (
          <div key={label} className="card card-hover flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-[8px] bg-[#e8f0fb] dark:bg-[rgba(41,151,255,0.12)] flex items-center justify-center flex-shrink-0">
              <Icon size={13} className="text-[#0071e3] dark:text-[#2997ff]" />
            </div>
            <div className="min-w-0">
              <p className="t-label text-[#6e6e73] dark:text-[#98989f]">{label}</p>
              {href
                ? <a href={href} className="t-caption text-[#1d1d1f] dark:text-[#ebebf0] hover:text-[#0071e3] dark:hover:text-[#2997ff] transition truncate block">{val}</a>
                : <p className="t-caption text-[#1d1d1f] dark:text-[#ebebf0] truncate">{val}</p>
              }
            </div>
          </div>
        ))}
      </div>

      {/* Social platform grid */}
      <div className="card p-5">
        <h3 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">Find me online</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {platforms.map(({ icon:Icon, label, href, color, darkColor }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center gap-2 p-3 rounded-[10px]
                 border border-[#e5e5ea] dark:border-[#2d2d2f]
                 bg-white dark:bg-[#2c2c2e]
                 hover:border-[#c7c7cc] dark:hover:border-[#3a3a3c]
                 transition group">
              <Icon size={20} style={{ color }} className="group-hover:scale-110 transition-transform duration-150" />
              <span className="t-caption text-[#1d1d1f] dark:text-[#ebebf0] font-medium">{label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Form + map */}
      <div className="bento grid-cols-1 md:grid-cols-2">
        {/* Form */}
        <div className="card p-5">
          <h3 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">Send a message</h3>
          {sent && (
            <div className="flex items-center gap-2 mb-4 px-3 py-2.5 rounded-[10px]"
                 style={{ background:"#e3f4e8", color:"#1d9e49" }}>
              <CheckCircle2 size={14} />
              <span className="t-caption font-medium">Sent! I'll reply within 24 hrs.</span>
            </div>
          )}
          <form onSubmit={onSubmit} className="space-y-3">
            <div>
              <label className="t-caption text-[#6e6e73] dark:text-[#98989f] block mb-1">Full Name</label>
              <input name="name" type="text" value={form.name} onChange={onChange}
                     placeholder="Your name" required className="input" />
            </div>
            <div>
              <label className="t-caption text-[#6e6e73] dark:text-[#98989f] block mb-1">Email</label>
              <input name="email" type="email" value={form.email} onChange={onChange}
                     placeholder="your@email.com" required className="input" />
            </div>
            <div>
              <label className="t-caption text-[#6e6e73] dark:text-[#98989f] block mb-1">Message</label>
              <textarea name="message" rows={4} value={form.message} onChange={onChange}
                        placeholder="Tell me about your project…" required className="input resize-none" />
            </div>
            <button type="submit" className="btn-primary w-full justify-center">
              <Send size={12} /> Send Message
            </button>
          </form>
        </div>

        {/* Map */}
        <div className="flex flex-col gap-2">
          <div className="rounded-[14px] overflow-hidden flex-1 border border-[#e5e5ea] dark:border-[#2d2d2f]">
            <iframe title="Location" src="https://www.google.com/maps?q=Chandigarh,India&output=embed"
                    className="w-full h-full min-h-[220px]" loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
