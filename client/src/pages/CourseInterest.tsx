import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, 
  Brain, 
  Star,
  Users,
  Clock,
  BookOpen,
  CheckCircle,
  Award,
  Video,
  Download,
  Sparkles
} from "lucide-react";
import { formApi } from "@/lib/api";
import DynamicForm from "@/components/DynamicForm";

export default function CourseInterest() {
  const [activeTab, setActiveTab] = useState("form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: courseForm, isLoading } = useQuery({
    queryKey: ["/api/forms/type/course_interest"],
    queryFn: () => formApi.getByType("course_interest"),
  });

  const submitFormMutation = useMutation({
    mutationFn: ({ formId, responses }: { formId: string; responses: any }) =>
      formApi.submitResponse(formId, { responses }),
    onSuccess: () => {
      toast({
        title: "Interest submitted successfully!",
        description: "We'll send you details about our courses and programs shortly.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/forms"] });
      setActiveTab("courses");
    },
    onError: (error) => {
      toast({
        title: "Submission failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleFormSubmit = (formData: any) => {
    if (!courseForm) return;
    
    setIsSubmitting(true);
    submitFormMutation.mutate({
      formId: courseForm.id,
      responses: formData
    });
    setIsSubmitting(false);
  };

  const courses = [
    {
      id: 1,
      title: "2-Day Intensive Healing Workshop",
      description: "Deep dive into chakra healing, aura cleansing, and energy balancing techniques",
      duration: "2 Days",
      mode: "In-person & Online",
      price: "₹8,500",
      nextDate: "October 15-16, 2025",
      includes: [
        "Complete chakra analysis",
        "Personalized healing plan", 
        "Meditation techniques",
        "Energy cleansing practices",
        "Certificate of completion"
      ],
      level: "Beginner to Intermediate",
      rating: 4.9,
      spots: 25
    },
    {
      id: 2,
      title: "7-Day Transformation Program",
      description: "Comprehensive life transformation through spiritual practices and mindset shifts", 
      duration: "7 Days",
      mode: "Residential Retreat",
      price: "₹25,000",
      nextDate: "November 12-18, 2025",
      includes: [
        "Daily meditation sessions",
        "Personal coaching sessions",
        "Group healing circles", 
        "Nutritional guidance",
        "Spiritual practices training"
      ],
      level: "All Levels",
      rating: 5.0,
      spots: 15
    },
    {
      id: 3,
      title: "Relationship Harmony Course",
      description: "Master the art of conscious communication and deepen your relationships",
      duration: "4 Weeks",
      mode: "Online",
      price: "₹12,000", 
      nextDate: "September 25, 2025",
      includes: [
        "Weekly group sessions",
        "Couple exercises",
        "Communication tools",
        "Conflict resolution techniques",
        "Ongoing support group"
      ],
      level: "All Levels",
      rating: 4.8,
      spots: 40
    },
    {
      id: 4,
      title: "Advanced Spiritual Healing Certification",
      description: "Professional certification in spiritual healing and energy work",
      duration: "3 Months",
      mode: "Hybrid",
      price: "₹45,000",
      nextDate: "January 2026",
      includes: [
        "Monthly intensive sessions",
        "Practical healing experience",
        "Case study assignments",
        "Professional certification",
        "Business guidance"
      ],
      level: "Advanced",
      rating: 4.9,
      spots: 12
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Emotional Healing",
      description: "Release emotional blocks and find inner peace"
    },
    {
      icon: Brain,
      title: "Mental Clarity", 
      description: "Develop focus and overcome limiting beliefs"
    },
    {
      icon: Star,
      title: "Spiritual Growth",
      description: "Connect with your higher self and purpose"
    },
    {
      icon: Users,
      title: "Better Relationships",
      description: "Improve communication and deepen connections"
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
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-4" data-testid="course-interest-title">
              Course & Program Interest
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              Discover our comprehensive courses designed for deep transformation and spiritual growth
            </p>
            
            {/* Benefits Grid */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="shadow-card hover:shadow-soft transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                      <benefit.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
              <TabsTrigger value="form" data-testid="tab-interest-form">Express Interest</TabsTrigger>
              <TabsTrigger value="courses" data-testid="tab-course-catalog">Course Catalog</TabsTrigger>
            </TabsList>

            {/* Interest Form Tab */}
            <TabsContent value="form" className="space-y-6">
              <Card className="shadow-soft max-w-3xl mx-auto">
                <CardHeader>
                  <CardTitle className="gradient-text text-center">
                    Tell Us About Your Interests
                  </CardTitle>
                  <p className="text-center text-muted-foreground">
                    Help us recommend the perfect courses and programs for your transformation journey
                  </p>
                </CardHeader>
                <CardContent className="p-8">
                  {courseForm ? (
                    <DynamicForm
                      form={courseForm}
                      onSubmit={handleFormSubmit}
                      isSubmitting={isSubmitting || submitFormMutation.isPending}
                    />
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Interest form is not available at the moment.</p>
                      <p className="text-sm text-muted-foreground mt-2">Please try again later or contact support.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Course Catalog Tab */}
            <TabsContent value="courses" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold gradient-text mb-4">Available Courses & Programs</h2>
                <p className="text-muted-foreground">Choose from our range of transformative learning experiences</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {courses.map((course) => (
                  <Card key={course.id} className="shadow-card hover:shadow-soft transition-shadow" data-testid={`course-card-${course.id}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                          <p className="text-muted-foreground text-sm mb-3">{course.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{course.price}</div>
                          <Badge variant="secondary" className="mt-1">{course.level}</Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Video className="h-4 w-4 text-secondary" />
                          <span>{course.mode}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-accent" />
                          <span>{course.nextDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-green-600" />
                          <span>{course.spots} spots left</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-primary" />
                          What's Included:
                        </h4>
                        <ul className="space-y-1">
                          {course.includes.slice(0, 3).map((item, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="h-3 w-3 text-green-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                          {course.includes.length > 3 && (
                            <li className="text-sm text-muted-foreground ml-5">
                              +{course.includes.length - 3} more benefits
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{course.rating}/5</span>
                          <span className="text-xs text-muted-foreground">(50+ reviews)</span>
                        </div>
                        <Button className="gradient-bg text-white" data-testid={`enroll-course-${course.id}`}>
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Why Choose Our Courses */}
          <Card className="mt-12 shadow-soft bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold gradient-text mb-4">Why Choose Our Courses?</h2>
                <p className="text-xl text-muted-foreground">
                  Experience the difference of authentic spiritual education
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Certified Training</h3>
                  <p className="text-muted-foreground">
                    Receive professional certifications recognized in the wellness industry
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Small Group Learning</h3>
                  <p className="text-muted-foreground">
                    Intimate class sizes ensure personalized attention and deeper learning
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Download className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Lifetime Resources</h3>
                  <p className="text-muted-foreground">
                    Access course materials, recordings, and community support forever
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Testimonial */}
          <Card className="mt-8 shadow-card bg-gradient-to-r from-purple-50 to-orange-50">
            <CardContent className="p-8 text-center">
              <p className="text-lg italic mb-4">
                "The 7-Day Transformation Program completely changed my life. Tushar's guidance helped me 
                discover my true purpose and heal years of emotional pain. The support from the community 
                continues to inspire me every day."
              </p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="font-semibold">- Anita R., Bangalore</p>
              <p className="text-sm text-muted-foreground">7-Day Program Graduate</p>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Have questions about our courses? 
              <a href="mailto:info@happinezwithin.com" className="text-primary hover:underline ml-1">
                Contact our team
              </a> or 
              <a href="https://wa.me/14705018240" className="text-primary hover:underline ml-1">
                WhatsApp us
              </a> for personalized guidance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
