import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Laptop,
  Headphones,
  Utensils,
  Shield,
  CheckCircle2,
  Sparkles,
  Star,
  TrendingUp,
  Rocket,
  Globe2,
  Zap,
  Award,
} from "lucide-react";
import heroImage from "@/assets/hero-image.png";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; size: number; duration: number }>
  >([]);
  const heroRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Mouse tracking for parallax effects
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

  // Particle system
  useEffect(() => {
    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 20 + 10,
    }));
    setParticles(newParticles);
  }, []);

  const categories = [
    {
      name: "Computer",
      path: "/shop/computer",
      icon: Laptop,
      color: "primary",
      delay: "0.1s",
    },
    {
      name: "Phone",
      path: "/shop/phone",
      icon: Headphones,
      color: "accent",
      delay: "0.2s",
    },
    {
      name: "Home",
      path: "/shop/home",
      icon: Utensils,
      color: "primary",
      delay: "0.3s",
    },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-background via-primary/5 to-accent/5"
    >
      {/* Animated Background Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary/20 to-accent/10 rounded-full blur-3xl animate-float-slow"
          style={{
            transform: `translate(${mousePosition.x * 0.5}px, ${
              mousePosition.y * 0.5
            }px)`,
            transition: "transform 0.1s ease-out",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-accent/20 to-primary/10 rounded-full blur-3xl animate-float-slow"
          style={{
            transform: `translate(${-mousePosition.x * 0.3}px, ${
              -mousePosition.y * 0.3
            }px)`,
            transition: "transform 0.1s ease-out",
            animationDelay: "2s",
          }}
        />

        {/* Particle System */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-primary/20 animate-particle-float"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `particleFloat ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.id * 0.5}s`,
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
                              linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
            transform: `translate(${mousePosition.x * 0.1}px, ${
              mousePosition.y * 0.1
            }px)`,
            transition: "transform 0.1s ease-out",
          }}
        />

        {/* Shimmer Effect */}
        <div
          className="absolute inset-0 -translate-x-full animate-shimmer-slow"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
          }}
        />
      </div>

      <div className="container mx-auto relative z-10 px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 md:py-24 lg:py-32">
          {/* Content Section */}
          <div
            className="text-center lg:text-left space-y-8"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            {/* Trust Badge with New Company Indicator */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 backdrop-blur-xl shadow-lg group/badge animate-fade-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                <div className="relative">
                  <Shield className="h-4 w-4 text-primary group-hover/badge:scale-110 transition-transform duration-300" />
                  <CheckCircle2 className="absolute -bottom-1 -right-1 h-2.5 w-2.5 text-accent bg-background rounded-full" />
                </div>
                <span className="text-sm font-semibold text-foreground/90">
                  Trusted Hong Kong Registered Company
                </span>
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              </div>

              {/* New Company Badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent/15 to-primary/15 border border-accent/30 backdrop-blur-xl shadow-lg group/new animate-fade-in-up"
                style={{ animationDelay: "0.15s" }}
              >
                <Rocket className="h-4 w-4 text-accent group-hover/new:scale-110 group-hover/new:rotate-12 transition-all duration-300" />
                <span className="text-sm font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  Est. 2025 • New & Fresh
                </span>
                <Sparkles className="h-3 w-3 text-primary animate-pulse" />
              </div>
            </div>

            {/* Main Heading with Advanced Animations */}
            <div className="space-y-4">
              <h1
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight animate-text-reveal"
                style={{ animationDelay: "0.2s" }}
              >
                <span className="block text-foreground">
                  Accessories for Your
                </span>
                <span className="block relative inline-block mt-2">
                  <span className="relative z-10 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift">
                    Digital & Home Life
                  </span>
                  {/* Text Glow */}
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 blur-2xl opacity-50 animate-pulse-slow" />
                </span>
              </h1>

              {/* Decorative Elements */}
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <div className="h-1 w-12 bg-gradient-to-r from-primary to-accent rounded-full" />
                <Star className="h-4 w-4 text-primary animate-pulse" />
                <div className="h-1 w-12 bg-gradient-to-r from-accent to-primary rounded-full" />
              </div>
            </div>

            {/* Subheading */}
            <p
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              A fresh, modern approach to quality accessories. Founded in 2025,
              we bring you the latest computer accessories, phone accessories,
              and home goods with{" "}
              <span className="font-semibold text-primary">innovation</span> and{" "}
              <span className="font-semibold text-accent">excellence</span>.
            </p>

            {/* Stats Row - Updated for New Company */}
            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 py-4 animate-fade-in-up"
              style={{ animationDelay: "0.5s" }}
            >
              <div className="flex items-center gap-2 group/stat">
                <div className="p-2 rounded-lg bg-primary/10 group-hover/stat:bg-primary/20 transition-colors">
                  <Rocket className="h-5 w-5 text-primary group-hover/stat:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">2025</p>
                  <p className="text-xs text-muted-foreground">Established</p>
                </div>
              </div>
              <div className="flex items-center gap-2 group/stat">
                <div className="p-2 rounded-lg bg-accent/10 group-hover/stat:bg-accent/20 transition-colors">
                  <Sparkles className="h-5 w-5 text-accent group-hover/stat:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">500+</p>
                  <p className="text-xs text-muted-foreground">Products</p>
                </div>
              </div>
              <div className="flex items-center gap-2 group/stat">
                <div className="p-2 rounded-lg bg-primary/10 group-hover/stat:bg-primary/20 transition-colors">
                  <Globe2 className="h-5 w-5 text-primary group-hover/stat:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">Global</p>
                  <p className="text-xs text-muted-foreground">Shipping</p>
                </div>
              </div>
              <div className="flex items-center gap-2 group/stat">
                <div className="p-2 rounded-lg bg-accent/10 group-hover/stat:bg-accent/20 transition-colors">
                  <Award className="h-5 w-5 text-accent group-hover/stat:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">100%</p>
                  <p className="text-xs text-muted-foreground">Quality</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons with Enhanced Animations */}
            <div
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              {categories.map((category, index) => {
                const Icon = category.icon;
                const isPrimary = index === 0;
                return (
                  <Link
                    key={category.path}
                    to={category.path}
                    className={`group/btn relative overflow-hidden rounded-xl px-6 py-3.5 font-semibold transition-all duration-300 ${
                      isPrimary
                        ? "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40"
                        : "bg-secondary/80 text-foreground border border-border hover:bg-secondary hover:border-primary/30"
                    }`}
                    style={{
                      animation: `buttonEntrance 0.6s ease-out ${category.delay} both`,
                    }}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Icon
                        className={`h-5 w-5 transition-all duration-300 ${
                          isPrimary
                            ? "group-hover/btn:rotate-12 group-hover/btn:scale-110"
                            : "group-hover/btn:scale-110"
                        }`}
                      />
                      <span>Shop {category.name}</span>
                      <ArrowRight
                        className={`h-4 w-4 transition-all duration-300 ${
                          isPrimary
                            ? "group-hover/btn:translate-x-1"
                            : "group-hover/btn:translate-x-1"
                        }`}
                      />
                    </span>
                    {/* Hover Glow */}
                    {isPrimary && (
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 opacity-0 group-hover/btn:opacity-100 -translate-x-full group-hover/btn:translate-x-full transition-all duration-700" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Hero Image Section with 3D Effects */}
          <div
            ref={imageRef}
            className="relative animate-fade-in-up"
            style={{
              animationDelay: "0.3s",
              transform: `perspective(1000px) rotateY(${
                mousePosition.x * 0.05
              }deg) rotateX(${-mousePosition.y * 0.05}deg)`,
              transition: "transform 0.1s ease-out",
            }}
          >
            {/* Main Image Container */}
            <div className="relative group/image">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 rounded-3xl blur-2xl opacity-50 group-hover/image:opacity-75 transition-opacity duration-500" />

              {/* Image Card */}
              <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl group-hover/image:shadow-primary/20 transition-all duration-500">
                <img
                  src={heroImage}
                  alt="Tech accessories including keyboard, mouse, earbuds, phone case, and plants arranged on a clean surface"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover/image:scale-105"
                  loading="eager"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Floating Badges */}
              <div
                className="absolute -bottom-6 -left-6 px-5 py-4 rounded-2xl bg-background/95 backdrop-blur-xl border border-border/50 shadow-xl animate-float"
                style={{ animationDelay: "0.5s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      Verified Business
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Hong Kong Registered
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="absolute -top-6 -right-6 px-4 py-3 rounded-2xl bg-background/95 backdrop-blur-xl border border-border/50 shadow-xl animate-float"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-accent fill-accent" />
                  <div>
                    <p className="text-xs font-bold text-foreground">5.0</p>
                    <p className="text-[10px] text-muted-foreground">Rating</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
              <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-pulse-slow" />
              <div
                className="absolute bottom-0 right-0 w-40 h-40 bg-accent/10 rounded-full blur-2xl animate-pulse-slow"
                style={{ animationDelay: "1s" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow"
        style={{ animationDelay: "1s" }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-scroll-indicator" />
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes float-slow {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(20px, -20px) scale(1.1);
          }
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translate(30px, -30px) scale(1.5);
            opacity: 0.6;
          }
        }

        @keyframes shimmer-slow {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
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

        @keyframes text-reveal {
          from {
            opacity: 0;
            transform: translateY(20px);
            clip-path: inset(0 0 100% 0);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            clip-path: inset(0 0 0% 0);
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

        @keyframes buttonEntrance {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translate(-50%, 0);
          }
          50% {
            transform: translate(-50%, -10px);
          }
        }

        @keyframes scroll-indicator {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(12px);
            opacity: 0;
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }

        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }

        .animate-shimmer-slow {
          animation: shimmer-slow 5s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-text-reveal {
          animation: text-reveal 1s ease-out forwards;
        }

        .animate-gradient-shift {
          animation: gradient-shift 3s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-scroll-indicator {
          animation: scroll-indicator 1.5s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
