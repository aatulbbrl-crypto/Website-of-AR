import { useState, useEffect } from "react";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section 
      id="hero" 
      className={`min-h-screen flex items-center justify-center relative overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Background with Profile Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/amit-profile.jpg" 
          alt="Amit - Music Producer Background" 
          className="w-full h-full object-cover opacity-35"
          style={{objectPosition: '50% 15%'}}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark/70 via-transparent to-dark/80 backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-dark/40"></div>
      </div>
      
      {/* Glassy overlay effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gold/20 rounded-full blur-3xl backdrop-blur-md"></div>
        <div className="absolute bottom-32 right-20 w-48 h-48 bg-neon-cyan/20 rounded-full blur-3xl backdrop-blur-md"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neon-pink/20 rounded-full blur-3xl backdrop-blur-md transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 mt-32">
        <h1 className="text-6xl md:text-8xl font-black text-gold glow-text mb-4">
          ProdbyAR
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-2">
          Diploma in Sound Production – T-Series Stageworks
        </p>
        <p className="text-2xl md:text-3xl font-semibold text-white mb-12 glow-text">
          "Get your songs sounding like a pro at cheapest price!"
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <a 
            href="tel:+917069575766" 
            className="btn-primary text-dark font-bold py-4 px-8 rounded-full text-lg inline-flex items-center justify-center gap-3 shadow-neon-gold hover:transform hover:-translate-y-0.5 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Call Amit
          </a>
          <a 
            href="mailto:amityadav21437@gmail.com" 
            className="btn-primary text-dark font-bold py-4 px-8 rounded-full text-lg inline-flex items-center justify-center gap-3 shadow-neon-gold hover:transform hover:-translate-y-0.5 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            Email Amit
          </a>
        </div>
        
        <div className="flex justify-center gap-8">
          <a 
            href="https://www.instagram.com/iamamit132" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gold hover:text-neon-pink text-3xl transition-all duration-300 hover:scale-125"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a 
            href="https://youtube.com/@manmusicyt" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gold hover:text-red-500 text-3xl transition-all duration-300 hover:scale-125"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
          <a 
            href="https://open.spotify.com/artist/2YJrxPrybw6j4iBNA9l7Xp?si=GD5-TdA-SPS-nlWmWQEdEQ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gold hover:text-green-500 text-3xl transition-all duration-300 hover:scale-125"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
