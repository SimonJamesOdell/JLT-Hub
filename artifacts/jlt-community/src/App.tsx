import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import ClassifiedsList from "@/pages/classifieds/index";
import ClassifiedDetail from "@/pages/classifieds/detail";
import ClassifiedPost from "@/pages/classifieds/post";
import NewsList from "@/pages/news/index";
import NewsDetail from "@/pages/news/detail";
import MagazineList from "@/pages/magazine/index";
import MagazineDetail from "@/pages/magazine/detail";
import EventsList from "@/pages/events/index";
import EventDetail from "@/pages/events/detail";
import EventCreate from "@/pages/events/create";
import ForumsList from "@/pages/forums/index";
import ForumThreads from "@/pages/forums/threads";
import ForumThreadDetail from "@/pages/forums/thread-detail";
import ForumNewThread from "@/pages/forums/new";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        
        {/* Classifieds */}
        <Route path="/classifieds" component={ClassifiedsList} />
        <Route path="/classifieds/post" component={ClassifiedPost} />
        <Route path="/classifieds/:id" component={ClassifiedDetail} />
        
        {/* News */}
        <Route path="/news" component={NewsList} />
        <Route path="/news/:id" component={NewsDetail} />
        
        {/* Magazine */}
        <Route path="/magazine" component={MagazineList} />
        <Route path="/magazine/:id" component={MagazineDetail} />
        
        {/* Events */}
        <Route path="/events" component={EventsList} />
        <Route path="/events/create" component={EventCreate} />
        <Route path="/events/:id" component={EventDetail} />
        
        {/* Forums */}
        <Route path="/forums" component={ForumsList} />
        <Route path="/forums/new" component={ForumNewThread} />
        <Route path="/forums/threads" component={ForumThreads} />
        <Route path="/forums/threads/:id" component={ForumThreadDetail} />
        
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
