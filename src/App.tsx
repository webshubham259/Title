import React from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { DeskSetup } from './components/DeskSetup'
import { FeatureShowcase } from './components/FeatureShowcase'
import { CompanionIsland } from './components/CompanionIsland'
import { Guides } from './components/Guides'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'

export const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3ED] text-[#2E241E]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <DeskSetup />
        <FeatureShowcase />
        <CompanionIsland />
        <Guides />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
