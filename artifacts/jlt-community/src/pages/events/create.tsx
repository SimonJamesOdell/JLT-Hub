import { useState } from "react";
import { useCreateEvent } from "@workspace/api-client-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft } from "lucide-react";

const CATEGORIES = ["Social", "Sports", "Business", "Kids", "Cultural"];

export default function EventCreate() {
  const [, navigate] = useLocation();
  const createEvent = useCreateEvent();

  const [form, setForm] = useState({
    title: "",
    description: "",
    venue: "",
    address: "",
    category: "",
    startDate: "",
    isFree: true,
    price: "",
    organizerName: "",
    maxAttendees: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createEvent.mutate(
      {
        data: {
          ...form,
          isFree: form.isFree,
          price: !form.isFree && form.price ? parseFloat(form.price) : null,
          maxAttendees: form.maxAttendees ? parseInt(form.maxAttendees, 10) : null,
          imageUrl: null,
          endDate: null,
        },
      },
      { onSuccess: () => navigate("/events") }
    );
  };

  return (
    <div className="flex-1 container max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2">
        <Link href="/events">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Events
        </Link>
      </Button>

      <Card className="border border-border/50">
        <CardHeader>
          <CardTitle className="text-2xl font-serif">Submit a Community Event</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="title">Event Title</Label>
              <Input id="title" placeholder="e.g. JLT Morning Yoga by the Lake" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} required />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="category">Category</Label>
              <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                <SelectTrigger id="category"><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Tell people about your event..." rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="venue">Venue Name</Label>
                <Input id="venue" placeholder="e.g. JLT Community Centre" value={form.venue} onChange={(e) => setForm((f) => ({ ...f, venue: e.target.value }))} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="e.g. JLT Cluster T, Dubai" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} required />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="startDate">Date & Time</Label>
              <Input id="startDate" type="datetime-local" value={form.startDate} onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))} required />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <p className="font-medium text-sm">Free Event</p>
                <p className="text-xs text-muted-foreground">Toggle off to set a ticket price</p>
              </div>
              <Switch checked={form.isFree} onCheckedChange={(v) => setForm((f) => ({ ...f, isFree: v }))} />
            </div>

            {!form.isFree && (
              <div className="space-y-1.5">
                <Label htmlFor="price">Ticket Price (AED)</Label>
                <Input id="price" type="number" placeholder="0" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} />
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="organizerName">Organiser Name</Label>
                <Input id="organizerName" placeholder="Your name or organisation" value={form.organizerName} onChange={(e) => setForm((f) => ({ ...f, organizerName: e.target.value }))} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="maxAttendees">Max Attendees (optional)</Label>
                <Input id="maxAttendees" type="number" placeholder="Leave blank for unlimited" value={form.maxAttendees} onChange={(e) => setForm((f) => ({ ...f, maxAttendees: e.target.value }))} />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={createEvent.isPending}>
              {createEvent.isPending ? "Submitting..." : "Submit Event"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
