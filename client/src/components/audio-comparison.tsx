import { useState, useEffect } from "react";

export default function AudioComparison() {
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

    const element = document.getElementById('audio-comparison');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="audio-comparison" 
      className={`py-20 px-6 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gold text-center mb-4 glow-text">
          Hear the Difference
        </h2>
        <p className="text-xl text-gray-300 text-center mb-16">
          Listen to how a professional mix transforms your track
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="audio-player rounded-2xl p-6">
            <h3 className="text-2xl font-semibold text-gold mb-4">Before - Unmixed</h3>
            <div className="w-full bg-gray-800 rounded-lg p-4">
              <audio 
                controls 
                className="w-full"
                preload="metadata"
              >
                <source src="/audio/before-mixed.wav" type="audio/wav" />
                Your browser does not support the audio element.
              </audio>
              <p className="text-gray-400 text-sm mt-2 text-center">
                Listen to the raw, unmixed version
              </p>
            </div>
          </div>
          
          <div className="audio-player rounded-2xl p-6">
            <h3 className="text-2xl font-semibold text-gold mb-4">After - Mixed by Amit</h3>
            <div className="w-full bg-gray-800 rounded-lg p-4">
              <audio 
                controls 
                className="w-full"
                preload="metadata"
              >
                <source src="/audio/after-mixed.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
              <p className="text-gray-400 text-sm mt-2 text-center">
                Experience the professional difference
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
