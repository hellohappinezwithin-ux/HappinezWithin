import { Link } from "wouter";
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { 
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  Star,
  Brain,
  Home,
  Briefcase,
  Sprout,
  Scale,
  Users,
  TriangleAlert,
  ArrowRightLeft,
  Mic,
  UsersRound,
  BarChart3,
  Sparkles,
  Heart,
  GraduationCap,
  Award,
  Baby,
  UserCheck,
  Building,
  Smile,
  Zap,
  Target,
  Lightbulb,
  Shield,
  BookOpen,
  Quote
} from "lucide-react";

import photo from "@assets/photo.png";

import book from "@assets/book.png";

import WhatsApp_Image_2025_09_17_at_12_39_41_643b49da from "@assets/WhatsApp Image 2025-09-17 at 12.39.41_643b49da.jpg";

import Honoured_to_meet_Padma_Shri_Shri_Tushar_Shukla_ji_today_One_of_the_most_celebrated_names_in_cont from "@assets/Honoured to meet Padma Shri Shri Tushar Shukla ji today.One of the most celebrated names in cont.jpg";

import CHAKRA from "@assets/CHAKRA.png";

import WhatsApp_Image_2025_07_30_at_8_58_16_AM_1753947603288_C224xjkw from "@assets/WhatsApp Image 2025-07-30 at 8.58.16 AM_1753947603288-C224xjkw.jpeg";

import _12 from "@assets/12.png";

import _11 from "@assets/11.png";

