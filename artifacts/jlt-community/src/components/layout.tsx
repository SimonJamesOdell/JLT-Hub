import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Search, Menu, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/classifieds", label: "Classifieds" },
    { href: "/news", label: "News" },
    { href: "/magazine", label: "Magazine" },
    { href: "/events", label: "Events" },
    { href: "/forums", label: "Forums" },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between gap-4 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <VisuallyHidden>
                  <SheetTitle>Navigation Menu</SheetTitle>
                </VisuallyHidden>
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className={`text-lg font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}>
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight hidden sm:inline-block text-foreground">
                JLT Community
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 flex-1 md:flex-none justify-end">
            <div className="relative w-full max-w-sm hidden sm:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search JLT..."
                className="w-full bg-muted/50 border-none pl-9 rounded-full focus-visible:bg-background"
              />
            </div>
            <Button size="icon" variant="ghost" className="sm:hidden">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="border-t bg-muted/30">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="font-serif font-bold text-xl tracking-tight text-foreground">
                  JLT Community
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The digital hub for residents, businesses, and visitors of Jumeirah Lake Towers, Dubai.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Explore</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/classifieds" className="hover:text-primary transition-colors">Classifieds</Link></li>
                <li><Link href="/news" className="hover:text-primary transition-colors">Local News</Link></li>
                <li><Link href="/magazine" className="hover:text-primary transition-colors">Magazine</Link></li>
                <li><Link href="/events" className="hover:text-primary transition-colors">Events</Link></li>
                <li><Link href="/forums" className="hover:text-primary transition-colors">Community Forums</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/classifieds/post" className="hover:text-primary transition-colors">Post an Ad</Link></li>
                <li><Link href="/events/create" className="hover:text-primary transition-colors">Submit Event</Link></li>
                <li><Link href="/forums/new" className="hover:text-primary transition-colors">Start Discussion</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Newsletter</h4>
              <p className="text-sm text-muted-foreground mb-4">Stay updated with the latest in JLT.</p>
              <div className="flex gap-2">
                <Input placeholder="Email address" className="bg-background" />
                <Button>Subscribe</Button>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} JLT Community. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-primary">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
