import React from 'react';

// Using inline SVGs for icons and Unsplash for dummy cover images
const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-stone-500">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);

const GoToIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
  </svg>
);

export default function BookmarksPage() {
  const bookSections = [
    {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      coverImg: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=100&auto=format&fit=crop",
      highlights: [
        {
          id: 'hl1',
          text: `"So we beat on, boats against the current, borne back ceaselessly into the past."`,
          addedText: "Added Oct 12, 2023 • Page 182",
        },
        {
          id: 'hl2',
          text: `"I was within and without, simultaneously enchanted and repelled by the inexhaustible variety of life."`,
          addedText: "Added Oct 14, 2023 • Page 35",
        }
      ]
    },
    {
      id: 2,
      title: "1984",
      author: "George Orwell",
      coverImg: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=100&auto=format&fit=crop",
      highlights: [
        {
          id: 'hl3',
          text: `"Who controls the past controls the future. Who controls the present controls the past."`,
          addedText: "Added Nov 02, 2023 • Page 248",
        },
        {
          id: 'hl4',
          text: `"War is peace. Freedom is slavery. Ignorance is strength."`,
          addedText: "Added Nov 05, 2023 • Page 4",
        }
      ]
    }
  ];

  return (
    <div className="w-full max-w-[428px] mx-auto min-h-screen bg-white md:rounded-[40px] md:shadow-2xl overflow-hidden relative font-sans">
      
      {/* Header Area */}
      <header className="bg-white sticky top-0 z-10">
        <div className="px-6 pb-3 pt-12 border-b border-stone-200">
          
          {/* Top Nav */}
          <div className="flex items-center justify-between mb-6">
            <button className="w-10 h-10 bg-stone-100 text-stone-800 rounded-full flex items-center justify-center hover:bg-stone-200 transition-colors relative">
              <BackIcon />
            </button>
            <h1 className="text-[24px] font-medium text-stone-900 tracking-tight leading-8">
              Bookmarks
            </h1>
            <div className="w-10 h-10" aria-hidden="true" />
          </div>

          {/* Search Bar */}
          <div className="h-12 bg-stone-100 rounded-full flex items-center px-4">
            <div className="mr-2 opacity-70">
              <SearchIcon />
            </div>
            <input 
              type="text" 
              placeholder="Search snippets or notes" 
              className="bg-transparent border-none outline-none w-full text-[16px] text-stone-700 placeholder:text-stone-500 font-normal"
            />
          </div>

        </div>
      </header>

      {/* Content Area */}
      <main className="px-6 py-6 pb-24 flex flex-col gap-8">
        
        {bookSections.map((section) => (
          <section key={section.id} className="flex flex-col gap-4">
            {/* Book Header */}
            <div className="flex items-center gap-3">
              <img 
                src={section.coverImg} 
                alt={section.title} 
                className="w-10 h-14 object-cover rounded shadow-sm shrink-0 bg-stone-200"
              />
              <div className="flex flex-col flex-1 justify-center gap-1">
                <h3 className="text-[18px] font-bold text-slate-900 leading-[22.5px] truncate">
                  {section.title}
                </h3>
                <span className="text-[12px] font-medium text-slate-500 uppercase tracking-[0.6px] leading-4 truncate">
                  {section.author}
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div className="flex flex-col gap-2">
              {section.highlights.map((hl) => (
                <article 
                  key={hl.id} 
                  className="bg-white rounded-2xl p-4 shadow-sm border border-[#1024D4]/5 hover:shadow-md transition-shadow cursor-pointer"
                >
                  {/* Quote Block */}
                  <div className="bg-[#E17100]/20 border-l-[3px] border-[#E17100] rounded-lg px-3 py-3 mb-4">
                    <p className="text-[15px] text-slate-800 leading-[24.38px] font-normal">
                      {hl.text}
                    </p>
                  </div>
                  
                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-[#3A3A3A] font-normal">
                      {hl.addedText}
                    </span>
                    <button className="flex items-center gap-1 hover:opacity-80 transition-opacity text-[#E17100]">
                      <GoToIcon />
                      <span className="text-[12px] font-semibold">
                        Go to page
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

      </main>
    </div>
  );
}
