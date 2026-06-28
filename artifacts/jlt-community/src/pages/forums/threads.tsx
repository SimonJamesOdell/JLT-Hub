import { useListForumThreads } from "@workspace/api-client-react";
import { Link, useSearch } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, MessageSquare, Eye, Flame, PinIcon, PlusCircle } from "lucide-react";

export default function ForumThreads() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const category = params.get("category") ?? undefined;

  const { data: threads, isLoading } = useListForumThreads(category ? { category } : undefined);

  return (
    <div className="flex-1 container max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild className="-ml-2">
            <Link href="/forums">
              <ArrowLeft className="h-4 w-4 mr-1" /> Forums
            </Link>
          </Button>
          {category && <span className="text-muted-foreground">/</span>}
          {category && <span className="font-medium text-foreground capitalize">{category.replace("-", " ")}</span>}
        </div>
        <Button asChild size="sm">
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
                <CardContent className="p-5 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/3" />
                </CardContent>
              </Card>
            ))
          : threads?.map((thread) => (
              <Link key={thread.id} href={`/forums/threads/${thread.id}`}>
                <Card className="border border-border/50 hover:shadow-md hover:border-primary/30 transition-all duration-300 group cursor-pointer bg-card">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1.5">
                          {thread.isPinned && (
                            <PinIcon className="h-3.5 w-3.5 text-primary shrink-0" />
                          )}
                          {thread.isHot && (
                            <Badge className="bg-orange-100 text-orange-700 border-orange-200 text-[10px] px-1.5 py-0 h-4">
                              <Flame className="h-2.5 w-2.5 mr-0.5" /> Hot
                            </Badge>
                          )}
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4">{thread.category}</Badge>
                        </div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">{thread.title}</h3>
                        <p className="text-xs text-muted-foreground mb-2 line-clamp-1">{thread.content}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="font-medium">{thread.authorName}</span>
                          <span>&middot;</span>
                          <span>{new Date(thread.lastActivityAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="shrink-0 text-right space-y-1">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground justify-end">
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>{thread.replyCount}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground justify-end">
                          <Eye className="h-3.5 w-3.5" />
                          <span>{thread.viewCount}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
      </div>
    </div>
  );
}
