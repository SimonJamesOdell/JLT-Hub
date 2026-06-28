import { useParams } from "wouter";
import { useGetAd } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, MapPin, Mail, Store, Calendar } from "lucide-react";

export default function ClassifiedDetail() {
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id ?? "0", 10);
  const { data: ad, isLoading } = useGetAd(id, { query: { enabled: !!id } });

  return (
    <div className="flex-1 container max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2">
        <Link href="/classifieds">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Classifieds
        </Link>
      </Button>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-32 w-full" />
        </div>
      ) : ad ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {ad.imageUrl ? (
              <img src={ad.imageUrl} alt={ad.title} className="w-full h-72 object-cover rounded-xl" />
            ) : (
              <div className="w-full h-72 bg-muted rounded-xl flex items-center justify-center">
                <Store className="h-16 w-16 text-muted-foreground/30" />
              </div>
            )}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="secondary">{ad.category}</Badge>
                {ad.isFeatured && <Badge className="bg-primary/10 text-primary border-primary/20">Featured</Badge>}
              </div>
              <h1 className="text-2xl font-serif font-bold text-foreground mb-2">{ad.title}</h1>
              {ad.price != null && (
                <p className="text-2xl font-bold text-primary mb-4">{ad.currency} {ad.price.toLocaleString()}</p>
              )}
              <p className="text-muted-foreground leading-relaxed">{ad.description}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{ad.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Posted {new Date(ad.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div>
            <Card className="border border-border/50">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold text-foreground">Contact Seller</h3>
                <div>
                  <p className="text-sm font-medium text-foreground">{ad.contactName}</p>
                </div>
                <Button className="w-full" asChild>
                  <a href={`mailto:${ad.contactEmail}`}>
                    <Mail className="h-4 w-4 mr-2" />
                    Send Message
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground text-center">Contact via email to enquire</p>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground">Ad not found.</p>
          <Button variant="link" asChild><Link href="/classifieds">Back to Classifieds</Link></Button>
        </div>
      )}
    </div>
  );
}
