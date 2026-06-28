import { useParams, Link } from "wouter";
import { useGetForumThread } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Eye, MessageSquare, Flame, PinIcon, User } from "lucide-react";

export default function ForumThreadDetail() {
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id ?? "0", 10);
  const { data: thread, isLoading } = useGetForumThread(id, { query: { enabled: !!id } });

  return (
    <div className="flex-1 container max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2">
        <Link href="/forums/threads">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Threads
        </Link>
      </Button>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      ) : thread ? (
        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {thread.isPinned && <PinIcon className="h-4 w-4 text-primary" />}
              {thread.isHot && (
                <Badge className="bg-orange-100 text-orange-700 border-orange-200">
                  <Flame className="h-3 w-3 mr-1" /> Hot
                </Badge>
              )}
              <Badge variant="outline">{thread.category}</Badge>
            </div>
            <h1 className="text-2xl font-serif font-bold text-foreground mb-2">{thread.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                <span className="font-medium text-foreground">{thread.authorName}</span>
              </div>
              <span>{new Date(thread.createdAt).toLocaleDateString("en-AE", { day: "numeric", month: "long", year: "numeric" })}</span>
              <div className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {thread.viewCount}</div>
              <div className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" /> {thread.replyCount}</div>
            </div>
          </div>

          <Card className="border border-border/50">
            <CardContent className="p-6">
              <p className="text-foreground leading-relaxed whitespace-pre-wrap">{thread.content}</p>
            </CardContent>
          </Card>

          {thread.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {thread.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
              ))}
            </div>
          )}

          <div className="border-t border-border pt-6">
            <h2 className="font-semibold text-foreground mb-4">{thread.replyCount} Replies</h2>
            <div className="bg-muted/30 rounded-xl p-8 text-center">
              <MessageSquare className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">Replies will appear here once you're signed in.</p>
              <Button className="mt-4">Sign In to Reply</Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground">Thread not found.</p>
          <Button variant="link" asChild><Link href="/forums">Back to Forums</Link></Button>
        </div>
      )}
    </div>
  );
}
