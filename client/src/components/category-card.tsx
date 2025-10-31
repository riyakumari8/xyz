import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import type { Category } from "@shared/schema";

interface CategoryCardProps {
  category: Category;
  productCount?: number;
}

export function CategoryCard({ category, productCount }: CategoryCardProps) {
  return (
    <Link href={`/shop?category=${category.slug}`}>
      <Card className="group overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer h-full" data-testid={`card-category-${category.slug}`}>
        <div className="relative h-80 overflow-hidden">
          {category.image ? (
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20" />
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="font-heading text-2xl font-semibold mb-2" data-testid={`text-name-${category.slug}`}>
              {category.name}
            </h3>
            {productCount !== undefined && (
              <p className="text-muted-foreground mb-3">
                {productCount} {productCount === 1 ? 'product' : 'products'}
              </p>
            )}
            <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
              Shop Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
