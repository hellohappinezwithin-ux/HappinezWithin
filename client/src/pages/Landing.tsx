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
      {/* Enhanced Glassmorphism Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden py-16">
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="glass-card rounded-3xl p-6 lg:p-8">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-sm text-slate-600 font-medium mb-2 tracking-[0.3em] uppercase opacity-80">Welcome to</h2>
                    <h1 className="heading-primary text-4xl lg:text-5xl leading-none mb-3">
                      <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">Happinez</span>
                      <br />
                      <span className="text-slate-800 dark:text-slate-200">Within</span>
                    </h1>
                  </div>
                  
                  <div className="space-y-3">
                    <p className="heading-secondary text-lg text-slate-700">
                      Life Coach | Healer | Author | Motivational Speaker
                    </p>
                    
                    <p className="text-body text-slate-600 max-w-lg">
                      Transform your life with personalized coaching, healing sessions, and spiritual guidance. Discover inner peace, strengthen relationships, and unlock your true potential with Tushar Mehta.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Content - Glassmorphism Profile */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="glass-card rounded-3xl p-6 glass-hover">
                <div className="text-center">
                  <div className="relative mb-3 group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-rose-500 to-orange-500 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-sm"></div>
                    <img 
                      src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2001_00_13%20PM_1753947298609-CgsfP7ak.png" 
                      alt="Tushar Mehta - Life Coach and Healer" 
                      className="relative w-40 h-40 mx-auto rounded-2xl object-cover"
                      data-testid="hero-profile-image"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="heading-primary text-2xl text-slate-800">Tushar Mehta</h3>
                    <p className="text-body text-slate-600">Life Coach • Healer • Author</p>
                  </div>
                </div>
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