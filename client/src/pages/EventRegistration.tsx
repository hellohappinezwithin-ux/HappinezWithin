import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Calendar, Clock, MapPin, Users, Camera, Upload, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ObjectUploader } from "@/components/ObjectUploader";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery } from "@tanstack/react-query";

const eventRegistrationSchema = z.object({
  // Personal Information
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  age: z.string().min(1, "Age is required"),
  gender: z.string().min(1, "Please select your gender"),
  city: z.string().min(2, "City is required"),
  
  // Event-specific Information
  meditationExperience: z.string().min(1, "Please select your experience level"),
  reasonForJoining: z.string().min(10, "Please tell us why you want to join"),
  expectations: z.string().optional(),
  specialRequirements: z.string().optional(),
  
  // Availability & Communication
  timeZone: z.string().min(1, "Please select your time zone"),
  communicationPreference: z.string().min(1, "Please select your preference"),
  emergencyContact: z.string().min(10, "Emergency contact is required"),
  
  // Photo and Consent
  profilePhoto: z.string().optional(),
  consent: z.boolean().refine(val => val === true, "You must agree to participate"),
  privacyAgreement: z.boolean().refine(val => val === true, "You must agree to privacy policy"),
});

type EventRegistrationForm = z.infer<typeof eventRegistrationSchema>;

export default function EventRegistration() {
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<EventRegistrationForm>({
    resolver: zodResolver(eventRegistrationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
      city: "",
      meditationExperience: "",
      reasonForJoining: "",
      expectations: "",
      specialRequirements: "",
      timeZone: "",
      communicationPreference: "",
      emergencyContact: "",
      profilePhoto: "",
      consent: false,
      privacyAgreement: false,
    },
  });

  const submitRegistration = useMutation({
    mutationFn: async (data: EventRegistrationForm) => {
      const registrationData = {
        ...data,
        profilePhoto: uploadedPhotoUrl,
        eventId: "monthly-meditation-circle",
        eventTitle: "Monthly Meditation Circle",
        type: "event",
        registrationDate: new Date().toISOString(),
      };

      const response = await fetch("/api/unified-registration", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registrationData),
      });

      if (!response.ok) {
        throw new Error("Registration failed");
      }

      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Registration Successful!",
        description: "Welcome to the Monthly Meditation Circle. You'll receive a confirmation email shortly.",
      });
    },
    onError: (error) => {
      toast({
        title: "Registration Failed",
        description: "Please try again or contact support if the issue persists.",
        variant: "destructive",
      });
      console.error("Registration error:", error);
    },
  });

  const handlePhotoUpload = (photoUrl: string) => {
    setUploadedPhotoUrl(photoUrl);
    form.setValue("profilePhoto", photoUrl);
  };

  const onSubmit = (data: EventRegistrationForm) => {
    submitRegistration.mutate(data);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Complete!</h2>
            <p className="text-gray-600 mb-4">
              Thank you for joining our Monthly Meditation Circle. You'll receive a confirmation email with event details.
            </p>
            <Button onClick={() => window.location.href = "/"} className="w-full">
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Event Information Header */}
        <Card className="mb-8 overflow-hidden">
          <div className="h-48 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-3xl font-bold mb-2">Monthly Meditation Circle</h1>
              <p className="text-lg opacity-90">Join our regular meditation practice for deeper spiritual connection</p>
            </div>
          </div>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-medium">Thursday, August 21, 2025</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Time</p>
                  <p className="font-medium">6:00 PM • 1.5 hours</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">Online</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm text-gray-500">Availability</p>
                  <p className="font-medium">18 seats left</p>
                </div>
              </div>
            </div>
            <div className="mt-4 p-4 bg-green-50 rounded-lg">
              <p className="text-lg font-semibold text-green-800">Free Event</p>
              <p className="text-sm text-green-600">Group Session - Open to all experience levels</p>
            </div>
          </CardContent>
        </Card>

        {/* Registration Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Event Registration</CardTitle>
            <p className="text-gray-600">Please fill out all required information to secure your spot.</p>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 234 567 8900" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age *</FormLabel>
                          <FormControl>
                            <Input placeholder="25" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="non-binary">Non-binary</SelectItem>
                              <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City *</FormLabel>
                        <FormControl>
                          <Input placeholder="Your city" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Profile Photo Upload */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Profile Photo (Optional)</h3>
                  <p className="text-sm text-gray-600">Upload a photo to help us recognize you during the session</p>
                  <ObjectUploader
                    onUploadComplete={handlePhotoUpload}
                    acceptedFileTypes={["image/jpeg", "image/png", "image/webp"]}
                    maxFileSizeMB={5}
                    className="w-full"
                  />
                </div>

                {/* Event-Specific Questions */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">About Your Practice</h3>
                  
                  <FormField
                    control={form.control}
                    name="meditationExperience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Meditation Experience *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your experience level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="complete-beginner">Complete Beginner</SelectItem>
                            <SelectItem value="some-experience">Some Experience (1-6 months)</SelectItem>
                            <SelectItem value="intermediate">Intermediate (6 months - 2 years)</SelectItem>
                            <SelectItem value="experienced">Experienced (2+ years)</SelectItem>
                            <SelectItem value="advanced">Advanced Practitioner</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="reasonForJoining"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Why do you want to join this meditation circle? *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Share your motivation and what you hope to gain from this experience..."
                            className="min-h-[100px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="expectations"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What are your expectations from this session?</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Optional: Let us know what you're hoping to achieve or learn..."
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="specialRequirements"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Any special requirements or health considerations?</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Optional: Any physical limitations, health conditions, or special needs we should be aware of..."
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Technical & Communication */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Communication & Technical Details</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="timeZone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Time Zone *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your time zone" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="ist">IST (India Standard Time)</SelectItem>
                              <SelectItem value="est">EST (Eastern Standard Time)</SelectItem>
                              <SelectItem value="pst">PST (Pacific Standard Time)</SelectItem>
                              <SelectItem value="gmt">GMT (Greenwich Mean Time)</SelectItem>
                              <SelectItem value="cst">CST (Central Standard Time)</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="communicationPreference"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Communication Method *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="How should we contact you?" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="email">Email</SelectItem>
                              <SelectItem value="whatsapp">WhatsApp</SelectItem>
                              <SelectItem value="phone">Phone Call</SelectItem>
                              <SelectItem value="sms">SMS</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="emergencyContact"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Emergency Contact Number *</FormLabel>
                        <FormControl>
                          <Input placeholder="Emergency contact phone number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Consent & Privacy */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Consent & Privacy</h3>
                  
                  <FormField
                    control={form.control}
                    name="consent"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I agree to participate in the Monthly Meditation Circle *
                          </FormLabel>
                          <p className="text-sm text-muted-foreground">
                            I understand that this is an online meditation session and I participate at my own discretion.
                          </p>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="privacyAgreement"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I agree to the privacy policy and data usage terms *
                          </FormLabel>
                          <p className="text-sm text-muted-foreground">
                            Your information will be used solely for event management and communication purposes.
                          </p>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="pt-4">
                  <Button 
                    type="submit" 
                    className="w-full text-lg py-6 gradient-bg"
                    disabled={submitRegistration.isPending}
                  >
                    {submitRegistration.isPending ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Registering...
                      </>
                    ) : (
                      "Complete Registration"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}