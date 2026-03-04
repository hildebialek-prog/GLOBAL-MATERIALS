import { useEffect, useState, useRef } from "react";
import { Shield, Globe2, CheckCircle2, Sparkles, MapPin } from "lucide-react";

const TrustBar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (barRef.current) {
        const rect = barRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const bar = barRef.current;
    if (bar) {
      bar.addEventListener("mousemove", handleMouseMove);
      return () => bar.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  const companyInfo = {
    name: "HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED",
    address:
      "8/F., China Hong Kong Tower, 8–12 Hennessy Road, Wan Chai, Hong Kong",
    status: "Verified Business",
  };

  return (
    <div
      ref={barRef}
      className="relative overflow-hidden border-b border-primary/20 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 backdrop-blur-xl"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(-100%)",
        transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20"
          style={{
            backgroundPosition: `${mousePosition.x * 0.02}% ${
              mousePosition.y * 0.02
            }%`,
            transition: "background-position 0.3s ease-out",
          }}
        />
      </div>

      {/* Animated Particles/Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/2 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse"
          style={{
            animation: "float 8s ease-in-out infinite",
            animationDelay: "0s",
          }}
        />
        <div
          className="absolute top-1/2 right-1/4 w-24 h-24 bg-accent/20 rounded-full blur-2xl animate-pulse"
          style={{
            animation: "float 6s ease-in-out infinite",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 w-20 h-20 bg-primary/15 rounded-full blur-xl animate-pulse"
          style={{
            animation: "float 10s ease-in-out infinite",
            animationDelay: "4s",
          }}
        />
      </div>

      {/* Shimmer Effect */}
      <div
        className="absolute inset-0 -translate-x-full animate-shimmer"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
          animation: "shimmer 3s infinite",
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
          {/* Left Section - Company Name with Icon */}
          <div className="flex items-center gap-2 sm:gap-3 group/company">
            <div className="relative">
              <Globe2
                className="h-4 w-4 sm:h-5 sm:w-5 text-primary group-hover/company:scale-110 group-hover/company:rotate-12 transition-all duration-300"
                style={{
                  filter: "drop-shadow(0 0 4px hsl(var(--primary) / 0.5))",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              <Sparkles
                className="absolute -top-1 -right-1 h-2 w-2 text-accent animate-ping"
                style={{ animationDuration: "2s" }}
              />
            </div>
            <span
              className="text-[10px] sm:text-xs font-semibold text-foreground/90 truncate max-w-[200px] sm:max-w-none group-hover/company:text-primary transition-colors duration-300"
              style={{
                textShadow: "0 1px 2px rgba(0,0,0,0.1)",
              }}
            >
              {companyInfo.name}
            </span>
          </div>

          {/* Middle Separator */}
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-primary/40 animate-pulse" />
            <div
              className="w-1 h-1 rounded-full bg-accent/40 animate-pulse"
              style={{ animationDelay: "0.5s" }}
            />
            <div
              className="w-1 h-1 rounded-full bg-primary/40 animate-pulse"
              style={{ animationDelay: "1s" }}
            />
          </div>

          {/* Middle Section - Address */}
          <div className="flex items-center gap-2 sm:gap-3 group/address">
            <MapPin
              className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent flex-shrink-0 group-hover/address:scale-110 transition-transform duration-300"
              style={{
                filter: "drop-shadow(0 0 3px hsl(var(--accent) / 0.5))",
              }}
            />
            <span className="text-[10px] sm:text-xs text-muted-foreground/90 truncate max-w-[180px] sm:max-w-none group-hover/address:text-accent transition-colors duration-300">
              {companyInfo.address}
            </span>
          </div>

          {/* Right Separator */}
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-primary/40 animate-pulse" />
            <div
              className="w-1 h-1 rounded-full bg-accent/40 animate-pulse"
              style={{ animationDelay: "0.5s" }}
            />
            <div
              className="w-1 h-1 rounded-full bg-primary/40 animate-pulse"
              style={{ animationDelay: "1s" }}
            />
          </div>

          {/* Right Section - Verified Badge */}
          <div className="flex items-center gap-2 sm:gap-3 group/verified">
            <div className="relative">
              <Shield
                className="h-4 w-4 sm:h-5 sm:w-5 text-primary group-hover/verified:rotate-12 transition-transform duration-300"
                style={{
                  filter: "drop-shadow(0 0 4px hsl(var(--primary) / 0.5))",
                }}
              />
              <CheckCircle2
                className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 text-accent bg-background rounded-full"
                style={{
                  filter: "drop-shadow(0 0 2px hsl(var(--accent) / 0.8))",
                }}
              />
            </div>
            <span className="text-[10px] sm:text-xs font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover/verified:scale-105 transition-transform duration-300 inline-flex items-center gap-1">
              {companyInfo.status}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Glow Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          33% {
            transform: translateY(-10px) translateX(5px);
          }
          66% {
            transform: translateY(5px) translateX(-5px);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>
    </div>
  );
};

export default TrustBar;
