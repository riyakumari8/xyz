import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Leaf } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { CartItem, Product } from "@shared/schema";

export default function Cart() {
  const { toast } = useToast();

  const { data: cartItems, isLoading: cartLoading } = useQuery<CartItem[]>({
    queryKey: ["/api/cart"],
  });

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ itemId, quantity }: { itemId: string; quantity: number }) => {
      return await apiRequest("PATCH", `/api/cart/${itemId}`, { quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (itemId: string) => {
      return await apiRequest("DELETE", `/api/cart/${itemId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Removed from cart",
        description: "Item has been removed from your cart.",
      });
    },
  });

  const cartWithProducts = cartItems?.map(item => ({
    ...item,
    product: products?.find(p => p.id === item.productId),
  })).filter(item => item.product) || [];

  const subtotal = cartWithProducts.reduce((sum, item) =>
    sum + parseFloat(item.product!.price) * item.quantity, 0
  );
  const shipping = subtotal > 50 ? 0 : 10;
  const total = subtotal + shipping;

  const totalEcoImpact = cartWithProducts.reduce((sum, item) =>
    sum + (item.product!.ecoImpactScore || 0) * item.quantity, 0
  );

  if (cartLoading) {
    return (
      <div className="min-h-screen py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <Skeleton className="h-12 w-48 mb-8" />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32 w-full" />
              ))}
            </div>
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <ShoppingBag className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="font-heading text-4xl font-semibold mb-4">Your cart is empty</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Discover our sustainable products and start shopping
          </p>
          <Link href="/shop">
            <Button size="lg" className="rounded-full" data-testid="button-continue-shopping">
              Continue Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-heading text-5xl font-semibold mb-12">Shopping Cart</h1>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {cartWithProducts.map((item) => (
              <Card key={item.id} data-testid={`cart-item-${item.id}`}>
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="w-32 h-32 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      {item.product!.images?.[0] ? (
                        <img
                          src={item.product!.images[0]}
                          alt={item.product!.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-muted-foreground text-sm">No image</span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <Link href={`/product/${item.product!.slug}`}>
                        <h3 className="font-heading text-xl font-semibold mb-2 hover:text-primary transition-colors" data-testid={`text-product-name-${item.id}`}>
                          {item.product!.name}
                        </h3>
                      </Link>
                      {item.product!.sustainabilityTags && item.product!.sustainabilityTags.length > 0 && (
                        <p className="text-sm text-muted-foreground mb-3 capitalize">
                          {item.product!.sustainabilityTags.join(', ')}
                        </p>
                      )}
                      <p className="text-lg font-semibold mb-4" data-testid={`text-price-${item.id}`}>
                        ${parseFloat(item.product!.price).toFixed(2)}
                      </p>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center border rounded-full">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-l-full"
                            onClick={() => updateQuantityMutation.mutate({
                              itemId: item.id,
                              quantity: Math.max(1, item.quantity - 1)
                            })}
                            disabled={item.quantity <= 1}
                            data-testid={`button-decrease-${item.id}`}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-10 text-center text-sm font-semibold" data-testid={`text-quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-r-full"
                            onClick={() => updateQuantityMutation.mutate({
                              itemId: item.id,
                              quantity: item.quantity + 1
                            })}
                            data-testid={`button-increase-${item.id}`}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive rounded-full"
                          onClick={() => removeItemMutation.mutate(item.id)}
                          data-testid={`button-remove-${item.id}`}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-heading text-2xl font-semibold">Order Summary</h3>

                <div className="space-y-3">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span data-testid="text-subtotal">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span data-testid="text-shipping">
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {subtotal < 50 && (
                    <p className="text-sm text-muted-foreground">
                      Add ${(50 - subtotal).toFixed(2)} more for free shipping
                    </p>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span data-testid="text-total">${total.toFixed(2)}</span>
                </div>

                <Link href="/checkout">
                  <Button className="w-full rounded-full" size="lg" data-testid="button-checkout">
                    Proceed to Checkout
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <Link href="/shop">
                  <Button variant="outline" className="w-full rounded-full" data-testid="button-continue">
                    Continue Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {totalEcoImpact > 0 && (
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6 flex items-start gap-3">
                  <Leaf className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Eco Impact</h4>
                    <p className="text-sm text-muted-foreground">
                      This order has a combined eco impact score of <strong>{totalEcoImpact}</strong>. 
                      Thank you for choosing sustainable products!
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
