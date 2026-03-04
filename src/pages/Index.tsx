import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import TrustSection from "@/components/home/TrustSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import ProcessSection from "@/components/home/ProcessSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import { allProducts } from "@/data/products";
import {
  Star,
  Sparkles,
  ArrowRight,
  Eye,
  Zap,
  Award,
  LayoutGrid,
} from "lucide-react";

const Index = () => {
  const featuredProducts = allProducts.slice(0, 6);
  const [mousePosition, setMousePosition] = useState<
    { x: number; y: number }[]
  >([]);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setIsVisible(true);
    setMousePosition(Array(featuredProducts.length).fill({ x: 0, y: 0 }));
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
        { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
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
    <>
      <Helmet>
        <title>Global NewMaterials | Computer, Phone & Home Accessories</title>
        <meta
          name="description"
          content="Quality computer accessories, phone accessories, and home goods from HONG KONG GLOBAL NEW MATERIALS TECHNOLOGY CO LIMITED. Trusted Hong Kong registered company."
        />
      </Helmet>

      <Layout>
        <Hero />
        <CategoryShowcase />

        {/* Featured Products - Completely Redesigned */}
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
            {/* Enhanced Section Header */}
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
                <Award className="h-4 w-4 text-primary animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Featured Collection
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
                Featured{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift">
                  Products
                </span>
              </h2>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover our most popular items across all categories, carefully
                curated for quality and style.
              </p>

              {/* Decorative Elements */}
              <div className="flex items-center justify-center gap-2 mt-6">
                <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary rounded-full" />
                <Star className="h-4 w-4 text-primary animate-pulse" />
                <div className="h-1 w-12 bg-gradient-to-r from-primary to-transparent rounded-full" />
              </div>
            </div>

            {/* Enhanced Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredProducts.map((product, index) => {
                const mousePos = mousePosition[index] || { x: 0, y: 0 };
                const isEven = index % 2 === 0;

                return (
                  <div
                    key={product.id}
                    ref={(el) => (cardRefs.current[index] = el)}
                    className="relative group/product product-card-reveal"
                    style={{
                      animationDelay: `${index * 0.1}s`,
                    }}
                    onMouseMove={(e) => handleMouseMove(e, index)}
                    onMouseLeave={() => handleMouseLeave(index)}
                  >
                    <Link
                      to={`/product/${product.id}`}
                      className="relative block h-full overflow-hidden rounded-3xl border border-border/50 bg-card/90 backdrop-blur-xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2"
                      style={{
                        transform: `perspective(1000px) rotateX(${
                          -mousePos.y * 0.03
                        }deg) rotateY(${mousePos.x * 0.03}deg) translateZ(0)`,
                        transition:
                          "transform 0.1s ease-out, box-shadow 0.3s ease-out",
                      }}
                    >
                      {/* Animated Background Gradient */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${
                          isEven
                            ? "from-primary/10 via-accent/5 to-primary/10"
                            : "from-accent/10 via-primary/5 to-accent/10"
                        } opacity-50 group-hover/product:opacity-100 transition-opacity duration-500`}
                      />

                      {/* Shimmer Effect */}
                      <div className="absolute inset-0 -translate-x-full group-hover/product:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover/product:opacity-100" />

                      {/* Floating Particles */}
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <div
                            key={i}
                            className={`absolute rounded-full ${
                              isEven ? "bg-primary/15" : "bg-accent/15"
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

                      {/* Product Image */}
                      <div className="relative aspect-square overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-all duration-700 group-hover/product:scale-110"
                          loading="lazy"
                        />
                        {/* Image Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover/product:opacity-100 transition-opacity duration-500" />

                        {/* View Badge */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover/product:opacity-100 transition-all duration-500 transform translate-y-2 group-hover/product:translate-y-0">
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/95 backdrop-blur-xl border border-border/50 shadow-lg">
                            <Eye className="h-3.5 w-3.5 text-primary" />
                            <span className="text-xs font-semibold text-foreground">
                              View
                            </span>
                          </div>
                        </div>

                        {/* Category Badge */}
                        <div className="absolute top-4 left-4">
                          <div
                            className={`px-3 py-1.5 rounded-full backdrop-blur-xl border shadow-lg ${
                              isEven
                                ? "bg-primary/20 border-primary/30"
                                : "bg-accent/20 border-accent/30"
                            }`}
                          >
                            <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                              {product.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Product Content */}
                      <div className="relative z-10 p-6">
                        {/* Subcategory */}
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 group-hover/product:text-primary/70 transition-colors duration-300">
                          {product.subcategory}
                        </p>

                        {/* Product Name */}
                        <h3 className="text-xl font-bold text-foreground mb-3 group-hover/product:text-primary transition-colors duration-300 line-clamp-2">
                          {product.name}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2 group-hover/product:text-foreground/80 transition-colors duration-300">
                          {product.shortDescription}
                        </p>

                        {/* Action Button */}
                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-accent fill-accent" />
                            <Star className="h-4 w-4 text-accent fill-accent" />
                            <Star className="h-4 w-4 text-accent fill-accent" />
                            <Star className="h-4 w-4 text-accent fill-accent" />
                            <Star className="h-4 w-4 text-accent fill-accent" />
                            <span className="text-xs font-medium text-muted-foreground ml-2">
                              5.0
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm font-semibold opacity-0 group-hover/product:opacity-100 transform translate-x-2 group-hover/product:translate-x-0 transition-all duration-500">
                            <span className="text-primary">Explore</span>
                            <ArrowRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover/product:translate-x-1" />
                          </div>
                        </div>
                      </div>

                      {/* Bottom Accent Line */}
                      <div
                        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
                          isEven
                            ? "from-primary via-accent to-primary"
                            : "from-accent via-primary to-accent"
                        } opacity-0 group-hover/product:opacity-100 transition-opacity duration-500`}
                      />

                      {/* Corner Decoration */}
                      <div className="absolute top-4 right-4 w-16 h-16 opacity-0 group-hover/product:opacity-100 transition-opacity duration-500 pointer-events-none">
                        <div
                          className={`absolute inset-0 border-t-2 border-r-2 rounded-tr-3xl ${
                            isEven ? "border-primary/30" : "border-accent/30"
                          }`}
                        />
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* View All Button */}
            <div
              className="text-center mt-12 animate-fade-in-up"
              style={{
                animationDelay: "0.8s",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.8s ease-out",
              }}
            >
              <Link
                to="/shop/computer"
                className="group/btn relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <LayoutGrid className="h-5 w-5 transition-all duration-300 group-hover/btn:scale-125 group-hover/btn:rotate-90" />
                <span>View All Products</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 opacity-0 group-hover/btn:opacity-100 -translate-x-full group-hover/btn:translate-x-full transition-all duration-700 rounded-xl" />
              </Link>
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

            @keyframes product-card-reveal {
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

            .product-card-reveal {
              opacity: 0;
              animation: product-card-reveal 0.8s ease-out forwards;
            }

            .product-card-reveal.revealed {
              opacity: 1;
            }

            .animate-particle-float {
              animation: particleFloat 10s ease-in-out infinite;
            }
          `}</style>
        </section>

        <StatsSection />
        <TestimonialsSection />
        <WhyChooseUsSection />
        <ProcessSection />
        <TrustSection />
        <NewsletterSection />
      </Layout>
    </>
  );
};

export default Index;
