import { useState, useEffect, useRef } from "react";
import { Mail, Send, Sparkles, CheckCircle2 } from "lucide-react";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Here you would typically send the email to your backend
      setTimeout(() => {
        setEmail("");
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 lg:py-32 overflow-hidden"
      style={{
        backgroundImage: `url(https://images.unsplash.com/photo-1557683316-973673baf926?w=1920&q=80)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/80 to-primary/90" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float-orb" />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float-orb"
          style={{ animationDelay: "3s" }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px),
                              linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container mx-auto relative z-10 px-4">
        <div
          className="max-w-4xl mx-auto text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease-out",
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-6">
            <Mail className="h-4 w-4 text-white animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Stay Updated
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-white">
            Never Miss a{" "}
            <span className="bg-gradient-to-r from-white via-accent-foreground to-white bg-clip-text text-transparent">
              Deal
            </span>
          </h2>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Subscribe to our newsletter and be the first to know about new
            products, exclusive offers, and special promotions.
          </p>

          {/* Newsletter Form */}
          <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
            <div className="relative group/form">
              <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl opacity-0 group-hover/form:opacity-100 transition-opacity duration-500" />

              <div className="relative flex items-center gap-2 p-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
                <div className="flex-1 flex items-center gap-3 px-4">
                  <Mail className="h-5 w-5 text-white/70" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/60 text-base"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Subscribed!</span>
                    </>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <Send className="h-5 w-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Benefits */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent-foreground" />
              <span>Weekly updates</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent-foreground" />
              <span>Exclusive offers</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent-foreground" />
              <span>No spam, unsubscribe anytime</span>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-white/50 rounded-full" />
            <Sparkles className="h-4 w-4 text-white animate-pulse" />
            <div className="h-1 w-12 bg-gradient-to-r from-white/50 to-transparent rounded-full" />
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

        .animate-float-orb {
          animation: float-orb 25s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default NewsletterSection;
