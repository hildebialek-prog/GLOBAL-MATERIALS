import { useState, useEffect, useRef } from "react";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Heart,
  Verified,
  Globe,
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Tech Enthusiast",
    location: "Singapore",
    rating: 5,
    comment:
      "Outstanding quality and fast shipping! The products exceeded my expectations. Highly recommend for anyone looking for reliable tech accessories.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80",
    color: "from-blue-500/20 to-cyan-500/20",
    accentColor: "blue",
  },
  {
    id: 2,
    name: "Michael Johnson",
    role: "Home Designer",
    location: "Australia",
    rating: 5,
    comment:
      "Beautiful home goods that perfectly match my aesthetic. The quality is exceptional and the customer service is top-notch. Will definitely order again!",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    color: "from-purple-500/20 to-pink-500/20",
    accentColor: "purple",
  },
  {
    id: 3,
    name: "Emma Williams",
    role: "Content Creator",
    location: "United Kingdom",
    rating: 5,
    comment:
      "As a content creator, I need reliable equipment. This company delivers exactly that. Professional quality products at great prices. Love it!",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80",
    color: "from-emerald-500/20 to-teal-500/20",
    accentColor: "emerald",
  },
  {
    id: 4,
    name: "David Kim",
    role: "Software Developer",
    location: "South Korea",
    rating: 5,
    comment:
      "The computer accessories are exactly what I needed for my setup. Fast delivery, great packaging, and products that last. Excellent experience!",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=80",
    color: "from-orange-500/20 to-amber-500/20",
    accentColor: "orange",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    role: "Business Owner",
    location: "Canada",
    rating: 5,
    comment:
      "Ordered multiple items for my office. Everything arrived in perfect condition. The quality is impressive and the prices are very competitive.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80",
    color: "from-rose-500/20 to-pink-500/20",
    accentColor: "rose",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Mouse tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll parallax
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollProgress = Math.max(
        0,
        Math.min(1, (window.innerHeight - rect.top) / window.innerHeight)
      );

      cardRefs.current.forEach((ref, index) => {
        if (!ref) return;
        const delay = index * 0.1;
        const translateY = scrollProgress * 50 * (1 - delay);
        ref.style.transform = `translateY(${translateY}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observers = cardRefs.current.map((ref) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  // Get visible testimonials (show 3 at a time)
  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = -1; i <= 1; i++) {
      const index =
        (currentIndex + i + testimonials.length) % testimonials.length;
      visible.push({ ...testimonials[index], position: i });
    }
    return visible;
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 overflow-visible bg-gradient-to-b from-background via-accent/5 to-background z-10"
    >
      {/* Advanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Multiple Gradient Orbs with Parallax */}
        <div
          className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-accent/15 via-primary/10 to-transparent rounded-full blur-3xl animate-float-orb"
          style={{
            transform: `translate(${mousePosition.x * 0.3}px, ${
              mousePosition.y * 0.3
            }px)`,
          }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-primary/15 via-accent/10 to-transparent rounded-full blur-3xl animate-float-orb"
          style={{
            animationDelay: "2s",
            transform: `translate(${-mousePosition.x * 0.2}px, ${
              -mousePosition.y * 0.2
            }px)`,
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse-slow" />

        {/* Animated Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--accent)) 1px, transparent 1px),
                              linear-gradient(to bottom, hsl(var(--accent)) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
            transform: `translate(${mousePosition.x * 0.05}px, ${
              mousePosition.y * 0.05
            }px)`,
          }}
        />

        {/* Floating Particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary/10 animate-particle-float"
            style={{
              left: `${(i * 8.33) % 100}%`,
              top: `${20 + (i % 3) * 30}%`,
              width: `${4 + (i % 3)}px`,
              height: `${4 + (i % 3)}px`,
              animation: `particleFloat ${15 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10 px-4">
        {/* Enhanced Section Header */}
        <div
          className="text-center mb-20 md:mb-24 animate-fade-in-up"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease-out",
          }}
        >
          {/* Animated Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-accent/10 via-primary/10 to-accent/10 border border-accent/20 mb-8 backdrop-blur-xl shadow-lg group/badge hover:scale-105 transition-transform duration-300">
            <div className="relative">
              <Star className="h-4 w-4 text-accent animate-pulse fill-accent" />
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-md animate-ping" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Customer Stories
            </span>
            <Verified className="h-3.5 w-3.5 text-primary" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6">
            <span className="block mb-2">What Our</span>
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift">
                Customers
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-accent/30 via-primary/30 to-accent/30 blur-2xl opacity-50 animate-pulse-slow" />
            </span>
            <span className="block mt-2">Say</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real feedback from satisfied customers around the world. Join
            thousands of happy customers who trust us.
          </p>

          {/* Enhanced Decorative Elements */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-1 w-16 bg-gradient-to-r from-transparent via-accent to-accent rounded-full animate-expand-width" />
            <div className="relative">
              <Sparkles className="h-5 w-5 text-accent animate-pulse" />
              <div className="absolute inset-0 bg-accent/30 rounded-full blur-lg animate-ping" />
            </div>
            <div className="h-1 w-16 bg-gradient-to-r from-accent via-accent to-transparent rounded-full animate-expand-width" />
          </div>
        </div>

        {/* Revolutionary Testimonials Grid Layout */}
        <div ref={containerRef} className="relative max-w-7xl mx-auto">
          {/* Main Testimonials Container */}
          <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {getVisibleTestimonials().map((testimonial, idx) => {
              const position = testimonial.position || 0;
              const isCenter = position === 0;
              const isActive = isCenter;

              return (
                <div
                  key={`${testimonial.id}-${currentIndex}`}
                  ref={(el) => {
                    if (isCenter) cardRefs.current[currentIndex] = el;
                  }}
                  className={`relative testimonial-card-3d ${
                    isCenter ? "lg:col-span-1 z-20" : "hidden lg:block z-10"
                  }`}
                  style={{
                    transform: isCenter
                      ? "translateY(0) scale(1)"
                      : position === -1
                      ? "translateX(-20%) translateY(20px) scale(0.85) rotateY(15deg)"
                      : "translateX(20%) translateY(20px) scale(0.85) rotateY(-15deg)",
                    opacity: isCenter ? 1 : 0.6,
                    filter: isCenter ? "none" : "blur(2px)",
                    transition: "all 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  onMouseEnter={() => setHoveredCard(testimonial.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div
                    className="relative h-full group/testimonial"
                    style={{
                      transform:
                        hoveredCard === testimonial.id
                          ? `perspective(1000px) rotateX(${
                              -mousePosition.y * 0.02
                            }deg) rotateY(${
                              mousePosition.x * 0.02
                            }deg) translateZ(20px)`
                          : "perspective(1000px) rotateX(0) rotateY(0) translateZ(0)",
                      transition: "transform 0.1s ease-out",
                    }}
                  >
                    {/* Parallax Background Image */}
                    <div
                      className="absolute inset-0 rounded-3xl overflow-hidden opacity-5 group-hover/testimonial:opacity-10 transition-opacity duration-700"
                      style={{
                        backgroundImage: `url(${testimonial.bgImage})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        filter: "blur(40px)",
                        transform: `scale(1.1) translate(${
                          mousePosition.x * 0.1
                        }px, ${mousePosition.y * 0.1}px)`,
                      }}
                    />

                    {/* Main Card with 3D Effect */}
                    <div
                      className={`relative h-full p-8 md:p-10 rounded-3xl border-2 ${
                        isCenter
                          ? "border-primary/30 bg-card/95"
                          : "border-border/30 bg-card/80"
                      } backdrop-blur-2xl shadow-2xl transition-all duration-700 overflow-hidden group-hover/testimonial:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] group-hover/testimonial:border-primary/50`}
                      style={{
                        transform: isCenter
                          ? hoveredCard === testimonial.id
                            ? "translateY(-8px) scale(1.02)"
                            : "translateY(0) scale(1)"
                          : "translateY(0) scale(1)",
                      }}
                    >
                      {/* Animated Gradient Background */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-30 group-hover/testimonial:opacity-60 transition-opacity duration-700`}
                      />

                      {/* Animated Mesh Gradient Overlay */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover/testimonial:opacity-100 transition-opacity duration-700"
                        style={{
                          background: `radial-gradient(circle at ${
                            mousePosition.x + 50
                          }% ${
                            mousePosition.y + 50
                          }%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
                        }}
                      />

                      {/* Shimmer Effect */}
                      <div className="absolute inset-0 -translate-x-full group-hover/testimonial:translate-x-full transition-transform duration-1500 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/testimonial:opacity-100" />

                      {/* Floating Quote Icon */}
                      <div className="absolute top-6 right-6 opacity-10 group-hover/testimonial:opacity-20 transition-all duration-700 group-hover/testimonial:scale-110 group-hover/testimonial:rotate-12">
                        <Quote className="h-32 w-32 text-primary" />
                      </div>

                      {/* Glowing Corner Accents */}
                      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-tl-3xl opacity-0 group-hover/testimonial:opacity-100 transition-opacity duration-700" />
                      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-accent/20 to-transparent rounded-br-3xl opacity-0 group-hover/testimonial:opacity-100 transition-opacity duration-700" />

                      {/* Content */}
                      <div className="relative z-10 h-full flex flex-col">
                        {/* Rating with Animation */}
                        <div className="flex items-center gap-1 mb-6">
                          {Array.from({ length: testimonial.rating }).map(
                            (_, i) => (
                              <div
                                key={i}
                                className="relative"
                                style={{
                                  animationDelay: `${i * 0.1}s`,
                                }}
                              >
                                <Star className="h-5 w-5 text-accent fill-accent animate-star-pop" />
                                <div className="absolute inset-0 bg-accent/30 rounded-full blur-md animate-ping" />
                              </div>
                            )
                          )}
                          <span className="ml-2 text-sm font-semibold text-muted-foreground group-hover/testimonial:text-foreground transition-colors duration-300">
                            5.0
                          </span>
                        </div>

                        {/* Comment with Typography Animation */}
                        <p className="text-base md:text-lg text-foreground leading-relaxed mb-8 font-medium flex-1 group-hover/testimonial:text-foreground/90 transition-colors duration-300">
                          <span className="text-2xl md:text-3xl text-primary/50 font-serif leading-none mr-2">
                            "
                          </span>
                          {testimonial.comment}
                          <span className="text-2xl md:text-3xl text-primary/50 font-serif leading-none ml-2">
                            "
                          </span>
                        </p>

                        {/* Enhanced Author Info */}
                        <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/30 group-hover/testimonial:border-primary/30 transition-colors duration-300">
                          <div className="relative group/avatar">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 to-accent/40 blur-xl opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-500 animate-pulse-slow" />

                            {/* Avatar Ring */}
                            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-500 animate-spin-slow" />

                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="relative w-16 h-16 rounded-full object-cover border-2 border-border/50 group-hover/testimonial:border-primary/50 transition-all duration-500 group-hover/testimonial:scale-110 shadow-lg"
                            />

                            {/* Verified Badge */}
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center border-2 border-background shadow-lg">
                              <Verified className="h-3.5 w-3.5 text-white" />
                            </div>
                          </div>

                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="text-lg font-bold text-foreground group-hover/testimonial:text-primary transition-colors duration-300">
                                {testimonial.name}
                              </h4>
                              <Heart className="h-4 w-4 text-rose-500 fill-rose-500 animate-heart-beat" />
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>{testimonial.role}</span>
                              <span>•</span>
                              <div className="flex items-center gap-1">
                                <Globe className="h-3.5 w-3.5" />
                                <span>{testimonial.location}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Gradient Accent */}
                      <div
                        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${testimonial.color} opacity-0 group-hover/testimonial:opacity-100 transition-opacity duration-700`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enhanced Navigation */}
          <div className="flex items-center justify-center gap-6">
            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="group/btn relative w-14 h-14 rounded-full bg-card/90 backdrop-blur-xl border-2 border-border/50 shadow-lg hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex items-center justify-center hover:scale-110 hover:-translate-x-1"
              aria-label="Previous testimonial"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
              <ChevronLeft className="h-6 w-6 text-foreground group-hover/btn:text-primary transition-colors duration-300 relative z-10" />
            </button>

            {/* Enhanced Dots Indicator */}
            <div className="flex items-center gap-3">
              {testimonials.map((_, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className="relative group/dot"
                    aria-label={`Go to testimonial ${index + 1}`}
                  >
                    <div
                      className={`relative transition-all duration-500 rounded-full ${
                        isActive
                          ? "w-10 h-2 bg-gradient-to-r from-primary via-accent to-primary shadow-lg shadow-primary/50"
                          : "w-2 h-2 bg-border hover:bg-primary/50"
                      }`}
                    >
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full blur-md opacity-50 animate-pulse" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="group/btn relative w-14 h-14 rounded-full bg-card/90 backdrop-blur-xl border-2 border-border/50 shadow-lg hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex items-center justify-center hover:scale-110 hover:translate-x-1"
              aria-label="Next testimonial"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
              <ChevronRight className="h-6 w-6 text-foreground group-hover/btn:text-primary transition-colors duration-300 relative z-10" />
            </button>
          </div>
        </div>
      </div>

      {/* Advanced Custom Animations */}
      <style>{`
        @keyframes float-orb {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(50px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-30px, 30px) scale(0.9);
          }
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translate(40px, -40px) scale(1.5);
            opacity: 0.8;
          }
        }

        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        @keyframes star-pop {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2) rotate(10deg);
          }
        }

        @keyframes heart-beat {
          0%, 100% {
            transform: scale(1);
          }
          25% {
            transform: scale(1.1);
          }
          50% {
            transform: scale(1);
          }
          75% {
            transform: scale(1.15);
          }
        }

        @keyframes expand-width {
          from {
            width: 0;
          }
          to {
            width: 4rem;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-float-orb {
          animation: float-orb 30s ease-in-out infinite;
        }

        .animate-particle-float {
          animation: particleFloat 15s ease-in-out infinite;
        }

        .animate-gradient-shift {
          animation: gradient-shift 4s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-star-pop {
          animation: star-pop 2s ease-in-out infinite;
        }

        .animate-heart-beat {
          animation: heart-beat 1.5s ease-in-out infinite;
        }

        .animate-expand-width {
          animation: expand-width 1s ease-out forwards;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .testimonial-card-3d {
          transform-style: preserve-3d;
          perspective: 1000px;
        }

        .testimonial-card-3d.revealed {
          animation: cardReveal3D 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes cardReveal3D {
          from {
            opacity: 0;
            transform: translateY(60px) scale(0.9) rotateX(15deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1) rotateX(0deg);
          }
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
