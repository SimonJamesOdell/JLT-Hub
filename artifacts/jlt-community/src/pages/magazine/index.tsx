import { useListMagazineArticles } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen } from "lucide-react";

export default function MagazineList() {
  const { data: articles, isLoading } = useListMagazineArticles();
  const featured = articles?.find((a) => a.featured);
  const rest = articles?.filter((a) => !a.featured);

  return (
    <div className="flex-1">
      {/* Header */}
      <div className="border-b bg-muted/20 py-10">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">JLT Community Magazine</span>
          </div>
          <h1 className="text-4xl font-serif font-bold text-foreground">The Magazine</h1>
          <p className="text-muted-foreground mt-2">Long reads, stories and lifestyle for the JLT community</p>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Featured cover story */}
        {isLoading ? (
          <div className="mb-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="h-80 w-full rounded-xl" />
            <div className="space-y-4 flex flex-col justify-center">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        ) : featured ? (
          <Link href={`/magazine/${featured.id}`}>
            <div className="mb-12 grid grid-cols-1 lg:grid-cols-2 gap-8 group cursor-pointer">
              {featured.coverImageUrl ? (
                <img src={featured.coverImageUrl} alt={featured.title} className="h-80 w-full object-cover rounded-xl group-hover:opacity-95 transition-opacity" />
              ) : (
                <div className="h-80 w-full bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
                  <BookOpen className="h-20 w-20 text-primary/40" />
                </div>
              )}
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary/10 text-primary border-primary/20">Cover Story</Badge>
                  <span className="text-xs text-muted-foreground">{featured.issue}</span>
                </div>
                <h2 className="text-3xl font-serif font-bold text-foreground group-hover:text-primary transition-colors leading-tight">{featured.title}</h2>
                {featured.subtitle && <p className="text-muted-foreground italic">{featured.subtitle}</p>}
                <p className="text-sm text-muted-foreground">By {featured.author} &middot; {new Date(featured.publishedAt).toLocaleDateString("en-AE", { month: "long", year: "numeric" })}</p>
              </div>
            </div>
          </Link>
        ) : null}

        {/* More articles */}
        <div>
          <h2 className="text-xl font-serif font-bold text-foreground mb-6 pb-2 border-b border-border">More from the Magazine</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden border border-border/50">
                    <Skeleton className="h-48 w-full" />
                    <CardContent className="p-5 space-y-2">
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </CardContent>
                  </Card>
                ))
              : rest?.map((article) => (
                  <Link key={article.id} href={`/magazine/${article.id}`}>
                    <Card className="h-full overflow-hidden border border-border/50 hover:shadow-md hover:border-primary/30 transition-all duration-300 group cursor-pointer bg-card">
                      {article.coverImageUrl ? (
                        <div className="h-48 w-full overflow-hidden">
                          <img src={article.coverImageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                      ) : (
                        <div className="h-48 w-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                          <BookOpen className="h-10 w-10 text-muted-foreground/30" />
                        </div>
                      )}
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="text-xs">{article.category}</Badge>
                          <span className="text-xs text-muted-foreground">{article.issue}</span>
                        </div>
                        <h3 className="font-serif font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">{article.title}</h3>
                        {article.subtitle && <p className="text-xs text-muted-foreground italic line-clamp-1">{article.subtitle}</p>}
                        <p className="text-xs text-muted-foreground mt-2">By {article.author}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
          </div>
        </div>
      </div>
    </div>
  );
}
