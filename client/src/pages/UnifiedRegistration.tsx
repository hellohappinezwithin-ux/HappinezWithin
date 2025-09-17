
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from 'react-i18next';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery } from "@tanstack/react-query";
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
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin, User, Mail, Phone, Globe } from "lucide-react";
import { webinarApi } from "@/lib/api";
import { getUnifiedSchema, UnifiedFormData } from "@/lib/validation-schemas";
import { SubmitHandler } from "react-hook-form";

export default function UnifiedRegistration() {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [registrationType, setRegistrationType] = useState<"consultancy" | "webinar" | "course">("webinar");
  const [selectedWebinarId, setSelectedWebinarId] = useState<string | null>(null);

  // Create dynamic validation schema that updates when language changes
  const validationSchema = useMemo(() => {
    return getUnifiedSchema(t, registrationType);
  }, [t, registrationType, i18n.language]);

  // Fetch webinars to show selected webinar details
  const { data: webinars = [] } = useQuery({
    queryKey: ["/api/webinars"],
    queryFn: () => webinarApi.getAll(),
    enabled: registrationType === "webinar"
  });

  const selectedWebinar = webinars.find((w: any) => w.id === selectedWebinarId);

  // Read URL parameters and scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const urlParams = new URLSearchParams(window.location.search);
    const typeParam = urlParams.get('type');
    const webinarIdParam = urlParams.get('webinarId');
    
    if (typeParam) {
      setRegistrationType(typeParam as "consultancy" | "webinar" | "course");
    }
    if (webinarIdParam) {
      setSelectedWebinarId(webinarIdParam);
    }
  }, []);

  const form = useForm<UnifiedFormData>({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      registrationType: "webinar",
      gender: "prefer-not-to-say",
    } as Partial<UnifiedFormData>
  });

  const submitMutation = useMutation({
    mutationFn: async (data: UnifiedFormData) => {
      // Structure the data correctly for the backend
      const userData = {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        city: data.city,
        ...(data as any) // Cast to any to access all properties
      };

      const requestData = {
        registrationType: data.registrationType,
        userData: userData,
        webinarId: selectedWebinarId
      };

      const response = await fetch("/api/unified-registration", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    },
    onSuccess: (response: any) => {
      // Check if it's a free webinar or paid service
      if (registrationType === 'webinar') {
        // Free webinar - show success message
        toast({
          title: t('forms.unified_registration.success.title'),
          description: t('forms.unified_registration.success.message'),
        });
        
        // Navigate to success page for free webinar
        setLocation('/registration-success?type=webinar&free=true');
      } else {
        // Paid service - redirect to payment page
        toast({
          title: t('forms.unified_registration.success.title'),
          description: "Please complete payment to confirm your booking.",
        });
        
        // Navigate to payment page with registration details
        const searchParams = new URLSearchParams({
          service: registrationType,
          registrationId: response.id || 'unknown'
        });
        setLocation(`/payment?${searchParams.toString()}`);
      }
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-6 md:py-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-8 -left-4 w-40 h-40 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse delay-2000"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 relative">
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/')}
            className="absolute -top-4 left-0 md:top-0 md:left-0 hover:bg-white/20 backdrop-blur-sm"
            data-testid="back-button"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Back to Home</span>
            <span className="sm:hidden">Back</span>
          </Button>
          
          <div className="space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {t('forms.unified_registration.header.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t('forms.unified_registration.header.subtitle')}
            </p>
          </div>
        </div>

        {/* Selected Webinar Display */}
        {selectedWebinar && (
          <Card className="shadow-lg border-0 bg-gradient-to-r from-rose-50 to-orange-50 mb-6">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                {selectedWebinar.imagePath && (
                  <img 
                    src={selectedWebinar.imagePath} 
                    alt={selectedWebinar.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                )}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-rose-800 mb-1">
                    {selectedWebinar.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-2">
                    {selectedWebinar.shortDescription}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(selectedWebinar.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {selectedWebinar.duration} {t('time.minutes')}
                    </div>
                    <div className="font-semibold text-green-600">
                      {selectedWebinar.price}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8">
            <CardTitle className="text-2xl md:text-3xl text-center font-light tracking-wide">
              {t('forms.unified_registration.header.title')}
            </CardTitle>
            <p className="text-center text-blue-100 mt-2 text-sm md:text-base">
              {t('forms.unified_registration.header.subtitle')}
            </p>
          </CardHeader>
          
          <CardContent className="p-6 md:p-8 lg:p-10">
            <form 
              key={`${i18n.language}-${registrationType}`}
              onSubmit={form.handleSubmit(onSubmit)} 
              className="space-y-10"
            >
              
              {/* Section A: Common Header (Always Shown) */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                    {t('forms.unified_registration.sections.personal_info.title')}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base">
                    {t('forms.unified_registration.sections.personal_info.subtitle')}
                  </p>
                </div>
                
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-3">
                  <Label htmlFor="fullName" className="flex items-center text-sm font-medium text-gray-700">
                    <User className="h-4 w-4 mr-2 text-blue-600" />
                    {t('forms.unified_registration.fields.full_name.label')}
                  </Label>
                  <Input
                    id="fullName"
                    {...form.register("fullName")}
                    className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder={t('forms.unified_registration.fields.full_name.placeholder')}
                    data-testid="input-full-name"
                  />
                  {form.formState.errors.fullName && (
                    <p className="text-red-500 text-sm flex items-center">
                      <span className="mr-1">⚠️</span>
                      {form.formState.errors.fullName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-3">
                  <Label htmlFor="dateOfBirth" className="flex items-center text-sm font-medium text-gray-700">
                    <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                    {t('forms.unified_registration.fields.date_of_birth.label')}
                  </Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    {...form.register("dateOfBirth")}
                    className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    data-testid="input-date-of-birth"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="timeOfBirth" className="flex items-center text-sm font-medium text-gray-700">
                    <Clock className="h-4 w-4 mr-2 text-blue-600" />
                    {t('forms.unified_registration.fields.time_of_birth.label')}
                  </Label>
                  <Input
                    id="timeOfBirth"
                    type="time"
                    {...form.register("timeOfBirth")}
                    className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    data-testid="input-time-of-birth"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="placeOfBirth" className="flex items-center text-sm font-medium text-gray-700">
                    <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                    {t('forms.unified_registration.fields.place_of_birth.label')}
                  </Label>
                  <Input
                    id="placeOfBirth"
                    {...form.register("placeOfBirth")}
                    className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder={t('forms.unified_registration.fields.place_of_birth.placeholder')}
                    data-testid="input-place-of-birth"
                  />
                </div>

                <div className="space-y-3 lg:col-span-2">
                  <Label className="text-sm font-medium text-gray-700">{t('forms.unified_registration.fields.gender.label')}</Label>
                  <RadioGroup
                    value={form.watch("gender")}
                    onValueChange={(value) => form.setValue("gender", value as any)}
                    className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" className="text-blue-600" />
                      <Label htmlFor="male" className="cursor-pointer">{t('forms.unified_registration.fields.gender.options.male')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" className="text-blue-600" />
                      <Label htmlFor="female" className="cursor-pointer">{t('forms.unified_registration.fields.gender.options.female')}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="prefer-not-to-say" id="prefer-not-to-say" className="text-blue-600" />
                      <Label htmlFor="prefer-not-to-say" className="cursor-pointer">{t('forms.unified_registration.fields.gender.options.prefer_not_to_say')}</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="email" className="flex items-center text-sm font-medium text-gray-700">
                    <Mail className="h-4 w-4 mr-2 text-blue-600" />
                    {t('forms.unified_registration.fields.email.label')}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    {...form.register("email")}
                    className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder={t('forms.unified_registration.fields.email.placeholder')}
                    data-testid="input-email"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="phone" className="flex items-center text-sm font-medium text-gray-700">
                    <Phone className="h-4 w-4 mr-2 text-blue-600" />
                    {t('forms.unified_registration.fields.phone.label')}
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    {...form.register("phone")}
                    className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder={t('forms.unified_registration.fields.phone.placeholder')}
                    data-testid="input-phone"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="city" className="flex items-center text-sm font-medium text-gray-700">
                    <Globe className="h-4 w-4 mr-2 text-blue-600" />
                    {t('forms.unified_registration.fields.city.label')}
                  </Label>
                  <Input
                    id="city"
                    {...form.register("city")}
                    className="h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder={t('forms.unified_registration.fields.city.placeholder')}
                    data-testid="input-city"
                  />
                </div>
              </div>
              </div>

              {/* Section B: Registration Type Choice */}
              <div className="space-y-6 border-t border-gray-200 pt-8">
                <div className="text-center space-y-3">
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-800">
                    {t('forms.unified_registration.sections.service_selection.title')}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base">
                    {t('forms.unified_registration.sections.service_selection.subtitle')}
                  </p>
                </div>
                
                <RadioGroup
                  value={form.watch("registrationType")}
                  onValueChange={(value) => {
                    form.setValue("registrationType", value as any);
                    setRegistrationType(value as any);
                  }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
                >
                  <Card className={`cursor-pointer transition-all duration-300 hover:shadow-lg border-2 ${
                    form.watch("registrationType") === "consultancy" 
                      ? "ring-2 ring-blue-500 border-blue-500 bg-blue-50" 
                      : "border-gray-200 hover:border-blue-300"
                  }`}>
                    <CardContent className="p-6 text-center relative">
                      <RadioGroupItem 
                        value="consultancy" 
                        id="consultancy" 
                        className="absolute top-4 right-4 text-blue-600" 
                      />
                      <div className="space-y-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                          <User className="h-6 w-6 text-white" />
                        </div>
                        <Label htmlFor="consultancy" className="cursor-pointer block">
                          <div className="font-semibold text-lg text-gray-800">{t('forms.unified_registration.service_types.consultancy.title')}</div>
                          <div className="text-sm text-gray-600 mt-1">{t('forms.unified_registration.service_types.consultancy.description')}</div>
                          <div className="text-xs text-blue-600 font-medium mt-2">{t('forms.unified_registration.service_types.consultancy.price')}</div>
                        </Label>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className={`cursor-pointer transition-all duration-300 hover:shadow-lg border-2 ${
                    form.watch("registrationType") === "webinar" 
                      ? "ring-2 ring-blue-500 border-blue-500 bg-blue-50" 
                      : "border-gray-200 hover:border-blue-300"
                  }`}>
                    <CardContent className="p-6 text-center relative">
                      <RadioGroupItem 
                        value="webinar" 
                        id="webinar" 
                        className="absolute top-4 right-4 text-blue-600" 
                      />
                      <div className="space-y-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto">
                          <Globe className="h-6 w-6 text-white" />
                        </div>
                        <Label htmlFor="webinar" className="cursor-pointer block">
                          <div className="font-semibold text-lg text-gray-800">{t('forms.unified_registration.service_types.webinar.title')}</div>
                          <div className="text-sm text-gray-600 mt-1">{t('forms.unified_registration.service_types.webinar.description')}</div>
                          <div className="text-xs text-green-600 font-medium mt-2">{t('forms.unified_registration.service_types.webinar.price')}</div>
                        </Label>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className={`cursor-pointer transition-all duration-300 hover:shadow-lg border-2 ${
                    form.watch("registrationType") === "course" 
                      ? "ring-2 ring-blue-500 border-blue-500 bg-blue-50" 
                      : "border-gray-200 hover:border-blue-300"
                  }`}>
                    <CardContent className="p-6 text-center relative">
                      <RadioGroupItem 
                        value="course" 
                        id="course" 
                        className="absolute top-4 right-4 text-blue-600" 
                      />
                      <div className="space-y-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto">
                          <Calendar className="h-6 w-6 text-white" />
                        </div>
                        <Label htmlFor="course" className="cursor-pointer block">
                          <div className="font-semibold text-lg text-gray-800">{t('forms.unified_registration.service_types.course.title')}</div>
                          <div className="text-sm text-gray-600 mt-1">{t('forms.unified_registration.service_types.course.description')}</div>
                          <div className="text-xs text-purple-600 font-medium mt-2">{t('forms.unified_registration.service_types.course.price')}</div>
                        </Label>
                      </div>
                    </CardContent>
                  </Card>
                </RadioGroup>
              </div>

              {/* Section C: Conditional Sections */}
              {registrationType === "consultancy" && (
                <div className="border-t border-gray-200 pt-8 space-y-8 bg-gradient-to-r from-blue-50 to-purple-50 -mx-6 md:-mx-8 lg:-mx-10 px-6 md:px-8 lg:px-10 py-8 rounded-lg">
                  <div className="text-center">
                    <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                      {t('forms.unified_registration.sections.consultancy.title')}
                    </h3>
                    <p className="text-gray-600 text-sm md:text-base">
                      {t('forms.unified_registration.sections.consultancy.subtitle')}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-gray-700">{t('forms.unified_registration.fields.preferred_mode.label')}</Label>
                    <Select onValueChange={(value) => form.setValue("preferredMode", value as any)}>
                      <SelectTrigger className="h-12 text-base border-gray-300 focus:border-blue-500">
                        <SelectValue placeholder={t('forms.unified_registration.fields.preferred_mode.placeholder')} />
                      </SelectTrigger>
                      <SelectContent className="z-50 bg-white border border-gray-200 rounded-md shadow-lg">
                        <SelectItem value="in-person" className="py-3 px-4 hover:bg-blue-50">
                          🏠 {t('forms.unified_registration.fields.preferred_mode.options.in_person')}
                        </SelectItem>
                        <SelectItem value="online" className="py-3 px-4 hover:bg-blue-50">
                          💻 {t('forms.unified_registration.fields.preferred_mode.options.online')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-gray-700">{t('forms.unified_registration.fields.preferred_day.label')}</Label>
                    <RadioGroup 
                      onValueChange={(value) => form.setValue("preferredDay", value as any)}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                    >
                      <Card className="p-4 cursor-pointer hover:bg-blue-50 border">
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="weekdays" id="weekdays" className="text-blue-600" />
                          <Label htmlFor="weekdays" className="cursor-pointer font-medium">📅 {t('forms.unified_registration.fields.preferred_day.options.weekdays')}</Label>
                        </div>
                      </Card>
                      <Card className="p-4 cursor-pointer hover:bg-blue-50 border">
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="weekends" id="weekends" className="text-blue-600" />
                          <Label htmlFor="weekends" className="cursor-pointer font-medium">🏖️ {t('forms.unified_registration.fields.preferred_day.options.weekends')}</Label>
                        </div>
                      </Card>
                      <Card className="p-4 cursor-pointer hover:bg-blue-50 border">
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="flexible" id="flexible" className="text-blue-600" />
                          <Label htmlFor="flexible" className="cursor-pointer font-medium">🕐 {t('forms.unified_registration.fields.preferred_day.options.flexible')}</Label>
                        </div>
                      </Card>
                    </RadioGroup>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-gray-700">{t('forms.unified_registration.fields.preferred_time.label')}</Label>
                    <RadioGroup 
                      onValueChange={(value) => form.setValue("preferredTime", value as any)}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                    >
                      <Card className="p-4 cursor-pointer hover:bg-blue-50 border">
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="morning" id="morning" className="text-blue-600" />
                          <Label htmlFor="morning" className="cursor-pointer font-medium">🌅 {t('forms.unified_registration.fields.preferred_time.options.morning')}</Label>
                        </div>
                      </Card>
                      <Card className="p-4 cursor-pointer hover:bg-blue-50 border">
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="afternoon" id="afternoon" className="text-blue-600" />
                          <Label htmlFor="afternoon" className="cursor-pointer font-medium">☀️ {t('forms.unified_registration.fields.preferred_time.options.afternoon')}</Label>
                        </div>
                      </Card>
                      <Card className="p-4 cursor-pointer hover:bg-blue-50 border">
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="evening" id="evening" className="text-blue-600" />
                          <Label htmlFor="evening" className="cursor-pointer font-medium">🌙 {t('forms.unified_registration.fields.preferred_time.options.evening')}</Label>
                        </div>
                      </Card>
                    </RadioGroup>
                  </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-gray-700">{t('forms.unified_registration.fields.concern_category.label')}</Label>
                    <Select onValueChange={(value) => form.setValue("concernCategory", value as any)}>
                      <SelectTrigger className="h-12 text-base border-gray-300 focus:border-blue-500">
                        <SelectValue placeholder={t('forms.unified_registration.fields.concern_category.placeholder')} />
                      </SelectTrigger>
                      <SelectContent className="z-50 bg-white border border-gray-200 rounded-md shadow-lg">
                        <SelectItem value="relationship" className="py-3 px-4 hover:bg-blue-50">
                          💕 {t('forms.unified_registration.fields.concern_category.options.relationship')}
                        </SelectItem>
                        <SelectItem value="parenting" className="py-3 px-4 hover:bg-blue-50">
                          👶 {t('forms.unified_registration.fields.concern_category.options.parenting')}
                        </SelectItem>
                        <SelectItem value="mental-awareness" className="py-3 px-4 hover:bg-blue-50">
                          🧠 {t('forms.unified_registration.fields.concern_category.options.mental_awareness')}
                        </SelectItem>
                        <SelectItem value="work-life-balance" className="py-3 px-4 hover:bg-blue-50">
                          ⚖️ {t('forms.unified_registration.fields.concern_category.options.work_life_balance')}
                        </SelectItem>
                        <SelectItem value="self-growth" className="py-3 px-4 hover:bg-blue-50">
                          🌱 {t('forms.unified_registration.fields.concern_category.options.self_growth')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="concernDescription" className="text-sm font-medium text-gray-700">
                      {t('forms.unified_registration.fields.concern_description.label')}
                    </Label>
                    <Textarea
                      id="concernDescription"
                      {...form.register("concernDescription")}
                      placeholder={t('forms.unified_registration.fields.concern_description.placeholder')}
                      className="min-h-[120px] text-base border-gray-300 focus:border-blue-500 focus:ring-blue-500 resize-none"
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
                        <Label htmlFor="stress-wellness">{t('forms.unified_registration.fields.webinar_experience.label')}</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label>{t('forms.unified_registration.fields.area_of_interest.label')}</Label>
                    <Select onValueChange={(value) => form.setValue("areaOfInterest", value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder={t('forms.unified_registration.fields.area_of_interest.placeholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal-growth">{t('forms.unified_registration.fields.area_of_interest.options.personal_growth')}</SelectItem>
                        <SelectItem value="relationships">{t('forms.unified_registration.fields.area_of_interest.options.relationships')}</SelectItem>
                        <SelectItem value="stress-balance">{t('forms.unified_registration.fields.area_of_interest.options.stress_balance')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="attendedBefore"
                      checked={form.watch("attendedBefore")}
                      onCheckedChange={(checked) => form.setValue("attendedBefore", checked as boolean)}
                    />
                    <Label htmlFor="attendedBefore">{t('forms.unified_registration.fields.attended_before.label')}</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="receiveUpdates"
                      checked={form.watch("receiveUpdates")}
                      onCheckedChange={(checked) => form.setValue("receiveUpdates", checked as boolean)}
                    />
                    <Label htmlFor="receiveUpdates">{t('forms.unified_registration.fields.receive_updates.label')}</Label>
                  </div>
                </div>
              )}

              {registrationType === "course" && (
                <div className="border-t pt-8 space-y-6">
                  <h3 className="text-xl font-semibold">{t('forms.unified_registration.sections.course.title')}</h3>
                  
                  <div>
                    <Label htmlFor="challenges">{t('forms.unified_registration.fields.challenges.label')}</Label>
                    <Textarea
                      id="challenges"
                      {...form.register("challenges")}
                      placeholder={t('forms.unified_registration.fields.challenges.placeholder')}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="courseMotivation">{t('forms.unified_registration.fields.course_motivation.label')}</Label>
                    <Textarea
                      id="courseMotivation"
                      {...form.register("courseMotivation")}
                      placeholder={t('forms.unified_registration.fields.course_motivation.placeholder')}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div>
                    <Label>{t('forms.unified_registration.fields.learning_format.label')}</Label>
                    <Select onValueChange={(value) => form.setValue("learningFormat", value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder={t('forms.unified_registration.fields.learning_format.placeholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="online">{t('forms.unified_registration.fields.learning_format.options.online')}</SelectItem>
                        <SelectItem value="in-person">{t('forms.unified_registration.fields.learning_format.options.in_person')}</SelectItem>
                        <SelectItem value="hybrid">{t('forms.unified_registration.fields.learning_format.options.hybrid')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="desiredResults">{t('forms.unified_registration.fields.desired_results.label')}</Label>
                    <Textarea
                      id="desiredResults"
                      {...form.register("desiredResults")}
                      placeholder={t('forms.unified_registration.fields.desired_results.placeholder')}
                      className="min-h-[80px]"
                    />
                  </div>
                </div>
              )}

              {/* Section D: Universal Consent (Always Shown) */}
              <div className="border-t pt-8 space-y-4">
                <h3 className="text-xl font-semibold">{t('forms.unified_registration.sections.agreement.title')}</h3>
                
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox id="confirmInfo" required />
                    <Label htmlFor="confirmInfo" className="text-sm leading-relaxed">
                      {t('forms.unified_registration.sections.agreement.info_accuracy')}
                    </Label>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox id="confidentiality" required />
                    <Label htmlFor="confidentiality" className="text-sm leading-relaxed">
                      {t('forms.unified_registration.sections.agreement.confidentiality')}
                    </Label>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox id="guidelines" required />
                    <Label htmlFor="guidelines" className="text-sm leading-relaxed">
                      {t('forms.unified_registration.sections.agreement.guidelines')}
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
                  className="w-full sm:w-auto px-8 md:px-12 py-4 text-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                  data-testid="submit-registration"
                >
                  {submitMutation.isPending ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      {t('forms.unified_registration.buttons.submitting')}
                    </>
                  ) : (
                    <>
                      {t('forms.unified_registration.buttons.submit')}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
