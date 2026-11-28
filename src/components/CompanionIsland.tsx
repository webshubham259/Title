import React, { useState } from 'react'
import {
  Sparkles,
  ScanText,
  MessageSquareQuote,
  CheckSquare,
  Calendar as CalendarIcon,
  Music,
  ShieldCheck,
  Eye,
  Play,
  Pause,
  SkipForward,
  Check
} from 'lucide-react'

export const CompanionIsland: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'island' | 'ocr' | 'prompter' | 'todos' | 'calendar' | 'audio'>('island')
  const [isPlaying, setIsPlaying] = useState(true)
  const [copiedOcr, setCopiedOcr] = useState(false)

  const handleCopyOcr = () => {
    navigator.clipboard.writeText("API_SECRET_KEY = 49204-title-secure-local")
    setCopiedOcr(true)
    setTimeout(() => setCopiedOcr(false), 2000)
  }

  return (
    <section id="companion" className="w-full py-16 sm:py-24 bg-gradient-to-b from-transparent via-[#EFE6D8]/40 to-transparent relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-900/10 text-[#8C5E14] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>More room for the little things</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#2E241E] tracking-tight">
            A few good things, just off to the side
          </h2>
          <p className="text-[#5C3826] mt-4 text-base sm:text-lg leading-relaxed">
            The shelf is only the beginning. Keep useful tools close without turning your workspace into another busy dashboard.
          </p>
        </div>

        {/* Feature Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {[
            { id: 'island', label: 'Dynamic Island', icon: Sparkles },
            { id: 'ocr', label: 'Native Windows OCR', icon: ScanText },
            { id: 'prompter', label: 'Teleprompter', icon: MessageSquareQuote },
            { id: 'todos', label: 'Quick Todos', icon: CheckSquare },
            { id: 'calendar', label: 'Calendar Agenda', icon: CalendarIcon },
            { id: 'audio', label: 'Audio & Media Session', icon: Music },
          ].map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#2E241E] text-[#FFFDF9] shadow-md scale-105'
                    : 'bg-[#FFFDF9] text-[#5C3826] hover:bg-[#E8DEC8]/60 border border-[#3B281B]/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-[#8C5E14]'}`} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Interactive Feature Display Area */}
        <div className="paper-sheet p-6 sm:p-10 border border-[#3B281B]/15 shadow-xl relative overflow-hidden">
          {/* 1. Dynamic Island Tab */}
          {activeTab === 'island' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8C5E14] mb-2 block">
                  A quick glance, right where you are
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2E241E] mb-4">
                  Your screen’s quiet companion
                </h3>
                <p className="text-[#5C3826] leading-relaxed mb-6">
                  Keep an eye on media, clipboard activity, and handy shortcuts from a small floating island. Expand it when you need more, then let it get out of the way.
                </p>
                <ul className="space-y-3 text-sm text-[#2E241E] font-medium">
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">✓</div>
                    <span>A compact floating pill that opens on hover</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">✓</div>
                    <span>See clipboard activity, timers, and media at a glance</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">✓</div>
                    <span>Adjust its position, opacity, and hide timing</span>
                  </li>
                </ul>
              </div>

              {/* Island Interactive Preview */}
              <div className="bg-[#14100E] p-8 rounded-2xl flex flex-col items-center justify-center min-h-[280px] shadow-2xl relative">
                {/* Simulated Screen Top Edge */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-600/40 to-transparent" />
                
                {/* Island Pill */}
                <div className="w-full max-w-sm bg-black/90 border border-white/15 rounded-full px-5 py-3 shadow-2xl flex items-center justify-between text-white animate-pulse">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-amber-600/30 border border-amber-500/50 flex items-center justify-center">
                      <Music className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <div>
                      <div className="text-xs font-bold leading-none">Midnight Coffee Lofi</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">Spotify • Now Playing</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1 rounded-full hover:bg-white/10"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                    <SkipForward className="w-3.5 h-3.5 text-zinc-400" />
                  </div>
                </div>

                <div className="mt-8 text-center text-xs text-zinc-400">
                  Interactive Island Pill • Hover to reveal clipboard cards or companion widgets
                </div>
              </div>
            </div>
          )}

          {/* 2. Native Windows OCR Tab */}
          {activeTab === 'ocr' && (
            <div id="ocr-tools" className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2 block">
                  On-device text recognition
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2E241E] mb-4">
                  Give image text a second life
                </h3>
                <p className="text-[#5C3826] leading-relaxed mb-6">
                  Use Windows OCR to recognize words in a copied screenshot, image, or document right on your computer. Turn a picture of text into something you can search and copy.
                </p>
                <ul className="space-y-3 text-sm text-[#2E241E] font-medium">
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-800">✓</div>
                    <span>No cloud OCR service or API key needed</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-800">✓</div>
                    <span>Recognizes text from copied screenshots and images</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-800">✓</div>
                    <span>Copy recognized words as editable text</span>
                  </li>
                </ul>
              </div>

              {/* OCR Demo Box */}
              <div className="bg-[#14100E] p-6 rounded-2xl flex flex-col justify-between min-h-[280px] shadow-2xl border border-white/10 text-white">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-xs font-mono text-zinc-400">Screenshot_Captured.png</span>
                  <span className="text-[11px] font-bold bg-blue-900/60 text-blue-300 px-2 py-0.5 rounded-full border border-blue-700/50">
                    OCR Detected
                  </span>
                </div>
                <div className="my-4 p-4 rounded-xl bg-white/5 border border-white/10 font-mono text-xs text-emerald-300">
                  &gt; Extracted Text:<br />
                  <span className="text-white font-semibold">API_SECRET_KEY = 49204-title-secure-local</span><br />
                  <span className="text-zinc-400 text-[11px] mt-2 block">
                    Recognized 3 lines of alphanumeric text with 99.8% precision.
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] text-zinc-400">Processed locally via Windows API</span>
                  <button
                    onClick={handleCopyOcr}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors"
                  >
                    {copiedOcr ? <Check className="w-3.5 h-3.5" /> : <ScanText className="w-3.5 h-3.5" />}
                    <span>{copiedOcr ? 'Copied Text!' : 'Copy OCR Text'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 3. Teleprompter Tab */}
          {activeTab === 'prompter' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-purple-700 mb-2 block">
                  A calmer way to present
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2E241E] mb-4">
                  Keep your place while presenting
                </h3>
                <p className="text-[#5C3826] leading-relaxed mb-6">
                  Keep your notes in view while you speak. The floating, transparent prompter can sit near your camera, helping you stay with your audience instead of looking down at a script.
                </p>
                <ul className="space-y-3 text-sm text-[#2E241E] font-medium">
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-purple-800">✓</div>
                    <span>Set the scroll speed, text size, and opacity</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-purple-800">✓</div>
                    <span>Mirror text for physical teleprompter setups</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-purple-800">✓</div>
                    <span>Use click-through mode to keep the overlay unobtrusive</span>
                  </li>
                </ul>
              </div>

              {/* Prompter Visualizer */}
              <div className="bg-[#181412] p-6 rounded-2xl flex flex-col justify-between min-h-[280px] shadow-2xl border border-purple-500/20 text-white">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-xs font-semibold text-purple-300">Prompter Overlay Active (Speed: 1.2x)</span>
                  <span className="text-[10px] bg-purple-900/60 text-purple-200 px-2 py-0.5 rounded-full">
                    Camera Line
                  </span>
                </div>
                <div className="my-4 text-center space-y-2">
                  <p className="text-zinc-500 text-xs line-through">Welcome everyone, thanks for joining today's session.</p>
                  <p className="text-amber-300 font-bold text-lg scale-105 transition-transform">
                    "Title changes how you interact with your Windows clipboard..."
                  </p>
                  <p className="text-zinc-400 text-xs">...delivering speed, privacy, and companion tools in one place.</p>
                </div>
                <div className="flex items-center justify-center gap-3 text-xs text-zinc-400">
                  <span>[Space] Pause</span> • <span>[↑ / ↓] Speed</span> • <span>[Alt+P] Toggle</span>
                </div>
              </div>
            </div>
          )}

          {/* 4. Quick Todos Tab */}
          {activeTab === 'todos' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2 block">
                  Keep the next step close
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2E241E] mb-4">
                  A short list, always in reach
                </h3>
                <p className="text-[#5C3826] leading-relaxed mb-6">
                  Put a few priorities or quick reminders at the edge of your screen. Check them off as you go, without switching into a separate task app.
                </p>
                <ul className="space-y-3 text-sm text-[#2E241E] font-medium">
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">✓</div>
                    <span>Turn copied text into a task in one click</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">✓</div>
                    <span>Pinned items stay available after a restart</span>
                  </li>
                </ul>
              </div>

              {/* Todos Visualizer */}
              <div className="bg-[#FFFDF9] p-6 rounded-2xl flex flex-col justify-between min-h-[280px] shadow-xl border border-[#3B281B]/15">
                <div className="flex items-center justify-between pb-3 border-b border-[#3B281B]/10">
                  <span className="text-xs font-bold text-[#2E241E]">Shelf Checklist (3/4 Done)</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    Focus Mode
                  </span>
                </div>
                <div className="space-y-2.5 my-3">
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-black/[0.02] line-through text-zinc-400 text-xs">
                    <CheckSquare className="w-4 h-4 text-emerald-600" />
                    <span>Download Title Windows installer</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-black/[0.02] line-through text-zinc-400 text-xs">
                    <CheckSquare className="w-4 h-4 text-emerald-600" />
                    <span>Copy client design files to shelf</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-white border border-amber-800/30 shadow-sm text-xs font-semibold text-[#2E241E]">
                    <div className="w-4 h-4 rounded border-2 border-amber-700" />
                    <span>Run OCR scan on receipt screenshot</span>
                  </div>
                </div>
                <div className="text-[11px] text-[#5C3826]/70 text-right">
                  Stored locally with zero telemetry
                </div>
              </div>
            </div>
          )}

          {/* 5. Calendar Tab */}
          {activeTab === 'calendar' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-2 block">
                  A glance at what’s next
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2E241E] mb-4">
                  Keep your day in view
                </h3>
                <p className="text-[#5C3826] leading-relaxed mb-6">
                  Check your agenda and upcoming meetings from the shelf, then get back to the app you were using.
                </p>
                <ul className="space-y-3 text-sm text-[#2E241E] font-medium">
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">✓</div>
                    <span>See the next meeting and its join link</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">✓</div>
                    <span>Keep track of time with a session stopwatch</span>
                  </li>
                </ul>
              </div>

              {/* Calendar Visualizer */}
              <div className="bg-[#14100E] p-6 rounded-2xl flex flex-col justify-between min-h-[280px] shadow-2xl border border-white/10 text-white">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-xs font-bold text-amber-400">Today's Schedule</span>
                  <span className="text-xs text-zinc-400">Nov 24, 2026</span>
                </div>
                <div className="space-y-2.5 my-3">
                  <div className="p-2.5 rounded-xl bg-white/5 border-l-4 border-amber-500">
                    <div className="text-xs font-bold text-white">Design Review & Architecture</div>
                    <div className="text-[10px] text-zinc-400">10:00 AM - 11:00 AM • Google Meet</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border-l-4 border-emerald-500">
                    <div className="text-xs font-bold text-white">Deep Work Session</div>
                    <div className="text-[10px] text-zinc-400">02:00 PM - 04:30 PM • Focus Mode</div>
                  </div>
                </div>
                <div className="text-xs text-zinc-400 text-center">
                  Integrated with Windows notification center
                </div>
              </div>
            </div>
          )}

          {/* 6. Audio Tab */}
          {activeTab === 'audio' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-2 block">
                  The controls you reach for
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2E241E] mb-4">
                  Keep playback close at hand
                </h3>
                <p className="text-[#5C3826] leading-relaxed mb-6">
                  Control supported media sessions from the island instead of hunting for the right window. Title’s Windows audio helper brings playback and volume controls into reach.
                </p>
                <ul className="space-y-3 text-sm text-[#2E241E] font-medium">
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-rose-800">✓</div>
                    <span>Play, pause, skip tracks, and adjust volume</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-rose-800">✓</div>
                    <span>See album art on the floating island</span>
                  </li>
                </ul>
              </div>

              {/* Audio Visualizer */}
              <div className="bg-[#14100E] p-6 rounded-2xl flex flex-col justify-between min-h-[280px] shadow-2xl border border-rose-500/20 text-white">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-xs font-bold text-rose-400">Windows Media Session</span>
                  <span className="text-[10px] bg-rose-900/50 text-rose-200 px-2 py-0.5 rounded-full">
                    Active Output
                  </span>
                </div>
                <div className="flex items-center gap-4 my-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-amber-600 to-rose-600 flex items-center justify-center shadow-lg">
                    <Music className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Synthesize Horizon</div>
                    <div className="text-xs text-zinc-400">Electronic Resonance</div>
                    <div className="text-[11px] text-amber-400 mt-1">2:45 / 4:18</div>
                  </div>
                </div>
                <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden mb-2">
                  <div className="w-3/5 bg-amber-500 h-full rounded-full" />
                </div>
                <div className="flex items-center justify-center gap-6 pt-2">
                  <button className="text-zinc-400 hover:text-white">⏮</button>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold hover:scale-105 transition-transform"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
                  </button>
                  <button className="text-zinc-400 hover:text-white">⏭</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
