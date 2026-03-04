import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Laptop,
  Headphones,
  Utensils,
  ArrowUpRight,
  Sparkles,
  Cpu,
  Radio,
  Package,
} from "lucide-react";

const categories = [
  {
    id: "computer",
    title: "Computer Accessories",
    description: "Keyboards, mice, cables, hubs, drives & desk accessories",
    icon: Laptop,
    hoverIcon: Cpu,
    path: "/shop/computer",
    color: "primary",
    gradient: "from-primary/20 via-primary/10 to-accent/10",
    hoverGradient: "from-primary/30 via-primary/20 to-accent/20",
  },
  {
    id: "phone",
    title: "Phone Accessories",
    description: "Cases, chargers, earbuds, stands & power banks",
    icon: Headphones,
    hoverIcon: Radio,
    path: "/shop/phone",
    color: "accent",
    gradient: "from-accent/20 via-accent/10 to-primary/10",
    hoverGradient: "from-accent/30 via-accent/20 to-primary/20",
  },
  {
    id: "home",
    title: "Home Goods",
    description: "Kitchen tools, home decor, cleaning & everyday essentials",
    icon: Utensils,
    hoverIcon: Package,
    path: "/shop/home",
    color: "primary",
    gradient: "from-primary/20 via-accent/10 to-primary/10",
    hoverGradient: "from-primary/30 via-accent/20 to-primary/20",
  },
];

