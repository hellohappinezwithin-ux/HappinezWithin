import { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Calendar, Clock, MapPin, User, Mail, Phone, Globe } from "lucide-react";

// Form validation schema
const baseSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  timeOfBirth: z.string().optional(),
  placeOfBirth: z.string().min(1, "Place of birth is required"),
  gender: z.enum(["male", "female", "prefer-not-to-say"]),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  city: z.string().min(1, "City is required"),
  registrationType: z.enum(["consultancy", "webinar", "course"]),
});

const consultancySchema = baseSchema.extend({
  preferredMode: z.enum(["in-person", "online"]).optional(),
  preferredDay: z.enum(["weekdays", "weekends", "flexible"]).optional(),
  preferredTime: z.enum(["morning", "afternoon", "evening"]).optional(),
  concernCategory: z.enum(["relationship", "parenting", "mental-awareness", "work-life-balance", "self-growth"]).optional(),
  concernDescription: z.string().optional(),
  consultancyConsent: z.boolean().optional(),
});

const webinarSchema = baseSchema.extend({
  hearAbout: z.enum(["social", "word-of-mouth", "website", "other"]).optional(),
  motivation: z.enum(["healing", "relationships", "stress-wellness"]).optional(),
  areaOfInterest: z.enum(["personal-growth", "relationships", "stress-balance"]).optional(),
  expectations: z.array(z.string()).optional(),
  attendedBefore: z.boolean().optional(),
  receiveUpdates: z.boolean().optional(),
  webinarConsent: z.boolean().optional(),
});

const courseSchema = baseSchema.extend({
  challenges: z.string().optional(),
  courseMotivation: z.string().optional(),
  balanceStruggles: z.string().optional(),
  courseExpectations: z.string().optional(),
  learningFormat: z.enum(["online", "in-person", "hybrid"]).optional(),
  coachingInterest: z.string().optional(),
  happinessBlocks: z.string().optional(),
  desiredResults: z.string().optional(),
  problemSolvingStyle: z.string().optional(),
  sciencesInterest: z.string().optional(),
  courseConsent: z.boolean().optional(),
});

const unifiedSchema = z.union([consultancySchema, webinarSchema, courseSchema]);

type UnifiedFormData = z.infer<typeof unifiedSchema>;

