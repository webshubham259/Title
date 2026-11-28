import React from 'react'

interface Feature {
  id: string
  title: string
  desc: string
  video: string
  tag: string
}

const features: Feature[] = [
  {
    id: "01",
    title: "Your shelf, one gesture away",
    desc: "Move to the screen edge or press Alt + C and your shelf is ready. Copies arrive as you work, without pulling you away from the window you’re in.",
    video: "/assets/01-clipboard-history.mp4",
    tag: "Open it your way"
  },
  {
    id: "02",
    title: "Park it for later",
    desc: "Drag a link, snippet, screenshot, or file onto the shelf. It stays close at hand until you’re ready to use it—no desktop pile required.",
    video: "/assets/02-drag-onto-shelf.mp4",
    tag: "A place for your in-between items"
  },
  {
    id: "03",
    title: "Drop it into your next step",
    desc: "Take an item straight from the shelf into the app where it belongs. Title uses native Windows drag-and-drop for a familiar, direct handoff.",
    video: "/assets/03-drag-out-of-shelf.mp4",
    tag: "From shelf to app"
  },
  {
    id: "04",
    title: "Keep related items together",
    desc: "Collect several files into one tidy stack. Split out a single item when you need it, or bring cards together to make a new group.",
    video: "/assets/04-stacks.mp4",
    tag: "Stacks that stay flexible"
  },
  {
    id: "05",
    title: "Take a closer look",
    desc: "Open a card or stack to check an image, preview, or file detail before you use it. Then choose just the item you need.",
    video: "/assets/05-file-preview.mp4",
    tag: "See what you’ve saved"
  },
  {
    id: "06",
    title: "Find the thing you saved",
    desc: "Leave a note on a card, then search across copied text, file names, links, and available OCR text when it’s time to find it again.",
    video: "/assets/06-notes-and-search.mp4",
    tag: "Notes and search, together"
  }
]

export const FeatureShowcase: React.FC = () => {
  return (
    <section id="features" className="w-full relative py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C5E14] bg-[#E8DEC8]/50 px-3 py-1 rounded-full">
            A more useful clipboard
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#2E241E] mt-3 tracking-tight">
            From saved to sorted to sent
          </h2>
          <p className="text-[#5C3826] mt-3 text-base sm:text-lg">
            See how Title helps you collect what you need, keep it organized, and move it into your next task.
          </p>
        </div>

        {/* Feature List */}
        <div className="flex flex-col gap-16 sm:gap-24 lg:gap-32">
          {features.map((feat, idx) => {
            const isEven = idx % 2 === 0
            const num = parseInt(feat.id, 10)

            return (
              <div
                key={feat.id}
                id={`feature-${feat.id}`}
                className="w-full relative flex items-center min-h-[420px] sm:min-h-[500px]"
              >
                <div className={`w-full flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center justify-between gap-8 lg:gap-16`}>
                  {/* Text Column */}
                  <div className="w-full lg:w-[45%] flex flex-col text-left relative">
                    {/* Watermark Number */}
                    <div className="absolute -top-14 sm:-top-24 -left-3 text-[140px] sm:text-[220px] font-black bg-gradient-to-b from-[#3B281B]/15 via-[#3B281B]/05 to-transparent bg-clip-text text-transparent select-none leading-none pointer-events-none -z-10">
                      {num}
                    </div>

                    <div className="relative z-10 pt-8 sm:pt-14">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8C5E14] mb-2 block">
                        {feat.tag}
                      </span>
                      <h3 className="text-2xl sm:text-4xl font-extrabold text-[#2E241E] mb-3 sm:mb-4 tracking-tight leading-tight">
                        {feat.title}
                      </h3>
                      <p className="text-base sm:text-lg text-[#5C3826]/90 leading-relaxed font-normal">
                        {feat.desc}
                      </p>
                    </div>
                  </div>

                  {/* Video Box */}
                  <div className="w-full lg:w-[55%] relative">
                    <div className="w-full aspect-[16/9] bg-[#14100E] rounded-2xl sm:rounded-3xl shadow-2xl border border-[#3B281B]/30 flex items-center justify-center relative overflow-hidden group hover:border-[#8C5E14]/50 hover:shadow-[#8C5E14]/15 transition-all duration-500">
                      <video
                        src={feat.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-opacity"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
