// import { useState } from "react";

// const blogsData = [
//   {
//     title: "Complete RoadMap For First Year College Students - B.Tech/BCA/B.Sc",
//     url: "https://www.geeksforgeeks.org/blogs/complete-roadmap-for-first-year-college-students-b-tech-bca-b-sc/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "Which Programming Language Should I Choose as a Beginner",
//     url: "https://www.geeksforgeeks.org/blogs/which-programming-language-should-i-choose-as-a-beginner/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "How to get Internship at Google in 2025",
//     url: "https://www.geeksforgeeks.org/blogs/apply-internship-at-google/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "Google Interview Preparation",
//     url: "https://www.geeksforgeeks.org/interview-experiences/google-interview-preparation/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "Top Interview Problems Asked in 2024 (Topic Wise)",
//     url: "https://www.geeksforgeeks.org/blogs/top-interview-problems-asked-in-2024-topic-wise/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "Top HR Interview Questions and Answers (2025)",
//     url: "https://www.geeksforgeeks.org/hr/hr-interview-questions/",
//     source: "geeksforgeeks",
//   },

//   // 👉 extra items (View More will handle)
//   {
//     title: "How to Explain Your Project in an Interview: Steps and Tips",
//     url: "https://www.geeksforgeeks.org/blogs/how-to-explain-your-project-in-an-interview-steps-and-tips/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "Tech Mahindra Interview Questions",
//     url: "https://www.geeksforgeeks.org/interview-experiences/tech-mahindra-interview-questions/",
//     source: "geeksforgeeks",
//   },
// ];

// const Blog = () => {
//   const [visibleCount, setVisibleCount] = useState(6);

//   const visibleBlogs = blogsData.slice(0, visibleCount);
//   const hasMore = visibleCount < blogsData.length;

//   return (
//     <div className="enter space-y-6">

//       {/* Header */}
//       <div>
//         <span className="t-label text-[#0071e3] dark:text-[#2997ff]">
//           Writing
//         </span>
//         <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">
//           Articles & Blogs
//         </h1>
//         <p className="t-caption text-[#6e6e73] mt-1">
//           Thoughts, learnings, and technical write-ups from different platforms.
//         </p>
//       </div>

//       {/* Blog Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//         {visibleBlogs.map((blog, i) => (
//           <a
//             key={i}
//             href={blog.url}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="group p-4 rounded-[12px]
//               border border-[#e5e5ea] dark:border-[#2d2d2f]
//               bg-white dark:bg-[#1c1c1e]
//               hover:border-[#0071e3] transition-all duration-150"
//           >
//             <p className="text-[11px] text-[#6e6e73]">
//               {blog.source}
//             </p>

//             <h3 className="text-[14px] font-medium mt-1 text-[#1d1d1f] dark:text-[#f5f5f7]
//               group-hover:text-[#0071e3] transition">
//               {blog.title}
//             </h3>

//             <p className="text-[12px] text-[#0071e3] mt-3">
//               Read article →
//             </p>
//           </a>
//         ))}
//       </div>

//       {/* View More Button */}
//       {hasMore && (
//         <div className="flex justify-center">
//           <button
//             onClick={() => setVisibleCount((prev) => prev + 6)}
//             className="px-5 py-2 rounded-full text-[13px]
//               bg-[#1d1d1f] text-white
//               dark:bg-[#f5f5f7] dark:text-[#1d1d1f]
//               hover:opacity-80 transition"
//           >
//             View More
//           </button>
//         </div>
//       )}

//     </div>
//   );
// };

// export default Blog;




// import { useState } from "react";

// const blogsData = [
//   {
//     title: "Complete RoadMap For First Year College Students - B.Tech/BCA/B.Sc",
//     url: "https://www.geeksforgeeks.org/blogs/complete-roadmap-for-first-year-college-students-b-tech-bca-b-sc/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "Which Programming Language Should I Choose as a Beginner",
//     url: "https://www.geeksforgeeks.org/blogs/which-programming-language-should-i-choose-as-a-beginner/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "How to get Internship at Google in 2025",
//     url: "https://www.geeksforgeeks.org/blogs/apply-internship-at-google/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "Google Interview Preparation",
//     url: "https://www.geeksforgeeks.org/interview-experiences/google-interview-preparation/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "Top Interview Problems Asked in 2024 (Topic Wise)",
//     url: "https://www.geeksforgeeks.org/blogs/top-interview-problems-asked-in-2024-topic-wise/",
//     source: "geeksforgeeks",
//   },
//   {
//     title: "Top HR Interview Questions and Answers (2025)",
//     url: "https://www.geeksforgeeks.org/hr/hr-interview-questions/",
//     source: "geeksforgeeks",
//   },
// ];

// const Blog = () => {
//   const [visibleCount, setVisibleCount] = useState(6);

//   const visibleBlogs = blogsData.slice(0, visibleCount);
//   const hasMore = visibleCount < blogsData.length;

//   const getFavicon = (url) =>
//     `https://www.google.com/s2/favicons?sz=128&domain_url=${url}`;

//   return (
//     <div className="enter space-y-6">

//       {/* Header */}
//       <div>
//         <span className="t-label text-[#0071e3] dark:text-[#2997ff]">
//           Writing
//         </span>
//         <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">
//           Articles & Blogs
//         </h1>
//         <p className="t-caption text-[#6e6e73] mt-1">
//           Thoughts, learnings, and technical write-ups from different platforms.
//         </p>
//       </div>

