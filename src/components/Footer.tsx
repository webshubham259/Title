import React from 'react'
import { Download, Heart } from 'lucide-react'
import { GithubIcon } from './Icons'

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#1F1713] text-[#F9F5EC] border-t border-[#3B281B]/40 pt-16 pb-12 relative overflow-hidden">
      {/* Decorative footer glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-[#8C5E14]/20 to-transparent blur-2xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3 mb-4">
              <img src="/title-icon-cream.png" alt="Title Icon" className="w-9 h-9 object-contain" />
              <span className="font-cherry text-3xl tracking-tight text-white">Title</span>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed mb-6">
              A free home for the things you copy—plus a few thoughtful tools for Windows 10 and 11.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/webshubham259/Title"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/webshubham259/Title/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8C5E14] hover:bg-[#a6711a] text-white text-xs font-bold transition-colors shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Get Title for Windows</span>
              </a>
            </div>
          </div>

          {/* Nav columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <div className="font-bold text-white mb-3 uppercase tracking-wider text-xs">
                Explore
              </div>
              <ul className="space-y-2 text-zinc-400">
                <li><a href="#features" className="hover:text-white transition-colors">The shelf</a></li>
                <li><a href="#companion" className="hover:text-white transition-colors">Companion tools</a></li>
                <li><a href="#ocr-tools" className="hover:text-white transition-colors">On-device OCR</a></li>
                <li><a href="https://github.com/webshubham259/Title/releases" className="hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-white mb-3 uppercase tracking-wider text-xs">
                Get oriented
              </div>
              <ul className="space-y-2 text-zinc-400">
                <li><a href="#guides" className="hover:text-white transition-colors">Field notes</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">Common questions</a></li>
                <li><a href="https://github.com/webshubham259/Title" className="hover:text-white transition-colors">Explore the code</a></li>
                <li><a href="https://github.com/webshubham259/Title/issues" className="hover:text-white transition-colors">Share feedback</a></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-white mb-3 uppercase tracking-wider text-xs">
                Good to know
              </div>
              <ul className="space-y-2 text-zinc-400">
                <li></li>
                <li><span className="text-zinc-500">Windows 10 / 11 64-bit</span></li>
                <li><span className="text-zinc-500">Local-First (DPAPI)</span></li>
                <li><span className="text-zinc-500">Zero Telemetry</span></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>by <strong className="text-zinc-300">Shubham Jangra</strong> and the community.</span>
          </div>
          <div>
            <span>Built for Windows, made to stay out of your way.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
