import { useState, useEffect, useRef } from "react";
import {
  Search,
  ShoppingCart,
  Package,
  Truck,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Browse & Discover",
    description:
      "Explore our extensive catalog of quality products across all categories.",
    color: "from-primary/20 to-primary/10",
    iconColor: "text-primary",
    borderColor: "border-primary/30",
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "Add to Cart",
    description:
      "Select your favorite items and add them to your shopping cart securely.",
    color: "from-accent/20 to-accent/10",
    iconColor: "text-accent",
    borderColor: "border-accent/30",
  },
  {
    number: "03",
    icon: Package,
    title: "Secure Checkout",
    description:
      "Complete your purchase with our encrypted and protected payment system.",
    color: "from-primary/20 to-accent/10",
    iconColor: "text-primary",
    borderColor: "border-primary/30",
  },
  {
    number: "04",
    icon: Truck,
    title: "Fast Delivery",
    description: "Receive your order quickly with our global shipping network.",
    color: "from-accent/20 to-primary/10",
    iconColor: "text-accent",
    borderColor: "border-accent/30",
  },
];

const ProcessSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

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
    const observers = stepRefs.current.map((ref) => {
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
      className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-gradient-to-b from-background via-accent/5 to-background"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-accent/10 to-primary/5 rounded-full blur-3xl animate-float-orb" />
        <div
          className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-tl from-primary/10 to-accent/5 rounded-full blur-3xl animate-float-orb"
          style={{ animationDelay: "2s" }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--accent)) 1px, transparent 1px),
                              linear-gradient(to bottom, hsl(var(--accent)) 1px, transparent 1px)`,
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent/10 via-primary/10 to-accent/10 border border-accent/20 mb-6">
            <CheckCircle className="h-4 w-4 text-accent animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              How It Works
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Simple{" "}
            <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift">
              Shopping
            </span>{" "}
            Process
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            From browsing to delivery, we make shopping easy and enjoyable.
          </p>

          {/* Decorative Elements */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-accent rounded-full" />
            <Sparkles className="h-4 w-4 text-accent animate-pulse" />
            <div className="h-1 w-12 bg-gradient-to-r from-accent to-transparent rounded-full" />
          </div>
        </div>

        {/* Steps Grid */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary opacity-20 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === steps.length - 1;

              return (
                <div key={step.number} className="relative">
                  {/* Step Card */}
                  <div
                    ref={(el) => (stepRefs.current[index] = el)}
                    className="relative group/step step-card-reveal"
                    style={{
                      animationDelay: `${index * 0.15}s`,
                    }}
                  >
                    <div className="relative h-full p-8 rounded-3xl border border-border/50 bg-card/90 backdrop-blur-xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 overflow-hidden">
                      {/* Animated Background Gradient */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-50 group-hover/step:opacity-100 transition-opacity duration-500`}
                      />

                      {/* Shimmer Effect */}
                      <div className="absolute inset-0 -translate-x-full group-hover/step:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover/step:opacity-100" />

                      {/* Step Number */}
                      <div className="absolute top-4 right-4">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center border ${step.borderColor} group-hover/step:scale-110 group-hover/step:rotate-6 transition-all duration-500 shadow-lg`}
                        >
                          <span className="text-lg font-bold text-foreground">
                            {step.number}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="relative z-10">
                        {/* Icon */}
                        <div className="mb-6">
                          <div
                            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center border ${step.borderColor} group-hover/step:scale-110 group-hover/step:rotate-6 transition-all duration-500 shadow-lg`}
                          >
                            <Icon
                              className={`h-8 w-8 ${step.iconColor} group-hover/step:scale-110 transition-transform duration-300`}
                            />
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-foreground mb-3 group-hover/step:text-primary transition-colors duration-300">
                          {step.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-muted-foreground leading-relaxed group-hover/step:text-foreground/80 transition-colors duration-300">
                          {step.description}
                        </p>
                      </div>

                      {/* Bottom Accent Line */}
                      <div
                        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
                          step.color.split(" ")[0]
                        } ${
                          step.color.split(" ")[2]
                        } opacity-0 group-hover/step:opacity-100 transition-opacity duration-500 rounded-b-3xl`}
                      />
                    </div>
                  </div>

                  {/* Arrow Connector (Desktop) */}
                  {!isLast && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 z-10">
                      <div className="w-8 h-8 rounded-full bg-background border-2 border-accent/30 flex items-center justify-center shadow-lg">
                        <ArrowRight className="h-4 w-4 text-accent" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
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

        @keyframes step-card-reveal {
          from {
            opacity: 0;
            transform: translateY(60px) scale(0.9) rotateX(10deg);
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

        .step-card-reveal {
          opacity: 0;
          animation: step-card-reveal 0.8s ease-out forwards;
        }

        .step-card-reveal.revealed {
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default ProcessSection;
