import React from 'react'
import { BookOpen, ArrowRight, ShieldCheck, Terminal, Palette, Laptop } from 'lucide-react'

export const Guides: React.FC = () => {
  const guides = [
    {
      title: "Get started with Title on Windows",
      desc: "Choose an installer, set up Title, and open your shelf for the first time.",
      category: "Installation",
      tag: "Quick Start"
    },
    {
      title: "Make the shelf feel like yours",
      desc: "Pick an edge, tune hover behavior, and learn the Alt + C shortcut.",
      category: "Workflows",
      tag: "Productivity"
    },
    {
      title: "Move items from Title into your apps",
      desc: "Learn how to drag saved items into your everyday Windows apps.",
      category: "Power User",
      tag: "Tutorial"
    },
    {
      title: "Use OCR and the floating prompter",
      desc: "Read text from images on your device and keep notes in view while presenting.",
      category: "Companion",
      tag: "Title Exclusive"
    },
    {
      title: "How Title keeps your data on-device",
      desc: "Explore local storage, Windows encryption, and protections for sensitive clipboard content.",
      category: "Security",
      tag: "Privacy"
    }
  ]

  return (
    <section id="guides" className="w-full py-16 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="paper-sheet p-8 sm:p-14 border border-[#3B281B]/15 shadow-xl grid lg:grid-cols-12 gap-10">
          {/* Left Column: Heading and intro */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8C5E14] mb-2 block">
                The field notes
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#2E241E] tracking-tight leading-tight mb-4">
                Learn your way around
              </h2>
              <p className="text-[#5C3826] text-base leading-relaxed mb-6">
                Quick walkthroughs for setting up your shelf, finding useful shortcuts, and making Title fit your routine.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#3B281B]/10">
              <div className="text-xs font-bold uppercase tracking-wider text-[#5C3826]">
                Find a topic
              </div>
              <div className="flex flex-wrap gap-2">
                {['Developers', 'Design & Creative', 'Privacy & Security', 'Troubleshooting'].map((cat) => (
                  <span
                    key={cat}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-[#E8DEC8]/50 text-[#3B281B] hover:bg-[#E8DEC8] cursor-pointer transition-colors"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Guides list */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {guides.map((g, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white/70 hover:bg-white border border-[#3B281B]/10 hover:border-[#8C5E14]/40 shadow-sm hover:shadow-md transition-all cursor-pointer group flex items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C5E14] bg-[#E8DEC8]/50 px-2 py-0.5 rounded">
                      {g.category}
                    </span>
                    <span className="text-[10px] text-[#5C3826]/70">• {g.tag}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#2E241E] group-hover:text-[#8C5E14] transition-colors">
                    {g.title}
                  </h3>
                  <p className="text-xs text-[#5C3826]/85 mt-1 leading-relaxed">
                    {g.desc}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#F8F3ED] group-hover:bg-[#2E241E] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
