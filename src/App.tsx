import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Header - Dark Charcoal */}
      <header className="bg-charcoal text-white py-8 px-12 lg:px-16 xl:px-20">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="ml-8">
            <div className="text-center">
              <h1 className="text-3xl lg:text-4xl xl:text-5xl font-serif font-bold text-white mb-1">
                MV
              </h1>
              <p className="text-xs lg:text-sm font-medium text-gray-300 uppercase tracking-wider">
                FASHION DESIGNER
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:block mr-8">
            <div className="flex items-center space-x-12">
              <a href="#home" className="text-white hover:text-gray-300 font-medium transition-colors duration-300 text-lg">
                Home
              </a>
              <a href="#about" className="text-white hover:text-gray-300 font-medium transition-colors duration-300 text-lg">
                About
              </a>
              <a href="#services" className="text-white hover:text-gray-300 font-medium transition-colors duration-300 text-lg">
                Services
              </a>
              <a href="#portfolio" className="text-white hover:text-gray-300 font-medium transition-colors duration-300 text-lg">
                Portfolio
              </a>
              <a href="#contact" className="text-white hover:text-gray-300 font-medium transition-colors duration-300 text-lg">
                Contact
              </a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden mr-8">
            <button className="text-white hover:text-gray-300 focus:outline-none">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content - Light Gray Background */}
      <main className="bg-light-gray min-h-screen">
        {/* Hero Section */}
        <section id="home" className="min-h-screen bg-light-gray relative">
          <div className="grid lg:grid-cols-2 min-h-screen">
            {/* Left Column - Content */}
            <div className="py-20 lg:py-24 px-8 lg:px-12 flex flex-col justify-center">
              <div className="max-w-3xl">
                {/* Main Headline */}
                <div className="mb-12">
                  <h1 className="text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-charcoal leading-tight">
                    Helping brands elevate their fashion & design presence
                  </h1>
                </div>

                {/* Subtitle */}
                <div className="mb-10">
                  <p className="text-xl lg:text-2xl text-graphite font-light leading-relaxed max-w-2xl">
                    Transform your brand's visual identity with cutting-edge fashion design, creative direction, and strategic styling that sets you apart in today's competitive market.
                  </p>
                </div>

                {/* Call to Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-6">
                  <a href="#about" className="inline-block bg-charcoal text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-graphite hover:scale-105 text-center">
                    Get Started
                  </a>
                  <a href="#portfolio" className="inline-block border-2 border-charcoal text-charcoal px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-charcoal hover:text-white text-center">
                    View Portfolio
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Full Height Image with Light Gray Overlay */}
            <div className="hidden lg:block">
              <div className="w-full h-screen bg-charcoal overflow-hidden relative">
                <img 
                  src="/morenavata.png" 
                  alt="Morena Vata Fashion Design" 
                  className="w-full h-full object-cover"
                />
                {/* Light gray overlay with #f5f5f5 */}
                <div className="absolute inset-0" style={{ backgroundColor: '#f5f5f5', opacity: 0.3 }}></div>
              </div>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="min-h-screen" style={{ backgroundColor: '#f5f5f5' }}>
          <div className="grid lg:grid-cols-2 min-h-screen">
            {/* Left Column - Full Height Image */}
            <div className="hidden lg:block">
              <div className="w-full h-screen bg-charcoal overflow-hidden relative">
                <img 
                  src="/Me-MV.jpeg" 
                  alt="Morena Vata - Fashion Designer" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="py-20 lg:py-24 px-8 lg:px-12 flex flex-col justify-center">
              <div className="max-w-3xl">
                {/* Section Title */}
                <div className="mb-8">
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold text-charcoal mb-4">
                    About Me
                  </h2>
                  <div className="w-20 h-1 bg-charcoal opacity-60"></div>
                </div>

                {/* About Text */}
                <div className="space-y-6 mb-10">
                  <p className="text-lg lg:text-xl text-graphite leading-relaxed">
                    Fashion for me is more than design—it is an expression of soul, a dialogue between art, culture, and the everyday woman. My journey began in set and costume design, where I learned to tell stories through fabric, shape, and detail.
                  </p>
                  <p className="text-lg lg:text-xl text-graphite leading-relaxed">
                    Over time, I carried that storytelling into women's wear, creating collections that capture emotion while embracing modernity and wearability. I am endlessly inspired by contrasts: luxury and accessibility, tradition and innovation, individuality and community.
                  </p>
                  <p className="text-lg lg:text-xl text-graphite leading-relaxed">
                    Every piece I create is guided by the belief that clothing should not only adorn the body but also empower the spirit—giving women the confidence to feel strong, elegant, and true to themselves. My work is my language, my passion, and my way of connecting with the world—one design at a time.
                  </p>
                </div>

                {/* Resume Download Button */}
                <div>
                  <a 
                    href="/Morena Vata CV.pdf" 
                    download
                    className="inline-block bg-charcoal text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-graphite hover:scale-105 text-center shadow-lg"
                  >
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      My Resume
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
