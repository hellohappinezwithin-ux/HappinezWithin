import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider, useAuthContext } from "@/contexts/AuthContext";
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
import UnifiedRegistration from "@/pages/UnifiedRegistration";
import PaymentPage from "@/pages/PaymentPage";
import RegistrationSuccess from "@/pages/RegistrationSuccess";
import UserDashboard from "@/pages/UserDashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import FormBuilder from "@/pages/FormBuilder";
import EventRegistration from "@/pages/EventRegistration";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import RefundPolicy from "@/pages/RefundPolicy";
import NotFound from "@/pages/not-found";
import "./i18n";


function Router() {
  const { isAuthenticated, isLoading, user } = useAuthContext();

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
              <Route path="/event-registration" component={EventRegistration} />
              <Route path="/register" component={UnifiedRegistration} />
              <Route path="/payment" component={PaymentPage} />
              <Route path="/registration-success" component={RegistrationSuccess} />
              <Route path="/privacy-policy" component={PrivacyPolicy} />
              <Route path="/refund-policy" component={RefundPolicy} />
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
              <Route path="/event-registration" component={EventRegistration} />
              <Route path="/register" component={UnifiedRegistration} />
              <Route path="/payment" component={PaymentPage} />
              <Route path="/registration-success" component={RegistrationSuccess} />
              <Route path="/privacy-policy" component={PrivacyPolicy} />
              <Route path="/refund-policy" component={RefundPolicy} />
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
      <AuthProvider>
        <Router />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}