const CategoryShowcase = () => {
  const [mousePosition, setMousePosition] = useState<
    { x: number; y: number }[]
  >([]);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setIsVisible(true);
    setMousePosition(Array(categories.length).fill({ x: 0, y: 0 }));
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
            }
          });
        },
        { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
      );
      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    index: number
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    setMousePosition((prev) => {
      const newPositions = [...prev];
      newPositions[index] = { x, y };
      return newPositions;
    });
  };

  const handleMouseLeave = (index: number) => {
    setMousePosition((prev) => {
      const newPositions = [...prev];
      newPositions[index] = { x: 0, y: 0 };
      return newPositions;
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-br from-primary/10 to-accent/5 rounded-full blur-3xl animate-float-orb" />
        <div
          className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-tl from-accent/10 to-primary/5 rounded-full blur-3xl animate-float-orb"
          style={{ animationDelay: "2s" }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
                              linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto relative z-10 px-4">
        {/* Section Header */}
        <div
          className="text-center mb-16 animate-fade-in-up"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease-out",
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 mb-6">
            <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Our Collections
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Shop by{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift">
              Category
            </span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover quality products across our three main categories,
            carefully curated for your digital and home lifestyle needs.
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const HoverIcon = category.hoverIcon;
            const mousePos = mousePosition[index] || { x: 0, y: 0 };
            const isPrimary = category.color === "primary";

            return (
              <div
                key={category.id}
                ref={(el) => (cardRefs.current[index] = el)}
                className="relative group/card category-card-reveal"
                style={{
                  animationDelay: `${index * 0.15}s`,
                }}
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseLeave={() => handleMouseLeave(index)}
              >
                <Link
                  to={category.path}
                  className="relative block h-full overflow-hidden rounded-3xl border border-border/50 bg-card/80 backdrop-blur-xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2"
                  style={{
                    transform: `perspective(1000px) rotateX(${
                      -mousePos.y * 0.05
                    }deg) rotateY(${mousePos.x * 0.05}deg) translateZ(0)`,
                    transition:
                      "transform 0.1s ease-out, box-shadow 0.3s ease-out",
                  }}
                >
                  {/* Animated Background Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-50 group-hover/card:opacity-100 transition-opacity duration-500`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.hoverGradient} opacity-0 group-hover/card:opacity-100 transition-opacity duration-500`}
                  />

                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/card:opacity-100" />

                  {/* Floating Particles */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className={`absolute rounded-full ${
                          isPrimary ? "bg-primary/20" : "bg-accent/20"
                        } animate-particle-float`}
                        style={{
                          left: `${20 + i * 15}%`,
                          top: `${30 + i * 10}%`,
                          width: `${4 + i * 2}px`,
                          height: `${4 + i * 2}px`,
                          animation: `particleFloat ${
                            8 + i * 2
                          }s ease-in-out infinite`,
                          animationDelay: `${i * 0.5}s`,
                          opacity: 0,
                        }}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <div className="relative z-10 p-8 md:p-10">
                    {/* Icon Container */}
                    <div className="relative mb-8">
                      {/* Icon Glow */}
                      <div
                        className={`absolute -inset-4 rounded-2xl blur-xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 ${
                          isPrimary ? "bg-primary/30" : "bg-accent/30"
                        }`}
                      />

                      {/* Icon Background */}
                      <div
                        className={`relative w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover/card:scale-110 group-hover/card:rotate-6 ${
                          isPrimary
                            ? "bg-gradient-to-br from-primary/20 to-primary/10"
                            : "bg-gradient-to-br from-accent/20 to-accent/10"
                        }`}
                      >
                        <Icon
                          className={`h-10 w-10 transition-all duration-500 ${
                            isPrimary
                              ? "text-primary group-hover/card:scale-125 group-hover/card:rotate-12"
                              : "text-accent group-hover/card:scale-125 group-hover/card:rotate-12"
                          }`}
                          style={{
                            filter: `drop-shadow(0 4px 8px ${
                              isPrimary
                                ? "hsl(var(--primary) / 0.4)"
                                : "hsl(var(--accent) / 0.4)"
                            })`,
                          }}
                        />

                        {/* Hover Icon Badge */}
                        <div className="absolute -top-1 -right-1">
                          <div
                            className={`relative p-1.5 rounded-lg bg-background/95 backdrop-blur-sm border ${
                              isPrimary
                                ? "border-primary/30"
                                : "border-accent/30"
                            } opacity-0 group-hover/card:opacity-100 group-hover/card:scale-110 group-hover/card:rotate-12 transition-all duration-500 shadow-lg`}
                          >
                            <HoverIcon
                              className={`h-3.5 w-3.5 ${
                                isPrimary ? "text-primary" : "text-accent"
                              } transition-transform duration-500 group-hover/card:scale-110`}
                              style={{
                                filter: `drop-shadow(0 2px 4px ${
                                  isPrimary
                                    ? "hsl(var(--primary) / 0.5)"
                                    : "hsl(var(--accent) / 0.5)"
                                })`,
                              }}
                            />
                            {/* Glow Effect */}
                            <div
                              className={`absolute inset-0 rounded-lg blur-md opacity-50 ${
                                isPrimary ? "bg-primary/30" : "bg-accent/30"
                              } -z-10`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 flex items-center gap-3 group/title">
                      <span className="relative">
                        {category.title}
                        {/* Underline Animation */}
                        <span
                          className={`absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r ${
                            isPrimary
                              ? "from-primary to-accent"
                              : "from-accent to-primary"
                          } group-hover/card:w-full transition-all duration-500`}
                        />
                      </span>
                      <ArrowUpRight
                        className={`h-6 w-6 transition-all duration-500 ${
                          isPrimary ? "text-primary" : "text-accent"
                        } opacity-0 -translate-x-2 group-hover/card:opacity-100 group-hover/card:translate-x-0 group-hover/card:translate-y-0 group-hover/card:scale-110`}
                      />
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-6 group-hover/card:text-foreground/80 transition-colors duration-300">
                      {category.description}
                    </p>

                    {/* Explore Button */}
                    <div className="flex items-center gap-2 text-sm font-semibold opacity-0 group-hover/card:opacity-100 transform translate-y-2 group-hover/card:translate-y-0 transition-all duration-500">
                      <span
                        className={`${
                          isPrimary ? "text-primary" : "text-accent"
                        }`}
                      >
                        Explore Collection
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-all duration-300 ${
                          isPrimary ? "text-primary" : "text-accent"
                        } group-hover/card:translate-x-1 group-hover/card:-translate-y-1`}
                      />
                    </div>
                  </div>

                  {/* Bottom Accent Line */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
                      isPrimary
                        ? "from-primary via-accent to-primary"
                        : "from-accent via-primary to-accent"
                    } opacity-0 group-hover/card:opacity-100 transition-opacity duration-500`}
                  />

                  {/* Corner Decoration */}
                  <div className="absolute top-4 right-4 w-12 h-12 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500">
                    <div
                      className={`absolute inset-0 border-t-2 border-r-2 rounded-tr-3xl ${
                        isPrimary ? "border-primary/50" : "border-accent/50"
                      }`}
                    />
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes float-orb {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -30px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
          }
          50% {
            transform: translate(20px, -20px) scale(1.5);
            opacity: 0.6;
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

        @keyframes card-reveal {
          from {
            opacity: 0;
            transform: translateY(50px) scale(0.9) rotateX(10deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1) rotateX(0deg);
          }
        }

        .animate-float-orb {
          animation: float-orb 20s ease-in-out infinite;
        }

        .animate-gradient-shift {
          animation: gradient-shift 3s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .category-card-reveal {
          opacity: 0;
          animation: card-reveal 0.8s ease-out forwards;
        }

        .category-card-reveal.revealed {
          opacity: 1;
        }

        .animate-particle-float {
          animation: particleFloat 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default CategoryShowcase;
