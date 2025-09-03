import { Link } from "wouter";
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
  const services = [
    {
      icon: Mic,
      title: "Motivational Speaking",
      category: "Speaking",
      description: "Keynote sessions for schools, colleges, and corporates. Inspiring talks for youth, professionals, and entrepreneurs."
    },
    {
      icon: UsersRound,
      title: "Life Coaching & Personal Counseling",
      category: "Coaching",
      description: "One-on-one coaching to overcome life's challenges. Self-growth and mindset transformation."
    },
    {
      icon: BarChart3,
      title: "Full Life Analysis Report",
      category: "Analysis",
      description: "Personalized report using aura scanning, chakra healing, astrology, numerology. Identifying root causes of stress and roadblocks."
    },
    {
      icon: Sparkles,
      title: "Aura Scanning & Chakra Healing",
      category: "Healing",
      description: "Holistic healing sessions to balance energy and emotions. Techniques to restore inner peace and positivity."
    },
    {
      icon: Star,
      title: "Astrology & Numerology Consultation",
      category: "Consultation",
      description: "Personalized guidance for life decisions and relationships. Detailed horoscope and numerology analysis."
    },
    {
      icon: Heart,
      title: "Guided Meditation Sessions",
      category: "Meditation",
      description: "Stress relief, focus, and emotional healing. Group and individual meditation guidance."
    }
  ];

  const beneficiaries = [
    {
      icon: GraduationCap,
      title: "Students & Professionals",
      description: "Overcome exam stress, build confidence, and achieve career clarity with personalized guidance and motivation.",
      features: ["Academic Performance", "Career Growth", "Stress Management"]
    },
    {
      icon: Heart,
      title: "Couples & Families",
      description: "Strengthen relationships, improve communication, and create lasting harmony in your personal connections.",
      features: ["Relationship Healing", "Family Bonds", "Communication Skills"]
    },
    {
      icon: Users,
      title: "Entrepreneurs & Leaders",
      description: "Develop leadership skills, overcome challenges, and achieve sustainable success in your ventures.",
      features: ["Leadership Development", "Business Growth", "Decision Making"]
    },
    {
      icon: Sparkles,
      title: "Spiritual Seekers",
      description: "Deepen your spiritual journey, find inner peace, and connect with your higher purpose through guided practices.",
      features: ["Inner Peace", "Spiritual Growth", "Purpose Discovery"]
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
      {/* Modern Hero Section */}
      <section className="gradient-hero text-white py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20 z-10"></div>
        
        {/* Floating elements */}
        <div className="floating absolute top-20 left-10 w-20 h-20 bg-white bg-opacity-10 rounded-full blur-xl"></div>
        <div className="floating-delay absolute top-40 right-20 w-32 h-32 bg-blue-300 bg-opacity-20 rounded-full blur-2xl"></div>
        <div className="floating-slow absolute bottom-20 left-1/4 w-24 h-24 bg-purple-300 bg-opacity-15 rounded-full blur-xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="text-center">
            <h1 className="text-5xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
              Transform Your Life
              <span className="block text-blue-200">Find Your Purpose</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Join thousands who have discovered inner peace, healed relationships, and unlocked their true potential with Tushar Mehta's holistic approach to life transformation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/personal-consultancy">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full text-lg font-semibold pulse-glow" data-testid="hero-book-consultation">
                  Start Your Journey
                </Button>
              </Link>
              <Link href="/events">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full text-lg font-semibold" data-testid="hero-upcoming-events">
                  Explore Events
                </Button>
              </Link>
            </div>
            
            {/* Success Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">10,000+</div>
                <div className="text-blue-200 text-sm">Lives Transformed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">500+</div>
                <div className="text-blue-200 text-sm">Workshops Conducted</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">15+</div>
                <div className="text-blue-200 text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">50+</div>
                <div className="text-blue-200 text-sm">Corporate Trainings</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Services Section */}
      <section className="py-20 gradient-calm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 gradient-text">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive healing and transformation services designed to help you discover your true potential and create lasting positive change.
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
                View All Services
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
              Who Can Benefit
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our holistic approach helps individuals from all walks of life transform their challenges into opportunities for growth and healing.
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
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Hear from those whose lives have been transformed through our holistic healing and life coaching approach.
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
              Upcoming Events
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join our transformative workshops and healing sessions. Experience the power of collective growth and healing.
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
                      {event.seatsLeft} seats left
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
                  <Link href="/webinar-registration">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg" data-testid={`event-register-${event.id}`}>
                      Register Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/events">
              <Button size="lg" variant="outline" className="px-8 py-4 rounded-full border-2 hover:bg-blue-50" data-testid="events-view-all">
                View All Events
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
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Take the first step towards inner peace, stronger relationships, and unlimited potential. 
            Your journey to happiness and fulfillment starts now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/personal-consultancy">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full text-lg font-semibold pulse-glow" data-testid="cta-book-session">
                Book Your Session
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full text-lg font-semibold" data-testid="cta-contact">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}