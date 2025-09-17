
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MessageSquare, MapPin, Clock, Facebook, Instagram, Youtube, Linkedin, Send, Heart, Sparkles, Globe, Users, Star, ArrowRight } from "lucide-react";
import { contactApi } from "@/lib/api";

export default function Contact() {
  const { t } = useTranslation();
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
        title: t('contact.form.success.title') || "Message sent successfully!",
        description: t('contact.form.success.message') || "Thank you for reaching out. We'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    },
    onError: (error) => {
      toast({
        title: t('contact.form.error.title') || "Failed to send message",
        description: t('contact.form.error.message') || "Please try again later or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: t('contact.form.validation.title') || "Please fill in all fields",
        description: t('contact.form.validation.message') || "All fields are required to send your message.",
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
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-3">
      {/* Enhanced Floating Spheres Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Large floating spheres */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-rose-200/30 to-pink-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/4 -right-32 w-80 h-80 bg-gradient-to-bl from-orange-200/25 to-rose-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-32 left-1/3 w-72 h-72 bg-gradient-to-tr from-pink-200/30 to-orange-200/25 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-rose-100/20 to-pink-200/15 rounded-full blur-3xl animate-pulse delay-3000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-gradient-to-tl from-orange-300/20 to-rose-200/25 rounded-full blur-3xl animate-pulse delay-4000"></div>
        
        {/* Additional floating spheres - light transparency */}
        <div className="absolute top-10 left-1/4 w-32 h-32 bg-gradient-to-r from-rose-300/15 to-pink-200/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        <div className="absolute top-1/3 right-1/3 w-40 h-40 bg-gradient-to-bl from-orange-300/12 to-rose-200/8 rounded-full blur-2xl animate-pulse delay-1500"></div>
        <div className="absolute bottom-1/3 left-1/5 w-24 h-24 bg-gradient-to-tr from-pink-400/18 to-orange-300/12 rounded-full blur-xl animate-pulse delay-2500"></div>
        <div className="absolute top-2/3 right-1/5 w-36 h-36 bg-gradient-to-r from-rose-200/14 to-pink-300/10 rounded-full blur-2xl animate-pulse delay-3500"></div>
        <div className="absolute bottom-1/5 center w-28 h-28 bg-gradient-to-tl from-orange-200/16 to-rose-300/12 rounded-full blur-xl animate-pulse delay-4500"></div>
        
        {/* Small floating spheres for extra depth */}
        <div className="absolute top-1/5 left-2/3 w-16 h-16 bg-gradient-to-br from-rose-400/20 to-pink-300/15 rounded-full blur-lg animate-pulse delay-1200"></div>
        <div className="absolute top-3/4 left-1/2 w-20 h-20 bg-gradient-to-bl from-orange-400/18 to-rose-300/12 rounded-full blur-lg animate-pulse delay-2800"></div>
        <div className="absolute bottom-2/3 right-2/3 w-18 h-18 bg-gradient-to-tr from-pink-300/16 to-orange-200/14 rounded-full blur-lg animate-pulse delay-3800"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Creative Hero Section */}
        <section className="min-h-[60vh] flex items-center justify-center py-20 mb-20">
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-block mb-8">
              <Badge className="px-6 py-3 bg-gradient-to-r from-rose-100 to-orange-100 text-slate-700 border border-rose-200 text-lg font-semibold">
                {t('contact.hero.badge')}
              </Badge>
            </div>
            
            <h1 className="text-6xl lg:text-7xl font-bold mb-8 leading-tight" data-testid="contact-hero-title">
              <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                {t('contact.hero.title_part1')}
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-600 via-rose-600 to-pink-600 bg-clip-text text-transparent">
                {t('contact.hero.title_part2')}
              </span>
            </h1>
            
            <p className="text-2xl text-slate-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              {t('contact.hero.description')}
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <a href="https://wa.me/14705018240">
                <Button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                  <MessageSquare className="h-6 w-6 mr-2" />
                  {t('contact.hero.whatsapp_btn')}
                </Button>
              </a>
              <a href="tel:+14705018240">
                <Button variant="outline" className="border-2 border-rose-300 text-slate-700 px-8 py-4 text-lg font-semibold rounded-full hover:bg-rose-50 transition-all duration-300">
                  <Phone className="h-6 w-6 mr-2" />
                  {t('contact.hero.call_btn')}
                </Button>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-slate-600">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-rose-500" />
                <span>{t('contact.hero.trust_indicators.lives')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-orange-500" />
                <span>{t('contact.hero.trust_indicators.response')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-pink-500" />
                <span>{t('contact.hero.trust_indicators.reach')}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Methods - Creative Grid */}
        <section className="py-20 mb-20">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              {t('contact.connection_methods.title')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {t('contact.connection_methods.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* WhatsApp Card */}
            <div className="glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-500 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <div className="relative mb-8">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-xl"></div>
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto shadow-lg">
                  <MessageSquare className="h-10 w-10 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-slate-800">{t('contact.connection_methods.whatsapp.title')}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {t('contact.connection_methods.whatsapp.description')}
              </p>
              
              <Badge className="mb-6 px-4 py-2 bg-green-100 text-green-700 border border-green-200">
                {t('contact.connection_methods.whatsapp.badge')}
              </Badge>
              
              <a href="https://wa.me/14705018240" data-testid="contact-whatsapp">
                <Button className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                  {t('contact.connection_methods.whatsapp.button')}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </a>
            </div>

            {/* Phone Card */}
            <div className="glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-500 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <div className="relative mb-8">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-xl"></div>
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center mx-auto shadow-lg">
                  <Phone className="h-10 w-10 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-slate-800">{t('contact.connection_methods.phone.title')}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {t('contact.connection_methods.phone.description')}
              </p>
              
              <Badge className="mb-6 px-4 py-2 bg-blue-100 text-blue-700 border border-blue-200">
                {t('contact.connection_methods.phone.badge')}
              </Badge>
              
              <a href="tel:+14705018240" data-testid="contact-phone">
                <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                  {t('contact.connection_methods.phone.button')}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </a>
            </div>

            {/* Email Card */}
            <div className="glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-500 bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200">
              <div className="relative mb-8">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-xl"></div>
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-r from-purple-500 to-violet-500 flex items-center justify-center mx-auto shadow-lg">
                  <Mail className="h-10 w-10 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-slate-800">{t('contact.connection_methods.email.title')}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {t('contact.connection_methods.email.description')}
              </p>
              
              <Badge className="mb-6 px-4 py-2 bg-purple-100 text-purple-700 border border-purple-200">
                {t('contact.connection_methods.email.badge')}
              </Badge>
              
              <a href="mailto:info@happinezwithin.com" data-testid="contact-email">
                <Button className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                  {t('contact.connection_methods.email.button')}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>

          {/* Availability & Social Section */}
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Availability */}
            <div className="glass-card rounded-3xl p-10 bg-gradient-to-r from-rose-50 via-pink-50 to-orange-50 border border-rose-200">
              <div className="text-center mb-8">
                <Clock className="h-16 w-16 text-rose-500 mx-auto mb-4" />
                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                  {t('contact.availability.title')}
                </h3>
              </div>
              
              <div className="space-y-4 text-slate-600">
                <div className="flex justify-between items-center py-3 px-4 bg-white/50 rounded-xl border border-rose-100">
                  <span className="font-semibold">{t('contact.availability.weekdays')}</span>
                  <span>{t('contact.availability.weekdays_time')}</span>
                </div>
                <div className="flex justify-between items-center py-3 px-4 bg-white/50 rounded-xl border border-rose-100">
                  <span className="font-semibold">{t('contact.availability.sunday')}</span>
                  <span>{t('contact.availability.sunday_time')}</span>
                </div>
                
                <div className="mt-6 p-4 bg-gradient-to-r from-rose-100 to-orange-100 rounded-2xl border border-rose-200 text-center">
                  <p className="text-sm font-medium text-slate-700">
                    {t('contact.availability.global_note')}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Connect */}
            <div className="glass-card rounded-3xl p-10 bg-gradient-to-r from-pink-50 via-rose-50 to-orange-50 border border-pink-200">
              <div className="text-center mb-8">
                <Heart className="h-16 w-16 text-pink-500 mx-auto mb-4" />
                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                  {t('contact.social.title')}
                </h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <a 
                  href="https://facebook.com/happinezwithin" 
                  className="flex items-center gap-3 p-4 bg-white/50 rounded-xl border border-pink-100 hover:bg-white/80 transition-all duration-300 group"
                  target="_blank" rel="noopener noreferrer" data-testid="contact-facebook"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Facebook className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-medium text-slate-700">{t('contact.social.platforms.facebook')}</span>
                </a>

                <a 
                  href="https://instagram.com/happinezwithin" 
                  className="flex items-center gap-3 p-4 bg-white/50 rounded-xl border border-pink-100 hover:bg-white/80 transition-all duration-300 group"
                  target="_blank" rel="noopener noreferrer" data-testid="contact-instagram"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Instagram className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-medium text-slate-700">{t('contact.social.platforms.instagram')}</span>
                </a>

                <a 
                  href="https://youtube.com/happinezwithin" 
                  className="flex items-center gap-3 p-4 bg-white/50 rounded-xl border border-pink-100 hover:bg-white/80 transition-all duration-300 group"
                  target="_blank" rel="noopener noreferrer" data-testid="contact-youtube"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Youtube className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-medium text-slate-700">{t('contact.social.platforms.youtube')}</span>
                </a>

                <a 
                  href="https://linkedin.com/company/happinezwithin" 
                  className="flex items-center gap-3 p-4 bg-white/50 rounded-xl border border-pink-100 hover:bg-white/80 transition-all duration-300 group"
                  target="_blank" rel="noopener noreferrer" data-testid="contact-linkedin"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Linkedin className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-medium text-slate-700">{t('contact.social.platforms.linkedin')}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-20 mb-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                {t('contact.form.title')}
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed">
                {t('contact.form.description')}
              </p>
            </div>

            <div className="glass-card rounded-3xl p-12 bg-gradient-to-r from-rose-50 via-pink-50 to-orange-50 border border-rose-200">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-lg font-semibold text-slate-700">
                      {t('contact.form.full_name')}
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Your full name"
                      className="h-14 text-lg bg-white/80 border-2 border-rose-200 rounded-xl focus:border-rose-400 focus:ring-rose-200"
                      required
                      data-testid="contact-form-name"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-lg font-semibold text-slate-700">
                      {t('contact.form.email')}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="your@email.com"
                      className="h-14 text-lg bg-white/80 border-2 border-rose-200 rounded-xl focus:border-rose-400 focus:ring-rose-200"
                      required
                      data-testid="contact-form-email"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="message" className="text-lg font-semibold text-slate-700">
                    {t('contact.form.message')}
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder={t('contact.form.message_placeholder')}
                    rows={8}
                    className="text-lg bg-white/80 border-2 border-rose-200 rounded-xl focus:border-rose-400 focus:ring-rose-200 resize-none"
                    required
                    data-testid="contact-form-message"
                  />
                </div>
                
                <div className="text-center">
                  <Button 
                    type="submit" 
                    className="bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 text-white px-12 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                    disabled={submitContactMutation.isPending}
                    data-testid="contact-form-submit"
                  >
                    {submitContactMutation.isPending ? (
                      <>
                        <div className="animate-spin h-5 w-5 mr-2 border-2 border-white border-t-transparent rounded-full"></div>
                        {t('contact.form.sending')}
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        {t('contact.form.send_button')}
                      </>
                    )}
                  </Button>
                  
                  <p className="mt-6 text-slate-600">
                    {t('contact.form.response_note')}
                    <a href="https://wa.me/14705018240" className="text-rose-600 hover:text-rose-700 font-medium ml-1">
                      {t('contact.form.whatsapp_link')}
                    </a>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 mb-20">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              {t('contact.faq.title')}
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              {t('contact.faq.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="glass-card rounded-3xl p-8 bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200 group hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-800">{t('contact.faq.questions.q1.question')}</h3>
              <p className="text-slate-600 leading-relaxed">
                {t('contact.faq.questions.q1.answer')}
              </p>
            </div>
            
            <div className="glass-card rounded-3xl p-8 bg-gradient-to-br from-pink-50 to-orange-50 border border-pink-200 group hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-orange-500 rounded-xl flex items-center justify-center mb-6">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-800">{t('contact.faq.questions.q2.question')}</h3>
              <p className="text-slate-600 leading-relaxed">
                {t('contact.faq.questions.q2.answer')}
              </p>
            </div>
            
            <div className="glass-card rounded-3xl p-8 bg-gradient-to-br from-orange-50 to-rose-50 border border-orange-200 group hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-rose-500 rounded-xl flex items-center justify-center mb-6">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-800">{t('contact.faq.questions.q3.question')}</h3>
              <p className="text-slate-600 leading-relaxed">
                {t('contact.faq.questions.q3.answer')}
              </p>
            </div>
            
            <div className="glass-card rounded-3xl p-8 bg-gradient-to-br from-rose-50 to-orange-50 border border-rose-200 group hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-orange-500 rounded-xl flex items-center justify-center mb-6">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-800">{t('contact.faq.questions.q4.question')}</h3>
              <p className="text-slate-600 leading-relaxed">
                {t('contact.faq.questions.q4.answer')}
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
