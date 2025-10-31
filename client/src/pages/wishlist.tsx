import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProductCard } from "@/components/product-card";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { WishlistItem, Product } from "@shared/schema";

export default function Wishlist() {
  const { toast } = useToast();

  const { data: wishlistItems } = useQuery<WishlistItem[]>({
    queryKey: ["/api/wishlist"],
  });

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const removeFromWishlistMutation = useMutation({
    mutationFn: async (itemId: string) => {
      return await apiRequest("DELETE", `/api/wishlist/${itemId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      toast({
        title: "Removed from wishlist",
        description: "Item has been removed from your wishlist.",
      });
    },
  });

  const addToCartMutation = useMutation({
    mutationFn: async (productId: string) => {
      return await apiRequest("POST", "/api/cart", { productId, quantity: 1 });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart",
        description: "Product has been added to your cart.",
      });
    },
  });

  const wishlistProducts = wishlistItems?.map(item => 
    products?.find(p => p.id === item.productId)
  ).filter(Boolean) as Product[] || [];

  if (!wishlistItems || wishlistItems.length === 0) {
    return (
      <div className="min-h-screen py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <Heart className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="font-heading text-4xl font-semibold mb-4">Your wishlist is empty</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Save your favorite products for later
          </p>
          <Link href="/shop">
            <Button size="lg" className="rounded-full" data-testid="button-shop-now">
              Start Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="font-heading text-5xl font-semibold mb-4">My Wishlist</h1>
          <p className="text-xl text-muted-foreground">
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(id) => addToCartMutation.mutate(id)}
              onToggleWishlist={(id) => {
                const wishlistItem = wishlistItems.find(item => item.productId === id);
                if (wishlistItem) {
                  removeFromWishlistMutation.mutate(wishlistItem.id);
                }
              }}
              isInWishlist={true}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
