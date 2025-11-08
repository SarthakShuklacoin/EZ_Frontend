import { useState } from 'react'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xl font-bold">✓</span>
        </div>
        <span className="text-2xl font-bold text-gray-900">Films</span>
      </div>

      {/* Hamburger Menu */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="lg:hidden flex flex-col space-y-1.5 p-2"
        aria-label="Toggle menu"
      >
        <span className="w-6 h-0.5 bg-gray-900 transition-all"></span>
        <span className="w-6 h-0.5 bg-gray-900 transition-all"></span>
        <span className="w-6 h-0.5 bg-gray-900 transition-all"></span>
      </button>

      {/* Desktop Navigation (hidden on mobile) */}
      <nav className="hidden lg:flex space-x-6">
        <a href="#home" className="text-gray-700 hover:text-gray-900 transition">Home</a>
        <a href="#about" className="text-gray-700 hover:text-gray-900 transition">About</a>
        <a href="#contact" className="text-gray-700 hover:text-gray-900 transition">Contact</a>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-20 right-4 bg-white rounded-lg shadow-lg p-4 lg:hidden z-50">
          <nav className="flex flex-col space-y-3">
            <a href="#home" className="text-gray-700 hover:text-gray-900 transition">Home</a>
            <a href="#about" className="text-gray-700 hover:text-gray-900 transition">About</a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 transition">Contact</a>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header