//       {/* Blog Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//         {visibleBlogs.map((blog, i) => (
//           <a
//             key={i}
//             href={blog.url}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="group p-4 rounded-[12px]
//               border border-[#e5e5ea] dark:border-[#2d2d2f]
//               bg-white dark:bg-[#1c1c1e]
//               hover:border-[#0071e3] transition-all duration-150"
//           >
//             {/* Thumbnail + source */}
//             <div className="flex items-center gap-2 mb-2">
//               <img
//                 src={getFavicon(blog.url)}
//                 alt={blog.source}
//                 className="w-5 h-5 rounded"
//                 loading="lazy"
//               />
//               <p className="text-[11px] text-[#6e6e73] capitalize">
//                 {blog.source}
//               </p>
//             </div>

//             {/* Title */}
//             <h3 className="text-[14px] font-medium mt-1 text-[#1d1d1f] dark:text-[#f5f5f7]
//               group-hover:text-[#0071e3] transition">
//               {blog.title}
//             </h3>

//             <p className="text-[12px] text-[#0071e3] mt-3">
//               Read article →
//             </p>
//           </a>
//         ))}
//       </div>

//       {/* View More Button */}
//       {hasMore && (
//         <div className="flex justify-center">
//           <button
//             onClick={() => setVisibleCount((prev) => prev + 6)}
//             className="px-5 py-2 rounded-full text-[13px]
//               bg-[#1d1d1f] text-white
//               dark:bg-[#f5f5f7] dark:text-[#1d1d1f]
//               hover:opacity-80 transition"
//           >
//             View More
//           </button>
//         </div>
//       )}

//     </div>
//   );
// };

// export default Blog;



import { useState } from "react";

const blogsData = [
  {
    title: "Complete RoadMap For First Year College Students - B.Tech/BCA/B.Sc",
    url: "https://www.geeksforgeeks.org/blogs/complete-roadmap-for-first-year-college-students-b-tech-bca-b-sc/",
    source: "GeeksforGeeks",
  },
  {
    title: "Which Programming Language Should I Choose as a Beginner",
    url: "https://www.geeksforgeeks.org/blogs/which-programming-language-should-i-choose-as-a-beginner/",
    source: "GeeksforGeeks",
  },
  {
    title: "How to get Internship at Google in 2025",
    url: "https://www.geeksforgeeks.org/blogs/apply-internship-at-google/",
    source: "GeeksforGeeks",
  },
  {
    title: "Google Interview Preparation",
    url: "https://www.geeksforgeeks.org/interview-experiences/google-interview-preparation/",
    source: "GeeksforGeeks",
  },
  {
    title: "Top Interview Problems Asked in 2024 (Topic Wise)",
    url: "https://www.geeksforgeeks.org/blogs/top-interview-problems-asked-in-2024-topic-wise/",
    source: "GeeksforGeeks",
  },
  {
    title: "Top HR Interview Questions and Answers (2025)",
    url: "https://www.geeksforgeeks.org/hr/hr-interview-questions/",
    source: "GeeksforGeeks",
  },
    {
    title: "How to Explain Your Project in an Interview: Steps and Tips",
    url: "https://www.geeksforgeeks.org/blogs/how-to-explain-your-project-in-an-interview-steps-and-tips/",
    source: "geeksforgeeks",
  },
  {
    title: "Tech Mahindra Interview Questions",
    url: "https://www.geeksforgeeks.org/interview-experiences/tech-mahindra-interview-questions/",
    source: "geeksforgeeks",
  },
];

const colors = [
  "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900",
  "bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-900",
  "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900",
  "bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-900",
  "bg-pink-50 dark:bg-pink-950/20 border-pink-200 dark:border-pink-900",
  "bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900",
];

const Blog = () => {
  const [visibleCount, setVisibleCount] = useState(6);

  const visibleBlogs = blogsData.slice(0, visibleCount);
  const hasMore = visibleCount < blogsData.length;

  return (
    <div className="enter space-y-6">

      {/* Header */}
      <div>
        <span className="t-label text-[#0071e3] dark:text-[#2997ff]">
          Writing
        </span>
        <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">
          Articles & Blogs
        </h1>
        <p className="t-caption text-[#6e6e73] mt-1">
          Thoughts, learnings, and technical write-ups from different platforms.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {visibleBlogs.map((blog, i) => (
          <a
            key={i}
            href={blog.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group p-4 rounded-[14px] border transition-all duration-200 hover:scale-[1.02] ${
              colors[i % colors.length]
            }`}
          >
            {/* Source badge */}
            <p className="text-[10px] font-medium text-[#6e6e73] uppercase tracking-wide">
              {blog.source}
            </p>

            {/* Title */}
            <h3 className="text-[13px] font-semibold mt-2 text-[#1d1d1f] dark:text-[#f5f5f7]
              group-hover:text-[#0071e3] transition line-clamp-2">
              {blog.title}
            </h3>

            {/* CTA */}
            <p className="text-[11px] mt-3 text-[#0071e3] font-medium">
              Read Article →
            </p>
          </a>
        ))}
      </div>

      {/* View More */}
      {hasMore && (
        <div className="flex justify-center">
          <button
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="px-5 py-2 rounded-full text-[13px]
              bg-[#1d1d1f] text-white
              dark:bg-[#f5f5f7] dark:text-[#1d1d1f]
              hover:opacity-80 transition"
          >
            View More
          </button>
        </div>
      )}

    </div>
  );
};

export default Blog;