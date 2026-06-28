import { useState } from "react";
import { useListEvents } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, MapPin, Users, PlusCircle } from "lucide-react";

const CATEGORIES = ["All", "Social", "Sports", "Business", "Kids", "Cultural"];

export default function EventsList() {
  const [category, setCategory] = useState<string | undefined>(undefined);
  const { data: events, isLoading } = useListEvents(category ? { category } : undefined);

  return (
    <div className="flex-1 container max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-1">Community Events</h1>
          <p className="text-muted-foreground text-sm">What's happening in JLT</p>
        </div>
        <Button asChild>
          <Link href="/events/create">
            <PlusCircle className="h-4 w-4 mr-2" />
            Submit Event
          </Link>
        </Button>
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
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))
          : events?.map((event) => {
              const eventDate = new Date(event.startDate);
              return (
                <Link key={event.id} href={`/events/${event.id}`}>
                  <Card className="h-full overflow-hidden border border-border/50 hover:shadow-md hover:border-secondary/30 transition-all duration-300 group cursor-pointer bg-card">
                    {event.imageUrl ? (
                      <div className="h-48 w-full overflow-hidden">
                        <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className="h-48 w-full bg-secondary/10 flex items-center justify-center">
                        <Calendar className="h-10 w-10 text-secondary/40" />
                      </div>
                    )}
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="border-secondary/20 text-secondary text-xs">{event.category}</Badge>
                        {event.isFree ? (
                          <Badge className="bg-green-100 text-green-700 border-green-200 text-xs">Free</Badge>
                        ) : event.price != null ? (
                          <span className="text-sm font-semibold text-foreground">AED {event.price}</span>
                        ) : null}
                      </div>
                      <h3 className="font-semibold text-foreground group-hover:text-secondary transition-colors line-clamp-2 mb-2">{event.title}</h3>
                      <div className="space-y-1">
                        <div className="flex items-center text-xs text-muted-foreground gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{eventDate.toLocaleDateString("en-AE", { weekday: "short", day: "numeric", month: "short" })} at {eventDate.toLocaleTimeString("en-AE", { hour: "2-digit", minute: "2-digit" })}</span>
                        </div>
                        <div className="flex items-center text-xs text-muted-foreground gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          <span className="line-clamp-1">{event.venue}</span>
                        </div>
                        <div className="flex items-center text-xs text-muted-foreground gap-1.5">
                          <Users className="h-3.5 w-3.5" />
                          <span>{event.currentAttendees} attending{event.maxAttendees ? ` / ${event.maxAttendees} max` : ""}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
      </div>
    </div>
  );
}
