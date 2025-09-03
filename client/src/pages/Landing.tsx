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
    },
    {
      name: "Vikram Singh",
      location: "Pune",
      message: "His chakra healing sessions were life-changing. I feel more energized and balanced than I have in years. Highly recommended!",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Meera Joshi",
      location: "Chennai",
      message: "The workshop opened my eyes to new possibilities. Tushar's teaching style is both inspiring and practical. Thank you!",
      image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Arjun Reddy",
      location: "Hyderabad",
      message: "His books 'Koi To Samjo Mane' completely changed my perspective on relationships. Now I practice active listening every day.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    }
  ];

  const services = [
    {
      icon: Mic,
      title: "Motivational Speaking",
      description: "Keynote sessions for schools, colleges, and corporates. Inspiring talks for youth, professionals, and entrepreneurs."
    },
    {
      icon: UsersRound,
      title: "Life Coaching & Personal Counseling",
      description: "One-on-one coaching to overcome life's challenges. Self-growth and mindset transformation."
    },
    {
      icon: BarChart3,
      title: "Full Life Analysis Report",
      description: "Personalized report using aura scanning, chakra healing, astrology, numerology. Identifying root causes of stress and roadblocks."
    },
    {
      icon: Sparkles,
      title: "Aura Scanning & Chakra Healing",
      description: "Holistic healing sessions to balance energy and emotions. Techniques to restore inner peace and positivity."
    },
    {
      icon: Star,
      title: "Astrology & Numerology Consultation",
      description: "Personalized guidance for life decisions and relationships. Detailed horoscope and numerology analysis."
    },
    {
      icon: Heart,
      title: "Guided Meditation Sessions",
      description: "Stress relief, focus, and emotional healing. Group and individual meditation guidance."
    },
    {
      icon: Users,
      title: "Relationship Counseling",
      description: "Marital harmony, parent-child communication, and conflict resolution. Healing relationships for families and couples."
    },
    {
      icon: GraduationCap,
      title: "Student & Career Guidance",
      description: "Motivation for academic performance and career clarity. Handling exam stress and building confidence."
    },
    {
      icon: Award,
      title: "Workshops, Webinars & Retreats",
      description: "Group workshops on self-development, motivation, and stress management. Online webinars and immersive healing retreats."
    }
  ];

  const benefitAreas = [
    { icon: Brain, title: "Emotional & Mental Health", description: "Overcome anxiety, depression, and emotional struggles" },
    { icon: Home, title: "Relationship & Family Issues", description: "Heal conflicts and strengthen family bonds" },
    { icon: Briefcase, title: "Academic & Career Pressure", description: "Navigate stress and find clarity in your path" },
    { icon: Sprout, title: "Spiritual & Personal Growth", description: "Discover your true potential and life purpose" },
    { icon: Scale, title: "Physical & Energy Imbalance", description: "Restore harmony in body, mind, and spirit" },
    { icon: Users, title: "Social & Adjustment Issues", description: "Build confidence and improve social connections" },
    { icon: TriangleAlert, title: "Special Situations", description: "Unique challenges requiring personalized approach" },
    { icon: ArrowRightLeft, title: "Life Transitions", description: "Navigate major life changes with confidence" }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "Healing Hearts Workshop",
      description: "Transform your relationships and find inner peace through guided healing sessions.",
      date: "Thursday, August 14, 2025",
      time: "10:00 AM • 3 hours",
      location: "Mumbai Community Center",
      image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      featured: true,
      seatsLeft: 7
    },
    {
      id: 2,
      title: "Monthly Meditation Circle",
      description: "Join our regular meditation practice for deeper spiritual connection and inner clarity.",
      date: "Thursday, August 21, 2025",
      time: "6:00 PM • 1.5 hours",
      location: "Online",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      featured: false,
      seatsLeft: 18
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 lg:py-32 relative overflow-hidden">
        {/* Floating decorative elements */}
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          <div className="shape shape-5"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" data-testid="hero-title">
                Welcome to<br />
                <span className="text-yellow-200">Happinez Within</span>
              </h1>
              <p className="text-xl md:text-2xl mb-4 opacity-90">
                Life Coach | Healer | Author | Motivational Speaker
              </p>
              <p className="text-lg mb-8 opacity-80 max-w-xl">
                Transform your life with personalized coaching, healing sessions, and spiritual guidance. 
                Discover inner peace, strengthen relationships, and unlock your true potential with Tushar Mehta.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/webinar-registration">
                  <Button 
                    size="lg" 
                    className="btn-gradient text-white text-lg px-8 py-4 shadow-gradient floating-element"
                    data-testid="hero-webinar-cta"
                  >
                    Register for Free Webinar
                  </Button>
                </Link>
                <Link href="/about">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4 floating-element-reverse"
                    data-testid="hero-about-cta"
                  >
                    Learn About Tushar
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="text-center">
              <div className="relative floating-element">
                <div className="gradient-border inline-block">
                  <div className="gradient-border-content p-2">
                    <img 
                      src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2001_00_13%20PM_1753947298609-CgsfP7ak.png" 
                      alt="Tushar Mehta - Life Coach, Healer & Author" 
                      className="w-80 h-80 rounded-full shadow-gradient object-cover"
                      data-testid="hero-image"
                    />
                  </div>
                </div>
                {/* Floating aura effect */}
                <div className="absolute -inset-4 gradient-purple opacity-20 rounded-full blur-xl pulsing-element"></div>
              </div>
              
              {/* Stats Section */}
              <div className="grid grid-cols-3 gap-6 mt-12 max-w-md mx-auto">
                <div className="text-center" data-testid="hero-stat-experience">
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-sm opacity-80">Years Experience</div>
                </div>
                <div className="text-center" data-testid="hero-stat-transformed">
                  <div className="text-3xl font-bold">10K+</div>
                  <div className="text-sm opacity-80">Lives Transformed</div>
                </div>
                <div className="text-center" data-testid="hero-stat-workshops">
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-sm opacity-80">Workshops</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section Preview */}
      <section className="py-20 bg-muted gradient-overlay relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-preview-title">
              About Tushar Mehta
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Life & Relationship Coach, Founder of Happinez Within
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div className="bg-card p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Compassionate Guide and Healer</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Tushar Mehta is a Life & Relationship Coach and the founder of Happinez Within, a heart-centered platform 
                  dedicated to healing, growth, and conscious relationships. Blending spiritual insight with practical tools, 
                  Tushar guides individuals, couples, families, students, and professionals to dissolve inner blocks, 
                  strengthen relationships, and live with clarity and purpose.
                </p>
              </div>
              
              <div className="bg-card p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Unique Integrated Methodology</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  At the core of Tushar's work is a unique, integrated methodology that unites six transformative sciences—Aura 
                  Scanning, Chakra Analysis & Healing, Astrology, Palmistry, Face Reading, and NLP—into a single, coherent process.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-accent rounded-lg">
                    <div className="text-2xl mb-2">🌟</div>
                    <div className="text-sm font-semibold">Holistic</div>
                    <div className="text-sm">Healing</div>
                  </div>
                  <div className="text-center p-4 bg-accent rounded-lg">
                    <div className="text-2xl mb-2">🧘</div>
                    <div className="text-sm font-semibold">Spiritual</div>
                    <div className="text-sm">Growth</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <img 
                src="https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%208.58.16%20AM_1753947603288-C224xjkw.jpeg" 
                alt="Tushar Mehta - Life & Relationship Coach" 
                className="w-full rounded-xl shadow-lg"
                data-testid="about-preview-image"
              />
              
              <div className="text-center">
                <Link href="/about">
                  <Button className="btn-gradient text-white shadow-gradient floating-element" data-testid="about-preview-cta">
                    Learn More About Tushar
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="services-preview-title">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive programs designed to transform your life
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service, index) => (
              <Card key={index} className="shadow-gradient card-hover gradient-border" data-testid={`service-preview-${index}`}>
                <CardContent className="p-8">
                  <div className="gradient-border-content p-6">
                    <div className="w-16 h-16 gradient-purple rounded-xl flex items-center justify-center mb-6 floating-element">
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                    <Link href="/services">
                      <Button className="btn-gradient text-white shadow-gradient">
                        Learn More →
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link href="/services">
              <Button className="btn-gradient text-white shadow-gradient floating-element" size="lg" data-testid="services-preview-cta">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Who Can Benefit Section */}
      <section className="py-20 bg-muted gradient-overlay relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="benefits-title">
              Who Can Benefit from Happinez Within?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transformative guidance for every stage of life
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefitAreas.map((area, index) => (
              <Card key={index} className="shadow-card text-center" data-testid={`benefit-area-${index}`}>
                <CardContent className="p-6">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <area.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{area.title}</h3>
                  <p className="text-muted-foreground text-sm">{area.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-8">Suitable For Everyone</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {["Students", "Parents", "Couples", "Professionals", "Housewives", "Elderly", "Anyone Seeking Growth"].map((group, index) => (
                <Badge key={index} className="gradient-purple text-white px-4 py-2 text-sm font-medium shadow-gradient floating-element" data-testid={`suitable-group-${index}`}>
                  {group}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="testimonials-title">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real transformations, real stories
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card" data-testid={`testimonial-${index}`}>
                <CardContent className="p-8">
                  <img 
                    src={testimonial.image} 
                    alt={`${testimonial.name} testimonial`}
                    className="w-16 h-16 rounded-full mb-6 object-cover"
                  />
                  <p className="text-muted-foreground italic mb-6">"{testimonial.message}"</p>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="events-preview-title">
              Upcoming Events
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join our transformative experiences
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="shadow-card overflow-hidden" data-testid={`event-preview-${event.id}`}>
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                    {event.featured && (
                      <Badge className="bg-primary text-primary-foreground">⭐ Featured</Badge>
                    )}
                    <Badge variant="secondary">Workshop</Badge>
                    <span className="text-sm text-muted-foreground">{event.seatsLeft} seats left</span>
                  </div>
                  <h4 className="text-2xl font-bold mb-3">{event.title}</h4>
                  <p className="text-muted-foreground mb-4">{event.description}</p>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <Link href="/events">
                    <Button className="w-full gradient-bg text-white">
                      Register Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/events">
              <Button variant="outline" size="lg" data-testid="events-preview-cta">
                View All Events
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Webinar Registration CTA */}
      <section className="py-20 gradient-hero text-white relative overflow-hidden">
        {/* Floating decorative elements */}
        <div className="floating-shapes">
          <div className="shape shape-2"></div>
          <div className="shape shape-4"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="webinar-cta-title">
            Register for Free Webinar
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Transform Your Life: Discover Inner Peace and Happiness
          </p>
          
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-8">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Next Webinar:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center gap-2 text-lg mb-2">
                    <Calendar className="h-5 w-5" />
                    <span>Monday, September 1st, 2025</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-2 text-lg mb-2">
                    <Clock className="h-5 w-5" />
                    <span>7:00 PM - 8:30 PM IST</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-6">
                <Badge className="bg-green-100 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Free Event
                </Badge>
                <Badge className="bg-blue-100 text-blue-700">
                  <MapPin className="h-3 w-3 mr-1" />
                  Online - Zoom
                </Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">4.9/5 Rating</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Link href="/webinar-registration">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-gray-100 text-xl px-8 py-4 font-bold shadow-gradient floating-element"
              data-testid="webinar-cta-button"
            >
              Register Now - It's Free!
            </Button>
          </Link>
          
          <p className="mt-6 text-sm opacity-75">
            By registering, you'll receive a WhatsApp reminder before the webinar.
          </p>
        </div>
      </section>
    </div>
  );
}
