import { Helmet } from "react-helmet-async";
import { useState, useEffect, useRef } from "react";
import Layout from "@/components/layout/Layout";
import {
  Mail,
  Phone,
  Navigation,
  Send,
  CheckCircle,
  MessageCircle,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Navigation,
    label: "Registered Address",
    value:
      "8/F., China Hong Kong Tower, 8–12 Hennessy Road, Wan Chai, Hong Kong",
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
    iconColor: "text-blue-500",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:contact@global-newmaterials.com",
    value: "contact@global-newmaterials.com",
    color: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/30",
    iconColor: "text-green-500",
  },
  {
    icon: Phone,
    label: "Phone",
    href: "tel:+8600000000",
    value: "+86 0000 0000",
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-500",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const observers = infoRefs.current.map((ref) => {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Message Sent",
      description: "We'll get back to you within 24-48 hours.",
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Global NewMaterials</title>
        <meta
          name="description"
          content="Get in touch with HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED. We're here to help."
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
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/15 via-accent/10 to-transparent rounded-full blur-3xl animate-float-orb-contact-1" />
            <div
              className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-accent/15 via-primary/10 to-transparent rounded-full blur-3xl animate-float-orb-contact-2"
              style={{ animationDelay: "2s" }}
            />

            {/* Floating Particles */}
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-primary/10 animate-particle-float-contact"
                style={{
                  left: `${10 + i * 10}%`,
                  top: `${20 + (i % 3) * 25}%`,
                  width: `${4 + (i % 3)}px`,
                  height: `${4 + (i % 3)}px`,
                  animation: `particleFloatContact ${
                    15 + i * 2
                  }s ease-in-out infinite`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </div>

          <div className="container mx-auto relative z-10 px-4 text-center">
            <div
              className="contact-hero-reveal"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: "all 0.8s ease-out",
              }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 mb-6 backdrop-blur-sm">
                <MessageCircle className="h-4 w-4 text-primary animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Get in Touch
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                Contact{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift-contact">
                  Us
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                We're here to help with any questions you may have. Reach out
                and we'll respond as soon as possible.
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

        {/* Content Section */}
        <section className="relative py-20 md:py-28 overflow-hidden bg-background">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-primary/5 via-accent/5 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-l from-accent/5 via-primary/5 to-transparent rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto relative z-10 px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
              {/* Contact Info Cards */}
              <div className="space-y-6">
                <div
                  className="contact-section-reveal"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(30px)",
                    transition: "all 0.8s ease-out",
                    transitionDelay: "0.2s",
                  }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
                    <MessageCircle className="h-8 w-8 text-primary" />
                    Get in Touch
                  </h2>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div
                      key={info.label}
                      ref={(el) => (infoRefs.current[index] = el)}
                      className="contact-info-reveal"
                      style={{
                        animationDelay: `${0.3 + index * 0.1}s`,
                      }}
                    >
                      <a
                        href={info.href}
                        className="group/info relative block p-6 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                      >
                        {/* Animated Background Gradient */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-50 group-hover/info:opacity-100 transition-opacity duration-500 rounded-2xl`}
                        />

                        {/* Border Glow Effect */}
                        <div
                          className={`absolute inset-0 rounded-2xl border-2 ${info.borderColor} opacity-0 group-hover/info:opacity-100 transition-opacity duration-500`}
                        />

                        {/* Shimmer Effect */}
                        <div className="absolute inset-0 -translate-x-full group-hover/info:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover/info:opacity-100 rounded-2xl" />

                        <div className="relative z-10 flex items-start gap-4">
                          <div
                            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center border ${info.borderColor} group-hover/info:scale-110 group-hover/info:rotate-6 transition-all duration-500 shadow-lg flex-shrink-0`}
                          >
                            <info.icon
                              className={`h-7 w-7 ${info.iconColor} group-hover/info:scale-110 transition-transform duration-300`}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 group-hover/info:text-primary transition-colors duration-300">
                              {info.label}
                            </p>
                            <p className="text-base md:text-lg text-foreground font-medium leading-relaxed group-hover/info:text-primary transition-colors duration-300">
                              {info.value}
                            </p>
                          </div>
                          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover/info:text-primary group-hover/info:translate-x-1 transition-all duration-300 opacity-0 group-hover/info:opacity-100 flex-shrink-0" />
                        </div>

                        {/* Bottom Accent Line */}
                        <div
                          className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
                            info.color.split(" ")[0]
                          } ${
                            info.color.split(" ")[2]
                          } opacity-0 group-hover/info:opacity-100 transition-opacity duration-500 rounded-b-2xl`}
                        />
                      </a>
                    </div>
                  ))}
                </div>

                {/* Map */}
                <div
                  ref={(el) => (infoRefs.current[3] = el)}
                  className="contact-info-reveal mt-6"
                  style={{
                    animationDelay: "0.6s",
                  }}
                >
                  <div className="relative group/map rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 overflow-hidden">
                    {/* Animated Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 opacity-50 group-hover/map:opacity-100 transition-opacity duration-500" />

                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover/map:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover/map:opacity-100" />

                    <div className="relative z-10 h-80 md:h-96">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.0109447668065!2d114.16597297602182!3d22.277575243717358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3404005d6fc23d75%3A0x4668b4958bb9caef!2sChina%20Hong%20Kong%20Tower!5e0!3m2!1svi!2s!4v1764918633751!5m2!1svi!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Office Location"
                        className="rounded-2xl"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div
                ref={formRef}
                className="contact-form-reveal"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(30px)",
                  transition: "all 0.8s ease-out",
                  transitionDelay: "0.4s",
                }}
              >
                <div className="relative group/form h-full p-8 md:p-10 rounded-3xl border border-border/50 bg-card/80 backdrop-blur-xl shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500">
                  {/* Animated Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-3xl opacity-50 group-hover/form:opacity-100 transition-opacity duration-500" />

                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover/form:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover/form:opacity-100 rounded-3xl" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30 shadow-lg">
                        <Send className="h-6 w-6 text-primary" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                        Send a Message
                      </h2>
                    </div>

                    {submitted ? (
                      <div className="text-center py-12 animate-fade-in">
                        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center mb-6 border border-green-500/30 shadow-lg animate-scale-in">
                          <CheckCircle className="h-10 w-10 text-green-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-3">
                          Message Sent!
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Thank you for reaching out. We'll get back to you
                          within 24-48 hours.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="group/field">
                          <label className="block text-sm font-semibold text-foreground mb-2.5 group-hover/field:text-primary transition-colors duration-300">
                            Full Name
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="w-full px-5 py-3.5 bg-background/50 border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 placeholder:text-muted-foreground/50"
                            placeholder="Your name"
                          />
                        </div>

                        <div className="group/field">
                          <label className="block text-sm font-semibold text-foreground mb-2.5 group-hover/field:text-primary transition-colors duration-300">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            className="w-full px-5 py-3.5 bg-background/50 border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 placeholder:text-muted-foreground/50"
                            placeholder="you@example.com"
                          />
                        </div>

                        <div className="group/field">
                          <label className="block text-sm font-semibold text-foreground mb-2.5 group-hover/field:text-primary transition-colors duration-300">
                            Subject
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.subject}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                subject: e.target.value,
                              })
                            }
                            className="w-full px-5 py-3.5 bg-background/50 border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 placeholder:text-muted-foreground/50"
                            placeholder="How can we help?"
                          />
                        </div>

                        <div className="group/field">
                          <label className="block text-sm font-semibold text-foreground mb-2.5 group-hover/field:text-primary transition-colors duration-300">
                            Message
                          </label>
                          <textarea
                            required
                            value={formData.message}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                message: e.target.value,
                              })
                            }
                            rows={6}
                            className="w-full px-5 py-3.5 bg-background/50 border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 resize-none placeholder:text-muted-foreground/50"
                            placeholder="Your message..."
                          />
                        </div>

                        <button
                          type="submit"
                          className="group/btn w-full mt-6 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-3"
                        >
                          <Send className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                          <span>Send Message</span>
                          <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 opacity-0 group-hover/btn:opacity-100 -translate-x-full group-hover/btn:translate-x-full transition-all duration-700 rounded-xl" />
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Corner Decoration */}
                  <div className="absolute top-6 right-6 w-20 h-20 opacity-0 group-hover/form:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 border-t-2 border-r-2 rounded-tr-3xl border-primary/30" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Custom Animations */}
        <style>{`
          @keyframes float-orb-contact-1 {
            0%, 100% {
              transform: translate(0, 0) scale(1);
            }
            50% {
              transform: translate(40px, -40px) scale(1.1);
            }
          }

          @keyframes float-orb-contact-2 {
            0%, 100% {
              transform: translate(0, 0) scale(1);
            }
            50% {
              transform: translate(-40px, 40px) scale(1.15);
            }
          }

          @keyframes particleFloatContact {
            0%, 100% {
              transform: translate(0, 0) scale(1);
              opacity: 0;
            }
            50% {
              transform: translate(30px, -30px) scale(1.5);
              opacity: 0.6;
            }
          }

          @keyframes gradient-shift-contact {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          @keyframes contact-hero-reveal {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes contact-section-reveal {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes contact-info-reveal {
            from {
              opacity: 0;
              transform: translateX(-30px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateX(0) scale(1);
            }
          }

          @keyframes contact-form-reveal {
            from {
              opacity: 0;
              transform: translateX(30px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateX(0) scale(1);
            }
          }

          @keyframes fade-in {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes scale-in {
            from {
              transform: scale(0.8);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }

          .animate-float-orb-contact-1 {
            animation: float-orb-contact-1 30s ease-in-out infinite;
          }

          .animate-float-orb-contact-2 {
            animation: float-orb-contact-2 35s ease-in-out infinite;
          }

          .animate-particle-float-contact {
            animation: particleFloatContact 15s ease-in-out infinite;
          }

          .animate-gradient-shift-contact {
            animation: gradient-shift-contact 4s ease-in-out infinite;
          }

          .contact-hero-reveal {
            opacity: 0;
            animation: contact-hero-reveal 0.8s ease-out forwards;
          }

          .contact-section-reveal {
            opacity: 0;
            animation: contact-section-reveal 0.8s ease-out forwards;
          }

          .contact-info-reveal {
            opacity: 0;
            animation: contact-info-reveal 0.8s ease-out forwards;
          }

          .contact-info-reveal.revealed {
            opacity: 1;
          }

          .contact-form-reveal {
            opacity: 0;
            animation: contact-form-reveal 0.8s ease-out forwards;
          }

          .animate-fade-in {
            animation: fade-in 0.6s ease-out forwards;
          }

          .animate-scale-in {
            animation: scale-in 0.6s ease-out forwards;
          }
        `}</style>
      </Layout>
    </>
  );
};

export default Contact;
