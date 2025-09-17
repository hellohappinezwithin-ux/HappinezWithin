import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/AuthContext";
import Layout from "@/components/Layout";

// Pages
import Landing from "@/pages/Landing";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Events from "@/pages/Events";
import Contact from "@/pages/Contact";
import UnifiedRegistration from "@/pages/UnifiedRegistration";
import PersonalConsultancy from "@/pages/PersonalConsultancy";
import WebinarRegistration from "@/pages/WebinarRegistration";
import CourseInterest from "@/pages/CourseInterest";
import RegistrationSuccess from "@/pages/RegistrationSuccess";
import PaymentPage from "@/pages/PaymentPage";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import RefundPolicy from "@/pages/RefundPolicy";
import UserDashboard from "@/pages/UserDashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminSetup from "@/pages/AdminSetup";
import FormBuilder from "@/pages/FormBuilder";
import NotFound from "@/pages/not-found";

// Translation components
import TranslationDebugger from "@/components/TranslationDebugger";

// Import i18n configuration
import "@/i18n";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Layout>
          <Switch>
            <Route path="/" component={Landing} />
            <Route path="/about" component={About} />
            <Route path="/services" component={Services} />
            <Route path="/events" component={Events} />
            <Route path="/contact" component={Contact} />
            <Route path="/register" component={UnifiedRegistration} />
            <Route path="/personal-consultancy" component={PersonalConsultancy} />
            <Route path="/webinar-registration" component={WebinarRegistration} />
            <Route path="/course-interest" component={CourseInterest} />
            <Route path="/registration-success" component={RegistrationSuccess} />
            <Route path="/payment" component={PaymentPage} />
            <Route path="/privacy-policy" component={PrivacyPolicy} />
            <Route path="/refund-policy" component={RefundPolicy} />
            <Route path="/dashboard" component={UserDashboard} />
            <Route path="/admin" component={AdminDashboard} />
            <Route path="/admin/setup" component={AdminSetup} />
            <Route path="/admin/forms" component={FormBuilder} />
            <Route component={NotFound} />
          </Switch>
        </Layout>
        <Toaster />
        <TranslationDebugger />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;