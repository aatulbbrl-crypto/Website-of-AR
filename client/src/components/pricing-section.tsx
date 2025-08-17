import { useState, useEffect } from "react";

interface PricingSectionProps {
  onServiceSelect?: (service: string) => void;
}

export default function PricingSection({ onServiceSelect }: PricingSectionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const element = document.getElementById('pricing');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      name: "Mastering",
      price: "₹999",
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
      ),
      description: "Professional finish for clarity, loudness, and polish",
      isPopular: false
    },
    {
      name: "Mixing",
      price: "₹2,999",
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
        </svg>
      ),
      description: "Make your vocals clean, crisp and to the point",
      isPopular: false
    },
    {
      name: "Mixing & Mastering",
      price: "₹3,799",
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
        </svg>
      ),
      description: "Complete audio refinement package",
      isPopular: true
    },
    {
      name: "Production",
      price: "₹5,999",
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
          <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
        </svg>
      ),
      description: "Full production including instrumentation and arrangement",
      isPopular: false
    },
    {
      name: "Full Song",
      price: "₹8,999",
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: "Composition, recording, mixing, mastering",
      isPopular: false
    },
    {
      name: "Vocal Editing",
      price: "₹1,299",
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
        </svg>
      ),
      description: "Pitch correction and tuning",
      isPopular: false
    },
    {
      name: "Lyrics Writing",
      price: "₹699",
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
      ),
      description: "Professional songwriting services",
      isPopular: false
    }
  ];

  const handleServiceSelect = (serviceName: string) => {
    if (onServiceSelect) {
      onServiceSelect(serviceName);
    }
    
    // Smooth scroll to contact section
    document.getElementById('contact')?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <section 
      id="pricing" 
      className={`py-20 px-6 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gold text-center mb-4 glow-text">
          Pricing (Negotiable)
        </h2>
        <p className="text-xl text-gray-300 text-center mb-16">
          Professional music production services tailored to your needs
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service) => (
            <div 
              key={service.name}
              className={`pricing-card rounded-2xl p-6 cursor-pointer relative transition-all duration-300 hover:transform hover:-translate-y-1 ${
                service.isPopular ? 'border-2 border-gold' : ''
              }`}
              onClick={() => handleServiceSelect(service.name)}
            >
              {service.isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gold text-dark px-4 py-1 rounded-full text-sm font-bold">
                    POPULAR
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="text-gold mb-4 flex justify-center">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gold mb-2">{service.name}</h3>
                <div className="text-3xl font-black text-white">{service.price}</div>
              </div>
              
              <p className="text-gray-300 mb-6 text-center">{service.description}</p>
              
              <button className="w-full btn-primary text-dark font-semibold py-3 rounded-full transition-all duration-300 hover:shadow-neon-gold">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-lg text-gold font-semibold mb-2">
            If your song has Potential we will give 40% more discount. T&C*
          </p>
          <p className="text-sm text-gray-400">
            *Terms and conditions apply. Discount subject to song evaluation.
          </p>
        </div>
      </div>
    </section>
  );
}
