import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Gallery from "@/pages/Gallery";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Footer() {
  return (
    <footer className="border-t border-amber-100 py-8 text-center bg-amber-50/40">
      <div className="divider-gold mb-6" />
      <p className="golden-title text-xl font-bold tracking-widest mb-1">SHREE NIDHI SAREES N CREATIONS</p>
      <p className="text-stone-400 text-sm">Siddhivinayak Complex, Haldion Ka Rasta, Johri Bazar, Jaipur 302003</p>
      <p className="text-stone-300 text-sm mt-1">© 2025 All Rights Reserved</p>
    </footer>
  );
}

function Router() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </div>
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
