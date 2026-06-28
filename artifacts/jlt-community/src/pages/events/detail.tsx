import { useParams, Link } from "wouter";
import { useGetEvent } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, MapPin, Users, User } from "lucide-react";

export default function EventDetail() {
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id ?? "0", 10);
  const { data: event, isLoading } = useGetEvent(id, { query: { enabled: !!id } });

  return (
    <div className="flex-1 container max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2">
        <Link href="/events">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Events
        </Link>
      </Button>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      ) : event ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {event.imageUrl ? (
              <img src={event.imageUrl} alt={event.title} className="w-full h-72 object-cover rounded-xl" />
            ) : (
              <div className="w-full h-72 bg-secondary/10 rounded-xl flex items-center justify-center">
                <Calendar className="h-20 w-20 text-secondary/30" />
              </div>
            )}

            <div>
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="outline" className="border-secondary/20 text-secondary">{event.category}</Badge>
                {event.isFree && <Badge className="bg-green-100 text-green-700 border-green-200">Free Entry</Badge>}
              </div>
              <h1 className="text-2xl font-serif font-bold text-foreground mb-4">{event.title}</h1>
              <p className="text-muted-foreground leading-relaxed">{event.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 text-sm">
                <Calendar className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Date & Time</p>
                  <p className="text-muted-foreground">{new Date(event.startDate).toLocaleDateString("en-AE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
                  <p className="text-muted-foreground">{new Date(event.startDate).toLocaleTimeString("en-AE", { hour: "2-digit", minute: "2-digit" })}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Location</p>
                  <p className="text-muted-foreground">{event.venue}</p>
                  <p className="text-muted-foreground">{event.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Users className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Attendance</p>
                  <p className="text-muted-foreground">{event.currentAttendees} attending{event.maxAttendees ? ` (max ${event.maxAttendees})` : ""}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <User className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Organiser</p>
                  <p className="text-muted-foreground">{event.organizerName}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <Card className="border border-border/50">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold text-foreground">Event Details</h3>
                <div className="text-2xl font-bold text-foreground">
                  {event.isFree ? "Free" : event.price != null ? `AED ${event.price}` : "Contact for price"}
                </div>
                <Button className="w-full">Register Now</Button>
                <p className="text-xs text-muted-foreground text-center">
                  {event.maxAttendees
                    ? `${event.maxAttendees - event.currentAttendees} spots remaining`
                    : "Open registration"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground">Event not found.</p>
          <Button variant="link" asChild><Link href="/events">Back to Events</Link></Button>
        </div>
      )}
    </div>
  );
}
