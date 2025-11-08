import { useState } from 'react'
import ContactForm from './components/ContactForm'
import Header from './components/Header'
import LeftSection from './components/LeftSection'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-50 to-pink-50 relative overflow-hidden bg-pattern">
      {/* Decorative Mandala Pattern - Top Right */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-15 hidden lg:block">
        <svg viewBox="0 0 300 300" className="w-full h-full">
          {/* Concentric circles */}
          <circle cx="150" cy="150" r="120" fill="none" stroke="#FF9470" strokeWidth="2" opacity="0.4"/>
          <circle cx="150" cy="150" r="100" fill="none" stroke="#FF9470" strokeWidth="1.5" opacity="0.4"/>
          <circle cx="150" cy="150" r="80" fill="none" stroke="#FF9470" strokeWidth="1.5" opacity="0.4"/>
          <circle cx="150" cy="150" r="60" fill="none" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <circle cx="150" cy="150" r="40" fill="none" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <circle cx="150" cy="150" r="20" fill="#FF9470" opacity="0.3"/>
          
          {/* Decorative dots */}
          <circle cx="150" cy="50" r="3" fill="#FF9470" opacity="0.5"/>
          <circle cx="150" cy="250" r="3" fill="#FF9470" opacity="0.5"/>
          <circle cx="50" cy="150" r="3" fill="#FF9470" opacity="0.5"/>
          <circle cx="250" cy="150" r="3" fill="#FF9470" opacity="0.5"/>
          
          {/* Small decorative lines */}
          <line x1="150" y1="30" x2="150" y2="50" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <line x1="150" y1="250" x2="150" y2="270" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <line x1="30" y1="150" x2="50" y2="150" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <line x1="250" y1="150" x2="270" y2="150" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
        </svg>
      </div>
      
      {/* Decorative Mandala Pattern - Bottom Left */}
      <div className="absolute bottom-0 left-0 w-96 h-96 opacity-15 hidden lg:block">
        <svg viewBox="0 0 300 300" className="w-full h-full">
          {/* Concentric circles */}
          <circle cx="150" cy="150" r="120" fill="none" stroke="#FF9470" strokeWidth="2" opacity="0.4"/>
          <circle cx="150" cy="150" r="100" fill="none" stroke="#FF9470" strokeWidth="1.5" opacity="0.4"/>
          <circle cx="150" cy="150" r="80" fill="none" stroke="#FF9470" strokeWidth="1.5" opacity="0.4"/>
          <circle cx="150" cy="150" r="60" fill="none" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <circle cx="150" cy="150" r="40" fill="none" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <circle cx="150" cy="150" r="20" fill="#FF9470" opacity="0.3"/>
          
          {/* Decorative dots */}
          <circle cx="150" cy="50" r="3" fill="#FF9470" opacity="0.5"/>
          <circle cx="150" cy="250" r="3" fill="#FF9470" opacity="0.5"/>
          <circle cx="50" cy="150" r="3" fill="#FF9470" opacity="0.5"/>
          <circle cx="250" cy="150" r="3" fill="#FF9470" opacity="0.5"/>
          
          {/* Small decorative lines */}
          <line x1="150" y1="30" x2="150" y2="50" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <line x1="150" y1="250" x2="150" y2="270" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <line x1="30" y1="150" x2="50" y2="150" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
          <line x1="250" y1="150" x2="270" y2="150" stroke="#FF9470" strokeWidth="1" opacity="0.4"/>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <Header />
        
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Section */}
            <LeftSection />
            
            {/* Right Section - Contact Form */}
            <div className="order-1 lg:order-2">
              <ContactForm />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App

