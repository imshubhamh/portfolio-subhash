// import { useState } from "react";
// import { X, Grid3X3 } from "lucide-react";


// const items = [
//   {
//     src: "https://drive.google.com/thumbnail?id=1yl1Lvs_1lm6AdwgijqPdNnzIbmAqqjkj&sz=w2000",
//     title: "Office Tour",
//     cat: "Office Tour",
//     catClass: "badge-blue",
//   },
//   {
//     src: "https://drive.google.com/thumbnail?id=1i0Z9IdSWVTqNJxlUr0UNXXHlFkSb015v&sz=w2000",
//     title: "Industry Visit",
//     cat: "Industry Visit",
//     catClass: "badge-blue",
//   },
//   {
//     src: "https://drive.google.com/thumbnail?id=1hlMpILe6WDpajWHCKuUppgiCcfCol4V2&sz=w2000",
//     title: "Professional Experience",
//     cat: "Professional",
//     catClass: "badge-purple",
//   },
//   {
//     src: "https://drive.google.com/thumbnail?id=1PnS8FzEHIexbVRSCVmhRKMJ6jBKwNqLl&sz=w2000",
//     title: "Work Culture",
//     cat: "Work Culture",
//     catClass: "badge-purple",
//   },
//   {
//     src: "https://drive.google.com/thumbnail?id=1KECI2q8-rxRUt1GCcWkqq1ZYdCSZE54D&sz=w2000",
//     title: "Movie Day Out",
//     cat: "Experience",
//     catClass: "badge-orange",
//   },
//   {
//     src: "https://drive.google.com/thumbnail?id=1SomGH1F_ju2oG8So5iuoMNlME34HolGK&sz=w2000",
//     title: "Lunch Day Out",
//     cat: "Experience",
//     catClass: "badge-orange",
//   },
//   {
//     src: "https://drive.google.com/thumbnail?id=11mIrQ3qDQjCapd8wA1JFPYna4_7b2qZU&sz=w2000",
//     title: "Team Gathering",
//     cat: "Professional",
//     catClass: "badge-purple",
//   },
//   {
//     src: "https://drive.google.com/thumbnail?id=1CsS2Yof3t5JhlxVxj_Z3xqCvgKfR_LM0&sz=w2000",
//     title: "Office Moments",
//     cat: "Work Culture",
//     catClass: "badge-purple",
//   },
// ];

// const officeVideo =
//   "https://drive.google.com/file/d/1XEfHU1JyJH08FjTv-PMGBVjYe00oFV0t/preview";

// const Gallery = () => {
//   const [selected, setSelected] = useState(null);

//   return (
//     <div className="enter space-y-5">

//       {/* Header */}
//       <div>
//         <span className="t-label text-[#0071e3] dark:text-[#2997ff]">Visual</span>
//         <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">Gallery</h1>
//         <p className="t-caption text-[#6e6e73] dark:text-[#98989f] mt-1">
//           A collection of project work, professional experiences, industry visits, and memorable moments.
//         </p>
//       </div>

//       {/* Grid */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
//         {items.map((img, i) => (
//           <button
//             key={i}
//             onClick={() => setSelected(img)}
//             className="group relative aspect-video rounded-[12px] overflow-hidden
//               border border-[#e5e5ea] dark:border-[#2d2d2f]
//               hover:border-[#c7c7cc] dark:hover:border-[#3a3a3c]
//               bg-[#f5f5f7] dark:bg-[#2c2c2e]
//               transition-colors duration-150 text-left"
//           >
//             <img
//               src={img.src}
//               alt={img.title}
//               className="w-full h-full object-cover"
//             />
//             {/* Hover overlay */}
//             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50
//               transition-all duration-200
//               flex flex-col items-center justify-center gap-1.5 p-2
//               opacity-0 group-hover:opacity-100">
//               <span className="text-white text-[11px] font-semibold text-center leading-tight">
//                 {img.title}
//               </span>
//               <span className={`badge ${img.catClass}`} style={{ fontSize: "10px" }}>
//                 {img.cat}
//               </span>
//             </div>
//             {/* Category pill — always visible */}
//             <div className="absolute top-2 left-2">
//               <span className={`badge ${img.catClass}`} style={{ fontSize: "10px" }}>
//                 {img.cat}
//               </span>
//             </div>
//           </button>
//         ))}
//       </div>

//       <div className="card p-3">
//         <p className="t-callout mb-3">Office Moments</p>

//         <iframe
//           src="https://drive.google.com/file/d/1XEfHU1JyJH08FjTv-PMGBVjYe00oFV0t/preview"
//           width="100%"
//           height="420"
//           allow="autoplay"
//           className="rounded-[12px]"
//           title="Office Moments"
//         />
//       </div>
//       {/* Lightbox */}
//       {selected && (
//         <div
//           className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[200]
//             flex items-center justify-center p-4"
//           onClick={() => setSelected(null)}
//         >
//           <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
//             <img
//               src={selected.src}
//               alt={selected.title}
//               className="w-full rounded-[14px] max-h-[72vh] object-contain"
//             />
//             <div className="flex items-center justify-between mt-3 px-1">
//               <div>
//                 <p className="t-callout text-white font-semibold">{selected.title}</p>
//                 <span className={`badge mt-1 inline-block ${selected.catClass}`}
//                       style={{ fontSize: "11px" }}>
//                   {selected.cat}
//                 </span>
//               </div>
//               <button
//                 onClick={() => setSelected(null)}
//                 className="w-8 h-8 flex items-center justify-center rounded-full
//                   bg-white/10 hover:bg-white/20 text-white transition"
//                 aria-label="Close"
//               >
//                 <X size={14} />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Gallery;




// -----Updated code -----


