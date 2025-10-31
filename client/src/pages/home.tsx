import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product-card";
import { CategoryCard } from "@/components/category-card";
import { ArrowRight, Leaf, Heart, Users, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Product, Category, Artisan } from "@shared/schema";
import heroImage from "@assets/generated_images/Hero_sustainable_living_space_9a6f619e.png";

export default function Home() {
  const { toast } = useToast();

  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: artisans } = useQuery<Artisan[]>({
    queryKey: ["/api/artisans"],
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

  const featuredProducts = products?.filter(p => p.featured).slice(0, 6) || [];
  const newProducts = products?.slice(0, 8) || [];

  return (
    <div className="min-h-screen">
      <section className="relative h-[85vh] overflow-hidden">
        <img src={heroImage} alt="Sustainable living" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-6 max-w-4xl">
            <Badge variant="secondary" className="mb-6 bg-background/50 backdrop-blur-md">
              <Leaf className="w-3 h-3 mr-1" />
              Handpicked Sustainable Essentials
            </Badge>
            <h1 className="font-heading text-6xl md:text-7xl font-semibold mb-6 tracking-tight">
              Live Sustainably,
              <br />
              Create Beautifully
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto font-light">
              Discover artisan-crafted products that honor both creativity and our planet.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/shop">
                <Button size="lg" className="rounded-full px-8 text-lg h-14" data-testid="button-shop-now">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-14 bg-background/40 backdrop-blur-sm" data-testid="button-our-story">
                  Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-5xl font-semibold mb-4">Shop by Category</h2>
            <p className="text-xl text-muted-foreground font-light">
              Thoughtfully curated collections for conscious living
            </p>
          </div>

          {categoriesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-80 w-full rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories?.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  productCount={products?.filter(p => p.categoryId === category.id).length}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="font-heading text-5xl font-semibold mb-4">Featured Products</h2>
                <p className="text-xl text-muted-foreground font-light">Staff picks for sustainable living</p>
              </div>
              <Link href="/shop">
                <Button variant="outline" className="rounded-full" data-testid="link-view-all">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(id) => addToCartMutation.mutate(id)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-24 px-6 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-5xl font-semibold mb-6">
                Every Purchase Makes a Difference
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                At Sustain Studio, we partner with skilled artisans who create beautiful, sustainable products using eco-friendly materials and ethical practices. Your purchase supports their craft and helps build a more sustainable future.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <Leaf className="w-10 h-10 text-primary mb-3" />
                    <div className="text-3xl font-bold mb-1">100%</div>
                    <p className="text-sm text-muted-foreground">Eco-Friendly</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <Heart className="w-10 h-10 text-primary mb-3" />
                    <div className="text-3xl font-bold mb-1">50+</div>
                    <p className="text-sm text-muted-foreground">Artisan Partners</p>
                  </CardContent>
                </Card>
              </div>
              <Link href="/about">
                <Button size="lg" className="rounded-full mt-8" data-testid="button-learn-more">
                  Learn Our Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="aspect-square overflow-hidden">
                <img
                  src={products?.[0]?.images?.[0] || ""}
                  alt="Sustainable product"
                  className="w-full h-full object-cover"
                />
              </Card>
              <Card className="aspect-square overflow-hidden mt-8">
                <img
                  src={products?.[1]?.images?.[0] || ""}
                  alt="Sustainable product"
                  className="w-full h-full object-cover"
                />
              </Card>
              <Card className="aspect-square overflow-hidden -mt-8">
                <img
                  src={products?.[2]?.images?.[0] || ""}
                  alt="Sustainable product"
                  className="w-full h-full object-cover"
                />
              </Card>
              <Card className="aspect-square overflow-hidden">
                <img
                  src={products?.[3]?.images?.[0] || ""}
                  alt="Sustainable product"
                  className="w-full h-full object-cover"
                />
              </Card>
            </div>
          </div>
        </div>
      </section>

      {artisans && artisans.length > 0 && (
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">
                <Users className="w-3 h-3 mr-1" />
                Meet Our Makers
              </Badge>
              <h2 className="font-heading text-5xl font-semibold mb-4">The Artisans Behind Our Products</h2>
              <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
                Every product has a story, crafted by skilled hands with passion and care
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {artisans.slice(0, 3).map((artisan) => (
                <Card key={artisan.id} className="overflow-hidden">
                  <div className="aspect-square overflow-hidden">
                    {artisan.portrait ? (
                      <img
                        src={artisan.portrait}
                        alt={artisan.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20" />
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-heading text-2xl font-semibold mb-2">{artisan.name}</h3>
                    <p className="text-muted-foreground mb-4">{artisan.specialty}</p>
                    {artisan.quote && (
                      <p className="text-sm italic">"{artisan.quote}"</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/artisans">
                <Button variant="outline" className="rounded-full" data-testid="link-meet-makers">
                  Meet All Our Makers
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-5xl font-semibold mb-4">New Arrivals</h2>
            <p className="text-xl text-muted-foreground font-light">
              Fresh finds for conscious living
            </p>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="aspect-square w-full rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(id) => addToCartMutation.mutate(id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-24 px-6 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-3xl mx-auto text-center">
          <Mail className="w-16 h-16 mx-auto mb-6 text-primary-foreground" />
          <h2 className="font-heading text-5xl font-semibold mb-4 text-primary-foreground">
            Join the Sustain Circle
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 font-light">
            Get exclusive access to new products, sustainability tips, and artisan stories
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <Input
              placeholder="Enter your email"
              type="email"
              className="bg-background/90 backdrop-blur rounded-full h-14"
              data-testid="input-newsletter-hero"
            />
            <Button size="lg" variant="secondary" className="rounded-full px-8 h-14" data-testid="button-subscribe-hero">
              Subscribe
            </Button>
          </div>
          <p className="text-sm mt-4 text-primary-foreground/70">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