// Define the EventsSection component here
function EventsSection() {
  const { t } = useTranslation();

  // Fetch real events from API  
  const { data: eventsData = [] } = useQuery({
    queryKey: ["/api/webinars"],
  });

  // Only show admin-created webinars, limit to 4 for landing page
  const upcomingEvents = Array.isArray(eventsData) ? eventsData.filter(event => event.isActive).slice(0, 4) : [];

  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
      {upcomingEvents.map((webinar: any, index: number) => (
        <div key={webinar.id} className="glass-card rounded-3xl overflow-hidden glass-hover">
          <div className="aspect-video relative">
            {webinar.imagePath ? (
              <img 
                src={webinar.imagePath.startsWith('/objects/') 
                  ? `/api/serve${webinar.imagePath}` 
                  : webinar.imagePath
                } 
                alt={webinar.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.log('Landing image failed to load:', webinar.imagePath);
                  e.currentTarget.style.display = 'none';
                  const placeholder = e.currentTarget.nextElementSibling;
                  if (placeholder) placeholder.style.display = 'flex';
                }}
              />
            ) : null}
            <div 
              className={`flex items-center justify-center h-full bg-gradient-to-br from-rose-200/30 to-orange-200/20 ${webinar.imagePath ? 'hidden' : 'flex'}`}
              style={{ display: webinar.imagePath ? 'none' : 'flex' }}
            >
              <div className="text-center text-slate-500">
                <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">{t('labels.image_placeholder')}</p>
              </div>
            </div>
            <div className="absolute top-4 left-4 flex gap-2">
              {webinar.isFeatured && (
                <Badge className="bg-pink-500/90 text-white px-3 py-1 backdrop-blur-sm">
                  {t('events.featured')}
                </Badge>
              )}
              <Badge className="glass-button text-white px-3 py-1 backdrop-blur-sm">
                {webinar.isOnline ? t('events.online') : t('events.in_person')}
              </Badge>
            </div>
            <div className="absolute top-4 right-4">
              <Badge className="bg-green-600/90 text-white px-3 py-1 backdrop-blur-sm font-bold">
                {webinar.price}
              </Badge>
            </div>
          </div>
          <div className="p-6">
            <h3 className="heading-secondary text-xl mb-3 text-slate-800">
              {webinar.title}
            </h3>
            <p className="text-body text-slate-600 mb-6 line-clamp-3">
              {webinar.description}
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-slate-600">
                <Calendar className="h-4 w-4 mr-3" />
                {new Date(webinar.date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
              <div className="flex items-center text-sm text-slate-600">
                <Clock className="h-4 w-4 mr-3" />
                <span>{webinar.duration} {t('labels.minutes')} {t('labels.duration')}</span>
              </div>
              {webinar.location && (
                <div className="flex items-center text-sm text-slate-600">
                  <MapPin className="h-4 w-4 mr-3" />
                  {webinar.location}
                </div>
              )}
            </div>
            <Link href={`/register?webinarId=${webinar.id}&type=webinar`}>
              <Button className="w-full glass-button rounded-xl" data-testid={`event-register-${webinar.id}`}>
                {webinar.ctaButtonText || t('events.register')}
              </Button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Landing() {
  const { t } = useTranslation();

  // Fetch real services from API
  const { data: servicesData = [] } = useQuery({
    queryKey: ["/api/services"],
  });

  // Icon mapping for services
  const iconMap: Record<string, any> = {
    BarChart3, Sparkles, Heart, Star, GraduationCap, Users, Mic, 
    UsersRound, CheckCircle, Briefcase, Brain, Sprout
  };

  // Transform services data with type safety
  const services = Array.isArray(servicesData) ? servicesData.slice(0, 6).map((service: any) => ({
    ...service,
    icon: iconMap[service.iconName] || CheckCircle,
  })) : [];

  const beneficiaryGroups = [
    {
      icon: GraduationCap,
      title: t('beneficiaries.groups.students.title'),
      subtitle: t('beneficiaries.groups.students.subtitle'),
      description: t('beneficiaries.groups.students.description'),
      benefits: t('beneficiaries.groups.students.features', { returnObjects: true }) as string[],
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50"
    },
    {
      icon: Heart,
      title: t('beneficiaries.groups.couples.title'),
      subtitle: t('beneficiaries.groups.couples.subtitle'),
      description: t('beneficiaries.groups.couples.description'),
      benefits: t('beneficiaries.groups.couples.features', { returnObjects: true }) as string[],
      color: "from-rose-500 to-pink-500", 
      bgColor: "from-rose-50 to-pink-50"
    },
    {
      icon: Users,
      title: t('beneficiaries.groups.families.title'),
      subtitle: t('beneficiaries.groups.families.subtitle'),
      description: t('beneficiaries.groups.families.description'),
      benefits: t('beneficiaries.groups.families.features', { returnObjects: true }) as string[],
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50"
    },
    {
      icon: Briefcase,
      title: t('beneficiaries.groups.entrepreneurs.title'),
      subtitle: t('beneficiaries.groups.entrepreneurs.subtitle'),
      description: t('beneficiaries.groups.entrepreneurs.description'),
      benefits: t('beneficiaries.groups.entrepreneurs.features', { returnObjects: true }) as string[],
      color: "from-orange-500 to-amber-500",
      bgColor: "from-orange-50 to-amber-50"
    },
    {
      icon: Baby,
      title: t('beneficiaries.groups.new_parents.title'),
      subtitle: t('beneficiaries.groups.new_parents.subtitle'),
      description: t('beneficiaries.groups.new_parents.description'),
      benefits: t('beneficiaries.groups.new_parents.features', { returnObjects: true }) as string[],
      color: "from-purple-500 to-violet-500",
      bgColor: "from-purple-50 to-violet-50"
    },
    {
      icon: UserCheck,
      title: t('beneficiaries.groups.seniors.title'),
      subtitle: t('beneficiaries.groups.seniors.subtitle'),  
      description: t('beneficiaries.groups.seniors.description'),
      benefits: t('beneficiaries.groups.seniors.features', { returnObjects: true }) as string[],
      color: "from-indigo-500 to-blue-500",
      bgColor: "from-indigo-50 to-blue-50"
    }
  ];

  // Remove sample testimonials - will be replaced with real testimonials later

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Enhanced Floating Spheres Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Large floating spheres */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-rose-200/30 to-pink-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/4 -right-32 w-80 h-80 bg-gradient-to-bl from-orange-200/25 to-rose-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-32 left-1/3 w-72 h-72 bg-gradient-to-tr from-pink-200/30 to-orange-200/25 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-rose-100/20 to-pink-200/15 rounded-full blur-3xl animate-pulse delay-3000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-gradient-to-tl from-orange-300/20 to-rose-200/25 rounded-full blur-3xl animate-pulse delay-4000"></div>

        {/* Additional hero section floating spheres - light transparency */}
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
      {/* Modern Responsive Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-10">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

          {/* Main Hero Content */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-100 to-orange-100 rounded-full mb-8">
              <div className="w-2 h-2 bg-gradient-to-r from-rose-500 to-orange-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-slate-700 tracking-wide">{t('hero.badge')}</span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent block mb-4">
                {t('hero.title')}
              </span>
              <span className="text-slate-800 dark:text-slate-200 text-5xl md:text-6xl lg:text-7xl">
                {t('hero.subtitle')}
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-12">
              {t('hero.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
              <Link href="/services">
                <Button className="glass-button px-10 py-6 text-lg rounded-2xl font-semibold group hover:scale-105 transition-all duration-300">
                  {t('hero.cta_primary')}
                  <div className="ml-2 group-hover:translate-x-1 transition-transform">→</div>
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="px-10 py-6 text-lg rounded-2xl font-semibold border-2 border-slate-300 hover:border-rose-300 hover:bg-rose-50 transition-all duration-300">
                  {t('hero.cta_secondary')}
                </Button>
              </Link>
            </div>
          </div>

          {/* Large Profile Section - No Stats */}
          <div className="flex justify-center">
            <div className="glass-card rounded-3xl p-12 text-center group hover:scale-105 transition-all duration-500 max-w-2xl">
              <div className="relative mb-8">
                <div className="absolute -inset-8 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-2xl"></div>
                <div className="relative">
                  <img 
                    src={photo} 
                    alt={t('hero.photo_alt')} 
                    className="w-72 h-72 mx-auto rounded-full object-cover border-8 border-white/50 shadow-2xl"
                    data-testid="hero-profile-image"
                  />
                </div>
              </div>

              <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                {t('hero.name')}
              </h3>
              <div className="space-y-4 mb-8">
                <p className="text-2xl font-semibold text-slate-700">{t('hero.founder')}</p>
                <p className="text-lg text-slate-600">{t('hero.roles')}</p>
                <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
                  {t('hero.intro')}
                </p>
              </div>

              {/* Credentials */}
              <div className="flex flex-wrap justify-center gap-3">
                {(t('hero.credentials', { returnObjects: true }) as string[]).map((credential: string, index: number) => (
                  <span key={index} className="px-4 py-2 bg-gradient-to-r from-rose-100 to-orange-100 text-sm font-medium text-slate-700 rounded-full border border-rose-200">
                    {credential}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-20 text-center">
            <p className="text-sm text-slate-500 mb-8 uppercase tracking-wider">{t('trust.title')}</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {(t('trust.partners', { returnObjects: true }) as string[]).map((partner: string, index: number) => (
                <div key={index} className="glass-card px-6 py-3 rounded-xl">
                  <span className="text-sm font-medium text-slate-600">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* YouTube Video Section */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="glass-card rounded-3xl overflow-hidden glass-hover bg-gradient-to-br from-rose-50 to-orange-50 border border-rose-200">
            <div className="flex flex-col lg:flex-row items-center">
              {/* Video Embed */}
              <div className="lg:w-1/2 relative">
                <div className="aspect-video">
                  <iframe
                    src="https://www.youtube.com/embed/Fjo7FHPfUzs"
                    title="Happinez Within - Transformational Journey"
                    className="w-full h-full rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Content Side */}
              <div className="lg:w-1/2 p-6 lg:p-8 flex flex-col justify-center">
                <div className="mb-4">
                  <Badge className="px-4 py-2 bg-gradient-to-r from-rose-100 to-orange-100 text-slate-700 border border-rose-200 mb-3">
                    Featured Video
                  </Badge>
                  <h3 className="text-2xl lg:text-3xl font-bold mb-3 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                    Discover Your Inner Transformation
                  </h3>
                  <p className="text-base lg:text-lg text-slate-600 mb-4 leading-relaxed">
                    Watch this inspiring video to understand how Happinez Within can guide you on your journey to healing, growth, and discovering your authentic self.
                  </p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-rose-500 to-orange-500"></div>
                    <span className="text-slate-600">Personal transformation insights</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-rose-500 to-orange-500"></div>
                    <span className="text-slate-600">Real-life healing examples</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-rose-500 to-orange-500"></div>
                    <span className="text-slate-600">Guidance from Tushar Mehta</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href="https://www.youtube.com/watch?v=Fjo7FHPfUzs" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button className="w-full glass-button py-4 text-lg rounded-2xl">
                      Watch Full Video
                    </Button>
                  </a>
                  <Link href="/services" className="flex-1">
                    <Button variant="outline" className="w-full border-2 border-rose-300 text-slate-700 hover:bg-rose-50 py-4 text-lg rounded-2xl">
                      Explore Services
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Transformative Events & Experiences Section */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              {t('events.title')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {t('events.description')}
            </p>
          </div>

          {/* Events Grid */}
          <EventsSection />

          {/* View All Events CTA */}
          <div className="text-center mt-12">
            <Link href="/events">
              <Button className="glass-button px-8 py-4 text-lg rounded-2xl" data-testid="view-all-events">
                {t('events.view_all')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Chakra Chart Section */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center">
            <div className="glass-card rounded-3xl overflow-hidden bg-gradient-to-br from-purple-50/80 via-pink-50/80 to-rose-50/80 border border-purple-200/50 shadow-2xl backdrop-blur-sm max-w-5xl">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 rounded-3xl opacity-10 blur-xl"></div>
                <img 
                  src={CHAKRA}
                  alt="Seven Chakras Chart - Root, Sacral, Solar Plexus, Heart, Throat, Third Eye, and Crown Chakras"
                  className="relative w-full h-auto object-contain p-8"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Prestigious Meeting Section */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="glass-card rounded-3xl overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 shadow-2xl">
            <div className="flex flex-col lg:flex-row">
              {/* Image Side */}
              <div className="lg:w-1/2 relative">
                <img
                  src={Honoured_to_meet_Padma_Shri_Shri_Tushar_Shukla_ji_today_One_of_the_most_celebrated_names_in_cont}
                  alt="Meeting with Padma Shri Shri Tushar Shukla ji - Celebrated Gujarati Writer and Lyricist"
                  className="w-full h-full object-cover min-h-[400px] lg:min-h-[500px]"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
                    🏆 Padma Shri Recognition
                  </Badge>
                </div>
              </div>

              {/* Content Side */}
              <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <Badge className="px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 text-slate-700 border border-amber-200 mb-4">
                    Literary Recognition
                  </Badge>
                  <h3 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    Meeting with Padma Shri Shri Tushar Shukla ji
                  </h3>
                  <p className="text-lg font-semibold text-slate-600 mb-6">
                    Celebrated Gujarati Writer & Lyricist
                  </p>
                </div>

                <div className="space-y-4 text-slate-600 leading-relaxed mb-8">
                  <p>
                    Honoured to meet <strong>Padma Shri Shri Tushar Shukla ji</strong>, one of the most celebrated names in contemporary Gujarati literature. He is a renowned writer and lyricist, having authored several acclaimed books and contributed to Gujarati cinema, including the 2016 film <em>Mission Mummy</em>.
                  </p>

                  <p>
                    Our conversation about the writing journey and his deep love for Gujarati Sahitya was truly inspiring. I feel blessed and humbled to receive his kind words of praise for my book <strong>"Echoes of Being Understood"</strong>.
                  </p>

                  <p>
                    A man of noble heart, creative brilliance, and unwavering passion for literature—grateful for this memorable interaction. 🙏📚✨
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"></div>
                    <span className="text-slate-600">Acclaimed Gujarati literature contributions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"></div>
                    <span className="text-slate-600">Lyricist for Gujarati cinema</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"></div>
                    <span className="text-slate-600">Recognition of "Echoes of Being Understood"</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <Link href="/contact">
                    <Button variant="outline" className="border-2 border-amber-300 text-slate-700 hover:bg-amber-50 py-4 text-lg rounded-2xl">
                      Connect With Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Enhanced Glassmorphism Services Section */}
      <section className="py-8 px-8 lg:px-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="glass-card rounded-3xl p-6 mb-8">
            <div className="text-center">
              <h2 className="heading-primary text-4xl lg:text-5xl mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                {t('services.title')}
              </h2>
              <p className="text-body text-slate-600 max-w-3xl mx-auto">
                {t('services.description')}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="glass-card rounded-2xl p-6 glass-hover">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 flex items-center justify-center mr-4">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-xs font-medium px-3 py-1 bg-slate-100/50">
                      {service.category}
                    </Badge>
                  </div>
                  <h3 className="heading-secondary text-xl mb-4 text-slate-800">
                    {service.title}
                  </h3>
                  <p className="text-body text-slate-600">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-16">
            <Link href="/services">
              <Button className="glass-button px-8 py-4 rounded-2xl" data-testid="services-view-all">
                {t('services.view_all')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Glassmorphism Beneficiaries Section */}
      <section className="py-3">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="glass-card rounded-3xl p-6 mb-8">
            <div className="text-center">
              <h2 className="heading-primary text-4xl lg:text-5xl mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                {t('beneficiaries.title')}
              </h2>
              <p className="text-body text-slate-600 max-w-3xl mx-auto">
                {t('beneficiaries.description')}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beneficiaryGroups.map((beneficiary, index) => {
              const Icon = beneficiary.icon;
              return (
                <div key={index} className={`glass-card rounded-3xl p-8 glass-hover bg-gradient-to-br ${beneficiary.bgColor} border border-white/20`}>
                  <div className="text-center mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${beneficiary.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-slate-800">
                      {beneficiary.title}
                    </h3>
                    <p className={`text-sm font-semibold bg-gradient-to-r ${beneficiary.color} bg-clip-text text-transparent mb-4`}>
                      {beneficiary.subtitle}
                    </p>
                    <p className="text-slate-600 mb-6">
                      {beneficiary.description}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-700 mb-3">{t('beneficiaries.help_heading')}</h4>
                    {beneficiary.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${beneficiary.color} flex-shrink-0 mt-2`}></div>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* Testimonials section removed - will be added later with real data */}
      {/* Glassmorphism Events Section */}
      <section className="py-3">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="glass-card rounded-3xl p-6 mb-8">
            <div className="text-center">
              <h2 className="heading-primary text-4xl lg:text-5xl mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                {t('events.title')}
              </h2>
              <p className="text-body text-slate-600 max-w-3xl mx-auto">
                {t('events.description')}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* This mapping was removed as it is a duplicate of the EventsSection component above */}
          </div>

          <div className="text-center mt-16">
            <Link href="/events">
              <Button className="glass-button px-8 py-4 rounded-2xl" data-testid="events-view-all">
                {t('events.view_all')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Journey & Philosophy Section */}
      <section className="py-10 mb-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            {t('about.journey.title')}
          </h2>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
            {t('about.journey.description')}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="glass-card rounded-3xl p-12 bg-gradient-to-r from-rose-50 via-pink-50 to-orange-50 border border-rose-200 mb-12">
            <div className="text-center mb-8">
              <Heart className="h-16 w-16 text-rose-500 mx-auto mb-6" />
              <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                {t('about.journey.subtitle')}
              </h3>
            </div>

            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                {t('about.journey.content1')}
              </p>

              <p>
                {t('about.journey.content2')}
              </p>

              <p>
                {t('about.journey.content3')}
              </p>
            </div>

            {/* Core Principles */}
            <div className="mt-12 grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: Sparkles,
                  title: t('about.journey.principles.title1'),
                  description: t('about.journey.principles.desc1')
                },
                {
                  icon: Heart,
                  title: t('about.journey.principles.title2'),
                  description: t('about.journey.principles.desc2')
                },
                {
                  icon: Target,
                  title: t('about.journey.principles.title3'),
                  description: t('about.journey.principles.desc3')
                },
                {
                  icon: Brain,
                  title: t('about.journey.principles.title4'),
                  description: t('about.journey.principles.desc4')
                }
              ].map((principle, index) => (
                <div key={index} className="flex items-start gap-4 p-6 bg-white/50 rounded-2xl border border-rose-100">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                    <principle.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 mb-2">{principle.title}</h4>
                    <p className="text-sm text-slate-600">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Professional Expertise Section */}
      <section className="py-20 mb-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            {t('about.expertise.title')}
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {t('about.expertise.description')}
          </p>
        </div>

        {/* Signature Offerings */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: BookOpen,
              title: t('about.expertise.services.life_report.title'),
              subtitle: t('about.expertise.services.life_report.subtitle'),
              description: t('about.expertise.services.life_report.description'),
              color: "from-rose-500 to-pink-500",
              bgColor: "from-rose-50 to-pink-50"
            },
            {
              icon: Zap,
              title: t('about.expertise.services.chakra_healing.title'),
              subtitle: t('about.expertise.services.chakra_healing.subtitle'),
              description: t('about.expertise.services.chakra_healing.description'),
              color: "from-pink-500 to-orange-500",
              bgColor: "from-pink-50 to-orange-50"
            },
            {
              icon: Heart,
              title: t('about.expertise.services.life_coaching.title'),
              subtitle: t('about.expertise.services.life_coaching.subtitle'),
              description: t('about.expertise.services.life_coaching.description'),
              color: "from-orange-500 to-rose-500",
              bgColor: "from-orange-50 to-rose-50"
            }
          ].map((service, index) => (
            <div key={index} className={`glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-500 bg-gradient-to-br ${service.bgColor} border border-white/30`}>
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                <service.icon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-slate-800">
                {service.title}
              </h3>
              <p className={`text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent mb-4`}>
                {service.subtitle}
              </p>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Happinez Within Philosophy */}
        <div className="glass-card rounded-3xl p-12 text-center bg-gradient-to-r from-rose-50 via-pink-50 to-orange-50 border border-rose-200 max-w-4xl mx-auto mt-16">
          <Sparkles className="h-16 w-16 text-rose-500 mx-auto mb-6" />
          <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
            {t('about.expertise.philosophy.title')}
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            {t('about.expertise.philosophy.description')}
          </p>
          <div className="glass-card rounded-2xl p-6 bg-gradient-to-r from-rose-100 to-orange-100 border border-rose-200">
            <p className="text-lg italic font-medium text-slate-700">
              "{t('about.expertise.philosophy.quote')}"
            </p>
          </div>
        </div>
      </section>
      {/* Published Works Section - Enhanced with Larger Images */}
      <section className="py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="glass-card rounded-3xl p-8 mb-12">
            <div className="text-center">
              <h2 className="heading-primary text-4xl lg:text-5xl mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent" data-testid="books-title">
                {t('about.books.title')}
              </h2>
              <p className="text-body text-slate-600 max-w-4xl mx-auto text-lg">
                {t('about.books.description')}
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Book 1 - Enhanced Layout */}
            <div className="glass-card rounded-3xl overflow-hidden glass-hover bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200">
              <div className="flex flex-col">
                <div className="p-6 text-center">
                  <div className="relative mb-6">
                    <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 rounded-2xl opacity-20 blur-xl"></div>
                    <img
                      src={_12}
                      alt={t('about.books.book1.title')}
                      className="relative w-48 h-64 mx-auto rounded-2xl shadow-2xl object-cover border-4 border-white/70"
                    />
                  </div>
                  <Badge className="px-3 py-1 bg-green-500/20 text-green-700 border border-green-300 mb-3 text-sm">
                    {t('about.books.book1.available')}
                  </Badge>
                </div>
                <div className="px-6 pb-6">
                  <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent text-center">
                    {t('about.books.book1.title')}
                  </h3>
                  <p className="text-lg font-semibold text-slate-600 mb-3 text-center">{t('about.books.book1.subtitle')}</p>
                  <p className="text-slate-600 mb-6 leading-relaxed text-center text-sm">
                    {t('about.books.book1.description')}
                  </p>
                  <div className="flex flex-col gap-3">
                    <Button className="glass-button w-full py-3 text-sm rounded-2xl">
                      {t('about.books.book1.buy_amazon')}
                    </Button>
                    <Button variant="outline" className="w-full py-3 text-sm rounded-2xl border-2 border-rose-300 text-slate-700 hover:bg-rose-50">
                      {t('about.books.book1.buy_flipkart')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Book 2 - Enhanced Layout */}
            <div className="glass-card rounded-3xl overflow-hidden glass-hover bg-gradient-to-br from-orange-50 to-rose-50 border border-orange-200">
              <div className="flex flex-col">
                <div className="p-6 text-center">
                  <div className="relative mb-6">
                    <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 rounded-2xl opacity-20 blur-xl"></div>
                    <img
                      src={_11}
                      alt={t('about.books.book2.title')}
                      className="relative w-48 h-64 mx-auto rounded-2xl shadow-2xl object-cover border-4 border-white/70"
                    />
                  </div>
                  <Badge className="px-3 py-1 bg-green-500/20 text-green-700 border border-green-300 mb-3 text-sm">
                    {t('about.books.book2.available')}
                  </Badge>
                </div>
                <div className="px-6 pb-6">
                  <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent text-center">
                    {t('about.books.book2.title')}
                  </h3>
                  <p className="text-lg font-semibold text-slate-600 mb-3 text-center">{t('about.books.book2.subtitle')}</p>
                  <p className="text-slate-600 mb-4 leading-relaxed text-center text-sm">
                    {t('about.books.book2.description')}
                  </p>

                  {/* Gujarati Edition Info */}
                  <div className="glass-card rounded-2xl p-3 mb-4 bg-gradient-to-r from-orange-100 to-rose-100 border border-orange-200">
                    <p className="text-xs font-semibold text-slate-700 mb-1">{t('about.books.book2.gujarati_note')}</p>
                    <p className="text-xs text-slate-600">
                      {t('about.books.book2.gujarati_desc')}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a href="https://www.amazon.com/dp/1965413935" target="_blank" rel="noopener noreferrer" className="w-full">
                      <Button className="glass-button w-full py-3 text-sm rounded-2xl">
                        {t('about.books.book1.buy_amazon')}
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Book 3 - New Gujarati Book */}
            <div className="glass-card rounded-3xl overflow-hidden glass-hover bg-gradient-to-br from-green-50 to-teal-50 border border-green-200">
              <div className="flex flex-col">
                <div className="p-6 text-center">
                  <div className="relative mb-6">
                    <div className="absolute -inset-4 bg-gradient-to-r from-green-500 via-teal-500 to-emerald-500 rounded-2xl opacity-20 blur-xl"></div>
                    <img
                      src="https://rukminim2.flixcart.com/image/612/612/xif0q/book/z/h/c/koi-samjo-mane-anter-no-avaz-original-imaghxf2dnkqqzgz.jpeg?q=70"
                      alt="કોઈ સમજો મને - અંતર નો અવાજ"
                      className="relative w-48 h-64 mx-auto rounded-2xl shadow-2xl object-cover border-4 border-white/70"
                    />
                  </div>
                  <Badge className="px-3 py-1 bg-green-500/20 text-green-700 border border-green-300 mb-3 text-sm">
                    📖 Available Now
                  </Badge>
                </div>
                <div className="px-6 pb-6">
                  <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent text-center">
                    કોઈ સમજો મને
                  </h3>
                  <p className="text-lg font-semibold text-slate-600 mb-3 text-center">અંતર નો અવાજ</p>
                  <p className="text-slate-600 mb-6 leading-relaxed text-center text-sm">
                    A heartfelt collection in Gujarati exploring the inner voice and the universal desire to be understood. This profound work connects deeply with Gujarati readers seeking emotional healing and self-discovery.
                  </p>

                  {/* Language Info */}
                  <div className="glass-card rounded-2xl p-3 mb-4 bg-gradient-to-r from-green-100 to-teal-100 border border-green-200">
                    <p className="text-xs font-semibold text-slate-700 mb-1">🌿 Original Gujarati Edition</p>
                    <p className="text-xs text-slate-600">
                      Connect with your cultural roots through transformative wisdom in your mother tongue
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a href="https://www.flipkart.com/koi-samjo-mane-anter-no-avaz/p/itm7bf7a79927fbb" target="_blank" rel="noopener noreferrer" className="w-full">
                      <Button className="glass-button w-full py-3 text-sm rounded-2xl bg-gradient-to-r from-green-500 to-teal-500 text-white hover:shadow-lg">
                        📱 Buy on Flipkart
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Featured Book Section */}
          <div className="mt-16 text-center">
            <div className="glass-card rounded-3xl p-12 bg-gradient-to-r from-rose-50 via-pink-50 to-orange-50 border border-rose-200">
              <BookOpen className="h-16 w-16 text-rose-500 mx-auto mb-6" />
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                Transform Your Life Through Wisdom
              </h3>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                Each book represents years of healing experience and spiritual insight, designed to guide you on your personal transformation journey.
              </p>
              <Link href="/about">
                <Button className="glass-button px-8 py-4 rounded-2xl text-lg">
                  Explore All Works
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Founder Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="founder-title">{t('about.hero.founder')}</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('about.hero.intro')}
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className="shadow-soft hover:shadow-lg transition-shadow overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-2/5 p-8 flex justify-center items-center bg-gradient-to-br from-rose-50 to-orange-50">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 rounded-full opacity-20 blur-xl"></div>
                    <img
                      src={WhatsApp_Image_2025_07_30_at_8_58_16_AM_1753947603288_C224xjkw}
                      alt={`${t('hero.name')} - ${t('about.hero.founder')}`}
                      className="relative w-80 h-80 rounded-full object-cover border-8 border-white/70 shadow-2xl"
                      data-testid="founder-profile-image"
                    />
                  </div>
                </div>

                <CardContent className="lg:w-3/5 p-12">
                  <Badge className="px-4 py-2 bg-gradient-to-r from-rose-100 to-orange-100 text-slate-700 border border-rose-200 mb-6">
                    {t('about.hero.roles')}
                  </Badge>

                  <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                    {t('hero.name')}
                  </h3>

                  <p className="text-xl font-semibold text-muted-foreground mb-6">
                    {t('about.hero.roles')}
                  </p>

                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {t('about.journey.content1')}
                  </p>

                  {/* Quote */}
                  <div className="bg-gradient-to-r from-rose-50 to-orange-50 rounded-2xl p-6 mb-8 border border-rose-200">
                    <Quote className="h-8 w-8 text-rose-500 mx-auto mb-4" />
                    <p className="text-lg italic font-medium text-slate-700 text-center">
                      "{t('about.hero.quote')}"
                    </p>
                  </div>

                  {/* Credentials */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    {(t('about.hero.credentials', { returnObjects: true }) as string[]).map((credential: string, index: number) => (
                      <span key={index} className="px-3 py-1 bg-gradient-to-r from-rose-100 to-orange-100 text-sm font-medium text-slate-700 rounded-full border border-rose-200">
                        {credential}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/about">
                      <Button className="gradient-bg text-white px-6 py-3" data-testid="founder-about-cta">
                        {t('founder.read_journey')}
                      </Button>
                    </Link>
                    <Link href="/personal-consultancy">
                      <Button variant="outline" className="border-2 border-rose-300 text-slate-700 px-6 py-3" data-testid="founder-consult-cta">
                        {t('founder.book_consultation')}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>
      {/* Glassmorphism CTA Section */}
      <section className="py-6">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <div className="glass-card rounded-3xl p-16 text-center glass-hover">
            <h2 className="heading-primary text-4xl lg:text-5xl mb-8 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              {t('cta.title')}
            </h2>
            <p className="text-body text-slate-600 mb-12 max-w-3xl mx-auto text-lg">
              {t('cta.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/register">
                <Button className="glass-button px-8 py-4 rounded-2xl text-lg" data-testid="cta-book-session">
                  {t('cta.book_session')}
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="glass-input border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-4 rounded-2xl text-lg" data-testid="cta-contact">
                  {t('cta.contact_us')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}