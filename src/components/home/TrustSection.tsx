import { useState, useEffect, useRef } from "react";
import {
  Package,
  BadgeCheck,
  CreditCard,
  Plane,
  Factory,
  Navigation,
  ScrollText,
  CalendarCheck,
  Sparkles,
  Award,
  CheckCircle,
} from "lucide-react";

const trustBadges = [
  {
    icon: Package,
    label: "Quality Products",
    description: "Premium materials & craftsmanship",
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
    iconColor: "text-blue-500",
  },
  {
    icon: BadgeCheck,
    label: "Verified Business",
    description: "Officially registered & certified",
    color: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/30",
    iconColor: "text-green-500",
  },
  {
    icon: CreditCard,
    label: "Secure Payments",
    description: "Encrypted & protected transactions",
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-500",
  },
  {
    icon: Plane,
    label: "Global Shipping",
    description: "Worldwide delivery available",
    color: "from-orange-500/20 to-amber-500/20",
    borderColor: "border-orange-500/30",
    iconColor: "text-orange-500",
  },
];

const companyInfo = [
  {
    icon: Factory,
    label: "Company Name",
    value: "HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED",
  },
  {
    icon: Navigation,
    label: "Address",
    value:
      "8/F., China Hong Kong Tower, 8–12 Hennessy Road, Wan Chai, Hong Kong",
  },
  {
    icon: ScrollText,
    label: "Certificate No.",
    value: "77617165-000-01-25-5",
  },
  {
    icon: CalendarCheck,
    label: "Valid",
    value: "17/01/2025",
  },
];

const TrustSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);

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

  useEffect(() => {
    const observers = [...badgeRefs.current, ...infoRefs.current].map(
      (ref, index) => {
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
      }
    );

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/15 via-accent/10 to-transparent rounded-full blur-3xl animate-float-orb-1" />
        <div
          className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-accent/15 via-primary/10 to-transparent rounded-full blur-3xl animate-float-orb-2"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse-slow" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
                              linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Floating Particles */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary/10 animate-particle-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
              width: `${4 + (i % 3)}px`,
              height: `${4 + (i % 3)}px`,
              animation: `particleFloat ${15 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10 px-4">
        {/* Section Header */}
        <div
          className="text-center mb-16 md:mb-20"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.8s ease-out",
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 mb-6 backdrop-blur-sm">
            <Award className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Trust & Credibility
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            A Trusted{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift">
              Hong Kong
            </span>{" "}
            Company
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We are a registered Hong Kong business committed to transparency,
            quality, and customer satisfaction. Your trust is our foundation.
          </p>

          {/* Decorative Elements */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-1 w-16 bg-gradient-to-r from-transparent to-primary rounded-full" />
            <Sparkles className="h-5 w-5 text-primary animate-pulse" />
            <div className="h-1 w-16 bg-gradient-to-r from-primary to-transparent rounded-full" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: Company Information Card */}
          <div className="relative">
            <div
              className="relative group/card h-full p-8 md:p-10 rounded-3xl border border-border/50 bg-card/80 backdrop-blur-2xl shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-2 company-info-reveal"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                  ? "translateY(0) scale(1)"
                  : "translateY(60px) scale(0.95)",
                transition: "all 0.8s ease-out",
                transitionDelay: "0.2s",
              }}
            >
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-3xl opacity-50 group-hover/card:opacity-100 transition-opacity duration-500" />

              {/* Shimmer Effect */}
              <div className="absolute inset-0 -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover/card:opacity-100 rounded-3xl" />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30">
                    <Factory className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                    Company Information
                  </h3>
                </div>

                <div className="space-y-6">
                  {companyInfo.map((info, index) => (
                    <div
                      key={info.label}
                      ref={(el) => (infoRefs.current[index] = el)}
                      className="group/info flex gap-4 p-4 rounded-xl bg-background/50 backdrop-blur-sm border border-border/30 hover:border-primary/30 transition-all duration-300 hover:shadow-lg info-item-reveal"
                      style={{
                        animationDelay: `${0.3 + index * 0.1}s`,
                      }}
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center border border-primary/20 group-hover/info:scale-110 transition-transform duration-300">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 group-hover/info:text-primary transition-colors duration-300">
                          {info.label}
                        </p>
                        <p className="text-sm md:text-base text-foreground leading-relaxed font-medium">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Verification Badge */}
                <div className="mt-8 pt-6 border-t border-border/50">
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <p className="text-sm font-medium text-foreground">
                      <span className="text-green-500">Verified</span> and
                      officially registered business
                    </p>
                  </div>
                </div>
              </div>

              {/* Corner Decoration */}
              <div className="absolute top-6 right-6 w-20 h-20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 border-t-2 border-r-2 rounded-tr-3xl border-primary/30" />
              </div>
            </div>
          </div>

          {/* Right: Trust Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {trustBadges.map((badge, index) => (
              <div
                key={badge.label}
                ref={(el) => (badgeRefs.current[index] = el)}
                className="group/badge relative trust-badge-reveal"
                style={{
                  animationDelay: `${0.4 + index * 0.1}s`,
                }}
              >
                <div className="relative h-full p-6 md:p-8 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                  {/* Animated Background Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${badge.color} opacity-50 group-hover/badge:opacity-100 transition-opacity duration-500 rounded-2xl`}
                  />

                  {/* Border Glow Effect */}
                  <div
                    className={`absolute inset-0 rounded-2xl border-2 ${badge.borderColor} opacity-0 group-hover/badge:opacity-100 transition-opacity duration-500`}
                  />

                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover/badge:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover/badge:opacity-100 rounded-2xl" />

                  {/* Floating Particles */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        className={`absolute rounded-full ${
                          badge.color.split(" ")[0]
                        } animate-particle-float`}
                        style={{
                          left: `${30 + i * 25}%`,
                          top: `${40 + i * 20}%`,
                          width: `${3 + i}px`,
                          height: `${3 + i}px`,
                          animation: `particleFloat ${
                            12 + i * 2
                          }s ease-in-out infinite`,
                          animationDelay: `${i * 0.6}s`,
                          opacity: 0,
                        }}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="mb-4">
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center border ${badge.borderColor} group-hover/badge:scale-110 group-hover/badge:rotate-6 transition-all duration-500 shadow-lg`}
                      >
                        <badge.icon
                          className={`h-7 w-7 ${badge.iconColor} group-hover/badge:scale-110 transition-transform duration-300`}
                        />
                      </div>
                    </div>

                    {/* Label */}
                    <h4 className="text-lg md:text-xl font-bold text-foreground mb-2 group-hover/badge:text-primary transition-colors duration-300">
                      {badge.label}
                    </h4>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed group-hover/badge:text-foreground/80 transition-colors duration-300">
                      {badge.description}
                    </p>

                    {/* Arrow Indicator */}
                    <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 group-hover/badge:opacity-100 transform translate-x-2 group-hover/badge:translate-x-0 transition-all duration-500">
                      <span>Learn more</span>
                      <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Accent Line */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
                      badge.color.split(" ")[0]
                    } ${
                      badge.color.split(" ")[2]
                    } opacity-0 group-hover/badge:opacity-100 transition-opacity duration-500 rounded-b-2xl`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes float-orb-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(50px, -50px) scale(1.1);
          }
        }

        @keyframes float-orb-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-50px, 50px) scale(1.15);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(1.05);
          }
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
          }
          50% {
            transform: translate(30px, -30px) scale(1.5);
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

        @keyframes trust-badge-reveal {
          from {
            opacity: 0;
            transform: translateY(60px) scale(0.9) rotateX(10deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1) rotateX(0deg);
          }
        }

        @keyframes company-info-reveal {
          from {
            opacity: 0;
            transform: translateY(60px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes info-item-reveal {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-float-orb-1 {
          animation: float-orb-1 30s ease-in-out infinite;
        }

        .animate-float-orb-2 {
          animation: float-orb-2 35s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }

        .animate-gradient-shift {
          animation: gradient-shift 4s ease-in-out infinite;
        }

        .animate-particle-float {
          animation: particleFloat 12s ease-in-out infinite;
        }

        .trust-badge-reveal {
          opacity: 0;
          animation: trust-badge-reveal 0.8s ease-out forwards;
        }

        .trust-badge-reveal.revealed {
          opacity: 1;
        }

        .company-info-reveal {
          opacity: 0;
          animation: company-info-reveal 0.8s ease-out forwards;
        }

        .company-info-reveal.revealed {
          opacity: 1;
        }

        .info-item-reveal {
          opacity: 0;
          animation: info-item-reveal 0.6s ease-out forwards;
        }

        .info-item-reveal.revealed {
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default TrustSection;
