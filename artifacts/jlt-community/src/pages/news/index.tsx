import { useState } from "react";
import { useListNews } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Newspaper, Clock } from "lucide-react";

const CATEGORIES = ["All", "Local", "Business", "Lifestyle", "Transport", "Development"];

export default function NewsList() {
  const [category, setCategory] = useState<string | undefined>(undefined);
  const { data: articles, isLoading } = useListNews(category ? { category } : undefined);

  return (
    <div className="flex-1 container max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-foreground mb-1">JLT News</h1>
        <p className="text-muted-foreground text-sm">Stay informed with the latest from Jumeirah Lake Towers</p>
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="overflow-hidden border border-border/50">
                <Skeleton className="h-48 w-full" />
                <CardContent className="p-5 space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))
          : articles?.map((article) => (
              <Link key={article.id} href={`/news/${article.id}`}>
                <Card className="h-full overflow-hidden border border-border/50 hover:shadow-md hover:border-primary/30 transition-all duration-300 group cursor-pointer bg-card">
                  {article.imageUrl ? (
                    <div className="h-48 w-full overflow-hidden">
                      <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  ) : (
                    <div className="h-48 w-full bg-muted flex items-center justify-center">
                      <Newspaper className="h-10 w-10 text-muted-foreground/30" />
                    </div>
                  )}
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className="text-xs">{article.category}</Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {article.readTime} min read
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">{article.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{article.summary}</p>
                    <div className="text-xs text-muted-foreground">
                      {article.author} &middot; {new Date(article.publishedAt).toLocaleDateString()}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
      </div>
    </div>
  );
}
