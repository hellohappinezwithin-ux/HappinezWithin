import { Link } from "wouter";
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  Award
} from "lucide-react";

export default function Landing() {
  const { t } = useTranslation();
  
  const services = [
    {
      icon: Mic,
      title: t('services.items.motivational_speaking.title'),
      category: t('services.categories.speaking'),
      description: t('services.items.motivational_speaking.description')
    },
    {
      icon: UsersRound,
      title: t('services.items.life_coaching.title'),
      category: t('services.categories.coaching'),
      description: t('services.items.life_coaching.description')
    },
    {
      icon: BarChart3,
      title: t('services.items.life_analysis.title'),
      category: t('services.categories.analysis'),
      description: t('services.items.life_analysis.description')
    },
    {
      icon: Sparkles,
      title: t('services.items.aura_healing.title'),
      category: t('services.categories.healing'),
      description: t('services.items.aura_healing.description')
    },
    {
      icon: Star,
      title: t('services.items.astrology.title'),
      category: t('services.categories.consultation'),
      description: t('services.items.astrology.description')
    },
    {
      icon: Heart,
      title: t('services.items.meditation.title'),
      category: t('services.categories.meditation'),
      description: t('services.items.meditation.description')
    }
  ];

  const beneficiaries = [
    {
      icon: GraduationCap,
      title: t('beneficiaries.groups.students.title'),
      description: t('beneficiaries.groups.students.description'),
      features: t('beneficiaries.groups.students.features', { returnObjects: true }) as string[]
    },
    {
      icon: Heart,
      title: t('beneficiaries.groups.couples.title'),
      description: t('beneficiaries.groups.couples.description'),
      features: t('beneficiaries.groups.couples.features', { returnObjects: true }) as string[]
    },
    {
      icon: Users,
      title: t('beneficiaries.groups.entrepreneurs.title'),
      description: t('beneficiaries.groups.entrepreneurs.description'),
      features: t('beneficiaries.groups.entrepreneurs.features', { returnObjects: true }) as string[]
    },
    {
      icon: Sparkles,
      title: t('beneficiaries.groups.seekers.title'),
      description: t('beneficiaries.groups.seekers.description'),
      features: t('beneficiaries.groups.seekers.features', { returnObjects: true }) as string[]
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      message: "I found peace & clarity! Tushar's guidance helped me overcome years of anxiety and rebuild my confidence. His compassionate approach made all the difference.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Rajesh Kumar", 
      location: "Delhi",
      message: "My relationship with my family completely transformed. Tushar's healing sessions brought harmony back to our home. Forever grateful!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Anjali Patel",
      location: "Bangalore", 
      message: "The personalized life analysis was incredibly accurate. Tushar's guidance helped me make important career decisions with confidence.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    }
  ];

  const upcomingEvents = [
    {
      id: "healing-hearts",
      title: "Healing Hearts Workshop",
      description: "Transform your relationships and find inner peace through guided healing sessions.",
      date: "Thursday, August 14, 2025",
      time: "10:00 AM • 3 hours",
      location: "Mumbai Community Center",
      image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      featured: true,
      seatsLeft: 7,
      type: "Workshop"
    },
    {
      id: "chakra-intensive",
      title: "Chakra Healing Intensive",
      description: "Deep chakra healing and energy balancing workshop for complete mind-body wellness.",
      date: "Thursday, September 4, 2025",
      time: "11:00 AM • 4 hours", 
      location: "Delhi Wellness Center",
      image: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      featured: true,
      seatsLeft: 12,
      type: "Intensive"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      
      {/* Floating Circles Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-rose-200/30 to-pink-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/4 -right-32 w-80 h-80 bg-gradient-to-bl from-orange-200/25 to-rose-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-32 left-1/3 w-72 h-72 bg-gradient-to-tr from-pink-200/30 to-orange-200/25 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-rose-100/20 to-pink-200/15 rounded-full blur-3xl animate-pulse delay-3000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-gradient-to-tl from-orange-300/20 to-rose-200/25 rounded-full blur-3xl animate-pulse delay-4000"></div>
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

          {/* Modern Profile Section */}
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            
            {/* Profile Card - Center */}
            <div className="lg:col-start-2 flex justify-center">
              <div className="glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-500 max-w-sm">
                <div className="relative mb-6">
                  <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-lg"></div>
                  <div className="relative">
                    <img 
                      src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2001_00_13%20PM_1753947298609-CgsfP7ak.png" 
                      alt="Tushar Mehta - Life Coach and Healer" 
                      className="w-48 h-48 mx-auto rounded-3xl object-cover border-4 border-white/50 shadow-2xl"
                      data-testid="hero-profile-image"
                    />
                  </div>
                </div>
                
                <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                  Tushar Mehta
                </h3>
                <div className="space-y-2 mb-6">
                  <p className="text-lg font-semibold text-slate-700">Life Coach & Healer</p>
                  <p className="text-sm text-slate-600">Author • Motivational Speaker</p>
                </div>
                
                {/* Credentials */}
                <div className="flex flex-wrap justify-center gap-2">
                  {['Life Coach', 'Healer', 'Author', 'Speaker'].map((credential, index) => (
                    <span key={index} className="px-3 py-1 bg-gradient-to-r from-rose-100 to-orange-100 text-xs font-medium text-slate-700 rounded-full">
                      {credential}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats Cards - Left & Right */}
            <div className="space-y-6">
              <div className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  500+
                </div>
                <p className="text-sm font-medium text-slate-600">Lives Transformed</p>
              </div>
              <div className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent mb-2">
                  10+
                </div>
                <p className="text-sm font-medium text-slate-600">Years Experience</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent mb-2">
                  98%
                </div>
                <p className="text-sm font-medium text-slate-600">Success Rate</p>
              </div>
              <div className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent mb-2">
                  24/7
                </div>
                <p className="text-sm font-medium text-slate-600">Support Available</p>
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
          
          <div className="grid md:grid-cols-2 gap-8">
            {beneficiaries.map((beneficiary, index) => {
              const Icon = beneficiary.icon;
              return (
                <div key={index} className="glass-card rounded-3xl p-8 glass-hover">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="heading-secondary text-2xl mb-4 text-slate-800">
                        {beneficiary.title}
                      </h3>
                      <p className="text-body text-slate-600 mb-6">
                        {beneficiary.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {beneficiary.features.map((feature, idx) => (
                          <Badge key={idx} className="text-xs px-3 py-1 bg-slate-100/50 text-slate-700">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Glassmorphism Testimonials Section */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="glass-card rounded-3xl p-6 mb-8">
            <div className="text-center">
              <h2 className="heading-primary text-4xl lg:text-5xl mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                {t('testimonials.title')}
              </h2>
              <p className="text-body text-slate-600 max-w-3xl mx-auto">
                {t('testimonials.description')}
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="glass-card rounded-2xl p-6 glass-hover">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-xl mr-4 object-cover"
                  />
                  <div>
                    <h4 className="heading-secondary text-slate-800">{testimonial.name}</h4>
                    <p className="text-sm text-slate-600">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-body text-slate-600 italic mb-4">
                  "{testimonial.message}"
                </p>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
            {upcomingEvents.map((event, index) => (
              <div key={event.id} className="glass-card rounded-3xl overflow-hidden glass-hover">
                <div className="aspect-video relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="glass-button text-white px-3 py-1">
                      {event.type}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-rose-500/90 text-white px-3 py-1 backdrop-blur-sm">
                      {event.seatsLeft} {t('events.seats_left')}
                    </Badge>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="heading-secondary text-xl mb-3 text-slate-800">
                    {event.title}
                  </h3>
                  <p className="text-body text-slate-600 mb-6">
                    {event.description}
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-slate-600">
                      <Calendar className="h-4 w-4 mr-3" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <Clock className="h-4 w-4 mr-3" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <MapPin className="h-4 w-4 mr-3" />
                      {event.location}
                    </div>
                  </div>
                  <Link href="/register">
                    <Button className="w-full glass-button rounded-xl" data-testid={`event-register-${event.id}`}>
                      {t('events.register')}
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