import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Leaf, Heart, Users, Package, ArrowRight } from "lucide-react";
import type { Artisan } from "@shared/schema";

export default function About() {
  const { data: artisans } = useQuery<Artisan[]>({
    queryKey: ["/api/artisans"],
  });

  return (
    <div className="min-h-screen">
      <section className="py-24 px-6 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-6xl md:text-7xl font-semibold mb-6">
            Our Story
          </h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Sustain Studio was born from a simple belief: beautiful things shouldn't cost the Earth. 
            We connect conscious consumers with skilled artisans who create sustainable, handcrafted products 
            that honor both creativity and our planet.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="font-heading text-5xl font-semibold mb-6">Why We Started</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  In a world of mass production and disposable goods, we saw a need for change. 
                  We wanted to create a marketplace that celebrates craftsmanship, sustainability, 
                  and the human touch behind every product.
                </p>
                <p>
                  Every item in our collection is carefully curated from artisans who share our 
                  values: quality over quantity, sustainability over profit, and creativity over conformity.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="aspect-square bg-gradient-to-br from-primary/20 to-transparent" />
              <Card className="aspect-square bg-gradient-to-br from-secondary/20 to-transparent mt-8" />
              <Card className="aspect-square bg-gradient-to-br from-accent/20 to-transparent -mt-8" />
              <Card className="aspect-square bg-gradient-to-br from-muted to-transparent" />
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-24">
            <Card>
              <CardContent className="p-8 text-center">
                <Leaf className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl font-bold mb-2">100%</div>
                <p className="text-muted-foreground">Eco-Friendly Products</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl font-bold mb-2">50+</div>
                <p className="text-muted-foreground">Artisan Partners</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8 text-center">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl font-bold mb-2">10K+</div>
                <p className="text-muted-foreground">Happy Customers</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8 text-center">
                <Package className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl font-bold mb-2">500+</div>
                <p className="text-muted-foreground">Unique Products</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-5xl font-semibold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-8">
                <Leaf className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-heading text-2xl font-semibold mb-3">Sustainability First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every product we feature must meet strict environmental standards. 
                  We prioritize eco-friendly materials, ethical production, and minimal waste.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <Heart className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-heading text-2xl font-semibold mb-3">Fair & Ethical</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We ensure fair wages and safe working conditions for all artisans in our network. 
                  Their wellbeing is as important as the products they create.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <Users className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-heading text-2xl font-semibold mb-3">Community Driven</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We're building a community of conscious consumers and skilled makers. 
                  Together, we're creating a more sustainable future.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {artisans && artisans.length > 0 && (
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-heading text-5xl font-semibold mb-4">Meet Some of Our Artisans</h2>
              <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
                The talented makers behind our products
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {artisans.slice(0, 6).map((artisan) => (
                <Card key={artisan.id} className="overflow-hidden">
                  <div className="aspect-square overflow-hidden">
                    {artisan.portrait ? (
                      <img
                        src={artisan.portrait}
                        alt={artisan.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                        <Avatar className="h-32 w-32">
                          <AvatarFallback className="text-4xl">{artisan.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-heading text-2xl font-semibold mb-2">{artisan.name}</h3>
                    <p className="text-primary font-medium mb-3">{artisan.specialty}</p>
                    {artisan.location && (
                      <p className="text-sm text-muted-foreground mb-3">{artisan.location}</p>
                    )}
                    {artisan.quote && (
                      <p className="text-sm italic text-muted-foreground">"{artisan.quote}"</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/artisans">
                <Button size="lg" className="rounded-full" data-testid="link-all-artisans">
                  Meet All Our Makers
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="py-24 px-6 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-5xl font-semibold mb-6 text-primary-foreground">
            Join Our Mission
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 font-light">
            Every purchase you make supports sustainable practices and artisan communities. 
            Together, we can create a more beautiful, sustainable world.
          </p>
          <Link href="/shop">
            <Button size="lg" variant="secondary" className="rounded-full px-8" data-testid="button-start-shopping">
              Start Shopping
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
