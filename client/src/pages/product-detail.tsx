import { useState } from "react";
import { Link, useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProductCard } from "@/components/product-card";
import { ShoppingCart, Heart, Minus, Plus, Leaf, Package, Truck, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Product, Artisan, Category } from "@shared/schema";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:slug");
  const slug = params?.slug;
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const product = products?.find(p => p.slug === slug);

  const { data: artisan } = useQuery<Artisan>({
    queryKey: ["/api/artisans", product?.artisanId],
    enabled: !!product?.artisanId,
  });

  const { data: category } = useQuery<Category>({
    queryKey: ["/api/categories", product?.categoryId],
    enabled: !!product?.categoryId,
  });

  const relatedProducts = products?.filter(
    p => p.categoryId === product?.categoryId && p.id !== product?.id
  ).slice(0, 4) || [];

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/cart", { productId: product!.id, quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart",
        description: `${quantity} ${quantity === 1 ? 'item' : 'items'} added to your cart.`,
      });
    },
  });

  if (!product) {
    return (
      <div className="min-h-screen py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <Skeleton className="h-96 w-full mb-8" />
          <div className="grid md:grid-cols-2 gap-12">
            <Skeleton className="h-64 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const images = product.images || [];

  return (
    <div className="min-h-screen">
      <div className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <Link href="/shop">
            <Button variant="ghost" className="mb-8 rounded-full" data-testid="button-back">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Shop
            </Button>
          </Link>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                {images[selectedImage] ? (
                  <img
                    src={images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-muted-foreground">No image</span>
                  </div>
                )}
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((image, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === idx ? "border-primary" : "border-transparent"
                      }`}
                      data-testid={`button-image-${idx}`}
                    >
                      <img src={image} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              {category && (
                <Link href={`/shop?category=${category.slug}`}>
                  <Badge variant="secondary" className="mb-4 cursor-pointer hover-elevate">
                    {category.name}
                  </Badge>
                </Link>
              )}
              <h1 className="font-heading text-5xl font-semibold mb-4" data-testid="text-product-name">
                {product.name}
              </h1>
              <p className="text-2xl font-semibold mb-6" data-testid="text-product-price">
                ${parseFloat(product.price).toFixed(2)}
              </p>

              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {product.description}
              </p>

              {product.sustainabilityTags && product.sustainabilityTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.sustainabilityTags.map((tag, idx) => (
                    <Badge key={idx} variant="outline" className="capitalize">
                      <Leaf className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {product.ecoImpactScore && (
                <Card className="mb-6 bg-primary/5 border-primary/20">
                  <CardContent className="p-4 flex items-center gap-3">
                    <Leaf className="w-6 h-6 text-primary" />
                    <div>
                      <div className="font-semibold">Eco Impact Score: {product.ecoImpactScore}/100</div>
                      <div className="text-sm text-muted-foreground">
                        This product has a positive environmental impact
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {artisan && (
                <Card className="mb-6">
                  <CardContent className="p-4 flex items-center gap-4">
                    <Avatar className="h-14 w-14">
                      <AvatarImage src={artisan.portrait} alt={artisan.name} />
                      <AvatarFallback>{artisan.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm text-muted-foreground">Handcrafted by</div>
                      <div className="font-semibold">{artisan.name}</div>
                      <div className="text-sm text-muted-foreground">{artisan.specialty}</div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border rounded-full">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-l-full"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    data-testid="button-decrease-quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-semibold" data-testid="text-quantity">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-r-full"
                    onClick={() => setQuantity(quantity + 1)}
                    data-testid="button-increase-quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <Button
                  size="lg"
                  className="flex-1 rounded-full"
                  onClick={() => addToCartMutation.mutate()}
                  disabled={!product.inStock || addToCartMutation.isPending}
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {product.inStock ? "Add to Cart" : "Out of Stock"}
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  data-testid="button-add-wishlist"
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <Package className="w-5 h-5 text-primary" />
                    <div className="text-sm">
                      <div className="font-semibold">Free Shipping</div>
                      <div className="text-muted-foreground">On orders over $50</div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <Truck className="w-5 h-5 text-primary" />
                    <div className="text-sm">
                      <div className="font-semibold">Fast Delivery</div>
                      <div className="text-muted-foreground">3-5 business days</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Accordion type="single" collapsible className="w-full">
                {product.story && (
                  <AccordionItem value="story">
                    <AccordionTrigger>Story Behind</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {product.story}
                    </AccordionContent>
                  </AccordionItem>
                )}

                {product.materials && product.materials.length > 0 && (
                  <AccordionItem value="materials">
                    <AccordionTrigger>Materials & Care</AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        {product.materials.map((material, idx) => (
                          <li key={idx} className="text-muted-foreground flex items-start gap-2">
                            <span className="text-primary">•</span>
                            {material}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                )}

                {artisan && (
                  <AccordionItem value="artisan">
                    <AccordionTrigger>About the Artisan</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {artisan.bio}
                      {artisan.location && (
                        <p className="mt-2">
                          <strong>Location:</strong> {artisan.location}
                        </p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                )}

                <AccordionItem value="shipping">
                  <AccordionTrigger>Shipping & Returns</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    <p className="mb-2">Free shipping on orders over $50. Standard delivery takes 3-5 business days.</p>
                    <p>We accept returns within 30 days of purchase for a full refund.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <>
              <Separator className="my-16" />
              <div>
                <h2 className="font-heading text-4xl font-semibold mb-8">You May Also Like</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {relatedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
