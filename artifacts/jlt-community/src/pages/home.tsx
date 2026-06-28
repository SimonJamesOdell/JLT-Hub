import { useGetCommunityStats, useListLatestNews, useListUpcomingEvents, useListHotThreads, useListFeaturedAds } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Calendar, Users, MapPin, MessageSquare, TrendingUp, Newspaper, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { data: stats, isLoading: statsLoading } = useGetCommunityStats();
  const { data: latestNews, isLoading: newsLoading } = useListLatestNews();
  const { data: upcomingEvents, isLoading: eventsLoading } = useListUpcomingEvents();
  const { data: hotThreads, isLoading: threadsLoading } = useListHotThreads();
  const { data: featuredAds, isLoading: adsLoading } = useListFeaturedAds();

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative pt-20 pb-28 lg:pt-32 lg:pb-40 overflow-hidden min-h-[580px] flex items-center">
        {/* Full-bleed JLT photo background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/jlt_tripadvisor.jpg"
            alt="Jumeirah Lake Towers skyline"
            className="w-full h-full object-cover object-center"
          />
          {/* Gradient overlay — dark at left for text, fades right */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />
          {/* Subtle bottom fade into page */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/80 to-transparent" />
        </div>

        <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-primary/20 border-primary/40 text-primary-foreground backdrop-blur px-3 py-1 text-sm font-medium">
              Welcome to the neighbourhood
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6 drop-shadow-lg">
              Your digital hub for <span className="text-primary">JLT life.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-xl leading-relaxed drop-shadow">
              Connect with neighbors, discover local events, find your next apartment, and stay updated with the community magazine.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="rounded-full px-8 shadow-lg">
                <Link href="/classifieds">Browse Classifieds</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="rounded-full px-8 bg-white/10 border-white/40 text-white hover:bg-white/20 backdrop-blur">
                <Link href="/events">Explore Events</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Location tag bottom-right */}
        <div className="absolute bottom-6 right-6 z-10 flex items-center gap-1.5 text-white/60 text-xs font-medium">
          <MapPin className="h-3 w-3" />
          <span>Jumeirah Lake Towers, Dubai</span>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y bg-card py-6">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 divide-x divide-border">
            {statsLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-4">
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-4 w-24" />
                </div>
              ))
            ) : (
              <>
                <div className="flex flex-col items-center justify-center px-4 py-2 text-center">
                  <span className="text-3xl font-bold text-primary font-serif">{stats?.totalMembers.toLocaleString() || '12K+'}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Neighbors</span>
                </div>
                <div className="flex flex-col items-center justify-center px-4 py-2 text-center">
                  <span className="text-3xl font-bold text-foreground font-serif">{stats?.activeToday.toLocaleString() || '850'}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Online Today</span>
                </div>
                <div className="flex flex-col items-center justify-center px-4 py-2 text-center hidden md:flex">
                  <span className="text-3xl font-bold text-foreground font-serif">{stats?.totalAds.toLocaleString() || '3.2K'}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Active Ads</span>
                </div>
                <div className="flex flex-col items-center justify-center px-4 py-2 text-center hidden md:flex">
                  <span className="text-3xl font-bold text-foreground font-serif">{stats?.totalEvents.toLocaleString() || '124'}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Upcoming Events</span>
                </div>
                <div className="flex flex-col items-center justify-center px-4 py-2 text-center hidden md:flex">
                  <span className="text-3xl font-bold text-foreground font-serif">{stats?.totalThreads.toLocaleString() || '8.5K'}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Discussions</span>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Featured Content Grid */}
      <section className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Latest News */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Newspaper className="h-5 w-5 text-primary" />
                  <h2 className="text-2xl font-serif font-bold text-foreground">Latest from JLT</h2>
                </div>
                <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                  <Link href="/news" className="flex items-center gap-1">View all <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {newsLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <Card key={i} className="overflow-hidden border-none shadow-sm bg-muted/20">
                      <Skeleton className="h-48 w-full rounded-none" />
                      <CardContent className="p-5">
                        <Skeleton className="h-4 w-20 mb-3" />
                        <Skeleton className="h-6 w-full mb-2" />
                        <Skeleton className="h-6 w-3/4 mb-4" />
                        <Skeleton className="h-4 w-full mb-1" />
                        <Skeleton className="h-4 w-4/5" />
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  latestNews?.slice(0, 4).map((news) => (
                    <Link key={news.id} href={`/news/${news.id}`}>
                      <Card className="h-full overflow-hidden border border-border/50 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 group cursor-pointer bg-card">
                        {news.imageUrl ? (
                          <div className="h-48 w-full overflow-hidden relative">
                            <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-3 left-3">
                              <Badge className="bg-background/90 backdrop-blur text-foreground hover:bg-background/90">{news.category}</Badge>
                            </div>
                          </div>
                        ) : (
                          <div className="h-48 w-full bg-muted flex items-center justify-center relative">
                            <Newspaper className="h-12 w-12 text-muted-foreground/30" />
                            <div className="absolute top-3 left-3">
                              <Badge className="bg-background/90 backdrop-blur text-foreground hover:bg-background/90">{news.category}</Badge>
                            </div>
                          </div>
                        )}
                        <CardContent className="p-5">
                          <div className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                            <span>{new Date(news.publishedAt).toLocaleDateString()}</span>
                            <span>•</span>
                            <span>{news.readTime} min read</span>
                          </div>
                          <h3 className="font-serif font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">{news.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{news.summary}</p>
                        </CardContent>
                      </Card>
                    </Link>
                  ))
                )}
              </div>
            </div>
            
            {/* Upcoming Events */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-secondary" />
                  <h2 className="text-2xl font-serif font-bold text-foreground">Upcoming Events</h2>
                </div>
                <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                  <Link href="/events" className="flex items-center gap-1">All events <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
              
              <div className="space-y-4">
                {eventsLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <Card key={i} className="border-none shadow-sm bg-muted/20">
                      <CardContent className="p-4 flex gap-4">
                        <Skeleton className="h-16 w-16 rounded-md flex-shrink-0" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-5 w-full" />
                          <Skeleton className="h-4 w-2/3" />
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  upcomingEvents?.slice(0, 4).map((event) => {
                    const eventDate = new Date(event.startDate);
                    return (
                      <Link key={event.id} href={`/events/${event.id}`}>
                        <Card className="overflow-hidden border border-border/50 shadow-sm hover:shadow-md hover:border-secondary/30 transition-all duration-300 group cursor-pointer bg-card">
                          <CardContent className="p-0 flex">
                            <div className="bg-secondary/10 flex flex-col items-center justify-center w-20 flex-shrink-0 border-r border-border/50 text-center p-2">
                              <span className="text-sm font-semibold text-secondary uppercase">{eventDate.toLocaleString('default', { month: 'short' })}</span>
                              <span className="text-2xl font-bold font-serif text-foreground">{eventDate.getDate()}</span>
                            </div>
                            <div className="p-4 flex-1">
                              <Badge variant="outline" className="text-[10px] mb-1 px-1.5 py-0 border-secondary/20 text-secondary">{event.category}</Badge>
                              <h3 className="font-semibold text-foreground group-hover:text-secondary transition-colors line-clamp-1 mb-1">{event.title}</h3>
                              <div className="flex items-center text-xs text-muted-foreground gap-1">
                                <MapPin className="h-3 w-3" />
                                <span className="line-clamp-1">{event.venue}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })
                )}
              </div>
              
              {/* Hot Threads snippet */}
              <div className="mt-8 pt-8 border-t border-border">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-destructive" />
                    <h2 className="text-xl font-serif font-bold text-foreground">Hot Discussions</h2>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {threadsLoading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="py-2">
                        <Skeleton className="h-5 w-full mb-2" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    ))
                  ) : (
                    hotThreads?.slice(0, 3).map((thread) => (
                      <Link key={thread.id} href={`/forums/threads/${thread.id}`} className="block group py-2 border-b border-border/50 last:border-0">
                        <h3 className="font-medium text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">{thread.title}</h3>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="bg-muted px-1.5 py-0.5 rounded">{thread.category}</span>
                          <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> {thread.replyCount}</span>
                        </div>
                      </Link>
                    ))
                  )}
                  <Button variant="link" className="w-full text-muted-foreground" asChild>
                    <Link href="/forums">Go to forums</Link>
                  </Button>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Featured Classifieds */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Store className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-serif font-bold text-foreground">Featured Listings</h2>
            </div>
            <Button variant="outline" asChild className="hidden sm:flex">
              <Link href="/classifieds">View Marketplace</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {adsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="border-none shadow-sm overflow-hidden bg-card">
                  <Skeleton className="h-48 w-full" />
                  <CardContent className="p-4">
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2 mb-4" />
                    <Skeleton className="h-6 w-1/3" />
                  </CardContent>
                </Card>
              ))
            ) : (
              featuredAds?.map((ad) => (
                <Link key={ad.id} href={`/classifieds/${ad.id}`}>
                  <Card className="h-full overflow-hidden border border-border/50 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 group cursor-pointer bg-card">
                    {ad.imageUrl ? (
                      <div className="h-48 w-full overflow-hidden">
                        <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className="h-48 w-full bg-muted flex items-center justify-center">
                        <Store className="h-10 w-10 text-muted-foreground/30" />
                      </div>
                    )}
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20">{ad.category}</Badge>
                        {ad.price && (
                          <span className="font-bold text-foreground">{ad.currency} {ad.price.toLocaleString()}</span>
                        )}
                      </div>
                      <h3 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">{ad.title}</h3>
                      <div className="flex items-center text-xs text-muted-foreground gap-1">
                        <MapPin className="h-3 w-3" />
                        <span className="line-clamp-1">{ad.location}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            )}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" className="w-full" asChild>
              <Link href="/classifieds">View Marketplace</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
