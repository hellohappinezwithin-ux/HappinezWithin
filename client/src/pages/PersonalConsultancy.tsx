import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Clock, Users, Star, CheckCircle, Heart, BarChart3, Award, ArrowRight } from "lucide-react";
import { formApi } from "@/lib/api";
import type { Form } from "@shared/schema";
import DynamicForm from "@/components/DynamicForm";

export default function PersonalConsultancy() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: consultancyForm, isLoading } = useQuery<Form>({
    queryKey: ["/api/forms/type/personal_consultancy"],
    queryFn: () => formApi.getByType("personal_consultancy"),
  });

  const submitFormMutation = useMutation({
    mutationFn: ({ formId, responses }: { formId: string; responses: any }) =>
      formApi.submitResponse(formId, { responses }),
    onSuccess: () => {
      toast({
        title: "Registration successful!",
        description: "Thank you for your interest. We'll contact you within 24 hours to schedule your consultation.",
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
    if (!consultancyForm) return;
    
    setIsSubmitting(true);
    submitFormMutation.mutate({
      formId: consultancyForm.id,
      responses: formData
    });
    setIsSubmitting(false);
  };

  const services = [
    {
      icon: Heart,
      title: "Life Coaching & Personal Counseling",
      price: "₹2,500 per session",
      duration: "60-90 minutes",
      description: "One-on-one coaching to overcome life's challenges. Self-growth and mindset transformation.",
      features: [
        "Personal breakthrough sessions",
        "Goal setting and achievement",
        "Mindset transformation",
        "Emotional healing support"
      ]
    },
    {
      icon: BarChart3,
      title: "Full Life Analysis Report",
      price: "₹5,000",
      duration: "2-3 hours consultation",
      description: "Personalized report using aura scanning, chakra healing, astrology, numerology. Identifying root causes of stress and roadblocks.",
      features: [
        "6-science integrated analysis",
        "Personalized action plan",
        "Strength & weakness mapping",
        "Life guidance roadmap"
      ]
    },
    {
      icon: Users,
      title: "Relationship Counseling",
      price: "₹3,000 per session",
      duration: "75-90 minutes",
      description: "Marital harmony, parent-child communication, and conflict resolution. Healing relationships for families and couples.",
      features: [
        "Couple therapy sessions",
        "Family communication improvement",
        "Conflict resolution strategies",
        "Relationship healing practices"
      ]
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Fill Registration Form",
      description: "Complete the detailed form below to help us understand your needs and challenges."
    },
    {
      step: "2", 
      title: "Consultation Scheduling",
      description: "We'll contact you within 24 hours to schedule your session at a convenient time."
    },
    {
      step: "3",
      title: "Preparation & Assessment",
      description: "Initial assessment to understand your specific situation and prepare for the session."
    },
    {
      step: "4",
      title: "Personal Session",
      description: "One-on-one consultation with Tushar Mehta using his integrated healing approach."
    }
  ];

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
        <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold gradient-text mb-4" data-testid="personal-consultancy-title">
              Personal Consultancy Registration
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Transform your life with personalized one-on-one guidance from Tushar Mehta
            </p>
            
            {/* Key Benefits */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <Badge className="bg-green-100 text-green-700 p-3">
                <CheckCircle className="h-4 w-4 mr-2" />
                Personalized Approach
              </Badge>
              <Badge className="bg-blue-100 text-blue-700 p-3">
                <Star className="h-4 w-4 mr-2" />
                15+ Years Experience
              </Badge>
              <Badge className="bg-purple-100 text-purple-700 p-3">
                <Award className="h-4 w-4 mr-2" />
                10K+ Lives Transformed
              </Badge>
            </div>
          </div>

          {/* Services Available */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-center mb-8 gradient-text">Available Services</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <Card key={index} className="shadow-card" data-testid={`service-option-${index}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-lg font-bold text-primary">{service.price}</div>
                      <div className="text-sm text-muted-foreground">{service.duration}</div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.slice(0, 2).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs">
                          <CheckCircle className="h-3 w-3 text-primary" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Process Steps */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-center mb-8 gradient-text">How It Works</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {processSteps.map((step, index) => (
                <div key={index} className="text-center" data-testid={`process-step-${index}`}>
                  <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">{step.step}</span>
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                  {index < processSteps.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-muted-foreground mx-auto mt-4 hidden md:block" />
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Registration Form */}
          {consultancyForm ? (
            <DynamicForm
              form={consultancyForm}
              onSubmit={handleFormSubmit}
              isSubmitting={isSubmitting || submitFormMutation.isPending}
            />
          ) : (
            <Card className="shadow-soft">
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">Registration form is not available at the moment.</p>
                <p className="text-sm text-muted-foreground mt-2">Please try again later or contact support.</p>
              </CardContent>
            </Card>
          )}

          {/* What to Expect */}
          <Card className="mt-8 shadow-card">
            <CardHeader>
              <CardTitle className="text-center">What to Expect from Your Consultation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 text-primary">Session Structure</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Initial assessment and goal setting</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Deep exploration of challenges</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Personalized healing techniques</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Action plan for moving forward</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3 text-secondary">Support Included</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary" />
                      <span>Follow-up WhatsApp support</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary" />
                      <span>Meditation & breathing exercises</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary" />
                      <span>Personalized healing recommendations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary" />
                      <span>Resource materials and guides</span>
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
                "Tushar's personal consultation changed everything for me. His compassionate approach and practical 
                guidance helped me overcome years of anxiety and find my true purpose."
              </p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="font-semibold">- Anjali M., Software Engineer</p>
              <p className="text-sm text-muted-foreground">Personal consultation client</p>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Questions about personal consultancy? 
              <a href="mailto:info@happinezwithin.com" className="text-primary hover:underline ml-1">
                Email us
              </a> or 
              <a href="https://wa.me/14705018240" className="text-primary hover:underline ml-1">
                WhatsApp directly
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