import { useState, useMemo } from "react";
import { X } from "lucide-react";
import { Helmet } from "react-helmet-async";

// Dummy fallback image
const fallbackImg =
  "https://via.placeholder.com/600x400?text=Image+Not+Available";

const items = [
  {
    src: "https://drive.google.com/uc?export=view&id=1yl1Lvs_1lm6AdwgijqPdNnzIbmAqqjkj",
    title: "Office Tour",
    cat: "Office Tour",
    catClass: "badge-blue",
  },
  {
    src: "https://drive.google.com/uc?export=view&id=1i0Z9IdSWVTqNJxlUr0UNXXHlFkSb015v",
    title: "Industry Visit",
    cat: "Industry Visit",
    catClass: "badge-blue",
  },
  {
    src: "https://drive.google.com/uc?export=view&id=1hlMpILe6WDpajWHCKuUppgiCcfCol4V2",
    title: "Professional Experience",
    cat: "Professional",
    catClass: "badge-purple",
  },
  {
    src: "https://drive.google.com/uc?export=view&id=1PnS8FzEHIexbVRSCVmhRKMJ6jBKwNqLl",
    title: "Work Culture",
    cat: "Work Culture",
    catClass: "badge-purple",
  },
  {
    src: "https://drive.google.com/uc?export=view&id=1KECI2q8-rxRUt1GCcWkqq1ZYdCSZE54D",
    title: "Movie Day Out",
    cat: "Experience",
    catClass: "badge-orange",
  },
  {
    src: "https://drive.google.com/uc?export=view&id=1SomGH1F_ju2oG8So5iuoMNlME34HolGK",
    title: "Lunch Day Out",
    cat: "Experience",
    catClass: "badge-orange",
  },
  {
    src: "https://drive.google.com/uc?export=view&id=11mIrQ3qDQjCapd8wA1JFPYna4_7b2qZU",
    title: "Team Gathering",
    cat: "Professional",
    catClass: "badge-purple",
  },
  {
    src: "https://drive.google.com/uc?export=view&id=1CsS2Yof3t5JhlxVxj_Z3xqCvgKfR_LM0",
    title: "Office Moments",
    cat: "Work Culture",
    catClass: "badge-purple",
  },
];

// Tabs
const tabs = ["All", "Office Tour", "Industry Visit", "Experience", "Work Culture", "Professional"];

const Gallery = () => {
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("All");

  // Filter optimized with useMemo
  const filteredItems = useMemo(() => {
    if (activeTab === "All") return items;
    return items.filter((item) => item.cat === activeTab);
  }, [activeTab]);

  return (
    <div className="enter space-y-5">

      <Helmet>
        <title>Gallery — Subhash Sagar Singh</title>
        <meta name="description" content="Visual collection of project screenshots, office moments, and industry visits by Subhash Sagar Singh." />
        <link rel="canonical" href="https://portfolio-subhash-ecru.vercel.app/gallery" />
        <meta property="og:title" content="Gallery — Subhash Sagar Singh" />
        <meta property="og:description" content="Visual collection of project screenshots, office moments, and industry visits by Subhash Sagar Singh." />
        <meta property="og:url" content="https://portfolio-subhash-ecru.vercel.app/gallery" />
        <meta property="og:image" content="https://portfolio-subhash-ecru.vercel.app/src/assets/portfolio/profile-1.png" />
      </Helmet>

      {/* Header */}
      <div>
        <span className="t-label text-[#0071e3] dark:text-[#2997ff]">Visual</span>
        <h1 className="t-headline text-[#1d1d1f] dark:text-[#f5f5f7] mt-1">
          Gallery
        </h1>

        <p className="t-caption text-[#6e6e73] dark:text-[#98989f] mt-1">
          A collection of professional experiences and memorable moments.
        </p>
      </div>


<div className="card p-3">
  <p className="t-callout mb-3">Office Moments</p>

  {/* Replaced embedded Drive preview iframe with a linked thumbnail to avoid loading Google Drive preview scripts */}
  <a href="https://drive.google.com/file/d/1XEfHU1JyJH08FjTv-PMGBVjYe00oFV0t/preview" target="_blank" rel="noopener noreferrer" className="block">
    <img
      src={items.find((it) => it.title === "Office Moments")?.src || fallbackImg}
      alt="Office Moments"
      loading="lazy"
      className="rounded-[12px] w-full h-auto object-cover"
    />
  </a>
</div>


      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-full text-[12px] transition border ${
              activeTab === tab
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "border-[#d1d1d6] text-[#1d1d1f] dark:text-[#ebebf0]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filteredItems.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelected(img)}
            className="group relative aspect-video rounded-[12px] overflow-hidden
              border border-[#e5e5ea] dark:border-[#2d2d2f]
              bg-[#f5f5f7] dark:bg-[#2c2c2e]
              transition"
          >
            <img
              src={img.src}
              alt={img.title}
              loading="lazy"
              onError={(e) => (e.currentTarget.src = fallbackImg)}
              className="w-full h-full object-cover"
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50
              transition flex flex-col items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100">
              <span className="text-white text-[11px] font-semibold text-center">
                {img.title}
              </span>
              <span className={`badge ${img.catClass}`} style={{ fontSize: "10px" }}>
                {img.cat}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/90 z-[200] flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selected.src}
              alt={selected.title}
              className="w-full rounded-[14px] max-h-[72vh] object-contain"
            />

            <div className="flex items-center justify-between mt-3 px-1">
              <div>
                <p className="text-white font-semibold">{selected.title}</p>
                <span className={`badge mt-1 inline-block ${selected.catClass}`}>
                  {selected.cat}
                </span>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full
                  bg-white/10 hover:bg-white/20 text-white"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;