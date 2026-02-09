import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Jobs from "@/pages/jobs";
import JobDetails from "@/pages/job-details";
import PostJob from "@/pages/post-job";
import Dashboard from "@/pages/dashboard";
import NotFound from "@/pages/not-found";
import CRM from "@/pages/crm";
import HRM from "@/pages/hrm";
import { Navbar } from "@/components/navbar";
import AutoHealWatchdog from "@/components/auto-heal-watchdog";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/jobs" component={Jobs} />
      <Route path="/jobs/:id" component={JobDetails} />
      <Route path="/post-job" component={PostJob} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/crm" component={CRM} />
      <Route path="/hrm" component={HRM} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-black">
          <Navbar />
          <AutoHealWatchdog />
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
