import { useListForumCategories } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageSquare, PlusCircle, Home, Star, Globe, ShoppingBag, Heart, Shield } from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  MessageSquare: <MessageSquare className="h-5 w-5" />,
  Home: <Home className="h-5 w-5" />,
  Star: <Star className="h-5 w-5" />,
  Globe: <Globe className="h-5 w-5" />,
  ShoppingBag: <ShoppingBag className="h-5 w-5" />,
  Heart: <Heart className="h-5 w-5" />,
  Shield: <Shield className="h-5 w-5" />,
};

export default function ForumsList() {
  const { data: categories, isLoading } = useListForumCategories();

  return (
    <div className="flex-1 container max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-1">Community Forums</h1>
          <p className="text-muted-foreground text-sm">Discuss, ask questions and connect with your neighbours</p>
        </div>
        <Button asChild>
          <Link href="/forums/new">
            <PlusCircle className="h-4 w-4 mr-2" />
            New Thread
          </Link>
        </Button>
      </div>

      <div className="space-y-3">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="border border-border/50">
                <CardContent className="p-5 flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-5 w-40" />
                    <Skeleton className="h-4 w-64" />
                  </div>
                  <Skeleton className="h-4 w-16" />
                </CardContent>
              </Card>
            ))
          : categories?.map((cat) => (
              <Link key={cat.id} href={`/forums/threads?category=${cat.slug}`}>
                <Card className="border border-border/50 hover:shadow-md hover:border-primary/30 transition-all duration-300 group cursor-pointer bg-card">
                  <CardContent className="p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary/20 transition-colors">
                      {ICON_MAP[cat.icon] ?? <MessageSquare className="h-5 w-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{cat.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">{cat.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-lg font-bold font-serif text-foreground">{cat.threadCount}</p>
                      <p className="text-xs text-muted-foreground">threads</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
      </div>

      <div className="mt-8 pt-6 border-t border-border text-center">
        <Button variant="outline" asChild>
          <Link href="/forums/threads">View All Threads</Link>
        </Button>
      </div>
    </div>
  );
}
