import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import ChatRoom from "@/pages/ChatRoom";
import BrowseRooms from "@/pages/BrowseRooms";
import Login from "@/pages/Login";
import NotFound from "@/pages/not-found";

function Router() {
  const isAuthenticated = true;

  return (
    <Switch>
      <Route path="/" component={isAuthenticated ? Home : Login} />
      <Route path="/room/:id" component={ChatRoom} />
      <Route path="/browse-rooms" component={BrowseRooms} />
      <Route path="/login" component={Login} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
