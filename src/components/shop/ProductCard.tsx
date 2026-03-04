import { Link } from "react-router-dom";
import { Star, ArrowRight, Eye } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative block h-full overflow-hidden rounded-2xl border border-border/50 bg-card/90 backdrop-blur-xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-secondary overflow-hidden">
        {/* Main Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
        />

        {/* Hover Image */}
        <img
          src={product.hoverImage}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <div className="px-3 py-1.5 rounded-full bg-green-500/90 backdrop-blur-sm border border-green-400/50 shadow-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                New
              </span>
            </div>
          )}
          {product.onSale && (
            <div className="px-3 py-1.5 rounded-full bg-red-500/90 backdrop-blur-sm border border-red-400/50 shadow-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Sale
              </span>
            </div>
          )}
        </div>

        {/* View Badge */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/95 backdrop-blur-xl border border-border/50 shadow-lg">
            <Eye className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-semibold text-foreground">View</span>
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute bottom-4 left-4">
          <div className="px-3 py-1.5 rounded-full backdrop-blur-xl border border-primary/30 bg-primary/20 shadow-lg">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground">
              {product.subcategory}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-5">
        {/* Category */}
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 group-hover:text-primary/70 transition-colors duration-300">
          {product.category}
        </p>

        {/* Product Name */}
        <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2 group-hover:text-foreground/80 transition-colors duration-300">
          {product.shortDescription}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.floor(product.rating)
                  ? "text-accent fill-accent"
                  : "text-muted-foreground/30"
              }`}
            />
          ))}
          <span className="text-xs font-medium text-muted-foreground ml-2">
            {product.rating.toFixed(1)}
          </span>
        </div>

        {/* Action */}
        <div className="flex items-center justify-end pt-4 border-t border-border/50">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-500">
            <span>View Details</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </Link>
  );
};

export default ProductCard;
