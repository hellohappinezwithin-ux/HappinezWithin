import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle, 
  Calendar, 
  Clock,
  Mail,
  Phone,
  MessageCircle,
  Home,
  ArrowRight
} from "lucide-react";

export default function RegistrationSuccess() {
  const [registrationType, setRegistrationType] = useState<string>('webinar');

  useEffect(() => {
    // Try to get registration type from URL params or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type') || 'webinar';
    setRegistrationType(type);
  }, []);

  const getSuccessMessage = () => {
    switch (registrationType) {
      case 'consultancy':
        return {
          title: "Consultancy Booked Successfully!",
          subtitle: "Your personal healing session has been confirmed",
          icon: "🌟",
          nextSteps: [
            "Check your email for detailed session information",
            "You'll receive a WhatsApp confirmation shortly",
            "Our team will contact you within 24 hours to schedule your session",
            "Prepare any questions you'd like to discuss during your session"
          ],
          expectation: "Your transformative journey begins with personalized guidance from Tushar Mehta."
        };
      case 'course':
        return {
          title: "Course Registration Confirmed!",
          subtitle: "Welcome to your advanced healing journey",
          icon: "🎓",
          nextSteps: [
            "Course materials will be sent to your email within 2 hours",
            "Join our exclusive WhatsApp group for course updates",
            "First session starts as per the schedule shared via email",
            "Download the course workbook from the link in your email"
          ],
          expectation: "Get ready for a comprehensive transformation experience over the next 7 days."
        };
      default: // webinar
        return {
          title: "Webinar Registration Complete!",
          subtitle: "You're all set for the chakra healing introduction",
          icon: "✨",
          nextSteps: [
            "Check your email for the Zoom link and webinar details",
            "Add the event to your calendar using the link provided",
            "Join 5-10 minutes early for the best experience",
            "Prepare a quiet space and keep a notebook handy"
          ],
          expectation: "Get ready to discover the power of chakra healing in this transformative 50-minute session."
        };
    }
  };

  const success = getSuccessMessage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">
            {success.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            {success.subtitle}
          </p>
          <div className="text-4xl mb-4">{success.icon}</div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* What Happens Next */}
          <Card className="h-fit">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <ArrowRight className="h-6 w-6 mr-2 text-blue-600" />
                What Happens Next?
              </h2>
              
              <div className="space-y-4">
                {success.nextSteps.map((step, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1">
                      <span className="text-blue-600 font-semibold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-blue-700 font-medium text-center">
                  {success.expectation}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact & Support */}
          <Card className="h-fit">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-6">Contact & Support</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Important Reminders
                  </h3>
                  <div className="space-y-2 text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>Check your email within the next hour</span>
                    </div>
                    <div className="flex items-center">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      <span>WhatsApp confirmations are sent instantly</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2" />
                      <span>Check spam folder if emails are delayed</span>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-3">Need Help?</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-3 text-green-600" />
                      <div>
                        <div className="font-medium">Call Us</div>
                        <div className="text-muted-foreground text-sm">+91 98765 43210</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-3 text-blue-600" />
                      <div>
                        <div className="font-medium">Email Support</div>
                        <div className="text-muted-foreground text-sm">support@happinezwithin.com</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MessageCircle className="h-4 w-4 mr-3 text-green-600" />
                      <div>
                        <div className="font-medium">WhatsApp</div>
                        <div className="text-muted-foreground text-sm">Quick support & updates</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-3">Explore More</h3>
                  <div className="space-y-2">
                    <Link href="/about">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        Learn more about Tushar Mehta
                      </Button>
                    </Link>
                    <Link href="/services">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        Explore our other services
                      </Button>
                    </Link>
                    <Link href="/events">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        View upcoming events
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="text-center mt-12 space-y-4">
          <Link href="/">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg mr-4">
              <Home className="h-4 w-4 mr-2" />
              Return to Home
            </Button>
          </Link>
          
          {registrationType === 'webinar' && (
            <Link href="/register?type=course">
              <Button variant="outline" size="lg" className="ml-4">
                Interested in Advanced Courses?
              </Button>
            </Link>
          )}
        </div>

        {/* Social Sharing */}
        <div className="text-center mt-8 p-6 bg-white rounded-lg shadow-sm">
          <h3 className="font-semibold mb-3">Share Your Journey</h3>
          <p className="text-muted-foreground mb-4">
            Help others discover the path to inner peace and transformation
          </p>
          <div className="flex justify-center space-x-4">
            <Button variant="outline" size="sm">Share on Facebook</Button>
            <Button variant="outline" size="sm">Share on WhatsApp</Button>
            <Button variant="outline" size="sm">Share on Instagram</Button>
          </div>
        </div>
      </div>
    </div>
  );
}