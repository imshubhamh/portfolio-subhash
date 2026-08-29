import {
  Globe,
  ShoppingCart,
  Calendar,
  Database,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Helmet } from "react-helmet-async";

const services = [
  {
    icon: Globe,
    title: "Static Website",
    price: "₹15k+",
    description:
      "Fast and responsive business websites, landing pages and portfolios.",
  },
  {
    icon: Globe,
    title: "Business Website",
    price: "₹30k+",
    description:
      "Dynamic websites with CMS, blogs, forms and SEO optimization.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Store",
    price: "₹60k+",
    description:
      "Online stores with cart, checkout, payment gateway and order management.",
  },
  {
    icon: Calendar,
    title: "Booking Platform",
    price: "₹50k+",
    description:
      "Appointment, reservation and scheduling systems with notifications.",
  },
  {
    icon: Database,
    title: "CRM / ERP",
    price: "₹1.5L+",
    description:
      "Business management systems, dashboards and workflow automation.",
  },
  {
    icon: Rocket,
    title: "SaaS Platform",
    price: "₹2.5L+",
    description:
      "Subscription-based web applications built with scalable architecture.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "₹15,000",
    features: [
      "Up to 5 Pages",
      "Responsive Design",
      "Contact Form",
      "Basic SEO",
      "Deployment Support",
    ],
  },
  {
    name: "Professional",
    price: "₹45,000",
    featured: true,
    features: [
      "Unlimited Pages",
      "Admin Dashboard",
      "Blog System",
      "Advanced SEO",
      "Analytics Setup",
      "Priority Support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: [
      "Custom Features",
      "CRM Integration",
      "API Development",
      "Automation",
      "Dedicated Support",
      "Scalable Architecture",
    ],
  },
];

const benefits = [
  "Modern MERN Stack Development",
  "Responsive Mobile Design",
  "SEO Friendly Structure",
  "Fast Loading Performance",
  "Clean & Maintainable Code",
  "Deployment Support",
  "Secure Authentication",
  "API Integrations",
];

const process = [
  "Requirement Discussion",
  "Planning & Wireframes",
  "UI Development",
  "Backend Development",
  "Testing & QA",
  "Deployment & Support",
];

