import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";

import Home from "@/pages/home";
import Bts from "@/pages/bts";
import Music from "@/pages/music";
import Performances from "@/pages/performances";
import RunBts from "@/pages/run-bts";
import FunFacts from "@/pages/fun-facts";
import Quiz from "@/pages/quiz";
import Leaderboard from "@/pages/leaderboard";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/home" component={Home} />
      <Route path="/signup" component={Home} />
      <Route path="/bts" component={Bts} />
      <Route path="/music" component={Music} />
      <Route path="/albums" component={Music} />
      <Route path="/top-songs" component={Music} />
      <Route path="/performances" component={Performances} />
      <Route path="/run-bts" component={RunBts} />
      <Route path="/fun-facts" component={FunFacts} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <div className="min-h-[100dvh] flex flex-col bg-background text-foreground">
            <Navbar />
            <main className="flex-1 w-full">
              <Router />
            </main>
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;