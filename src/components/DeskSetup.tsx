import React, { useState } from 'react'
import { Copy, FileText, Image as ImageIcon, Link as LinkIcon, Check, Sparkles } from 'lucide-react'

export const DeskSetup: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="relative w-full max-w-6xl mx-auto px-4 mt-8 sm:mt-14 mb-16 select-none">
      {/* Shelf Preview Overlay (Edge Activated) */}
      <div className="relative mx-auto rounded-3xl paper-sheet p-4 sm:p-6 shadow-2xl border border-[#3B281B]/15 overflow-hidden">
        {/* Top shelf header / simulated edge bar */}
        <div className="flex flex-wrap items-center justify-between pb-4 border-b border-[#3B281B]/10 gap-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="ml-2 text-xs font-bold tracking-wide uppercase text-[#5C3826]">
              Screen Edge Shelf — Hover or Press Alt + C
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#5C3826]/80">
            <span className="inline-flex items-center gap-1 bg-[#E8DEC8]/60 px-2 py-0.5 rounded-md">
              <Sparkles className="w-3 h-3 text-amber-700" /> Companion Active
            </span>
            <span className="hidden sm:inline bg-black/5 px-2 py-0.5 rounded-md">DPAPI Encrypted</span>
          </div>
        </div>

        {/* Interactive Clipboard Cards Shelf Preview */}
        <div className="py-5 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-3.5 min-w-max pb-2">
            {/* Card 1: Text */}
            <div
              onClick={() => handleCopy('c1', 'https://github.com/webshubham259/Title')}
              className="w-56 p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#3B281B]/15 shadow-sm hover:shadow-md hover:border-[#8C5E14]/40 transition-all cursor-pointer group flex flex-col justify-between h-32"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900 bg-amber-100/70 px-2 py-0.5 rounded-md">
                  <LinkIcon className="w-3 h-3" /> Link
                </span>
                <button className="text-[#5C3826] group-hover:text-amber-800">
                  {copiedId === 'c1' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />}
                </button>
              </div>
              <p className="text-xs font-semibold text-[#2E241E] line-clamp-2">
                github.com/webshubham259/Title
              </p>
              <span className="text-[10px] text-[#5C3826]/70">Just now • Click to copy</span>
            </div>

            {/* Card 2: Code Snippet */}
            <div
              onClick={() => handleCopy('c2', 'winget install Title')}
              className="w-56 p-3.5 rounded-2xl bg-[#14100E] text-[#F9F5EC] border border-[#3B281B]/30 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between h-32"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-md">
                  <FileText className="w-3 h-3" /> Terminal
                </span>
                <button className="text-zinc-400 group-hover:text-white">
                  {copiedId === 'c2' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />}
                </button>
              </div>
              <p className="text-xs font-mono text-zinc-300 line-clamp-2">
                winget install webshubham.Title
              </p>
              <span className="text-[10px] text-zinc-400">1 min ago • Press to paste</span>
            </div>

            {/* Card 3: Color Code */}
            <div
              onClick={() => handleCopy('c3', '#8C5E14')}
              className="w-52 p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#3B281B]/15 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between h-32"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-900 bg-orange-100/70 px-2 py-0.5 rounded-md">
                  Color HEX
                </span>
                <span className="w-4 h-4 rounded-full bg-[#8C5E14] border border-black/10" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#8C5E14] shadow-inner" />
                <div>
                  <div className="text-xs font-bold text-[#2E241E]">#8C5E14</div>
                  <div className="text-[10px] text-[#5C3826]">Warm Amber Gold</div>
                </div>
              </div>
              <span className="text-[10px] text-[#5C3826]/70">2 mins ago</span>
            </div>

            {/* Card 4: OCR Image Preview */}
            <div
              onClick={() => handleCopy('c4', 'Extracted OCR text')}
              className="w-60 p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#3B281B]/15 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between h-32 relative overflow-hidden"
            >
              <div className="flex items-start justify-between z-10">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-900 bg-blue-100/70 px-2 py-0.5 rounded-md">
                  <ImageIcon className="w-3 h-3" /> Smart OCR
                </span>
                <span className="text-[10px] font-bold bg-[#E8DEC8] px-1.5 py-0.5 rounded text-[#5C3826]">
                  1-Click Text
                </span>
              </div>
              <div className="z-10">
                <p className="text-xs font-semibold text-[#2E241E]">Design_Mockup_Final.png</p>
                <p className="text-[10px] text-blue-800 font-medium">✨ Windows Native OCR ready</p>
              </div>
              <span className="text-[10px] text-[#5C3826]/70 z-10">Ready to drag into Photoshop</span>
            </div>

            {/* Card 5: Stack (Multiple files) */}
            <div
              className="w-56 p-3.5 rounded-2xl bg-[#F9F5EC] border-2 border-dashed border-[#8C5E14]/40 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between h-32"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5C3826] bg-[#E8DEC8] px-2 py-0.5 rounded-md">
                  Stack (4 items)
                </span>
                <span className="text-xs font-bold text-[#8C5E14]">Expand</span>
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-full bg-[#E8DEC8] rounded-full" />
                <div className="h-1.5 w-4/5 bg-[#E8DEC8] rounded-full" />
                <div className="h-1.5 w-3/5 bg-[#E8DEC8] rounded-full" />
              </div>
              <span className="text-[10px] text-[#5C3826]/80 font-medium">Drag to split or merge</span>
            </div>
          </div>
        </div>

        {/* Desk Layer Scene (Identical props from Title) */}
        <div className="relative w-full h-[260px] sm:h-[380px] md:h-[440px] bg-gradient-to-b from-[#F2EBDC]/50 to-[#E8DEC8]/40 rounded-2xl border border-[#3B281B]/10 overflow-hidden flex items-center justify-center">
          {/* Shadow underneath */}
          <img
            src="/assets/desk-layers/shadow.webp"
            alt="Desk Shadow"
            className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none"
          />

          {/* Plant Top Left */}
          <img
            src="/assets/desk-layers/plant1.webp"
            alt="Plant Top Left"
            className="desk-prop absolute -top-8 -left-4 sm:top-2 sm:left-4 w-28 sm:w-44 md:w-56 z-10"
          />

          {/* Luxury Notebook & Pen Left */}
          <img
            src="/assets/desk-layers/luxury-notebook.webp"
            alt="Open Journal"
            className="desk-prop absolute bottom-2 left-6 sm:bottom-6 sm:left-14 w-36 sm:w-56 md:w-72 z-20"
          />

          {/* Central Laptop running Title */}
          <div className="desk-prop relative z-25 flex flex-col items-center">
            <img
              src="/assets/desk-layers/laptop.webp"
              alt="Laptop"
              className="w-56 sm:w-80 md:w-[480px] drop-shadow-2xl"
            />
          </div>

          {/* Coffee Cup Right */}
          <img
            src="/assets/desk-layers/artisan-cup.webp"
            alt="Artisan Coffee Mug"
            className="desk-prop absolute top-6 right-8 sm:top-10 sm:right-24 w-16 sm:w-28 md:w-36 z-20"
          />

          {/* Retro Keyboard Bottom Right */}
          <img
            src="/assets/desk-layers/retro-keyboard.webp"
            alt="Mechanical Keyboard"
            className="desk-prop absolute -bottom-6 right-2 sm:bottom-2 sm:right-8 w-44 sm:w-72 md:w-96 z-10 opacity-90"
          />

          {/* Minimalist Clock */}
          <img
            src="/assets/desk-layers/oak-clock.webp"
            alt="Oak Desk Clock"
            className="desk-prop absolute top-4 right-32 sm:top-8 sm:right-60 w-16 sm:w-24 md:w-28 z-30 hidden sm:block"
          />
        </div>
      </div>
    </div>
  )
}
