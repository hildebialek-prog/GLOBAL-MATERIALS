import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/shop/ProductCard";
import { computerProducts } from "@/data/products";
import {
  Monitor,
  Sparkles,
  Laptop,
  Mouse,
  Cable,
  HardDrive,
  Grid3x3,
  Filter,
} from "lucide-react";

const subcategories = [
  { name: "All", icon: Grid3x3, count: computerProducts.length },
  {
    name: "Keyboards",
    icon: Laptop,
    count: computerProducts.filter((p) => p.subcategory === "Keyboards").length,
  },
  {
    name: "Mice",
    icon: Mouse,
    count: computerProducts.filter((p) => p.subcategory === "Mice").length,
  },
  {
    name: "Cables & Hubs",
    icon: Cable,
    count: computerProducts.filter((p) => p.subcategory === "Cables & Hubs")
      .length,
  },
  {
    name: "Drives & Storage",
    icon: HardDrive,
    count: computerProducts.filter((p) => p.subcategory === "Drives & Storage")
      .length,
  },
  {
    name: "Desk Accessories",
    icon: Monitor,
    count: computerProducts.filter((p) => p.subcategory === "Desk Accessories")
      .length,
  },
];

const ComputerShop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isVisible, setIsVisible] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState(computerProducts);
  const heroRef = useRef<HTMLElement>(null);
  const productRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredProducts(computerProducts);
    } else {
      setFilteredProducts(
        computerProducts.filter((p) => p.subcategory === selectedCategory)
      );
    }
  }, [selectedCategory]);

  useEffect(() => {
    const observers = productRefs.current.map((ref) => {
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
  }, [filteredProducts]);

  return (
    <>
      <Helmet>
        <title>Computer Accessories | Global NewMaterials</title>
        <meta
          name="description"
          content="Shop quality computer accessories including keyboards, mice, USB hubs, cables, SSDs, and desk accessories."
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
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/15 via-accent/10 to-transparent rounded-full blur-3xl animate-float-orb-shop-1" />
            <div
              className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-accent/15 via-primary/10 to-transparent rounded-full blur-3xl animate-float-orb-shop-2"
              style={{ animationDelay: "2s" }}
            />

            {/* Floating Particles */}
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-primary/10 animate-particle-float-shop"
                style={{
                  left: `${10 + i * 10}%`,
                  top: `${20 + (i % 3) * 25}%`,
                  width: `${4 + (i % 3)}px`,
                  height: `${4 + (i % 3)}px`,
                  animation: `particleFloatShop ${
                    15 + i * 2
                  }s ease-in-out infinite`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </div>

          <div className="container mx-auto relative z-10 px-4 text-center">
            <div
              className="shop-hero-reveal"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: "all 0.8s ease-out",
              }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 mb-6 backdrop-blur-sm">
                <Monitor className="h-4 w-4 text-primary animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Computer Accessories
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                Computer{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift-shop">
                  Accessories
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Keyboards, mice, cables, hubs, drives & desk accessories.
                Everything you need for your perfect workspace.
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

        {/* Category Filter Section */}
        <section className="relative py-12 bg-background border-b border-border/50">
          <div className="container mx-auto px-4">
            <div
              className="flex items-center gap-3 mb-6"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.8s ease-out",
                transitionDelay: "0.2s",
              }}
            >
              <Filter className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">
                Filter by Category
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {subcategories.map((category, index) => {
                const Icon = category.icon;
                const isActive = selectedCategory === category.name;
                return (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`group/category relative px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/25"
                        : "bg-card/50 hover:bg-card border border-border/50 hover:border-primary/30 text-foreground"
                    }`}
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? "translateY(0)"
                        : "translateY(20px)",
                      transition: `all 0.8s ease-out ${0.3 + index * 0.05}s`,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        className={`h-4 w-4 ${
                          isActive
                            ? "text-primary-foreground"
                            : "text-primary group-hover/category:scale-110 transition-transform duration-300"
                        }`}
                      />
                      <span>{category.name}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-primary-foreground/20 text-primary-foreground"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {category.count}
                      </span>
                    </div>
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 opacity-0 group-hover/category:opacity-100 -translate-x-full group-hover/category:translate-x-full transition-all duration-700 rounded-xl" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-accent/10 via-primary/5 to-transparent rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto relative z-10 px-4">
            {/* Results Count */}
            <div
              className="mb-8"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.8s ease-out",
                transitionDelay: "0.4s",
              }}
            >
              <p className="text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filteredProducts.length}
                </span>{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </p>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  ref={(el) => (productRefs.current[index] = el)}
                  className="product-card-shop-reveal"
                  style={{
                    animationDelay: `${0.5 + index * 0.1}s`,
                  }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Monitor className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  No products found
                </h3>
                <p className="text-muted-foreground">
                  Try selecting a different category
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Custom Animations */}
        <style>{`
          @keyframes float-orb-shop-1 {
            0%, 100% {
              transform: translate(0, 0) scale(1);
            }
            50% {
              transform: translate(40px, -40px) scale(1.1);
            }
          }

          @keyframes float-orb-shop-2 {
            0%, 100% {
              transform: translate(0, 0) scale(1);
            }
            50% {
              transform: translate(-40px, 40px) scale(1.15);
            }
          }

          @keyframes particleFloatShop {
            0%, 100% {
              transform: translate(0, 0) scale(1);
              opacity: 0;
            }
            50% {
              transform: translate(30px, -30px) scale(1.5);
              opacity: 0.6;
            }
          }

          @keyframes gradient-shift-shop {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          @keyframes shop-hero-reveal {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes product-card-shop-reveal {
            from {
              opacity: 0;
              transform: translateY(60px) scale(0.9) rotateX(10deg);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1) rotateX(0deg);
            }
          }

          .animate-float-orb-shop-1 {
            animation: float-orb-shop-1 30s ease-in-out infinite;
          }

          .animate-float-orb-shop-2 {
            animation: float-orb-shop-2 35s ease-in-out infinite;
          }

          .animate-particle-float-shop {
            animation: particleFloatShop 15s ease-in-out infinite;
          }

          .animate-gradient-shift-shop {
            animation: gradient-shift-shop 4s ease-in-out infinite;
          }

          .shop-hero-reveal {
            opacity: 0;
            animation: shop-hero-reveal 0.8s ease-out forwards;
          }

          .product-card-shop-reveal {
            opacity: 0;
            animation: product-card-shop-reveal 0.8s ease-out forwards;
          }

          .product-card-shop-reveal.revealed {
            opacity: 1;
          }
        `}</style>
      </Layout>
    </>
  );
};

export default ComputerShop;
