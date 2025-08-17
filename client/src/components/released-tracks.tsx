import { useState, useEffect } from "react";

export default function ReleasedTracks() {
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

    const element = document.getElementById('released-tracks');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const tracks = [
    {
      title: "Qayamat",
      image: "/images/qayamat.png",
      spotifyUrl: "https://open.spotify.com/embed/track/3W8EcDQXefRc3jxjQgN3Wn?utm_source=generator&theme=0",
      alt: "Qayamat album artwork with hands, dove and roses"
    },
    {
      title: "Pablo", 
      image: "/images/pablo.png",
      spotifyUrl: "https://open.spotify.com/embed/track/7cy9mDwBltIkfhQNxOfKxc?utm_source=generator&theme=0",
      alt: "Pablo album artwork with vintage car and geometric design"
    },
    {
      title: "Maari Jaawa",
      image: "/images/maari-jaawa.png",
      spotifyUrl: "https://open.spotify.com/embed/track/5Qn4JCxqOy5XPduHwxZK23?utm_source=generator&theme=0",
      alt: "Maari Jaawa album artwork with broken heart artistic design"
    },
    {
      title: "Kaash",
      image: "/images/kaash.png",
      spotifyUrl: "https://open.spotify.com/embed/track/501xhzQupOeo9n4J62UY8E?utm_source=generator&theme=0",
      alt: "Kaash album artwork with silhouette in atmospheric orange landscape"
    },
    {
      title: "Groove On",
      image: "/images/groove-on.png",
      spotifyUrl: "https://open.spotify.com/embed/track/77x2hnPbigOmb1jR3nctiC?utm_source=generator&theme=0",
      alt: "Groove On album artwork with minimalist black and red design"
    }
  ];

  return (
    <section 
      id="released-tracks" 
      className={`py-20 px-6 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gold text-center mb-16 glow-text">
          Our Released Tracks
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tracks.map((track, index) => (
            <div key={track.title} className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
              <div className="album-artwork relative">
                <img 
                  src={track.image} 
                  alt={track.alt} 
                  className="w-full h-64 object-cover transition-all duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
                  {track.title}
                </h3>
              </div>
              <div className="p-6">
                <iframe 
                  src={track.spotifyUrl}
                  width="100%" 
                  height="152" 
                  frameBorder="0" 
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                  loading="lazy" 
                  className="rounded-lg"
                  title={`${track.title} Spotify player`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
