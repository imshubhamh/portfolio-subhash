// import { Code2, BookOpen, Target, Rocket, Laptop } from "lucide-react";

// const Now = () => {
//   const items = [
//     {
//       icon: <Rocket size={14} />,
//       title: "Currently Building",
//       color: "#0071e3",
//       desc: "Working on full-stack MERN projects with focus on performance, clean UI, and production-level architecture.",
//     },
//     {
//       icon: <BookOpen size={14} />,
//       title: "Currently Learning",
//       color: "#1d9e49",
//       desc: "System Design basics, scalable backend architecture, and advanced JavaScript patterns.",
//     },
//     {
//       icon: <Code2 size={14} />,
//       title: "Tech Stack Focus",
//       color: "#6e3fdb",
//       desc: "React.js, Node.js, Express, MongoDB, Tailwind CSS, and deployment on modern cloud platforms.",
//     },
//     {
//       icon: <Target size={14} />,
//       title: "Current Goal",
//       color: "#bf4800",
//       desc: "Become a strong MERN developer with deep understanding of system design and scalable apps.",
//     },
//   ];

//   return (
//     <div className="enter space-y-10">

//       {/* Header */}
//       <div>
//         <span className="t-label text-[#0071e3] dark:text-[#2997ff]">
//           What I'm Doing Now
//         </span>

//         <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">
//           Now
//         </h1>

//         <p className="t-caption text-[#6e6e73] dark:text-[#98989f] mt-2 leading-relaxed">
//           This is a live snapshot of my current focus — learning, building,
//           and improving every single day as a developer.
//         </p>
//       </div>

//       {/* Timeline */}
//       <section className="relative">

//         {/* Center line */}
//         <div className="absolute left-1/2 transform -translate-x-1/2 w-[2px] h-full bg-[#e5e5ea] dark:bg-[#2d2d2f]" />

//         <div className="space-y-10">

//           {items.map((item, i) => {
//             const isLeft = i % 2 === 0;

//             return (
//               <div key={i} className="relative flex items-center justify-between">

//                 {/* Left card */}
//                 <div className={`w-[45%] ${isLeft ? "block" : "invisible sm:block"}`}>
//                   {isLeft && (
//                     <div className="card card-hover p-4">
//                       <div className="flex items-center gap-2 mb-2">
//                         <span style={{ color: item.color }}>
//                           {item.icon}
//                         </span>
//                         <h3 className="t-callout">{item.title}</h3>
//                       </div>

//                       <p className="t-caption text-[#6e6e73] dark:text-[#98989f] leading-relaxed">
//                         {item.desc}
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 {/* Center dot */}
//                 <div className="absolute left-1/2 transform -translate-x-1/2">
//                   <div
//                     className="w-3 h-3 rounded-full border-2 border-white dark:border-[#1c1c1e]"
//                     style={{ background: item.color }}
//                   />
//                 </div>

//                 {/* Right card */}
//                 <div className={`w-[45%] ${!isLeft ? "block" : "invisible sm:block"}`}>
//                   {!isLeft && (
//                     <div className="card card-hover p-4">
//                       <div className="flex items-center gap-2 mb-2">
//                         <span style={{ color: item.color }}>
//                           {item.icon}
//                         </span>
//                         <h3 className="t-callout">{item.title}</h3>
//                       </div>

//                       <p className="t-caption text-[#6e6e73] dark:text-[#98989f] leading-relaxed">
//                         {item.desc}
//                       </p>
//                     </div>
//                   )}
//                 </div>

//               </div>
//             );
//           })}

//         </div>
//       </section>

//       {/* Status Badge */}
//       <section className="text-center">
//         <span className="badge badge-blue px-4 py-2">
//           Actively Building • Open to Opportunities
//         </span>
//       </section>

//     </div>
//   );
// };

// export default Now;