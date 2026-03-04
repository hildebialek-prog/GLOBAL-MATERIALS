import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  Navigation,
  Sparkles,
  ArrowRight,
  Laptop,
  Smartphone,
  Home,
  Users,
  FileCheck,
  MessageCircle,
  FileText,
  Truck,
  RotateCcw,
  Shield,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ShoppingBag,
  Building2,
  Clipboard,
} from "lucide-react";

const footerLinks = {
  shop: [
    { icon: Laptop, label: "Computer Accessories", to: "/shop/computer" },
    { icon: Smartphone, label: "Phone Accessories", to: "/shop/phone" },
    { icon: Home, label: "Home Goods", to: "/shop/home" },
  ],
  company: [
    { icon: Users, label: "About Us", to: "/about" },
    { icon: FileCheck, label: "Compliance & Verification", to: "/compliance" },
    { icon: MessageCircle, label: "Contact", to: "/contact" },
  ],
  policies: [
    { icon: FileText, label: "Terms & Conditions", to: "/policies/terms" },
    { icon: Truck, label: "Shipping Policy", to: "/policies/shipping" },
    { icon: RotateCcw, label: "Returns & Refunds", to: "/policies/returns" },
    { icon: Shield, label: "Privacy Policy", to: "/policies/privacy" },
  ],
};

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLLIElement | null)[]>([]);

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observers = linkRefs.current.map((ref) => {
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

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-gradient-to-b from-foreground via-foreground to-foreground/95 text-background"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Multiple Gradient Orbs - Enhanced */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-primary/20 via-accent/15 to-transparent rounded-full blur-3xl animate-float-orb-footer-1" />
        <div
          className="absolute bottom-0 right-1/4 w-[700px] h-[700px] bg-gradient-to-tl from-accent/20 via-primary/15 to-transparent rounded-full blur-3xl animate-float-orb-footer-2"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gradient-to-r from-primary/15 via-accent/10 to-transparent rounded-full blur-3xl animate-float-orb-footer-3"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-gradient-to-l from-accent/15 via-primary/10 to-transparent rounded-full blur-3xl animate-float-orb-footer-4"
          style={{ animationDelay: "4.5s" }}
        />
        <div className="absolute top-1/3 right-1/3 w-[350px] h-[350px] bg-gradient-to-br from-primary/12 via-accent/8 to-transparent rounded-full blur-3xl animate-pulse-slow-footer" />

        {/* Animated Wave Patterns */}
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z"
              fill="url(#waveGradient1)"
              className="animate-wave-1"
            />
            <path
              d="M0,80 Q300,40 600,80 T1200,80 L1200,120 L0,120 Z"
              fill="url(#waveGradient2)"
              className="animate-wave-2"
            />
            <defs>
              <linearGradient
                id="waveGradient1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop
                  offset="0%"
                  stopColor="hsl(var(--primary))"
                  stopOpacity="0.3"
                />
                <stop
                  offset="50%"
                  stopColor="hsl(var(--accent))"
                  stopOpacity="0.2"
                />
                <stop
                  offset="100%"
                  stopColor="hsl(var(--primary))"
                  stopOpacity="0.3"
                />
              </linearGradient>
              <linearGradient
                id="waveGradient2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop
                  offset="0%"
                  stopColor="hsl(var(--accent))"
                  stopOpacity="0.2"
                />
                <stop
                  offset="50%"
                  stopColor="hsl(var(--primary))"
                  stopOpacity="0.3"
                />
                <stop
                  offset="100%"
                  stopColor="hsl(var(--accent))"
                  stopOpacity="0.2"
                />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Radial Gradient Overlays */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-radial-gradient-footer opacity-30" />
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-radial-gradient-footer-2 opacity-20" />

        {/* Animated Curved Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M0,500 Q250,300 500,500 T1000,500"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            fill="none"
            className="animate-curve-1"
          />
          <path
            d="M0,600 Q250,400 500,600 T1000,600"
            stroke="hsl(var(--accent))"
            strokeWidth="2"
            fill="none"
            className="animate-curve-2"
          />
        </svg>

        {/* Floating Particles - Enhanced */}
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-background/10 animate-particle-float-footer"
            style={{
              left: `${5 + i * 6}%`,
              top: `${10 + (i % 5) * 18}%`,
              width: `${3 + (i % 4)}px`,
              height: `${3 + (i % 4)}px`,
              animation: `particleFloatFooter ${
                20 + i * 2
              }s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}

        {/* Animated Glow Spots */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={`glow-${i}`}
            className="absolute rounded-full bg-primary/5 animate-glow-pulse"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 30}%`,
              width: `${100 + i * 50}px`,
              height: `${100 + i * 50}px`,
              animation: `glowPulse ${8 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1.2}s`,
              filter: "blur(40px)",
            }}
          />
        ))}
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto relative z-10 px-4 py-20 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Company Info - Enhanced */}
          <div className="lg:col-span-1">
            <div
              className="footer-section-reveal"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.8s ease-out",
              }}
            >
              {/* Logo */}
              <div className="flex items-center gap-3 mb-6 group/logo">
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-primary/90 to-accent flex items-center justify-center shadow-lg shadow-primary/30 group-hover/logo:scale-110 group-hover/logo:rotate-6 transition-all duration-500">
                    <span className="text-primary-foreground font-bold text-xl">
                      G
                    </span>
                  </div>
                  <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-primary/50 to-accent/50 blur opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500 -z-10" />
                </div>
                <div>
                  <span className="font-bold text-xl bg-gradient-to-r from-background to-background/80 bg-clip-text text-transparent">
                    Global
                  </span>
                  <br />
                  <span className="text-sm font-semibold text-background/80">
                    NewMaterials
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-background/70 mb-6 leading-relaxed">
                Quality accessories for your digital and home life. Trusted Hong
                Kong registered company committed to excellence.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <a
                  href="mailto:contact@global-newmaterials.com"
                  className="group/contact flex items-center gap-3 p-3 rounded-lg bg-background/5 hover:bg-background/10 border border-background/10 hover:border-primary/30 transition-all duration-300 hover:translate-x-1"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30 group-hover/contact:scale-110 transition-transform duration-300">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm text-background/80 group-hover/contact:text-background transition-colors duration-300">
                    contact@global-newmaterials.com
                  </span>
                </a>
                <a
                  href="tel:+8600000000"
                  className="group/contact flex items-center gap-3 p-3 rounded-lg bg-background/5 hover:bg-background/10 border border-background/10 hover:border-primary/30 transition-all duration-300 hover:translate-x-1"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30 group-hover/contact:scale-110 transition-transform duration-300">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm text-background/80 group-hover/contact:text-background transition-colors duration-300">
                    +86 0000 0000
                  </span>
                </a>
              </div>

              {/* Social Media */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="group/social w-10 h-10 rounded-lg bg-background/10 hover:bg-background/20 border border-background/20 hover:border-primary/40 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                    aria-label={social.label}
                    style={{
                      animationDelay: `${index * 0.1}s`,
                    }}
                  >
                    <social.icon className="h-4 w-4 text-background/70 group-hover/social:text-primary transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4
              className="font-bold text-lg mb-6 flex items-center gap-2 footer-section-reveal"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.8s ease-out",
                transitionDelay: "0.1s",
              }}
            >
              <ShoppingBag className="h-4 w-4 text-primary" />
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link, index) => (
                <li
                  key={link.label}
                  ref={(el) => (linkRefs.current[index] = el)}
                  className="footer-link-reveal"
                  style={{
                    animationDelay: `${0.2 + index * 0.1}s`,
                  }}
                >
                  <Link
                    to={link.to}
                    className="group/link flex items-center gap-3 p-2 rounded-lg hover:bg-background/10 transition-all duration-300 hover:translate-x-2"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/20 group-hover/link:scale-110 group-hover/link:border-primary/40 transition-all duration-300">
                      <link.icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-background/70 group-hover/link:text-background transition-colors duration-300 flex-1">
                      {link.label}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-background/40 group-hover/link:text-primary group-hover/link:translate-x-1 transition-all duration-300 opacity-0 group-hover/link:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4
              className="font-bold text-lg mb-6 flex items-center gap-2 footer-section-reveal"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.8s ease-out",
                transitionDelay: "0.2s",
              }}
            >
              <Building2 className="h-4 w-4 text-primary" />
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li
                  key={link.label}
                  ref={(el) =>
                    (linkRefs.current[footerLinks.shop.length + index] = el)
                  }
                  className="footer-link-reveal"
                  style={{
                    animationDelay: `${0.3 + index * 0.1}s`,
                  }}
                >
                  <Link
                    to={link.to}
                    className="group/link flex items-center gap-3 p-2 rounded-lg hover:bg-background/10 transition-all duration-300 hover:translate-x-2"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/20 group-hover/link:scale-110 group-hover/link:border-primary/40 transition-all duration-300">
                      <link.icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-background/70 group-hover/link:text-background transition-colors duration-300 flex-1">
                      {link.label}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-background/40 group-hover/link:text-primary group-hover/link:translate-x-1 transition-all duration-300 opacity-0 group-hover/link:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4
              className="font-bold text-lg mb-6 flex items-center gap-2 footer-section-reveal"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.8s ease-out",
                transitionDelay: "0.3s",
              }}
            >
              <Clipboard className="h-4 w-4 text-primary" />
              Policies
            </h4>
            <ul className="space-y-3">
              {footerLinks.policies.map((link, index) => (
                <li
                  key={link.label}
                  ref={(el) =>
                    (linkRefs.current[
                      footerLinks.shop.length +
                        footerLinks.company.length +
                        index
                    ] = el)
                  }
                  className="footer-link-reveal"
                  style={{
                    animationDelay: `${0.4 + index * 0.1}s`,
                  }}
                >
                  <Link
                    to={link.to}
                    className="group/link flex items-center gap-3 p-2 rounded-lg hover:bg-background/10 transition-all duration-300 hover:translate-x-2"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/20 group-hover/link:scale-110 group-hover/link:border-primary/40 transition-all duration-300">
                      <link.icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-background/70 group-hover/link:text-background transition-colors duration-300 flex-1">
                      {link.label}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-background/40 group-hover/link:text-primary group-hover/link:translate-x-1 transition-all duration-300 opacity-0 group-hover/link:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Legal Bar - Enhanced */}
      <div className="relative border-t border-background/20 bg-background/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-6 footer-legal-reveal"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.8s ease-out",
              transitionDelay: "0.5s",
            }}
          >
            {/* Company Info */}
            <div className="flex items-start gap-3 text-xs text-background/60 max-w-3xl">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/20 mt-0.5">
                <Navigation className="h-4 w-4 text-primary" />
              </div>
              <div className="leading-relaxed">
                <span className="font-semibold text-background/80">
                  HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED
                </span>
                <br />
                <span>
                  8/F., China Hong Kong Tower, 8–12 Hennessy Road, Wan Chai,
                  Hong Kong
                </span>
                <br />
                <span>
                  Certificate No. 77617165-000-01-25-5 — Valid 17 Jan 2025
                </span>
              </div>
            </div>

            {/* Copyright */}
            <div className="flex items-center gap-2 text-xs text-background/60">
              <Sparkles className="h-3.5 w-3.5 text-primary/50" />
              <span>© {new Date().getFullYear()} All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes float-orb-footer-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(60px, -60px) scale(1.15);
          }
        }

        @keyframes float-orb-footer-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-60px, 60px) scale(1.2);
          }
        }

        @keyframes float-orb-footer-3 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(40px, 40px) scale(1.1);
          }
        }

        @keyframes float-orb-footer-4 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-40px, -40px) scale(1.15);
          }
        }

        @keyframes pulse-slow-footer {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }

        @keyframes wave-1 {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-50px);
          }
        }

        @keyframes wave-2 {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(50px);
          }
        }

        @keyframes curve-1 {
          0%, 100% {
            stroke-dashoffset: 0;
            opacity: 0.3;
          }
          50% {
            stroke-dashoffset: 100;
            opacity: 0.6;
          }
        }

        @keyframes curve-2 {
          0%, 100% {
            stroke-dashoffset: 0;
            opacity: 0.2;
          }
          50% {
            stroke-dashoffset: -100;
            opacity: 0.5;
          }
        }

        @keyframes glowPulse {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.2);
          }
        }

        @keyframes particleFloatFooter {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
          }
          50% {
            transform: translate(40px, -40px) scale(1.8);
            opacity: 0.5;
          }
        }

        @keyframes footer-section-reveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes footer-link-reveal {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-float-orb-footer-1 {
          animation: float-orb-footer-1 35s ease-in-out infinite;
        }

        .animate-float-orb-footer-2 {
          animation: float-orb-footer-2 40s ease-in-out infinite;
        }

        .animate-float-orb-footer-3 {
          animation: float-orb-footer-3 30s ease-in-out infinite;
        }

        .animate-float-orb-footer-4 {
          animation: float-orb-footer-4 38s ease-in-out infinite;
        }

        .animate-pulse-slow-footer {
          animation: pulse-slow-footer 10s ease-in-out infinite;
        }

        .animate-wave-1 {
          animation: wave-1 20s ease-in-out infinite;
        }

        .animate-wave-2 {
          animation: wave-2 25s ease-in-out infinite;
        }

        .animate-curve-1 {
          animation: curve-1 15s ease-in-out infinite;
          stroke-dasharray: 200;
        }

        .animate-curve-2 {
          animation: curve-2 18s ease-in-out infinite;
          stroke-dasharray: 200;
        }

        .animate-glow-pulse {
          animation: glowPulse 8s ease-in-out infinite;
        }

        .animate-particle-float-footer {
          animation: particleFloatFooter 25s ease-in-out infinite;
        }

        .bg-radial-gradient-footer {
          background: radial-gradient(
            ellipse at center,
            hsl(var(--primary)) 0%,
            transparent 70%
          );
        }

        .bg-radial-gradient-footer-2 {
          background: radial-gradient(
            ellipse at bottom right,
            hsl(var(--accent)) 0%,
            transparent 60%
          );
        }

        .footer-section-reveal {
          opacity: 0;
          animation: footer-section-reveal 0.8s ease-out forwards;
        }

        .footer-link-reveal {
          opacity: 0;
          animation: footer-link-reveal 0.6s ease-out forwards;
        }

        .footer-link-reveal.revealed {
          opacity: 1;
        }

        .footer-legal-reveal {
          opacity: 0;
          animation: footer-section-reveal 0.8s ease-out forwards;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
