import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
  onToggleWishlist?: (productId: string) => void;
  isInWishlist?: boolean;
}

export function ProductCard({ product, onAddToCart, onToggleWishlist, isInWishlist }: ProductCardProps) {
  const primaryImage = product.images?.[0] || "";

  return (
    <Card className="group overflow-hidden hover-elevate active-elevate-2 transition-all" data-testid={`card-product-${product.id}`}>
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          {primaryImage ? (
            <img
              src={primaryImage}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-muted-foreground">No image</span>
            </div>
          )}
          
          {!product.inStock && (
            <Badge variant="secondary" className="absolute top-3 left-3 bg-background/90 backdrop-blur">
              Out of Stock
            </Badge>
          )}

          {product.featured && (
            <Badge className="absolute top-3 left-3 bg-primary/90 backdrop-blur">
              Featured
            </Badge>
          )}

          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="secondary"
              size="icon"
              className="h-9 w-9 rounded-full bg-background/90 backdrop-blur"
              onClick={(e) => {
                e.preventDefault();
                onToggleWishlist?.(product.id);
              }}
              data-testid={`button-wishlist-${product.id}`}
            >
              <Heart className={`h-4 w-4 ${isInWishlist ? "fill-current text-primary" : ""}`} />
            </Button>
          </div>
        </div>
      </Link>

      <CardContent className="p-6">
        <Link href={`/product/${product.slug}`}>
          <div className="mb-3">
            <h3 className="font-heading font-semibold text-lg mb-1 line-clamp-1" data-testid={`text-name-${product.id}`}>
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
          </div>

          {product.sustainabilityTags && product.sustainabilityTags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {product.sustainabilityTags.slice(0, 2).map((tag, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-xl font-semibold" data-testid={`text-price-${product.id}`}>
              ${parseFloat(product.price).toFixed(2)}
            </span>
          </div>
        </Link>

        {product.inStock && onAddToCart && (
          <Button
            className="w-full mt-4 rounded-full"
            onClick={() => onAddToCart(product.id)}
            data-testid={`button-add-cart-${product.id}`}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
