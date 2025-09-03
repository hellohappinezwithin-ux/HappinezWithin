import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MessageSquare, MapPin, Clock, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { contactApi } from "@/lib/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const submitContactMutation = useMutation({
    mutationFn: (data: any) => contactApi.submit(data),
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. We'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    },
    onError: (error) => {
      toast({
        title: "Failed to send message",
        description: "Please try again later or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all fields",
        description: "All fields are required to send your message.",
        variant: "destructive",
      });
      return;
    }
    submitContactMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-16">
      <div className="container mx-auto px-6">
        
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-8 gradient-text" data-testid="contact-hero-title">
            Get in Touch
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to begin your transformation journey? We're here to guide and support you every step of the way.
          </p>
        </section>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="gradient-text">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4" data-testid="contact-phone">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <a href="tel:+14705018240" className="text-muted-foreground hover:text-primary transition-colors">
                      +1 470 501 8240
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4" data-testid="contact-whatsapp">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <a href="https://wa.me/14705018240" className="text-muted-foreground hover:text-primary transition-colors">
                      Available for quick consultations
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4" data-testid="contact-email">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <a href="mailto:info@happinezwithin.com" className="text-muted-foreground hover:text-primary transition-colors">
                      info@happinezwithin.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4" data-testid="contact-availability">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Availability</div>
                    <div className="text-muted-foreground">
                      Monday - Saturday: 9:00 AM - 8:00 PM IST<br />
                      Sunday: 10:00 AM - 6:00 PM IST
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="gradient-text">Follow Us</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <a 
                    href="https://facebook.com/happinezwithin" 
                    className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-facebook"
                  >
                    <Facebook className="h-6 w-6" />
                  </a>
                  <a 
                    href="https://instagram.com/happinezwithin" 
                    className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-instagram"
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a 
                    href="https://youtube.com/happinezwithin" 
                    className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-youtube"
                  >
                    <Youtube className="h-6 w-6" />
                  </a>
                  <a 
                    href="https://linkedin.com/company/happinezwithin" 
                    className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-linkedin"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold mb-4 gradient-text">Immediate Support Needed?</h3>
                <p className="text-muted-foreground mb-6">
                  For urgent matters or immediate guidance, reach out via WhatsApp for the fastest response.
                </p>
                <a href="https://wa.me/14705018240">
                  <Button className="gradient-bg text-white" data-testid="contact-urgent-whatsapp">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    WhatsApp Now
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
          
          {/* Contact Form */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="gradient-text text-center" data-testid="contact-form-title">
                Send a Message
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="form-label">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Your full name"
                    className="form-field"
                    required
                    data-testid="contact-form-name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="form-label">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="your@email.com"
                    className="form-field"
                    required
                    data-testid="contact-form-email"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="form-label">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Tell us about your challenges, questions, or how we can help you..."
                    rows={6}
                    className="form-field"
                    required
                    data-testid="contact-form-message"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full gradient-bg text-white text-lg py-6"
                  disabled={submitContactMutation.isPending}
                  data-testid="contact-form-submit"
                >
                  {submitContactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
              
              <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>
                  We typically respond within 24 hours. For immediate assistance, 
                  <a href="https://wa.me/14705018240" className="text-primary hover:underline ml-1">
                    WhatsApp us
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-16 gradient-text">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-3">How quickly can I schedule a consultation?</h3>
                <p className="text-muted-foreground text-sm">
                  Most consultations can be scheduled within 2-3 days. For urgent matters, 
                  we offer same-day availability via WhatsApp consultation.
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-3">Are online sessions as effective as in-person?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes, our online sessions are equally powerful. Energy healing and coaching 
                  transcend physical boundaries, and many clients prefer the comfort of their own space.
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-3">What languages do you offer sessions in?</h3>
                <p className="text-muted-foreground text-sm">
                  Sessions are available in English, Hindi, and Gujarati to ensure you're 
                  comfortable expressing yourself in your preferred language.
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-3">Is there support after sessions?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes, we provide follow-up support via WhatsApp for questions and guidance 
                  between sessions to ensure continuous progress.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Location Note */}
        <section className="text-center">
          <Card className="shadow-soft bg-muted/50 inline-block">
            <CardContent className="p-8">
              <MapPin className="h-12 w-12 gradient-bg rounded-full p-3 text-white mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Global Reach, Personal Touch</h3>
              <p className="text-muted-foreground max-w-md">
                While based in India, we serve clients worldwide through online sessions. 
                Our virtual consultations bring the same depth and care as in-person meetings.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
