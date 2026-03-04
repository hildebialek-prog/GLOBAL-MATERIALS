import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import {
  Building2,
  Globe,
  Users,
  Award,
  Factory,
  Plane,
  Heart,
  CheckCircle,
  Sparkles,
  Target,
  FileCheck,
  MapPin,
  Calendar,
  Briefcase,
  ArrowRight,
} from "lucide-react";

const values = [
  {
    icon: Factory,
    title: "Established Business",
    desc: "Registered Hong Kong company with verified business credentials",
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
    iconColor: "text-blue-500",
  },
  {
    icon: Plane,
    title: "Global Reach",
    desc: "Serving customers across the world with reliable shipping",
    color: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/30",
    iconColor: "text-green-500",
  },
  {
    icon: Heart,
    title: "Customer Focus",
    desc: "Dedicated support team ensuring your satisfaction",
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-500",
  },
  {
    icon: CheckCircle,
    title: "Quality Assured",
    desc: "Rigorous quality control on all products we offer",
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
    icon: MapPin,
    label: "Registered Address",
    value:
      "8/F., China Hong Kong Tower, 8–12 Hennessy Road, Wan Chai, Hong Kong",
  },
  {
    icon: Briefcase,
    label: "Nature of Business",
    value: "CORP (Body Corporate)",
  },
  {
    icon: FileCheck,
    label: "Business Registration Certificate No.",
    value: "77617165-000-01-25-5",
  },
  {
    icon: Calendar,
    label: "Validity Period",
    value: "17/01/2025",
  },
];

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const observers = [...cardRefs.current, ...infoRefs.current].map((ref) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
            }
          });
        },
        { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
      );
      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>About Us | Global NewMaterials</title>
        <meta
          name="description"
          content="Learn about HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED - a verified Hong Kong company providing quality accessories."
        />
      </Helmet>

      <Layout>
        {/* Enhanced Hero Section */}
        <section
          ref={heroRef}
          className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background"
        >
          {/* Animated Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Gradient Orbs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/15 via-accent/10 to-transparent rounded-full blur-3xl animate-float-orb-about-1" />
            <div
              className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-accent/15 via-primary/10 to-transparent rounded-full blur-3xl animate-float-orb-about-2"
              style={{ animationDelay: "2s" }}
            />

            {/* Floating Particles */}
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-primary/10 animate-particle-float-about"
                style={{
                  left: `${10 + i * 10}%`,
                  top: `${20 + (i % 3) * 25}%`,
                  width: `${4 + (i % 3)}px`,
                  height: `${4 + (i % 3)}px`,
                  animation: `particleFloatAbout ${
                    15 + i * 2
                  }s ease-in-out infinite`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </div>

          <div className="container mx-auto relative z-10 px-4 text-center">
            <div
              className="about-hero-reveal"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: "all 0.8s ease-out",
              }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 mb-6 backdrop-blur-sm">
                <Target className="h-4 w-4 text-primary animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Our Story
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                About{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift-about">
                  Our Company
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Building trust through transparency and quality. Your trusted
                partner for premium accessories worldwide.
              </p>

              {/* Decorative Elements */}
              <div className="flex items-center justify-center gap-3 mt-8">
                <div className="h-1 w-16 bg-gradient-to-r from-transparent to-primary rounded-full" />
                <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                <div className="h-1 w-16 bg-gradient-to-r from-primary to-transparent rounded-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="relative py-20 md:py-28 overflow-hidden bg-background">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-primary/5 via-accent/5 to-transparent rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto relative z-10 px-4">
            <div className="max-w-4xl mx-auto">
              <div
                ref={(el) => (sectionRefs.current[0] = el)}
                className="mission-section-reveal"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(40px)",
                  transition: "all 0.8s ease-out",
                  transitionDelay: "0.2s",
                }}
              >
                <div className="relative group/mission p-10 md:p-12 rounded-3xl border border-border/50 bg-card/50 backdrop-blur-xl shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
                  {/* Animated Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-3xl opacity-50 group-hover/mission:opacity-100 transition-opacity duration-500" />

                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover/mission:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover/mission:opacity-100 rounded-3xl" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30 shadow-lg">
                        <Target className="h-7 w-7 text-primary" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                        Our Mission
                      </h2>
                    </div>

                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                      At Global NewMaterials, we are dedicated to providing
                      high-quality computer accessories, phone accessories, and
                      home goods to customers worldwide. Based in Hong Kong, we
                      leverage our strategic location and extensive sourcing
                      network to bring you the best products at competitive
                      prices.
                    </p>

                    <div className="flex items-center gap-2 text-primary font-semibold group-hover/mission:translate-x-2 transition-transform duration-300">
                      <span>Learn more about our values</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Corner Decoration */}
                  <div className="absolute top-6 right-6 w-20 h-20 opacity-0 group-hover/mission:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 border-t-2 border-r-2 rounded-tr-3xl border-primary/30" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-accent/10 via-primary/5 to-transparent rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto relative z-10 px-4">
            <div
              className="text-center mb-16"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.8s ease-out",
                transitionDelay: "0.4s",
              }}
            >
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Our Core{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  Values
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className="group/value relative value-card-reveal"
                  style={{
                    animationDelay: `${0.5 + index * 0.1}s`,
                  }}
                >
                  <div className="relative h-full p-8 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                    {/* Animated Background Gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-50 group-hover/value:opacity-100 transition-opacity duration-500 rounded-2xl`}
                    />

                    {/* Border Glow Effect */}
                    <div
                      className={`absolute inset-0 rounded-2xl border-2 ${value.borderColor} opacity-0 group-hover/value:opacity-100 transition-opacity duration-500`}
                    />

                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover/value:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover/value:opacity-100 rounded-2xl" />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon */}
                      <div className="mb-6">
                        <div
                          className={`w-16 h-16 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center border ${value.borderColor} group-hover/value:scale-110 group-hover/value:rotate-6 transition-all duration-500 shadow-lg`}
                        >
                          <value.icon
                            className={`h-8 w-8 ${value.iconColor} group-hover/value:scale-110 transition-transform duration-300`}
                          />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover/value:text-primary transition-colors duration-300">
                        {value.title}
                      </h3>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed group-hover/value:text-foreground/80 transition-colors duration-300">
                        {value.desc}
                      </p>
                    </div>

                    {/* Bottom Accent Line */}
                    <div
                      className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
                        value.color.split(" ")[0]
                      } ${
                        value.color.split(" ")[2]
                      } opacity-0 group-hover/value:opacity-100 transition-opacity duration-500 rounded-b-2xl`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Information Section */}
        <section className="relative py-20 md:py-28 overflow-hidden bg-background">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-t from-primary/5 via-accent/5 to-transparent rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto relative z-10 px-4">
            <div className="max-w-5xl mx-auto">
              <div
                className="text-center mb-12"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(30px)",
                  transition: "all 0.8s ease-out",
                  transitionDelay: "0.9s",
                }}
              >
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                  Official{" "}
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    Company Information
                  </span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Transparent business credentials and registration details
                </p>
              </div>

              <div className="relative group/info p-10 md:p-12 rounded-3xl border border-border/50 bg-card/50 backdrop-blur-xl shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
                {/* Animated Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-3xl opacity-50 group-hover/info:opacity-100 transition-opacity duration-500" />

                {/* Shimmer Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover/info:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover/info:opacity-100 rounded-3xl" />

                <div className="relative z-10">
                  <div className="space-y-6">
                    {companyInfo.map((info, index) => (
                      <div
                        key={info.label}
                        ref={(el) => (infoRefs.current[index] = el)}
                        className="group/item flex gap-4 p-5 rounded-xl bg-background/50 backdrop-blur-sm border border-border/30 hover:border-primary/30 transition-all duration-300 hover:shadow-lg info-item-reveal"
                        style={{
                          animationDelay: `${1 + index * 0.1}s`,
                        }}
                      >
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center border border-primary/20 group-hover/item:scale-110 transition-transform duration-300">
                          <info.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 group-hover/item:text-primary transition-colors duration-300">
                            {info.label}
                          </p>
                          <p className="text-base md:text-lg text-foreground leading-relaxed font-medium">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-6 right-6 w-20 h-20 opacity-0 group-hover/info:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 border-t-2 border-r-2 rounded-tr-3xl border-primary/30" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Custom Animations */}
        <style>{`
          @keyframes float-orb-about-1 {
            0%, 100% {
              transform: translate(0, 0) scale(1);
            }
            50% {
              transform: translate(40px, -40px) scale(1.1);
            }
          }

          @keyframes float-orb-about-2 {
            0%, 100% {
              transform: translate(0, 0) scale(1);
            }
            50% {
              transform: translate(-40px, 40px) scale(1.15);
            }
          }

          @keyframes particleFloatAbout {
            0%, 100% {
              transform: translate(0, 0) scale(1);
              opacity: 0;
            }
            50% {
              transform: translate(30px, -30px) scale(1.5);
              opacity: 0.6;
            }
          }

          @keyframes gradient-shift-about {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          @keyframes about-hero-reveal {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes mission-section-reveal {
            from {
              opacity: 0;
              transform: translateY(40px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes value-card-reveal {
            from {
              opacity: 0;
              transform: translateY(60px) scale(0.9) rotateX(10deg);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1) rotateX(0deg);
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

          .animate-float-orb-about-1 {
            animation: float-orb-about-1 30s ease-in-out infinite;
          }

          .animate-float-orb-about-2 {
            animation: float-orb-about-2 35s ease-in-out infinite;
          }

          .animate-particle-float-about {
            animation: particleFloatAbout 15s ease-in-out infinite;
          }

          .animate-gradient-shift-about {
            animation: gradient-shift-about 4s ease-in-out infinite;
          }

          .about-hero-reveal {
            opacity: 0;
            animation: about-hero-reveal 0.8s ease-out forwards;
          }

          .mission-section-reveal {
            opacity: 0;
            animation: mission-section-reveal 0.8s ease-out forwards;
          }

          .value-card-reveal {
            opacity: 0;
            animation: value-card-reveal 0.8s ease-out forwards;
          }

          .value-card-reveal.revealed {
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
      </Layout>
    </>
  );
};

export default About;
