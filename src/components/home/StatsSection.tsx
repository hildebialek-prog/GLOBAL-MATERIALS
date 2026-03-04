import { useState, useEffect, useRef } from "react";
import {
  TrendingUp,
  Users,
  Package,
  Globe,
  Award,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    icon: Package,
    value: "500+",
    label: "Products",
    description: "Quality items across all categories",
    color: "from-primary/20 to-primary/10",
    iconColor: "text-primary",
  },
  {
    icon: Users,
    value: "10K+",
    label: "Happy Customers",
    description: "Satisfied clients worldwide",
    color: "from-accent/20 to-accent/10",
    iconColor: "text-accent",
  },
  {
    icon: Globe,
    value: "50+",
    label: "Countries",
    description: "Global shipping coverage",
    color: "from-primary/20 to-accent/10",
    iconColor: "text-primary",
  },
  {
    icon: Award,
    value: "100%",
    label: "Quality",
    description: "Premium materials guaranteed",
    color: "from-accent/20 to-primary/10",
    iconColor: "text-accent",
  },
];

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [countedValues, setCountedValues] = useState<{ [key: number]: number }>(
    {}
  );
  const sectionRef = useRef<HTMLElement>(null);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Animate numbers
  useEffect(() => {
    if (!isVisible) return;

    stats.forEach((stat, index) => {
      const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ""));
      if (isNaN(numericValue)) return;

      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          current = numericValue;
          clearInterval(timer);
        }

        setCountedValues((prev) => ({
          ...prev,
          [index]: Math.floor(current),
        }));
      }, duration / steps);
    });
  }, [isVisible]);

  useEffect(() => {
    const observers = statRefs.current.map((ref, index) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
            }
          });
        },
        { threshold: 0.3 }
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
      className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/10 to-accent/5 rounded-full blur-3xl animate-float-orb" />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-accent/10 to-primary/5 rounded-full blur-3xl animate-float-orb"
          style={{ animationDelay: "3s" }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
                              linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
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
            <TrendingUp className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Our Impact
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Numbers That{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift">
              Speak
            </span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Building trust through transparency and measurable results.
          </p>

          {/* Decorative Elements */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary rounded-full" />
            <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-transparent rounded-full" />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const displayValue =
              countedValues[index] !== undefined
                ? stat.value.includes("%")
                  ? `${countedValues[index]}%`
                  : stat.value.includes("K")
                  ? `${countedValues[index]}K+`
                  : `${countedValues[index]}+`
                : stat.value;

            return (
              <div
                key={stat.label}
                ref={(el) => (statRefs.current[index] = el)}
                className="relative group/stat stat-card-reveal"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="relative h-full p-8 rounded-3xl border border-border/50 bg-card/90 backdrop-blur-xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 overflow-hidden">
                  {/* Animated Background Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-50 group-hover/stat:opacity-100 transition-opacity duration-500`}
                  />

                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover/stat:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover/stat:opacity-100" />

                  {/* Floating Particles */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        className={`absolute rounded-full ${
                          stat.color.split(" ")[0]
                        } animate-particle-float`}
                        style={{
                          left: `${30 + i * 20}%`,
                          top: `${40 + i * 15}%`,
                          width: `${3 + i * 2}px`,
                          height: `${3 + i * 2}px`,
                          animation: `particleFloat ${
                            10 + i * 2
                          }s ease-in-out infinite`,
                          animationDelay: `${i * 0.8}s`,
                          opacity: 0,
                        }}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="mb-6">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center border border-border/30 group-hover/stat:scale-110 group-hover/stat:rotate-6 transition-all duration-500 shadow-lg`}
                      >
                        <Icon
                          className={`h-8 w-8 ${stat.iconColor} group-hover/stat:scale-110 transition-transform duration-300`}
                        />
                      </div>
                    </div>

                    {/* Value */}
                    <div className="mb-2">
                      <p className="text-4xl md:text-5xl font-bold text-foreground group-hover/stat:text-primary transition-colors duration-300">
                        {displayValue}
                      </p>
                    </div>

                    {/* Label */}
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover/stat:text-primary transition-colors duration-300">
                      {stat.label}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed group-hover/stat:text-foreground/80 transition-colors duration-300">
                      {stat.description}
                    </p>
                  </div>

                  {/* Bottom Accent Line */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
                      stat.color.split(" ")[0]
                    } ${
                      stat.color.split(" ")[2]
                    } opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500`}
                  />
                </div>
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
          50% {
            transform: translate(40px, -40px) scale(1.1);
          }
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
          }
          50% {
            transform: translate(25px, -25px) scale(1.5);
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

        @keyframes stat-card-reveal {
          from {
            opacity: 0;
            transform: translateY(60px) scale(0.9) rotateX(15deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1) rotateX(0deg);
          }
        }

        .animate-float-orb {
          animation: float-orb 25s ease-in-out infinite;
        }

        .animate-gradient-shift {
          animation: gradient-shift 3s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .stat-card-reveal {
          opacity: 0;
          animation: stat-card-reveal 0.8s ease-out forwards;
        }

        .stat-card-reveal.revealed {
          opacity: 1;
        }

        .animate-particle-float {
          animation: particleFloat 10s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default StatsSection;
