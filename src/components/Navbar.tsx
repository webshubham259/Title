import React, { useState } from 'react'
import { Download, Menu, X, Sparkles, Layers } from 'lucide-react'
import { GithubIcon } from './Icons'

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#F8F3ED]/85 border-b border-[#3B281B]/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <img src="/title-icon.png" alt="Title Logo" className="w-10 h-10 object-contain group-hover:scale-105 transition-transform" />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-2xl tracking-tight text-[#2E241E]">Title</span>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8DEC8] text-[#5C3826]">
                v0.1.0
              </span>
            </div>
            <span className="text-xs text-[#5C3826]/80 font-medium">A shelf for your Windows workflow</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-[#5C3826]">
          <a href="#features" className="hover:text-[#2E241E] transition-colors">The shelf</a>
          <a href="#companion" className="hover:text-[#2E241E] transition-colors flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            More from Title
          </a>
          <a href="#ocr-tools" className="hover:text-[#2E241E] transition-colors">Tools</a>
          <a href="#guides" className="hover:text-[#2E241E] transition-colors">Field notes</a>
          <a href="#faq" className="hover:text-[#2E241E] transition-colors">Questions</a>
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="https://github.com/webshubham259/Title"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-[#3B281B] hover:text-black rounded-xl hover:bg-black/5 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href="https://github.com/webshubham259/Title/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-btn flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-[#2E241E]"
          >
            <Download className="w-4 h-4 text-[#8C5E14]" />
            <span>Get Title</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#2E241E] hover:bg-black/5"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#3B281B]/10 bg-[#FFFDF9] px-6 py-5 space-y-4 shadow-lg animate-in fade-in duration-200">
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#5C3826] hover:text-[#2E241E]"
          >
            The shelf
          </a>
          <a
            href="#companion"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#5C3826] hover:text-[#2E241E]"
          >
            More from Title
          </a>
          <a
            href="#guides"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#5C3826] hover:text-[#2E241E]"
          >
            Field notes
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#5C3826] hover:text-[#2E241E]"
          >
            Questions
          </a>
          <div className="pt-2 flex flex-col gap-2">
            <a
              href="https://github.com/webshubham259/Title/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-btn flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-[#2E241E]"
            >
              <Download className="w-4 h-4 text-[#8C5E14]" />
              <span>Get Title for Windows (.exe)</span>
            </a>
            <a
              href="https://github.com/webshubham259/Title"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-[#3B281B]"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
