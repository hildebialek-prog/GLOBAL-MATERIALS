import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingBag,
  ChevronDown,
  Laptop,
  Headphones,
  Utensils,
  Shield,
  CheckCircle2,
  Lock,
  Award,
  Star,
  Phone,
  Mail,
  Globe2,
} from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [trustDropdownOpen, setTrustDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<
    Array<{ x: number; y: number; id: number }>
  >([]);
  const [rippleId, setRippleId] = useState(0);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const shopDropdownRef = useRef<HTMLDivElement>(null);
  const shopTriggerRef = useRef<HTMLDivElement>(null);
  const trustDropdownRef = useRef<HTMLDivElement>(null);
  const trustTriggerRef = useRef<HTMLDivElement>(null);
  const navItemsRef = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>(
    []
  );

  const shopCategories = [
    { name: "Computer Accessories", path: "/shop/computer", icon: Laptop },
    { name: "Phone Accessories", path: "/shop/phone", icon: Headphones },
    { name: "Home Goods", path: "/shop/home", icon: Utensils },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle mouse position for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (headerRef.current) {
        const rect = headerRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const header = headerRef.current;
    if (header) {
      header.addEventListener("mousemove", handleMouseMove);
      return () => header.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        shopDropdownRef.current &&
        shopTriggerRef.current &&
        !shopDropdownRef.current.contains(event.target as Node) &&
        !shopTriggerRef.current.contains(event.target as Node)
      ) {
        setShopDropdownOpen(false);
      }
      if (
        trustDropdownRef.current &&
        trustTriggerRef.current &&
        !trustDropdownRef.current.contains(event.target as Node) &&
        !trustTriggerRef.current.contains(event.target as Node)
      ) {
        setTrustDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Ripple effect handler
  const handleRipple = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { x, y, id: rippleId };
    setRipples((prev) => [...prev, newRipple]);
    setRippleId((prev) => prev + 1);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  // Magnetic effect for navigation items
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>, index: number) => {
    const item = navItemsRef.current[index];
    if (!item) return;
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const moveX = x * 0.1;
    const moveY = y * 0.1;
    item.style.transform = `translate(${moveX}px, ${moveY}px)`;
  };

  const handleMouseLeave = (index: number) => {
    const item = navItemsRef.current[index];
    if (item) {
      item.style.transform = "translate(0, 0)";
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-[100] w-full border-b transition-all duration-700 ${
        isScrolled
          ? "bg-background/98 backdrop-blur-2xl border-border/80 shadow-2xl shadow-black/10"
          : "bg-background/85 backdrop-blur-xl border-border/60"
      }`}
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div
          className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10"
          style={{
            backgroundPosition: `${mousePosition.x * 0.01}% ${
              mousePosition.y * 0.01
            }%`,
            transition: "background-position 0.3s ease-out",
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse"
          style={{
            animation: "float 8s ease-in-out infinite",
            animationDelay: "0s",
          }}
        />
        <div
          className="absolute top-0 right-1/4 w-24 h-24 bg-accent/10 rounded-full blur-2xl animate-pulse"
          style={{
            animation: "float 6s ease-in-out infinite",
            animationDelay: "2s",
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex items-center justify-between h-16 md:h-20 px-4">
          {/* Animated Logo with Enhanced Effects */}
          <Link
            to="/"
            className="flex items-center gap-3 group/logo relative"
            style={{
              animation:
                "logoBounce 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.2s both",
            }}
            onClick={handleRipple}
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary rounded-xl blur-xl opacity-0 group-hover/logo:opacity-60 group-hover/logo:scale-150 transition-all duration-500 animate-pulse-slow" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary rounded-xl blur-md opacity-50 group-hover/logo:opacity-75 transition-opacity duration-300" />

              {/* Logo Container with 3D Effect */}
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-primary via-primary/90 to-accent flex items-center justify-center shadow-lg group-hover/logo:scale-110 group-hover/logo:rotate-12 group-hover/logo:shadow-2xl group-hover/logo:shadow-primary/50 transition-all duration-500 perspective-1000">
                <span className="text-primary-foreground font-bold text-lg md:text-xl relative z-10 group-hover/logo:scale-110 transition-transform duration-300">
                  G
                </span>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/30 to-transparent opacity-0 group-hover/logo:opacity-100 transition-opacity duration-300" />
                {/* Shimmer Effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/logo:opacity-100 group-hover/logo:animate-shimmer-sweep" />
              </div>

              {/* Animated Badge */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-ping opacity-75" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse" />

              {/* Ripple Effects */}
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className="absolute rounded-full bg-primary/30 pointer-events-none animate-ripple"
                  style={{
                    left: ripple.x - 10,
                    top: ripple.y - 10,
                    width: 20,
                    height: 20,
                  }}
                />
              ))}
            </div>

            {/* Text with Reveal Animation */}
            <span className="hidden sm:block font-bold text-lg md:text-xl text-foreground group-hover/logo:text-primary transition-colors duration-300 relative overflow-hidden">
              <span className="block relative">
                <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent bg-[length:200%_100%] group-hover/logo:animate-gradient-shift">
                  Global NewMaterials
                </span>
                {/* Text Shimmer */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/logo:translate-x-full group-hover/logo:transition-transform group-hover/logo:duration-1000" />
              </span>
            </span>
          </Link>

          {/* Desktop Navigation with Advanced Animations */}
          <nav className="hidden lg:flex items-center gap-1 relative">
            <Link
              ref={(el) => (navItemsRef.current[0] = el)}
              to="/"
              className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 group/nav overflow-hidden ${
                isActive("/")
                  ? "text-primary"
                  : "text-foreground/80 hover:text-primary"
              }`}
              style={{
                animation: "navSlideInLeft 0.6s ease-out 0.3s both",
              }}
              onMouseMove={(e) => handleMouseMove(e, 0)}
              onMouseLeave={() => handleMouseLeave(0)}
              onClick={handleRipple}
            >
              <span className="relative z-10 inline-block group-hover/nav:scale-110 transition-transform duration-300">
                Home
              </span>
              {isActive("/") && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-slide-in" />
              )}
              <span className="absolute inset-0 bg-primary/5 rounded-lg opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300" />
              {/* Glow Effect */}
              <span className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover/nav:opacity-100 blur-xl group-hover/nav:scale-150 transition-all duration-500" />
              {/* Ripple Effects */}
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className="absolute rounded-full bg-primary/20 pointer-events-none animate-ripple"
                  style={{
                    left: ripple.x - 10,
                    top: ripple.y - 10,
                    width: 20,
                    height: 20,
                  }}
                />
              ))}
            </Link>

            {/* Shop Dropdown with Enhanced Animations */}
            <div
              ref={shopTriggerRef}
              className="relative group/shop"
              onMouseEnter={() => setShopDropdownOpen(true)}
              onMouseLeave={() => setShopDropdownOpen(false)}
            >
              <button
                ref={(el) => (navItemsRef.current[1] = el)}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative overflow-hidden ${
                  shopDropdownOpen
                    ? "text-primary"
                    : "text-foreground/80 hover:text-primary"
                }`}
                style={{
                  animation: "navSlideInLeft 0.6s ease-out 0.35s both",
                }}
                onMouseMove={(e) => handleMouseMove(e, 1)}
                onMouseLeave={() => handleMouseLeave(1)}
                onClick={handleRipple}
              >
                <span className="relative z-10 inline-block group-hover/shop:scale-110 transition-transform duration-300">
                  Shop
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-all duration-500 relative z-10 ${
                    shopDropdownOpen
                      ? "rotate-180 scale-110 text-primary"
                      : "group-hover/shop:rotate-12"
                  }`}
                  style={{
                    filter: shopDropdownOpen
                      ? "drop-shadow(0 0 4px hsl(var(--primary) / 0.5))"
                      : "none",
                  }}
                />
                <span className="absolute inset-0 bg-primary/5 rounded-lg opacity-0 group-hover/shop:opacity-100 transition-opacity duration-300" />
                {/* Glow Effect */}
                <span className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover/shop:opacity-100 blur-xl group-hover/shop:scale-150 transition-all duration-500" />
                {/* Ripple Effects */}
                {ripples.map((ripple) => (
                  <span
                    key={ripple.id}
                    className="absolute rounded-full bg-primary/20 pointer-events-none animate-ripple"
                    style={{
                      left: ripple.x - 10,
                      top: ripple.y - 10,
                      width: 20,
                      height: 20,
                    }}
                  />
                ))}
              </button>

              {/* Enhanced Dropdown Menu with Advanced Animations */}
              <div
                ref={shopDropdownRef}
                className={`absolute left-0 top-full mt-2 w-64 rounded-2xl border border-border/50 bg-background/95 backdrop-blur-2xl shadow-2xl shadow-primary/10 transition-all duration-500 overflow-hidden ${
                  shopDropdownOpen
                    ? "visible opacity-100 translate-y-0 scale-100 rotate-0"
                    : "invisible opacity-0 -translate-y-4 scale-95 -rotate-2"
                }`}
                style={{
                  willChange: "transform, opacity",
                  transformOrigin: "top left",
                }}
              >
                {/* Animated Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/3 to-primary/5 opacity-0 group-hover/shop:opacity-100 transition-opacity duration-500" />

                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/shop:translate-x-full transition-transform duration-1000" />
                {/* Dropdown Header */}
                <div className="px-4 py-3 border-b border-border/50 bg-gradient-to-r from-primary/5 to-accent/5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Categories
                  </p>
                </div>

                {/* Dropdown Items */}
                <div className="p-2">
                  {shopCategories.map((category, index) => {
                    const Icon = category.icon;
                    return (
                      <Link
                        key={category.path}
                        to={category.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group/item ${
                          isActive(category.path)
                            ? "bg-primary/10 text-primary"
                            : "hover:bg-primary/5 text-foreground/80 hover:text-primary"
                        }`}
                        style={{
                          animation: `fadeIn 0.3s ease-out ${
                            index * 0.05
                          }s both`,
                        }}
                      >
                        <div
                          className={`p-2 rounded-lg transition-all duration-300 relative overflow-hidden ${
                            isActive(category.path)
                              ? "bg-primary/20 text-primary"
                              : "bg-secondary/50 text-muted-foreground group-hover/item:bg-primary/10 group-hover/item:text-primary"
                          }`}
                        >
                          <Icon className="h-4 w-4 relative z-10 group-hover/item:rotate-12 group-hover/item:scale-110 transition-all duration-300" />
                          {/* Icon Glow */}
                          <div className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover/item:opacity-100 blur-md scale-150 transition-all duration-300" />
                        </div>
                        <span className="font-medium text-sm flex-1">
                          {category.name}
                        </span>
                        <div
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                            isActive(category.path)
                              ? "bg-primary scale-150"
                              : "bg-transparent group-hover/item:bg-primary/50"
                          }`}
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <Link
              ref={(el) => (navItemsRef.current[2] = el)}
              to="/about"
              className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 group/nav overflow-hidden ${
                isActive("/about")
                  ? "text-primary"
                  : "text-foreground/80 hover:text-primary"
              }`}
              style={{
                animation: "navSlideInLeft 0.6s ease-out 0.4s both",
              }}
              onMouseMove={(e) => handleMouseMove(e, 2)}
              onMouseLeave={() => handleMouseLeave(2)}
              onClick={handleRipple}
            >
              <span className="relative z-10 inline-block group-hover/nav:scale-110 transition-transform duration-300">
                About
              </span>
              {isActive("/about") && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-slide-in" />
              )}
              <span className="absolute inset-0 bg-primary/5 rounded-lg opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300" />
              <span className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover/nav:opacity-100 blur-xl group-hover/nav:scale-150 transition-all duration-500" />
            </Link>

            {/* Trust & Quality Dropdown */}
            <div
              ref={trustTriggerRef}
              className="relative group/trust"
              onMouseEnter={() => setTrustDropdownOpen(true)}
              onMouseLeave={() => setTrustDropdownOpen(false)}
            >
              <button
                ref={(el) => (navItemsRef.current[3] = el)}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative overflow-hidden ${
                  trustDropdownOpen
                    ? "text-primary"
                    : "text-foreground/80 hover:text-primary"
                }`}
                style={{
                  animation: "navSlideInLeft 0.6s ease-out 0.45s both",
                }}
                onMouseMove={(e) => handleMouseMove(e, 3)}
                onMouseLeave={() => handleMouseLeave(3)}
                onClick={handleRipple}
              >
                <Shield className="h-4 w-4 relative z-10" />
                <span className="relative z-10 inline-block group-hover/trust:scale-110 transition-transform duration-300">
                  Trust & Quality
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-all duration-500 relative z-10 ${
                    trustDropdownOpen
                      ? "rotate-180 scale-110 text-primary"
                      : "group-hover/trust:rotate-12"
                  }`}
                />
                <span className="absolute inset-0 bg-primary/5 rounded-lg opacity-0 group-hover/trust:opacity-100 transition-opacity duration-300" />
                <span className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover/trust:opacity-100 blur-xl group-hover/trust:scale-150 transition-all duration-500" />
              </button>

              {/* Trust Dropdown Menu */}
              <div
                ref={trustDropdownRef}
                className={`absolute right-0 top-full mt-2 w-80 rounded-2xl border border-border/50 bg-background/95 backdrop-blur-2xl shadow-2xl shadow-primary/10 transition-all duration-500 overflow-hidden ${
                  trustDropdownOpen
                    ? "visible opacity-100 translate-y-0 scale-100 rotate-0"
                    : "invisible opacity-0 -translate-y-4 scale-95 -rotate-2"
                }`}
                style={{
                  willChange: "transform, opacity",
                  transformOrigin: "top right",
                }}
              >
                {/* Trust Badges Section */}
                <div className="p-4 border-b border-border/50 bg-gradient-to-r from-primary/5 to-accent/5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                    Trust Indicators
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                      <div className="p-1.5 rounded-lg bg-primary/20">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-xs font-medium">Verified</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                      <div className="p-1.5 rounded-lg bg-accent/20">
                        <Lock className="h-4 w-4 text-accent" />
                      </div>
                      <span className="text-xs font-medium">Secure</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                      <div className="p-1.5 rounded-lg bg-primary/20">
                        <Award className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-xs font-medium">Quality</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                      <div className="p-1.5 rounded-lg bg-accent/20">
                        <Globe2 className="h-4 w-4 text-accent" />
                      </div>
                      <span className="text-xs font-medium">Global</span>
                    </div>
                  </div>
                </div>

                {/* Company Info */}
                <div className="p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-foreground mb-1">
                        Hong Kong Registered
                      </p>
                      <p className="text-[10px] text-muted-foreground leading-relaxed">
                        Certificate: 77617165-000-01-25-5
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Star className="h-5 w-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-foreground mb-1">
                        Quality Assured
                      </p>
                      <p className="text-[10px] text-muted-foreground leading-relaxed">
                        Premium materials & verified suppliers
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Contact */}
                <div className="p-4 border-t border-border/50 bg-secondary/30 space-y-2">
                  <p className="text-xs font-semibold text-foreground mb-2">
                    Quick Contact
                  </p>
                  <a
                    href="mailto:contact@global-newmaterials.com"
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors group/contact"
                  >
                    <Mail className="h-3.5 w-3.5 group-hover/contact:scale-110 transition-transform" />
                    <span>contact@global-newmaterials.com</span>
                  </a>
                  <a
                    href="tel:+85200000000"
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors group/contact"
                  >
                    <Phone className="h-3.5 w-3.5 group-hover/contact:scale-110 transition-transform" />
                    <span>+852 0000 0000</span>
                  </a>
                </div>
              </div>
            </div>

            <Link
              ref={(el) => (navItemsRef.current[4] = el)}
              to="/contact"
              className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 group/nav overflow-hidden ${
                isActive("/contact")
                  ? "text-primary"
                  : "text-foreground/80 hover:text-primary"
              }`}
              style={{
                animation: "navSlideInLeft 0.6s ease-out 0.5s both",
              }}
              onMouseMove={(e) => handleMouseMove(e, 4)}
              onMouseLeave={() => handleMouseLeave(4)}
              onClick={handleRipple}
            >
              <span className="relative z-10 inline-block group-hover/nav:scale-110 transition-transform duration-300">
                Contact
              </span>
              {isActive("/contact") && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-slide-in" />
              )}
              <span className="absolute inset-0 bg-primary/5 rounded-lg opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300" />
              <span className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover/nav:opacity-100 blur-xl group-hover/nav:scale-150 transition-all duration-500" />
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Shopping Cart */}
            {/* <button
              className="relative p-2.5 rounded-xl bg-secondary/50 hover:bg-primary/10 text-foreground hover:text-primary transition-all duration-300 group/cart"
              aria-label="Shopping cart"
            >
              <ShoppingBag className="h-5 w-5 transition-transform duration-300 group-hover/cart:scale-110" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-primary to-accent text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center shadow-lg animate-pulse">
                0
              </span>
              <div className="absolute inset-0 rounded-xl bg-primary/10 opacity-0 group-hover/cart:opacity-100 transition-opacity duration-300" />
            </button> */}

            {/* Mobile Menu Button with Enhanced Animations */}
            <button
              className="lg:hidden p-2.5 rounded-xl bg-secondary/50 hover:bg-primary/10 text-foreground hover:text-primary transition-all duration-300 relative group/menu overflow-hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="relative z-10">
                {mobileMenuOpen ? (
                  <X className="h-5 w-5 transition-all duration-500 rotate-90 scale-110 group-hover/menu:rotate-180" />
                ) : (
                  <Menu className="h-5 w-5 transition-all duration-300 group-hover/menu:rotate-90 group-hover/menu:scale-110" />
                )}
              </div>
              {/* Ripple Effect */}
              <div className="absolute inset-0 bg-primary/20 rounded-xl opacity-0 group-hover/menu:opacity-100 scale-0 group-hover/menu:scale-150 transition-all duration-500" />
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Menu with Slide Animation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            mobileMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {/* Backdrop */}
          {mobileMenuOpen && (
            <div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[-1] animate-fadeIn"
              onClick={() => setMobileMenuOpen(false)}
            />
          )}
          <div
            className={`border-t border-border/50 bg-background/95 backdrop-blur-xl px-4 py-6 space-y-2 transition-all duration-500 ${
              mobileMenuOpen
                ? "translate-x-0 opacity-100"
                : "translate-x-full opacity-0"
            }`}
          >
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive("/")
                  ? "bg-primary/10 text-primary font-semibold"
                  : "hover:bg-primary/5 text-foreground/80"
              }`}
            >
              <span>Home</span>
            </Link>

            <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Shop
            </div>

            {shopCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.path}
                  to={category.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive(category.path)
                      ? "bg-primary/10 text-primary font-semibold"
                      : "hover:bg-primary/5 text-foreground/80"
                  }`}
                  style={{
                    animation: `fadeIn 0.3s ease-out ${index * 0.05}s both`,
                  }}
                >
                  <div
                    className={`p-2 rounded-lg ${
                      isActive(category.path)
                        ? "bg-primary/20 text-primary"
                        : "bg-secondary/50 text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span>{category.name}</span>
                </Link>
              );
            })}

            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive("/about")
                  ? "bg-primary/10 text-primary font-semibold"
                  : "hover:bg-primary/5 text-foreground/80"
              }`}
            >
              <span>About</span>
            </Link>

            {/* Mobile Trust Section */}
            <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Trust & Quality
            </div>
            <div className="px-4 py-2 space-y-2">
              <div className="flex items-center gap-2 p-2 rounded-lg bg-primary/5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span className="text-xs">Verified Business</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-accent/5">
                <Lock className="h-4 w-4 text-accent" />
                <span className="text-xs">Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-primary/5">
                <Award className="h-4 w-4 text-primary" />
                <span className="text-xs">Quality Assured</span>
              </div>
            </div>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive("/contact")
                  ? "bg-primary/10 text-primary font-semibold"
                  : "hover:bg-primary/5 text-foreground/80"
              }`}
            >
              <span>Contact</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Glow Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          33% {
            transform: translateY(-8px) translateX(4px);
          }
          66% {
            transform: translateY(4px) translateX(-4px);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in {
          from {
            width: 0;
          }
          to {
            width: 100%;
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

        @keyframes logoBounce {
          0% {
            opacity: 0;
            transform: translateY(-30px) scale(0.5) rotate(-10deg);
          }
          60% {
            transform: translateY(5px) scale(1.1) rotate(2deg);
          }
          80% {
            transform: translateY(-2px) scale(0.95) rotate(-1deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1) rotate(0deg);
          }
        }

        @keyframes navSlideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes ripple {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          100% {
            transform: scale(4);
            opacity: 0;
          }
        }

        @keyframes shimmer-sweep {
          0% {
            transform: translateX(-100%) skewX(-15deg);
          }
          100% {
            transform: translateX(200%) skewX(-15deg);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }

        .animate-slide-in {
          animation: slide-in 0.3s ease-out forwards;
        }

        .animate-gradient-shift {
          animation: gradient-shift 3s ease-in-out infinite;
        }

        .animate-ripple {
          animation: ripple 0.6s ease-out forwards;
        }

        .animate-shimmer-sweep {
          animation: shimmer-sweep 1.5s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </header>
  );
};

export default Header;
