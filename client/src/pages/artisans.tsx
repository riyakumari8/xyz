import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { MapPin, Palette } from "lucide-react";
import type { Artisan } from "@shared/schema";

export default function Artisans() {
  const { data: artisans, isLoading } = useQuery<Artisan[]>({
    queryKey: ["/api/artisans"],
  });

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Palette className="w-3 h-3 mr-1" />
            Our Artisan Community
          </Badge>
          <h1 className="font-heading text-6xl font-semibold mb-6">Meet Our Makers</h1>
          <p className="text-xl text-muted-foreground font-light max-w-3xl mx-auto">
            Every product in our collection is crafted by skilled artisans who pour their passion 
            and expertise into creating sustainable, beautiful pieces. Get to know the talented 
            makers behind our products.
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="aspect-square w-full" />
                <CardContent className="p-6">
                  <Skeleton className="h-8 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : !artisans || artisans.length === 0 ? (
          <Card className="p-12 text-center">
            <Palette className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No artisans yet</h3>
            <p className="text-muted-foreground">Check back soon to meet our makers</p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artisans.map((artisan) => (
              <Card key={artisan.id} className="overflow-hidden hover-elevate active-elevate-2 transition-all" data-testid={`card-artisan-${artisan.id}`}>
                <div className="aspect-square overflow-hidden relative">
                  {artisan.portrait ? (
                    <img
                      src={artisan.portrait}
                      alt={artisan.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <Avatar className="h-32 w-32">
                        <AvatarFallback className="text-5xl">{artisan.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h2 className="font-heading text-3xl font-semibold mb-1" data-testid={`text-name-${artisan.id}`}>
                      {artisan.name}
                    </h2>
                    <p className="text-primary font-medium">{artisan.specialty}</p>
                  </div>
                </div>

                <CardContent className="p-6">
                  {artisan.location && (
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{artisan.location}</span>
                    </div>
                  )}

                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {artisan.bio}
                  </p>

                  {artisan.quote && (
                    <div className="pt-4 border-t">
                      <p className="text-sm italic text-muted-foreground">
                        "{artisan.quote}"
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
