import { useState } from "react";
import { useCreateAd } from "@workspace/api-client-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const CATEGORIES = ["Apartments", "Cars", "Jobs", "Services", "Items for Sale", "Lost & Found"];

export default function ClassifiedPost() {
  const [, navigate] = useLocation();
  const createAd = useCreateAd();

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    currency: "AED",
    category: "",
    location: "",
    contactName: "",
    contactEmail: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createAd.mutate(
      {
        data: {
          ...form,
          price: form.price ? parseFloat(form.price) : null,
          imageUrl: null,
        },
      },
      {
        onSuccess: () => navigate("/classifieds"),
      }
    );
  };

  return (
    <div className="flex-1 container max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2">
        <Link href="/classifieds">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Classifieds
        </Link>
      </Button>

      <Card className="border border-border/50">
        <CardHeader>
          <CardTitle className="text-2xl font-serif">Post a Classified Ad</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="category">Category</Label>
              <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="e.g. 2BR Apartment in JLT Cluster N" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} required />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Describe your listing..." rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="price">Price (optional)</Label>
                <Input id="price" type="number" placeholder="0" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="currency">Currency</Label>
                <Select value={form.currency} onValueChange={(v) => setForm((f) => ({ ...f, currency: v }))}>
                  <SelectTrigger id="currency"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AED">AED</SelectItem>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="e.g. JLT Cluster A, Dubai" value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="contactName">Your Name</Label>
                <Input id="contactName" placeholder="Full name" value={form.contactName} onChange={(e) => setForm((f) => ({ ...f, contactName: e.target.value }))} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input id="contactEmail" type="email" placeholder="you@example.com" value={form.contactEmail} onChange={(e) => setForm((f) => ({ ...f, contactEmail: e.target.value }))} required />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={createAd.isPending}>
              {createAd.isPending ? "Posting..." : "Post Ad"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
