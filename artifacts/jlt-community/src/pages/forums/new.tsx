import { useState } from "react";
import { useCreateForumThread } from "@workspace/api-client-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const CATEGORIES = ["General Discussion", "Housing & Apartments", "Recommendations", "Expat Life", "Buy & Sell", "Pets & Animals", "Safety & Security"];

export default function ForumNewThread() {
  const [, navigate] = useLocation();
  const createThread = useCreateForumThread();

  const [form, setForm] = useState({
    title: "",
    content: "",
    authorName: "",
    category: "",
    tags: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createThread.mutate(
      {
        data: {
          ...form,
          tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        },
      },
      { onSuccess: (data) => navigate(`/forums/threads/${data.id}`) }
    );
  };

  return (
    <div className="flex-1 container max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2">
        <Link href="/forums">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Forums
        </Link>
      </Button>

      <Card className="border border-border/50">
        <CardHeader>
          <CardTitle className="text-2xl font-serif">Start a New Discussion</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="category">Category</Label>
              <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                <SelectTrigger id="category"><SelectValue placeholder="Choose a category" /></SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="title">Thread Title</Label>
              <Input id="title" placeholder="What would you like to discuss?" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} required />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="content">Your Post</Label>
              <Textarea id="content" placeholder="Share your thoughts, questions or experience..." rows={6} value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} required />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="tags">Tags (comma-separated, optional)</Label>
              <Input id="tags" placeholder="e.g. visa, housing, pets" value={form.tags} onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="authorName">Your Name</Label>
              <Input id="authorName" placeholder="How you'd like to appear" value={form.authorName} onChange={(e) => setForm((f) => ({ ...f, authorName: e.target.value }))} required />
            </div>

            <Button type="submit" className="w-full" disabled={createThread.isPending}>
              {createThread.isPending ? "Posting..." : "Post Thread"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
