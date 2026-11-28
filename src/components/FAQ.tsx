import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  q: string
  a: string
}

const faqs: FAQItem[] = [
  {
    q: "What does Title do?",
    a: "Title gives Windows 10 and 11 a screen-edge shelf for clipboard history. Save text, code, links, images, files, and HEX colors as you work, then click to copy again or drag an item into another app."
  },
  {
    q: "Can I use Title for free?",
    a: "Yes. Title is completely free. There are no paid tiers, subscriptions, accounts, or ads."
  },
  {
    q: "How do I bring up the shelf?",
    a: "Move your pointer to the screen edge (left by default), or press Alt + C. You can change the shelf to the right edge or top dock in Settings."
  },
  {
    q: "Does my clipboard history leave my PC?",
    a: "Title is designed to work locally, with no telemetry. Clipboard history stays on your computer and is encrypted at rest using Windows DPAPI through Electron safeStorage. The optional GitHub release check is the exception to its offline-first approach."
  },
  {
    q: "How is Title different from Windows clipboard history?",
    a: "Title is built around a screen-edge shelf, with support for files, folders, and stacks as well as native drag-and-drop into apps. It can keep up to 1,000 items across restarts and adds tools such as OCR, a teleprompter, checklists, and audio controls."
  },
  {
    q: "What about passwords and sensitive text?",
    a: "Title respects Windows clipboard exclusion flags used by password managers. It also offers an Incognito toggle and secret-detection protections for sensitive tokens."
  },
  {
    q: "What else comes with the shelf?",
    a: "Title also includes a Dynamic Island-style companion, on-device Windows OCR, a floating teleprompter, quick checklists, a calendar view, and system media controls."
  },
  {
    q: "Which versions of Windows can I use?",
    a: "Title supports 64-bit Windows 10 and Windows 11. Get the portable or installer .exe from the GitHub releases page."
  }
]

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="w-full py-16 sm:py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C5E14] bg-[#E8DEC8]/50 px-3 py-1 rounded-full">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#2E241E] mt-3 tracking-tight">
            A few things you might be wondering
          </h2>
          <p className="text-[#5C3826] mt-3 text-base sm:text-lg">
            The short answers on setup, privacy, and how the shelf works.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className="paper-sheet border border-[#3B281B]/15 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#2E241E] hover:text-[#8C5E14] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#8C5E14] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#5C3826] leading-relaxed border-t border-[#3B281B]/10">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
