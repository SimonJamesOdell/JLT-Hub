import { useParams, Link } from "wouter";
import { useGetNewsArticle } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Clock, Newspaper, User } from "lucide-react";

export default function NewsDetail() {
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id ?? "0", 10);
  const { data: article, isLoading } = useGetNewsArticle(id, { query: { enabled: !!id } });

  return (
    <div className="flex-1 container max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2">
        <Link href="/news">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to News
        </Link>
      </Button>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      ) : article ? (
        <article className="space-y-6">
          <div className="flex items-center gap-2">
            <Badge variant="outline">{article.category}</Badge>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" /> {article.readTime} min read
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground leading-tight">{article.title}</h1>

          <div className="flex items-center gap-3 text-sm text-muted-foreground py-3 border-y border-border">
            <User className="h-4 w-4" />
            <span className="font-medium text-foreground">{article.author}</span>
            <span>&middot;</span>
            <span>{new Date(article.publishedAt).toLocaleDateString("en-AE", { day: "numeric", month: "long", year: "numeric" })}</span>
          </div>

          {article.imageUrl ? (
            <img src={article.imageUrl} alt={article.title} className="w-full h-72 object-cover rounded-xl" />
          ) : (
            <div className="w-full h-72 bg-muted rounded-xl flex items-center justify-center">
              <Newspaper className="h-16 w-16 text-muted-foreground/30" />
            </div>
          )}

          <p className="text-lg text-muted-foreground font-medium leading-relaxed border-l-4 border-primary/40 pl-4 italic">{article.summary}</p>

          <div className="prose prose-neutral max-w-none text-foreground leading-relaxed">
            {article.content.split("\n\n").map((para, i) => (
              <p key={i} className="mb-4 text-base">{para}</p>
            ))}
          </div>

          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
              ))}
            </div>
          )}
        </article>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground">Article not found.</p>
          <Button variant="link" asChild><Link href="/news">Back to News</Link></Button>
        </div>
      )}
    </div>
  );
}