const Services = () => {
  return (
    <div className="enter space-y-6">
      <Helmet>
        <title>Services — Web Development & Consulting | Subhash Sagar</title>
        <meta name="description" content="Freelance web development and consulting services offered by Subhash Sagar — MERN Stack, e-commerce, SaaS, and custom platforms." />
        <link rel="canonical" href="https://portfolio-subhash-ecru.vercel.app/services" />
        <meta property="og:title" content="Services — Subhash Sagar" />
        <meta property="og:description" content="Freelance web development and consulting services offered by Subhash Sagar." />
        <meta property="og:url" content="https://portfolio-subhash-ecru.vercel.app/services" />
        <meta property="og:image" content="https://portfolio-subhash-ecru.vercel.app/src/assets/portfolio/profile-1.png" />
      </Helmet>
      {/* Hero */}
      <div>
        <span className="t-label text-[#0071e3] dark:text-[#2997ff]">
          Freelance Services
        </span>

        <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">
          Websites that help businesses grow.
        </h1>

        <p className="t-caption mt-3 max-w-2xl text-[#6e6e73] dark:text-[#98989f]">
          I design and develop modern web applications using the MERN Stack
          (MongoDB, Express.js, React.js and Node.js). From business websites
          to SaaS platforms, I help companies build scalable digital products.
        </p>
      </div>


      {/* CTA Banner */}
      <div
        className="rounded-[14px] px-6 py-8 text-center"
        style={{ background: "#1d1d1f" }}
      >
        <h2 className="t-title text-white mb-2">
          Build your next project with confidence.
        </h2>

        <p
          className="t-caption max-w-xl mx-auto mb-5"
          style={{ color: "#98989f" }}
        >
          Custom websites, web apps, dashboards and enterprise solutions built
          for performance, scalability and growth.
        </p>

        <a
          href="mailto:subhashsagar.dev@gmail.com"
          className="btn-primary justify-center"
        >
          Start a Project
        </a>
      </div>

      {/* Process */}
     {/* Process */}
<div>
  <h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-12 text-center">
    Development Process
  </h2>

  <div className="relative max-w-4xl mx-auto px-4">

    {/* Connecting line (desktop only) */}
    <div className="absolute top-5 left-12 right-12 h-px bg-gradient-to-r from-[#0071e3]/10 via-[#0071e3]/40 to-[#0071e3]/10 hidden md:block"></div>

    <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-4">
      {process.map((step, index) => (
        <div
          key={step}
          className="relative flex md:flex-col items-center md:text-center gap-4 md:gap-0 flex-1 group"
        >
          {/* Number */}
          <div className="relative z-10 w-10 h-10 flex-shrink-0 rounded-full bg-gradient-to-br from-[#0a84ff] to-[#0071e3] text-white flex items-center justify-center font-semibold text-sm shadow-lg shadow-[#0071e3]/30 ring-[3px] ring-white dark:ring-black transition-transform duration-300 group-hover:scale-110">
            {index + 1}
          </div>

          {/* Label */}
          <div className="md:mt-4 md:px-2">
            <span className="block md:hidden text-[11px] font-semibold text-[#0071e3] tracking-widest uppercase mb-0.5">
              Step {index + 1}
            </span>
            <h3 className="text-[14px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] leading-snug">
              {step}
            </h3>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

      {/* Why Work With Me */}
      <div className="card p-5">
        <h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-5">
          Why Work With Me
        </h2>

        <div className="grid sm:grid-cols-2 gap-3">
          {benefits.map((benefit) => (
            <div key={benefit} className="flex items-center gap-2">
              <CheckCircle2
                size={16}
                className="text-[#0071e3] dark:text-[#2997ff]"
              />
              <span className="t-caption">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <div>
        <h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">
          Website Development Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="card card-hover p-5 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#e8f0fb] dark:bg-[rgba(41,151,255,0.12)] flex items-center justify-center">
                    <Icon
                      size={18}
                      className="text-[#0071e3] dark:text-[#2997ff]"
                    />
                  </div>

                  <span className="text-[#0071e3] dark:text-[#2997ff] font-semibold">
                    {service.price}
                  </span>
                </div>

                <h3 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {service.title}
                </h3>

                <p className="t-caption mt-2 text-[#6e6e73] dark:text-[#98989f]">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pricing */}
      <div>
        <h2 className="t-title text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">
          Pricing Packages
        </h2>

        <div className="grid md:grid-cols-3 gap-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`card p-5 ${
                plan.featured
                  ? "border-2 border-[#0071e3] dark:border-[#2997ff]"
                  : ""
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="t-title">{plan.name}</h3>

                {plan.featured && (
                  <span className="text-xs px-2 py-1 rounded-full bg-[#0071e3] text-white">
                    Popular
                  </span>
                )}
              </div>

              <div className="text-3xl font-semibold mb-5 text-[#1d1d1f] dark:text-[#f5f5f7]">
                {plan.price}
              </div>

              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle2
                      size={16}
                      className="text-[#0071e3] dark:text-[#2997ff]"
                    />
                    <span className="t-caption">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

     



      {/* Final CTA */}
      <div
        className="rounded-[14px] px-6 py-8 text-center"
        style={{ background: "#1d1d1f" }}
      >
        <h2 className="t-title text-white mb-2">
          Have a project in mind?
        </h2>

        <p
          className="t-caption max-w-lg mx-auto mb-5"
          style={{ color: "#98989f" }}
        >
          Let's discuss your idea and transform it into a fast, scalable and
          production-ready web application.
        </p>

        <a
          href="mailto:subhashsagar.dev@gmail.com"
          className="btn-primary justify-center inline-flex items-center gap-2"
        >
          Let's Talk
          <ArrowRight size={14} />
        </a>
      </div>
    </div>
  );
};

export default Services;



