import React from 'react'
import { Download, Shield, Lock, Zap, Sparkles } from 'lucide-react'
import { GithubIcon } from './Icons'

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-8 sm:pt-14 pb-8 sm:pb-12 text-center overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-200/30 to-orange-100/40 blur-3xl -z-10 pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8DEC8]/70 border border-[#3B281B]/15 text-[#5C3826] text-xs sm:text-sm font-semibold mb-6 shadow-sm hover:scale-105 transition-transform cursor-default">
          <Sparkles className="w-4 h-4 text-[#8C5E14]" />
          <span>Introducing Title for Windows</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#8C5E14]" />
          <span className="text-[#8C5E14] font-bold">Free</span>
        </div>

        {/* Hero Title in Cherry Bomb One */}
        <h1 className="font-cherry text-[clamp(2.75rem,10vw,5.5rem)] font-normal text-[#2E241E] tracking-tight leading-[1.08] mb-4 sm:mb-6 text-balance">
          Your work, within reach.
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl md:text-2xl text-[#5C3826]/90 font-medium leading-relaxed max-w-2xl sm:max-w-3xl mx-auto mb-8 sm:mb-10 text-pretty">
          Meet Title: a shelf at your screen’s edge for the things you copy. Keep snippets, links, images, and files close by—then find them, group them, or drop them into the app you’re using.
        </p>

        {/* Download Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 w-full max-w-md mx-auto mb-10">
          <a
            href="https://github.com/webshubham259/Title/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-btn w-full sm:w-auto flex items-center justify-center gap-3 px-7 py-3.5 rounded-2xl text-base font-bold text-[#2E241E] group"
          >
            <Download className="w-5 h-5 text-[#8C5E14] group-hover:translate-y-0.5 transition-transform" />
            <div className="text-left">
              <div className="leading-tight">Get Title for Windows</div>
              <div className="text-[11px] font-normal text-[#5C3826]/75">64-bit .exe • Win 10 & 11</div>
            </div>
          </a>

          <a
            href="https://github.com/webshubham259/Title"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-base font-semibold text-[#3B281B] bg-black/[0.04] hover:bg-black/[0.08] border border-[#3B281B]/15 transition-all"
          >
            <GithubIcon className="w-5 h-5" />
            <span>Explore the project</span>
          </a>
        </div>

        {/* Value Props Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto text-left">
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/50 border border-[#3B281B]/10">
            <Lock className="w-4 h-4 text-amber-700 shrink-0" />
            <span className="text-xs font-semibold text-[#3B281B]">History encrypted on your PC</span>
          </div>
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/50 border border-[#3B281B]/10">
            <Shield className="w-4 h-4 text-emerald-700 shrink-0" />
            <span className="text-xs font-semibold text-[#3B281B]">Private by design</span>
          </div>
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/50 border border-[#3B281B]/10">
            <Zap className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="text-xs font-semibold text-[#3B281B]">Open with Alt + C or edge hover</span>
          </div>
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/50 border border-[#3B281B]/10">
            <Sparkles className="w-4 h-4 text-purple-700 shrink-0" />
            <span className="text-xs font-semibold text-[#3B281B]">OCR and handy extras</span>
          </div>
        </div>
      </div>
    </section>
  )
}
