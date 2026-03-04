import { useState, useEffect, useRef } from "react";
import {
  Shield,
  Zap,
  Globe,
  Award,
  Headphones,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verified & Trusted",
    description:
      "Officially registered Hong Kong company with full transparency and certification. Your trust is our foundation.",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-500",
    borderColor: "border-blue-500/30",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    bgGradient: "from-blue-500/10 via-cyan-500/5 to-blue-500/10",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Quick processing and global shipping to get your orders delivered fast. Experience speed like never before.",
    color: "from-yellow-500/20 to-orange-500/20",
    iconColor: "text-yellow-500",
    borderColor: "border-yellow-500/30",
    image:
      "https://plus.unsplash.com/premium_photo-1661394791531-6fcdc2805afc?q=80&w=1767&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bgGradient: "from-yellow-500/10 via-orange-500/5 to-yellow-500/10",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description:
      "Carefully selected products made from high-quality materials and craftsmanship. Excellence in every detail.",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-500",
    borderColor: "border-purple-500/30",
    image:
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    bgGradient: "from-purple-500/10 via-pink-500/5 to-purple-500/10",
  },
  {
    icon: Globe,
    title: "Worldwide Reach",
    description:
      "Serving customers globally with reliable international shipping options. We deliver everywhere you need.",
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-500",
    borderColor: "border-green-500/30",
    image:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80",
    bgGradient: "from-green-500/10 via-emerald-500/5 to-green-500/10",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Dedicated customer service team ready to assist you anytime, anywhere. We're always here for you.",
    color: "from-indigo-500/20 to-blue-500/20",
    iconColor: "text-indigo-500",
    borderColor: "border-indigo-500/30",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    bgGradient: "from-indigo-500/10 via-blue-500/5 to-indigo-500/10",
  },
  {
    icon: TrendingUp,
    title: "Best Value",
    description:
      "Competitive prices without compromising on quality or service standards. Get more for your money.",
    color: "from-teal-500/20 to-cyan-500/20",
    iconColor: "text-teal-500",
    borderColor: "border-teal-500/30",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
    bgGradient: "from-teal-500/10 via-cyan-500/5 to-teal-500/10",
  },
];

const WhyChooseUsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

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
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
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
        const translateY = scrollProgress * 40 * (1 - delay);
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

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 overflow-visible bg-gradient-to-b from-background via-primary/5 to-background z-10"
    >
      {/* Advanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Multiple Gradient Orbs with Parallax */}
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-primary/15 via-accent/10 to-transparent rounded-full blur-3xl animate-float-orb"
          style={{
            transform: `translate(${mousePosition.x * 0.3}px, ${
              mousePosition.y * 0.3
            }px)`,
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-accent/15 via-primary/10 to-transparent rounded-full blur-3xl animate-float-orb"
          style={{
            animationDelay: "2s",
            transform: `translate(${-mousePosition.x * 0.2}px, ${
              -mousePosition.y * 0.2
            }px)`,
          }}
        />

        {/* Animated Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
                              linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
            transform: `translate(${mousePosition.x * 0.05}px, ${
              mousePosition.y * 0.05
            }px)`,
          }}
        />

        {/* Floating Particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary/10 animate-particle-float"
            style={{
              left: `${(i * 6.67) % 100}%`,
              top: `${20 + (i % 4) * 20}%`,
              width: `${3 + (i % 3)}px`,
              height: `${3 + (i % 3)}px`,
              animation: `particleFloat ${12 + i * 1.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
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
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 mb-8 backdrop-blur-xl shadow-lg group/badge hover:scale-105 transition-transform duration-300">
            <div className="relative">
              <CheckCircle2 className="h-4 w-4 text-primary animate-pulse" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-md animate-ping" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Why Choose Us
            </span>
            <Sparkles className="h-3.5 w-3.5 text-accent" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6">
            <span className="block mb-2">Why We're</span>
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift">
                Different
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 blur-2xl opacity-50 animate-pulse-slow" />
            </span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Experience the difference with our commitment to quality, service,
            and customer satisfaction. Discover what makes us stand out.
          </p>

          {/* Enhanced Decorative Elements */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-1 w-16 bg-gradient-to-r from-transparent via-primary to-primary rounded-full animate-expand-width" />
            <div className="relative">
              <Sparkles className="h-5 w-5 text-primary animate-pulse" />
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-lg animate-ping" />
            </div>
            <div className="h-1 w-16 bg-gradient-to-r from-primary via-primary to-transparent rounded-full animate-expand-width" />
          </div>
        </div>

        {/* Revolutionary Features Grid with Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                ref={(el) => (cardRefs.current[index] = el)}
                className="relative group/feature feature-card-3d"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  className="relative h-full rounded-3xl border-2 border-border/50 bg-card/95 backdrop-blur-2xl shadow-xl transition-all duration-700 overflow-hidden group-hover/feature:shadow-2xl group-hover/feature:shadow-primary/20 group-hover/feature:-translate-y-3"
                  style={{
                    transform:
                      hoveredCard === index
                        ? `perspective(1000px) rotateX(${
                            -mousePosition.y * 0.02
                          }deg) rotateY(${
                            mousePosition.x * 0.02
                          }deg) translateZ(20px)`
                        : "perspective(1000px) rotateX(0) rotateY(0) translateZ(0)",
                    transition:
                      "transform 0.1s ease-out, box-shadow 0.3s ease-out",
                  }}
                >
                  {/* Background Image with Parallax */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{
                      transform:
                        hoveredCard === index
                          ? `scale(1.1) translate(${
                              mousePosition.x * 0.05
                            }px, ${mousePosition.y * 0.05}px)`
                          : "scale(1)",
                      transition: "transform 0.3s ease-out",
                    }}
                  >
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {/* Gradient Overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-60 group-hover/feature:opacity-40 transition-opacity duration-700`}
                    />
                    {/* Dark Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-70 group-hover/feature:opacity-60 transition-opacity duration-700" />
                  </div>

                  {/* Animated Border Glow */}
                  <div
                    className={`absolute inset-0 rounded-3xl border-2 ${feature.borderColor} opacity-0 group-hover/feature:opacity-100 transition-opacity duration-700`}
                  />

                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover/feature:translate-x-full transition-transform duration-1500 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/feature:opacity-100" />

                  {/* Floating Particles */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div
                        key={i}
                        className={`absolute rounded-full ${
                          feature.color.split(" ")[0]
                        } animate-particle-float`}
                        style={{
                          left: `${25 + i * 20}%`,
                          top: `${30 + i * 15}%`,
                          width: `${4 + i}px`,
                          height: `${4 + i}px`,
                          animation: `particleFloat ${
                            10 + i * 2
                          }s ease-in-out infinite`,
                          animationDelay: `${i * 0.5}s`,
                          opacity: 0,
                        }}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col p-8">
                    {/* Icon with Glow Effect */}
                    <div className="mb-6 relative">
                      {/* Glow Background */}
                      <div
                        className={`absolute -inset-4 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover/feature:opacity-50 blur-xl transition-opacity duration-700`}
                      />
                      {/* Icon Container */}
                      <div
                        className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center border-2 ${feature.borderColor} group-hover/feature:scale-110 group-hover/feature:rotate-6 transition-all duration-500 shadow-2xl`}
                      >
                        <Icon
                          className={`h-8 w-8 ${feature.iconColor} group-hover/feature:scale-110 transition-transform duration-300 relative z-10`}
                        />
                        {/* Icon Glow */}
                        <div
                          className={`absolute inset-0 rounded-2xl ${
                            feature.color.split(" ")[0]
                          } opacity-0 group-hover/feature:opacity-30 blur-md transition-opacity duration-500`}
                        />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover/feature:text-white transition-colors duration-300 drop-shadow-lg">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-white/90 leading-relaxed mb-6 flex-1 group-hover/feature:text-white transition-colors duration-300 drop-shadow-md">
                      {feature.description}
                    </p>

                    {/* Learn More Button */}
                    <div className="flex items-center gap-2 text-sm font-semibold text-white opacity-0 group-hover/feature:opacity-100 transform translate-y-2 group-hover/feature:translate-y-0 transition-all duration-500">
                      <span>Learn more</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/feature:translate-x-1" />
                    </div>
                  </div>

                  {/* Bottom Gradient Accent */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${
                      feature.color.split(" ")[0]
                    } ${
                      feature.color.split(" ")[2]
                    } opacity-0 group-hover/feature:opacity-100 transition-opacity duration-700`}
                  />

                  {/* Corner Accents */}
                  <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-white/10 to-transparent rounded-tl-3xl opacity-0 group-hover/feature:opacity-100 transition-opacity duration-700" />
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-white/10 to-transparent rounded-br-3xl opacity-0 group-hover/feature:opacity-100 transition-opacity duration-700" />
                </div>
              </div>
            );
          })}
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
            opacity: 0;
          }
          50% {
            transform: translate(35px, -35px) scale(1.5);
            opacity: 0.7;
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

        @keyframes expand-width {
          from {
            width: 0;
          }
          to {
            width: 4rem;
          }
        }

        @keyframes feature-card-3d-reveal {
          from {
            opacity: 0;
            transform: translateY(80px) scale(0.85) rotateX(20deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1) rotateX(0deg);
          }
        }

        .animate-float-orb {
          animation: float-orb 30s ease-in-out infinite;
        }

        .animate-particle-float {
          animation: particleFloat 12s ease-in-out infinite;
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

        .animate-expand-width {
          animation: expand-width 1s ease-out forwards;
        }

        .feature-card-3d {
          transform-style: preserve-3d;
          perspective: 1000px;
        }

        .feature-card-3d.revealed {
          animation: feature-card-3d-reveal 0.9s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUsSection;
