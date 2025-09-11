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
  Shield
} from "lucide-react";

export default function Landing() {
  const { t } = useTranslation();
  
  // Fetch real services from API
  const { data: servicesData = [] } = useQuery({
    queryKey: ["/api/services"],
  });

  // Fetch real events from API  
  const { data: eventsData = [] } = useQuery({
    queryKey: ["/api/webinars"],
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
      title: "Students & Young Adults",
      subtitle: "Building Foundation for Success",
      description: "Navigate academic pressures, career confusion, and personal growth challenges with confidence and clarity.",
      benefits: [
        "Academic stress management & study techniques",
        "Career guidance & goal setting strategies", 
        "Confidence building & self-esteem development",
        "Relationship skills & social anxiety support",
        "Exam anxiety & performance enhancement",
        "Future planning & decision making clarity"
      ],
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50"
    },
    {
      icon: Heart,
      title: "Couples & Relationships", 
      subtitle: "Strengthening Bonds of Love",
      description: "Transform relationship challenges into deeper connections through healing communication and mutual understanding.",
      benefits: [
        "Communication skills & conflict resolution",
        "Trust rebuilding & emotional intimacy",
        "Marriage preparation & compatibility guidance",
        "Family planning & relationship goals",
        "Overcoming past trauma & healing together",
        "Creating lasting love & partnership harmony"
      ],
      color: "from-rose-500 to-pink-500", 
      bgColor: "from-rose-50 to-pink-50"
    },
    {
      icon: Users,
      title: "Families & Parents",
      subtitle: "Creating Harmonious Homes", 
      description: "Build stronger family bonds, improve parent-child relationships, and create a nurturing home environment.",
      benefits: [
        "Parenting strategies & child development guidance",
        "Family conflict resolution & communication",
        "Sibling rivalry & household harmony",
        "Teenage challenges & adolescent support", 
        "Multi-generational healing & traditions",
        "Creating family values & legacy building"
      ],
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50"
    },
    {
      icon: Briefcase, 
      title: "Working Professionals",
      subtitle: "Achieving Work-Life Balance",
      description: "Excel in your career while maintaining personal well-being, managing stress, and building meaningful relationships.",
      benefits: [
        "Career growth & leadership development",
        "Work-life balance & stress management", 
        "Professional networking & communication skills",
        "Workplace conflict resolution & team dynamics",
        "Entrepreneurship guidance & business mindset",
        "Burnout prevention & energy management"
      ],
      color: "from-orange-500 to-amber-500",
      bgColor: "from-orange-50 to-amber-50"
    },
    {
      icon: Baby,
      title: "New Parents & Expecting",
      subtitle: "Nurturing New Beginnings",
      description: "Navigate the beautiful journey of parenthood with confidence, creating a loving environment for your growing family.",
      benefits: [
        "Pregnancy support & emotional preparation",
        "Postpartum healing & adjustment guidance",
        "Parent bonding & attachment strategies",
        "Sleep training & infant care confidence",
        "Managing parent anxiety & overwhelming feelings",
        "Creating healthy family routines & boundaries"
      ],
      color: "from-purple-500 to-violet-500",
      bgColor: "from-purple-50 to-violet-50"
    },
    {
      icon: UserCheck,
      title: "Seniors & Retirees",
      subtitle: "Embracing Golden Years",  
      description: "Find new purpose, maintain vitality, and create meaningful connections in your retirement years with wisdom and grace.",
      benefits: [
        "Life transition & retirement adjustment",
        "Health & wellness maintenance strategies",
        "Relationship nurturing & social connections", 
        "Legacy planning & wisdom sharing",
        "Overcoming loneliness & isolation",
        "Spiritual growth & life reflection"
      ],
      color: "from-indigo-500 to-blue-500",
      bgColor: "from-indigo-50 to-blue-50"
    }
  ];

  // Remove sample testimonials - will be replaced with real testimonials later

  // Only show admin-created webinars, limit to 4 for landing page
  const upcomingEvents = Array.isArray(eventsData) ? eventsData.filter(event => event.isActive).slice(0, 4) : [];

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
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Main Hero Content */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-100 to-orange-100 rounded-full mb-8">
              <div className="w-2 h-2 bg-gradient-to-r from-rose-500 to-orange-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-slate-700 tracking-wide">Welcome to Transformation</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent block mb-4">
                Happinez
              </span>
              <span className="text-slate-800 dark:text-slate-200 text-5xl md:text-6xl lg:text-7xl">
                Within
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-12">
              Transform your life with personalized coaching, healing sessions, and spiritual guidance. 
              Discover inner peace, strengthen relationships, and unlock your true potential.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
              <Link href="/services">
                <Button className="glass-button px-10 py-6 text-lg rounded-2xl font-semibold group hover:scale-105 transition-all duration-300">
                  Explore Services
                  <div className="ml-2 group-hover:translate-x-1 transition-transform">→</div>
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="px-10 py-6 text-lg rounded-2xl font-semibold border-2 border-slate-300 hover:border-rose-300 hover:bg-rose-50 transition-all duration-300">
                  Book Consultation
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
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=800&q=80" 
                    alt="Tushar Mehta - Life Coach and Healer" 
                    className="w-72 h-72 mx-auto rounded-full object-cover border-8 border-white/50 shadow-2xl"
                    data-testid="hero-profile-image"
                    onError={(e) => {
                      console.log('Profile image failed to load');
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800&q=80';
                    }}
                  />
                </div>
              </div>
              
              <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                Tushar Mehta
              </h3>
              <div className="space-y-4 mb-8">
                <p className="text-2xl font-semibold text-slate-700">Life Coach & Spiritual Healer</p>
                <p className="text-lg text-slate-600">Author • Motivational Speaker • Wellness Guide</p>
                <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
                  Transforming lives through personalized healing, spiritual guidance, and holistic wellness approaches. 
                  Helping individuals discover their inner strength and create lasting positive change.
                </p>
              </div>
              
              {/* Credentials */}
              <div className="flex flex-wrap justify-center gap-3">
                {['Certified Life Coach', 'Spiritual Healer', 'Published Author', 'Motivational Speaker', 'Wellness Expert'].map((credential, index) => (
                  <span key={index} className="px-4 py-2 bg-gradient-to-r from-rose-100 to-orange-100 text-sm font-medium text-slate-700 rounded-full border border-rose-200">
                    {credential}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-20 text-center">
            <p className="text-sm text-slate-500 mb-8 uppercase tracking-wider">Trusted By</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="glass-card px-6 py-3 rounded-xl">
                <span className="text-sm font-medium text-slate-600">Mumbai Wellness Center</span>
              </div>
              <div className="glass-card px-6 py-3 rounded-xl">
                <span className="text-sm font-medium text-slate-600">Delhi Healing Hub</span>
              </div>
              <div className="glass-card px-6 py-3 rounded-xl">
                <span className="text-sm font-medium text-slate-600">Bangalore Mindfulness</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Glassmorphism Services Section */}
      <section className="py-16 px-8 lg:px-12">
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
      <section className="py-6">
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
                    <h4 className="font-semibold text-slate-700 mb-3">How We Help:</h4>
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
      <section className="py-6">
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
            {upcomingEvents.map((webinar: any, index: number) => (
              <div key={webinar.id} className="glass-card rounded-3xl overflow-hidden glass-hover">
                <div className="aspect-video relative">
                  {webinar.imagePath ? (
                    <img 
                      src={webinar.imagePath} 
                      alt={webinar.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-gradient-to-br from-rose-200/30 to-orange-200/20">
                      <div className="text-center text-slate-500">
                        <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Event Image</p>
                      </div>
                    </div>
                  )}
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
                      {webinar.duration} minutes duration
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
          
          <div className="text-center mt-16">
            <Link href="/events">
              <Button className="glass-button px-8 py-4 rounded-2xl" data-testid="events-view-all">
                {t('events.view_all')}
              </Button>
            </Link>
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