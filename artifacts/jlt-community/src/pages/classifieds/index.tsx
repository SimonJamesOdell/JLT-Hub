import { useState } from "react";
import { useListAds } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, PlusCircle, Store } from "lucide-react";

const CATEGORIES = ["All", "Apartments", "Cars", "Jobs", "Services", "Items for Sale", "Lost & Found"];

export default function ClassifiedsList() {
  const [category, setCategory] = useState<string | undefined>(undefined);
  const { data: ads, isLoading } = useListAds(category ? { category } : undefined);

  return (
    <div className="flex-1 container max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-1">Classifieds</h1>
          <p className="text-muted-foreground text-sm">Buy, sell, rent and find services in JLT</p>
        </div>
        <Button asChild>
          <Link href="/classifieds/post">
            <PlusCircle className="h-4 w-4 mr-2" />
            Post Ad
          </Link>
        </Button>
      </div>

      <div className="flex gap-2 flex-wrap mb-8">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            variant={(!category && cat === "All") || category === cat ? "default" : "outline"}
            size="sm"
            className="rounded-full"
            onClick={() => setCategory(cat === "All" ? undefined : cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="overflow-hidden border border-border/50">
                <Skeleton className="h-48 w-full" />
                <CardContent className="p-4 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/3" />
                </CardContent>
              </Card>
            ))
          : ads?.map((ad) => (
              <Link key={ad.id} href={`/classifieds/${ad.id}`}>
                <Card className="h-full overflow-hidden border border-border/50 hover:shadow-md hover:border-primary/30 transition-all duration-300 group cursor-pointer bg-card">
                  {ad.imageUrl ? (
                    <div className="h-48 w-full overflow-hidden">
                      <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  ) : (
                    <div className="h-48 w-full bg-muted flex items-center justify-center">
                      <Store className="h-10 w-10 text-muted-foreground/30" />
                    </div>
                  )}
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="text-xs">{ad.category}</Badge>
                      {ad.price != null && (
                        <span className="font-bold text-foreground text-sm">
                          {ad.currency} {ad.price.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">{ad.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{ad.description}</p>
                    <div className="flex items-center text-xs text-muted-foreground gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{ad.location}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
      </div>
    </div>
  );
}