export default function UnifiedRegistration() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [registrationType, setRegistrationType] = useState<"consultancy" | "webinar" | "course">("webinar");

  const form = useForm<UnifiedFormData>({
    resolver: zodResolver(unifiedSchema),
    defaultValues: {
      registrationType: "webinar",
      gender: "prefer-not-to-say",
      expectations: [],
      attendedBefore: false,
      receiveUpdates: true,
    }
  });

  const submitMutation = useMutation({
    mutationFn: async (data: UnifiedFormData) => {
      return await apiRequest("POST", "/api/unified-registration", data);
    },
    onSuccess: (response: any) => {
      toast({
        title: "Registration Successful!",
        description: "Redirecting to payment...",
      });
      
      // Route to payment based on registration type
      const paymentData = {
        registrationType: registrationType,
        userDetails: form.getValues(),
        registrationId: response.id || 'temp-id'
      };
      
      localStorage.setItem('pendingPayment', JSON.stringify(paymentData));
      setLocation('/payment');
    },
    onError: (error: any) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: UnifiedFormData) => {
    submitMutation.mutate(data);
  };

  const watchedType = form.watch("registrationType");
  
  useEffect(() => {
    setRegistrationType(watchedType);
  }, [watchedType]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/')}
            className="absolute top-8 left-8"
            data-testid="back-button"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Registration Form
          </h1>
          <p className="text-xl text-muted-foreground">
            Complete your registration to begin your transformation journey
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Personal Information</CardTitle>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Section A: Common Header (Always Shown) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="fullName" className="flex items-center">
                    <User className="h-4 w-4 mr-2" />
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    {...form.register("fullName")}
                    data-testid="input-full-name"
                  />
                  {form.formState.errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{form.formState.errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="dateOfBirth" className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    Date of Birth *
                  </Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    {...form.register("dateOfBirth")}
                    data-testid="input-date-of-birth"
                  />
                </div>

                <div>
                  <Label htmlFor="timeOfBirth" className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    Time of Birth (Optional)
                  </Label>
                  <Input
                    id="timeOfBirth"
                    type="time"
                    {...form.register("timeOfBirth")}
                    data-testid="input-time-of-birth"
                  />
                </div>

                <div>
                  <Label htmlFor="placeOfBirth" className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    Place of Birth *
                  </Label>
                  <Input
                    id="placeOfBirth"
                    {...form.register("placeOfBirth")}
                    placeholder="City, State, Country"
                    data-testid="input-place-of-birth"
                  />
                </div>

                <div>
                  <Label>Gender *</Label>
                  <RadioGroup
                    value={form.watch("gender")}
                    onValueChange={(value) => form.setValue("gender", value as any)}
                    className="flex flex-row space-x-4 mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="prefer-not-to-say" id="prefer-not-to-say" />
                      <Label htmlFor="prefer-not-to-say">Prefer not to say</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="email" className="flex items-center">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    {...form.register("email")}
                    data-testid="input-email"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    Phone / WhatsApp *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    {...form.register("phone")}
                    placeholder="+91 98765 43210"
                    data-testid="input-phone"
                  />
                </div>

                <div>
                  <Label htmlFor="city" className="flex items-center">
                    <Globe className="h-4 w-4 mr-2" />
                    City / Location *
                  </Label>
                  <Input
                    id="city"
                    {...form.register("city")}
                    data-testid="input-city"
                  />
                </div>
              </div>

              {/* Section B: Registration Type Choice */}
              <div className="border-t pt-8">
                <h3 className="text-xl font-semibold mb-4">What would you like to register for today?</h3>
                <RadioGroup
                  value={form.watch("registrationType")}
                  onValueChange={(value) => {
                    form.setValue("registrationType", value as any);
                    setRegistrationType(value as any);
                  }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                  <Card className={`cursor-pointer transition-all ${form.watch("registrationType") === "consultancy" ? "ring-2 ring-blue-500" : ""}`}>
                    <CardContent className="p-6 text-center">
                      <RadioGroupItem value="consultancy" id="consultancy" className="mb-2" />
                      <Label htmlFor="consultancy" className="cursor-pointer">
                        <div className="font-semibold">Personal Consultancy</div>
                        <div className="text-sm text-muted-foreground">One-on-one coaching session</div>
                      </Label>
                    </CardContent>
                  </Card>

                  <Card className={`cursor-pointer transition-all ${form.watch("registrationType") === "webinar" ? "ring-2 ring-blue-500" : ""}`}>
                    <CardContent className="p-6 text-center">
                      <RadioGroupItem value="webinar" id="webinar" className="mb-2" />
                      <Label htmlFor="webinar" className="cursor-pointer">
                        <div className="font-semibold">Introductory Webinar</div>
                        <div className="text-sm text-muted-foreground">50-minute awareness session</div>
                      </Label>
                    </CardContent>
                  </Card>

                  <Card className={`cursor-pointer transition-all ${form.watch("registrationType") === "course" ? "ring-2 ring-blue-500" : ""}`}>
                    <CardContent className="p-6 text-center">
                      <RadioGroupItem value="course" id="course" className="mb-2" />
                      <Label htmlFor="course" className="cursor-pointer">
                        <div className="font-semibold">Course Interest</div>
                        <div className="text-sm text-muted-foreground">Advanced healing programs</div>
                      </Label>
                    </CardContent>
                  </Card>
                </RadioGroup>
              </div>

              {/* Section C: Conditional Sections */}
              {registrationType === "consultancy" && (
                <div className="border-t pt-8 space-y-6">
                  <h3 className="text-xl font-semibold">Consultancy Details</h3>
                  
                  <div>
                    <Label>Preferred Mode *</Label>
                    <Select onValueChange={(value) => form.setValue("preferredMode", value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="in-person">In-person</SelectItem>
                        <SelectItem value="online">Online</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Preferred Day *</Label>
                    <RadioGroup onValueChange={(value) => form.setValue("preferredDay", value as any)}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="weekdays" id="weekdays" />
                        <Label htmlFor="weekdays">Weekdays</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="weekends" id="weekends" />
                        <Label htmlFor="weekends">Weekends</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="flexible" id="flexible" />
                        <Label htmlFor="flexible">Flexible</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label>Preferred Time *</Label>
                    <RadioGroup onValueChange={(value) => form.setValue("preferredTime", value as any)}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="morning" id="morning" />
                        <Label htmlFor="morning">Morning</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="afternoon" id="afternoon" />
                        <Label htmlFor="afternoon">Afternoon</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="evening" id="evening" />
                        <Label htmlFor="evening">Evening</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label>Main Concern Category *</Label>
                    <Select onValueChange={(value) => form.setValue("concernCategory", value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your main concern" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="relationship">Relationship</SelectItem>
                        <SelectItem value="parenting">Parenting</SelectItem>
                        <SelectItem value="mental-awareness">Mental Awareness</SelectItem>
                        <SelectItem value="work-life-balance">Work-Life Balance</SelectItem>
                        <SelectItem value="self-growth">Self-growth</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="concernDescription">Describe your concern in detail</Label>
                    <Textarea
                      id="concernDescription"
                      {...form.register("concernDescription")}
                      placeholder="Please describe what you'd like to work on in your session..."
                      className="min-h-[100px]"
                    />
                  </div>
                </div>
              )}

              {registrationType === "webinar" && (
                <div className="border-t pt-8 space-y-6">
                  <h3 className="text-xl font-semibold">Webinar Information</h3>
                  
                  <div>
                    <Label>How did you hear about this webinar? *</Label>
                    <Select onValueChange={(value) => form.setValue("hearAbout", value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select one" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="social">Social Media</SelectItem>
                        <SelectItem value="word-of-mouth">Word of Mouth</SelectItem>
                        <SelectItem value="website">Website</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>What motivates you to attend? *</Label>
                    <RadioGroup onValueChange={(value) => form.setValue("motivation", value as any)}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="healing" id="healing" />
                        <Label htmlFor="healing">Healing</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="relationships" id="relationships" />
                        <Label htmlFor="relationships">Relationships</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="stress-wellness" id="stress-wellness" />
                        <Label htmlFor="stress-wellness">Stress & Wellness</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label>Current area of interest *</Label>
                    <Select onValueChange={(value) => form.setValue("areaOfInterest", value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your focus area" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal-growth">Personal Growth</SelectItem>
                        <SelectItem value="relationships">Relationships</SelectItem>
                        <SelectItem value="stress-balance">Stress Balance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="attendedBefore"
                      checked={form.watch("attendedBefore")}
                      onCheckedChange={(checked) => form.setValue("attendedBefore", checked as boolean)}
                    />
                    <Label htmlFor="attendedBefore">I have attended webinars before</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="receiveUpdates"
                      checked={form.watch("receiveUpdates")}
                      onCheckedChange={(checked) => form.setValue("receiveUpdates", checked as boolean)}
                    />
                    <Label htmlFor="receiveUpdates">I want to receive updates about future events</Label>
                  </div>
                </div>
              )}

              {registrationType === "course" && (
                <div className="border-t pt-8 space-y-6">
                  <h3 className="text-xl font-semibold">Course Interest Details</h3>
                  
                  <div>
                    <Label htmlFor="challenges">What are your current challenges?</Label>
                    <Textarea
                      id="challenges"
                      {...form.register("challenges")}
                      placeholder="Describe the challenges you're facing..."
                      className="min-h-[80px]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="courseMotivation">What motivates you to attend this course?</Label>
                    <Textarea
                      id="courseMotivation"
                      {...form.register("courseMotivation")}
                      placeholder="Share your motivation..."
                      className="min-h-[80px]"
                    />
                  </div>

                  <div>
                    <Label>Preferred learning format *</Label>
                    <Select onValueChange={(value) => form.setValue("learningFormat", value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder="How would you like to learn?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="online">Online</SelectItem>
                        <SelectItem value="in-person">In-person</SelectItem>
                        <SelectItem value="hybrid">Hybrid (Both)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="desiredResults">What results do you desire from this course?</Label>
                    <Textarea
                      id="desiredResults"
                      {...form.register("desiredResults")}
                      placeholder="Describe your expected outcomes..."
                      className="min-h-[80px]"
                    />
                  </div>
                </div>
              )}

              {/* Section D: Universal Consent (Always Shown) */}
              <div className="border-t pt-8 space-y-4">
                <h3 className="text-xl font-semibold">Agreement & Consent</h3>
                
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox id="confirmInfo" required />
                    <Label htmlFor="confirmInfo" className="text-sm leading-relaxed">
                      I confirm that all information provided is true and accurate to the best of my knowledge.
                    </Label>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox id="confidentiality" required />
                    <Label htmlFor="confidentiality" className="text-sm leading-relaxed">
                      I understand that all details shared will remain strictly confidential and will only be used for providing the requested services.
                    </Label>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox id="guidelines" required />
                    <Label htmlFor="guidelines" className="text-sm leading-relaxed">
                      I agree to follow professional guidelines and maintain respectful communication throughout the process.
                    </Label>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-8 flex justify-center">
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitMutation.isPending}
                  className="px-12 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg"
                  data-testid="submit-registration"
                >
                  {submitMutation.isPending ? "Processing..." : "Complete Registration"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}