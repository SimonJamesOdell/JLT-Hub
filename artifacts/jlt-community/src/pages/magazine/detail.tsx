import { useParams, Link } from "wouter";
import { useGetMagazineArticle } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, BookOpen, User } from "lucide-react";

export default function MagazineDetail() {
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id ?? "0", 10);
  const { data: article, isLoading } = useGetMagazineArticle(id, { query: { enabled: !!id } });

  return (
    <div className="flex-1 container max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2">
        <Link href="/magazine">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Magazine
        </Link>
      </Button>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-72 w-full rounded-xl" />
          <Skeleton className="h-4 w-full" />
        </div>
      ) : article ? (
        <article className="space-y-6">
          <div className="flex items-center gap-2">
            <Badge variant="outline">{article.category}</Badge>
            <span className="text-xs text-muted-foreground">{article.issue}</span>
          </div>

          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground leading-tight mb-3">{article.title}</h1>
            {article.subtitle && <p className="text-xl text-muted-foreground italic font-serif">{article.subtitle}</p>}
          </div>

          <div className="flex items-center gap-3 text-sm text-muted-foreground py-3 border-y border-border">
            <User className="h-4 w-4" />
            <span className="font-medium text-foreground">{article.author}</span>
            <span>&middot;</span>
            <span>{new Date(article.publishedAt).toLocaleDateString("en-AE", { day: "numeric", month: "long", year: "numeric" })}</span>
          </div>

          {article.coverImageUrl ? (
            <img src={article.coverImageUrl} alt={article.title} className="w-full h-80 object-cover rounded-xl" />
          ) : (
            <div className="w-full h-80 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
              <BookOpen className="h-20 w-20 text-primary/40" />
            </div>
          )}

          <div className="prose prose-neutral max-w-none text-foreground leading-relaxed">
            {article.content.split("\n\n").map((para, i) => (
              <p key={i} className="mb-4 text-base">{para}</p>
            ))}
          </div>
        </article>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground">Article not found.</p>
          <Button variant="link" asChild><Link href="/magazine">Back to Magazine</Link></Button>
        </div>
      )}
    </div>
  );
}
