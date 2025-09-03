import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Calendar, Clock, MapPin, CheckCircle, Star } from "lucide-react";
import { formApi } from "@/lib/api";
import type { Form } from "@shared/schema";
import DynamicForm from "@/components/DynamicForm";

export default function WebinarRegistration() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: webinarForm, isLoading } = useQuery<Form>({
    queryKey: ["/api/forms/type/webinar_registration"],
    queryFn: () => formApi.getByType("webinar_registration"),
  });

  const submitFormMutation = useMutation({
    mutationFn: ({ formId, responses }: { formId: string; responses: any }) =>
      formApi.submitResponse(formId, { responses }),
    onSuccess: () => {
      toast({
        title: "Registration successful!",
        description: "You'll receive a confirmation email and WhatsApp reminder shortly.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/forms"] });
    },
    onError: (error) => {
      toast({
        title: "Registration failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleFormSubmit = (formData: any) => {
    if (!webinarForm) return;
    
    setIsSubmitting(true);
    submitFormMutation.mutate({
      formId: webinarForm.id,
      responses: formData
    });
    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen py-8 flex items-center justify-center">
        <div className="loading-skeleton w-16 h-16 rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold gradient-text mb-4" data-testid="webinar-registration-title">
              Register for Free Webinar
            </h1>
            <p className="text-lg text-muted-foreground">
              Transform Your Life: Discover Inner Peace and Happiness
            </p>
            
            {/* Webinar Details */}
            <Card className="mt-6 shadow-soft bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="font-semibold text-lg">Next Webinar</p>
                    <div className="flex items-center justify-center gap-2 text-primary mt-2">
                      <Calendar className="h-4 w-4" />
                      <span>Monday, September 1st, 2025</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Time & Duration</p>
                    <div className="flex items-center justify-center gap-2 text-secondary mt-2">
                      <Clock className="h-4 w-4" />
                      <span>7:00 PM - 8:30 PM IST</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex items-center justify-center gap-6">
                  <Badge className="bg-green-100 text-green-700">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Free Event
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-700">
                    <MapPin className="h-3 w-3 mr-1" />
                    Online - Zoom
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">4.9/5 Rating</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Registration Form */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="gradient-text text-center" data-testid="registration-form-title">
                Registration Form
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {webinarForm ? (
                <DynamicForm
                  form={webinarForm}
                  onSubmit={handleFormSubmit}
                  isSubmitting={isSubmitting || submitFormMutation.isPending}
                />
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Registration form is not available at the moment.</p>
                  <p className="text-sm text-muted-foreground mt-2">Please try again later or contact support.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* What to Expect */}
          <Card className="mt-8 shadow-card">
            <CardHeader>
              <CardTitle className="text-center">What to Expect</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 text-primary">You'll Learn</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Practical techniques for inner peace</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Understanding relationship dynamics</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Stress management strategies</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Introduction to chakra healing</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3 text-secondary">What's Included</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary" />
                      <span>90-minute interactive session</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary" />
                      <span>Q&A with Tushar Mehta</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary" />
                      <span>Downloadable meditation guide</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary" />
                      <span>Follow-up resources</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Testimonial */}
          <Card className="mt-8 shadow-card bg-gradient-to-r from-purple-50 to-orange-50">
            <CardContent className="p-6 text-center">
              <p className="text-lg italic mb-4">
                "This webinar completely changed my perspective on relationships and self-care. 
                Tushar's approach is both practical and deeply spiritual."
              </p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="font-semibold">- Priya S., Mumbai</p>
              <p className="text-sm text-muted-foreground">Previous webinar attendee</p>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Having trouble with registration? 
              <a href="mailto:info@happinezwithin.com" className="text-primary hover:underline ml-1">
                Contact support
              </a> or 
              <a href="https://wa.me/14705018240" className="text-primary hover:underline ml-1">
                WhatsApp us
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
