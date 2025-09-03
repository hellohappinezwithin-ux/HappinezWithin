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
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 relative overflow-hidden min-h-[80vh]">
        {/* Animated Floating Spheres */}
        <div className="floating absolute top-10 left-[5%] w-24 h-24 bg-purple-300 bg-opacity-20 rounded-full blur-xl"></div>
        <div className="floating-delay absolute top-32 left-[15%] w-16 h-16 bg-pink-200 bg-opacity-30 rounded-full blur-lg"></div>
        <div className="floating-slow absolute top-20 right-[10%] w-32 h-32 bg-purple-200 bg-opacity-25 rounded-full blur-2xl"></div>
        <div className="floating absolute top-48 right-[25%] w-20 h-20 bg-pink-300 bg-opacity-20 rounded-full blur-xl"></div>
        <div className="floating-delay absolute bottom-32 left-[8%] w-28 h-28 bg-purple-400 bg-opacity-15 rounded-full blur-2xl"></div>
        <div className="floating-slow absolute bottom-20 right-[12%] w-18 h-18 bg-pink-200 bg-opacity-25 rounded-full blur-lg"></div>
        <div className="floating absolute bottom-48 left-[30%] w-14 h-14 bg-purple-200 bg-opacity-30 rounded-full blur-xl"></div>
        <div className="floating-delay absolute top-64 left-[45%] w-12 h-12 bg-pink-300 bg-opacity-20 rounded-full blur-lg"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:pr-12">
              <h2 className="text-2xl text-gray-600 mb-6 font-normal tracking-wide">Welcome to</h2>
              <h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight text-gray-800 tracking-tight">
                Happinez Within
              </h1>
              <p className="text-lg text-gray-600 mb-6 font-medium tracking-wide">
                Life Coach | Healer | Author | Motivational Speaker
              </p>
              <p className="text-base text-gray-600 mb-10 leading-relaxed max-w-lg tracking-wide">
                Transform your life with personalized coaching, healing sessions, and spiritual guidance. Discover inner peace, strengthen relationships, and unlock your true potential with Tushar Mehta.
              </p>
              <div className="mb-8">
                <Link href="/register">
                  <Button className="btn-cta-orange px-8 py-4 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300" data-testid="hero-register-webinar">
                    Register for Free Webinar
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Right Content - Profile Card */}
            <div className="lg:pl-8 flex justify-center lg:justify-end">
              <Card className="p-6 max-w-md w-full bg-white shadow-xl hover:shadow-2xl transition-shadow duration-500 rounded-3xl">
                <CardContent className="p-0 text-center">
                  <div className="relative mb-6">
                    <img 
                      src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2001_00_13%20PM_1753947298609-CgsfP7ak.png" 
                      alt="Tushar Mehta - Life Coach and Healer" 
                      className="w-48 h-48 mx-auto rounded-2xl object-cover shadow-lg floating"
                      data-testid="hero-profile-image"
                    />
                    <div className="absolute -top-2 -right-2">
                      <Badge className="bg-green-50 text-green-700 text-sm px-3 py-2 rounded-full shadow-md">
                        Holistic
                        <div className="text-xs font-normal text-green-600">Healing</div>
                      </Badge>
                    </div>
                    <div className="absolute -bottom-2 -left-2">
                      <Badge className="bg-blue-50 text-blue-700 text-sm px-3 py-2 rounded-full shadow-md">
                        Spiritual
                        <div className="text-xs font-normal text-blue-600">Growth</div>
                      </Badge>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Tushar Mehta</h3>
                  <p className="text-sm text-gray-600 font-medium">Life Coach • Healer • Author</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Services Section */}
      <section className="py-20 gradient-calm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 gradient-text">
              {t('services.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('services.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className={`p-6 h-full bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${index % 2 === 0 ? 'floating' : 'floating-delay'}`}>
                  <CardContent className="p-0">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mr-4">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <Badge variant="outline" className="text-xs font-medium">
                        {service.category}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" variant="outline" className="px-8 py-4 rounded-full border-2 hover:bg-blue-50" data-testid="services-view-all">
                {t('services.view_all')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Who Can Benefit Section */}
      <section className="py-20 gradient-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 gradient-text">
              {t('beneficiaries.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('beneficiaries.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {beneficiaries.map((beneficiary, index) => {
              const Icon = beneficiary.icon;
              return (
                <Card key={index} className={`p-8 bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 ${index % 2 === 0 ? 'floating-slow' : 'floating'}`}>
                  <CardContent className="p-0">
                    <div className="flex items-start space-x-6">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-semibold mb-3 text-foreground">
                          {beneficiary.title}
                        </h3>
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {beneficiary.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {beneficiary.features.map((feature, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs px-3 py-1">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 gradient-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 gradient-text">
              {t('testimonials.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('testimonials.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className={`p-6 bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${index === 1 ? 'floating-delay' : 'floating'}`}>
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic leading-relaxed">
                    "{testimonial.message}"
                  </p>
                  <div className="flex mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20 gradient-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 gradient-text">
              {t('events.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('events.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <Card key={event.id} className={`overflow-hidden bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 ${index === 0 ? 'floating' : 'floating-delay'}`}>
                <div className="aspect-video relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-blue-600 text-white">
                      {event.type}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="destructive">
                      {event.seatsLeft} {t('events.seats_left')}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {event.description}
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2" />
                      {event.location}
                    </div>
                  </div>
                  <Link href="/register">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg" data-testid={`event-register-${event.id}`}>
                      {t('events.register')}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/events">
              <Button size="lg" variant="outline" className="px-8 py-4 rounded-full border-2 hover:bg-blue-50" data-testid="events-view-all">
                {t('events.view_all')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-30 z-10"></div>
        
        {/* Floating elements */}
        <div className="floating absolute top-10 right-10 w-16 h-16 bg-white bg-opacity-10 rounded-full blur-xl"></div>
        <div className="floating-delay absolute bottom-10 left-10 w-24 h-24 bg-blue-300 bg-opacity-15 rounded-full blur-2xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 text-white">
            {t('cta.title')}
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            {t('cta.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full text-lg font-semibold pulse-glow" data-testid="cta-book-session">
                {t('cta.book_session')}
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full text-lg font-semibold" data-testid="cta-contact">
                {t('cta.contact_us')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}