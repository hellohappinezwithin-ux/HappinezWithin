import { Link } from "wouter";
import { useTranslation } from 'react-i18next';
import heroImage from '@assets/generated_images/Peaceful_meditation_landscape_scene_1224d77b.png';
import ScrollToTop from '@/components/ScrollToTop';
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
    <div className="min-h-screen bg-background">
      {/* Large Photo Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={heroImage}
            alt="Peaceful meditation landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Content - Hero Text */}
            <div className="lg:col-span-8">
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg text-primary font-semibold mb-6 tracking-wider uppercase">Welcome to</h2>
                  <h1 className="text-6xl lg:text-7xl font-bold leading-tight mb-6">
                    <span className="text-primary">Happinez</span>
                    <br />
                    <span className="text-foreground">Within</span>
                  </h1>
                </div>
                
                <div className="space-y-6">
                  <p className="text-2xl lg:text-3xl font-medium text-foreground/90">
                    Life Coach | Healer | Author | Motivational Speaker
                  </p>
                  
                  <p className="text-xl text-foreground/80 max-w-2xl leading-relaxed">
                    Transform your life with personalized coaching, healing sessions, and spiritual guidance. Discover inner peace, strengthen relationships, and unlock your true potential with Tushar Mehta.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-6 pt-8">
                    <Link href="/register">
                      <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg rounded-2xl" data-testid="hero-book-session">
                        Book Your Session
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 px-8 py-4 text-lg rounded-2xl" data-testid="hero-learn-more">
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Content - Profile Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 border border-white/30">
                <div className="text-center">
                  <div className="relative mb-6 group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500 blur-lg"></div>
                    <img 
                      src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2001_00_13%20PM_1753947298609-CgsfP7ak.png" 
                      alt="Tushar Mehta - Life Coach and Healer" 
                      className="relative w-48 h-48 mx-auto rounded-3xl object-cover shadow-2xl floating"
                      data-testid="hero-profile-image"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-3xl font-bold text-foreground">Tushar Mehta</h3>
                    <p className="text-lg text-foreground/80">Life Coach • Healer • Author</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section with Better Spacing */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8 lg:px-12">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold mb-8 text-primary">
              {t('services.title')}
            </h2>
            <p className="text-xl text-foreground/80 max-w-4xl mx-auto leading-relaxed">
              {t('services.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-card rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border">
                  <div className="flex items-center mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center mr-6">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-sm font-medium px-4 py-2 bg-accent">
                      {service.category}
                    </Badge>
                  </div>
                  <h3 className="text-2xl font-semibold mb-6 text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
          
          <div className="text-center mt-20">
            <Link href="/services">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg rounded-2xl" data-testid="services-view-all">
                {t('services.view_all')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Beneficiaries Section */}
      <section className="py-24 bg-accent/30">
        <div className="max-w-7xl mx-auto px-8 lg:px-12">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold mb-8 text-primary">
              {t('beneficiaries.title')}
            </h2>
            <p className="text-xl text-foreground/80 max-w-4xl mx-auto leading-relaxed">
              {t('beneficiaries.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            {beneficiaries.map((beneficiary, index) => {
              const Icon = beneficiary.icon;
              return (
                <div key={index} className="bg-card rounded-3xl p-10 shadow-lg hover:shadow-xl transition-all duration-300 border border-border">
                  <div className="flex items-start space-x-8">
                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-semibold mb-6 text-foreground">
                        {beneficiary.title}
                      </h3>
                      <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
                        {beneficiary.description}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {beneficiary.features.map((feature, idx) => (
                          <Badge key={idx} className="text-sm px-4 py-2 bg-accent text-foreground">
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

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8 lg:px-12">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold mb-8 text-primary">
              {t('testimonials.title')}
            </h2>
            <p className="text-xl text-foreground/80 max-w-4xl mx-auto leading-relaxed">
              {t('testimonials.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border">
                <div className="flex items-center mb-8">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-2xl mr-6 object-cover"
                  />
                  <div>
                    <h4 className="text-xl font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-foreground/70">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-lg text-foreground/80 italic mb-6 leading-relaxed">
                  "{testimonial.message}"
                </p>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-24 bg-accent/30">
        <div className="max-w-7xl mx-auto px-8 lg:px-12">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold mb-8 text-primary">
              {t('events.title')}
            </h2>
            <p className="text-xl text-foreground/80 max-w-4xl mx-auto leading-relaxed">
              {t('events.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <div key={event.id} className="bg-card rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-border">
                <div className="aspect-video relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-primary text-primary-foreground px-4 py-2 text-sm">
                      {event.type}
                    </Badge>
                  </div>
                  <div className="absolute top-6 right-6">
                    <Badge className="bg-red-500 text-white px-4 py-2 text-sm">
                      {event.seatsLeft} {t('events.seats_left')}
                    </Badge>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-6 text-foreground">
                    {event.title}
                  </h3>
                  <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
                    {event.description}
                  </p>
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center text-foreground/70">
                      <Calendar className="h-5 w-5 mr-4" />
                      <span className="text-lg">{event.date}</span>
                    </div>
                    <div className="flex items-center text-foreground/70">
                      <Clock className="h-5 w-5 mr-4" />
                      <span className="text-lg">{event.time}</span>
                    </div>
                    <div className="flex items-center text-foreground/70">
                      <MapPin className="h-5 w-5 mr-4" />
                      <span className="text-lg">{event.location}</span>
                    </div>
                  </div>
                  <Link href="/register">
                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl" data-testid={`event-register-${event.id}`}>
                      {t('events.register')}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-20">
            <Link href="/events">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg rounded-2xl" data-testid="events-view-all">
                {t('events.view_all')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-8 lg:px-12">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-20 text-center text-white">
            <h2 className="text-5xl lg:text-6xl font-bold mb-10">
              {t('cta.title')}
            </h2>
            <p className="text-xl mb-16 max-w-4xl mx-auto leading-relaxed opacity-90">
              {t('cta.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <Link href="/register">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 px-10 py-5 text-xl rounded-2xl font-semibold" data-testid="cta-book-session">
                  {t('cta.book_session')}
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary px-10 py-5 text-xl rounded-2xl font-semibold" data-testid="cta-contact">
                  {t('cta.contact_us')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <ScrollToTop />
    </div>
  );
}