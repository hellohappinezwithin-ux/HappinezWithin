import { Switch, Route } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Events from "@/pages/Events";
import Certificates from "@/pages/Certificates";
import Contact from "@/pages/Contact";
import PersonalConsultancy from "@/pages/PersonalConsultancy";
import WebinarRegistration from "@/pages/WebinarRegistration";
import UserDashboard from "@/pages/UserDashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import FormBuilder from "@/pages/FormBuilder";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Switch>
          {!isAuthenticated ? (
            <>
              <Route path="/" component={Landing} />
              <Route path="/about" component={About} />
              <Route path="/services" component={Services} />
              <Route path="/events" component={Events} />
              <Route path="/certificates" component={Certificates} />
              <Route path="/contact" component={Contact} />
              <Route path="/personal-consultancy" component={PersonalConsultancy} />
              <Route path="/webinar-registration" component={WebinarRegistration} />
            </>
          ) : (
            <>
              <Route path="/" component={Home} />
              <Route path="/about" component={About} />
              <Route path="/services" component={Services} />
              <Route path="/events" component={Events} />
              <Route path="/certificates" component={Certificates} />
              <Route path="/contact" component={Contact} />
              <Route path="/personal-consultancy" component={PersonalConsultancy} />
              <Route path="/webinar-registration" component={WebinarRegistration} />
              <Route path="/dashboard" component={UserDashboard} />
              {user?.isAdmin && (
                <>
                  <Route path="/admin" component={AdminDashboard} />
                  <Route path="/admin/forms" component={FormBuilder} />
                </>
              )}
            </>
          )}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}
