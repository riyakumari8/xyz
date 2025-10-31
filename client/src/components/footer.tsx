import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-heading text-xl font-semibold mb-4">Sustain Studio</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Curated sustainable essentials for conscious living and creative expression.
            </p>
            <div className="flex gap-3">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop?category=eco-living" className="text-muted-foreground hover:text-primary transition-colors">Eco Living</Link></li>
              <li><Link href="/shop?category=art-craft" className="text-muted-foreground hover:text-primary transition-colors">Art & Craft</Link></li>
              <li><Link href="/shop?category=home-decor" className="text-muted-foreground hover:text-primary transition-colors">Home Décor</Link></li>
              <li><Link href="/shop?category=study-productivity" className="text-muted-foreground hover:text-primary transition-colors">Study & Productivity</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">About</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="/artisans" className="text-muted-foreground hover:text-primary transition-colors">Meet Our Makers</Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Sustainability</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get sustainability tips and exclusive offers.
            </p>
            <div className="flex gap-2">
              <Input placeholder="Your email" type="email" className="rounded-full" data-testid="input-newsletter" />
              <Button size="icon" className="rounded-full flex-shrink-0" data-testid="button-subscribe">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2024 Sustain Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Shipping</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
