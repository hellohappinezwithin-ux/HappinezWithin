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
    },
    {
      icon: Users,
      title: "Relationship Counseling",
      category: "Counseling",
      description: "Marital harmony, parent-child communication, and conflict resolution. Healing relationships for families and couples."
    },
    {
      icon: GraduationCap,
      title: "Student & Career Guidance",
      category: "Guidance",
      description: "Motivation for academic performance and career clarity. Handling exam stress and building confidence."
    },
    {
      icon: Award,
      title: "Workshops, Webinars & Retreats",
      category: "Workshops",
      description: "Group workshops on self-development, motivation, and stress management. Online webinars and immersive healing retreats."
    },
    {
      icon: Briefcase,
      title: "Corporate Training & Team Building",
      category: "Corporate",
      description: "Employee motivation, leadership skills, and workplace positivity. Customized sessions for organizations and institutions."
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
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" data-testid="hero-title">
              Welcome to<br />
              <span className="gradient-text-warm">Happinez Within</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
              Life Coach | Healer | Author | Motivational Speaker
            </p>
            <p className="text-lg md:text-xl mb-12 max-w-5xl mx-auto opacity-80">
              Transform your life with personalized coaching, healing sessions, and spiritual guidance. 
              Discover inner peace, strengthen relationships, and unlock your true potential with Tushar Mehta.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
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
            
            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
                <div className="text-lg opacity-90">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">10K+</div>
                <div className="text-lg opacity-90">Lives Transformed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
                <div className="text-lg opacity-90">Workshops</div>
              </div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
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
            </div>
            
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold mb-4">Tushar Mehta</h3>
              <p className="text-xl mb-8 opacity-90">Life Coach • Healer • Author</p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center p-4 gradient-purple rounded-lg text-white floating-element">
                  <div className="text-2xl mb-2">🌟</div>
                  <div className="text-sm font-semibold">Holistic</div>
                  <div className="text-sm">Healing</div>
                </div>
                <div className="text-center p-4 gradient-pink rounded-lg text-white floating-element-reverse">
                  <div className="text-2xl mb-2">🧘</div>
                  <div className="text-sm font-semibold">Spiritual</div>
                  <div className="text-sm">Growth</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 gradient-ivory relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text" data-testid="about-title">
              About Tushar Mehta
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Life & Relationship Coach, Founder of Happinez Within
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="bg-card p-8 rounded-xl shadow-gradient card-hover gradient-border">
                <div className="gradient-border-content p-6">
                  <h3 className="text-2xl font-bold mb-4 gradient-text">Compassionate Guide and Healer</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Tushar Mehta is a Life & Relationship Coach and the founder of Happinez Within, a heart-centered platform 
                    dedicated to healing, growth, and conscious relationships. Blending spiritual insight with practical tools, 
                    Tushar guides individuals, couples, families, students, and professionals to dissolve inner blocks, 
                    strengthen relationships, and live with clarity and purpose.
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%208.58.16%20AM_1753947603288-C224xjkw.jpeg" 
                alt="Tushar Mehta - Life & Relationship Coach" 
                className="w-full rounded-xl shadow-lg floating-element"
                data-testid="about-image"
              />
            </div>
          </div>
          
          <div className="mt-16 grid md:grid-cols-2 gap-12">
            <div className="bg-card p-8 rounded-xl shadow-gradient card-hover gradient-border">
              <div className="gradient-border-content p-6">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Unique Integrated Methodology</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  At the core of Tushar's work is a unique, integrated methodology that unites six transformative sciences—
                  Aura Scanning, Chakra Analysis & Healing, Astrology, Palmistry, Face Reading, and NLP—into a single, 
                  coherent process. This synthesis culminates in the Full Life Report, a personalized blueprint that helps 
                  clients understand their energies, patterns, strengths, and blind spots.
                </p>
                
                <h4 className="text-xl font-bold mb-3 gradient-text">Philosophy: Understanding Heals, Love Sustains</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Guided by the belief that understanding heals and love sustains, Tushar's coaching philosophy is both 
                  compassionate and disciplined. He listens deeply, reflects patterns without judgment, and translates 
                  complex spiritual concepts into easy, everyday practices—breathwork, intention setting, mindful communication, 
                  and subtle shifts in routine that create measurable change.
                </p>
              </div>
            </div>
            
            <div className="bg-card p-8 rounded-xl shadow-gradient card-hover gradient-border">
              <div className="gradient-border-content p-6">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Author & Speaker</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Beyond coaching, Tushar is the author of "Somebody Understands Me," soon to be released in Gujarati 
                  as "કોઈ તો સમજો મને (Koi To Samjo Mane)"—a collection of short stories exploring human connection, empathy, 
                  and the universal longing to be truly seen.
                </p>
                
                <h4 className="text-xl font-bold mb-3 gradient-text">What Sets Tushar Apart</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Tushar's ability to see the whole person—mind, energy, and environment—while offering precise, stepwise 
                  guidance that clients can apply immediately. His sessions are known for their warmth, clarity, and the 
                  quiet confidence they instill in clients.
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-16">
            <Link href="/about">
              <Button className="btn-gradient text-white shadow-gradient floating-element" data-testid="about-cta">
                Learn More About Tushar
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 gradient-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text" data-testid="services-title">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive programs designed to transform your life
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="shadow-gradient card-hover gradient-border" data-testid={`service-${index}`}>
                <CardContent className="p-8">
                  <div className="gradient-border-content p-6">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 gradient-purple rounded-lg flex items-center justify-center flex-shrink-0 floating-element">
                        <service.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <Badge className="bg-primary text-primary-foreground mb-2">{service.category}</Badge>
                        <h3 className="text-xl font-bold">{service.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <Link href="/services">
                      <Button className="btn-gradient text-white shadow-gradient w-full">
                        Learn More →
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <h3 className="text-3xl font-bold mb-8 gradient-text">Ready to Transform Your Life?</h3>
            <p className="text-xl text-muted-foreground mb-8">
              Choose the service that resonates with you and begin your journey toward healing, growth, and happiness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/personal-consultancy">
                <Button className="btn-gradient text-white shadow-gradient floating-element" size="lg">
                  Book a Consultation
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="floating-element-reverse">
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Benefit Section */}
      <section className="py-20 gradient-ivory relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text" data-testid="benefits-title">
              Who Can Benefit from Happinez Within?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transformative guidance for every stage of life
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefitAreas.map((area, index) => (
              <Card key={index} className="shadow-gradient card-hover gradient-border text-center" data-testid={`benefit-area-${index}`}>
                <CardContent className="p-6">
                  <div className="gradient-border-content p-4">
                    <div className="w-16 h-16 gradient-purple rounded-full flex items-center justify-center mx-auto mb-4 floating-element">
                      <area.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{area.title}</h3>
                    <p className="text-muted-foreground text-sm">{area.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-8 gradient-text">Suitable For Everyone</h3>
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
      <section className="py-20 gradient-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text" data-testid="testimonials-title">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Real transformations, real stories
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-gradient card-hover gradient-border" data-testid={`testimonial-${index}`}>
                <CardContent className="p-8">
                  <div className="gradient-border-content p-6">
                    <div className="flex items-center mb-6">
                      <img 
                        src={testimonial.image} 
                        alt={`${testimonial.name} testimonial`}
                        className="w-16 h-16 rounded-full object-cover mr-4 floating-element"
                      />
                      <div>
                        <h4 className="font-bold text-lg gradient-text">{testimonial.name}</h4>
                        <p className="text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed italic">
                      "{testimonial.message}"
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 gradient-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text" data-testid="events-title">
              Events & Activities
            </h2>
            <p className="text-xl text-muted-foreground">
              Join our transformative experiences
            </p>
          </div>
          
          <div className="mb-12">
            <h3 className="text-3xl font-bold mb-8 text-center gradient-text">Upcoming Events</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="shadow-gradient card-hover gradient-border overflow-hidden" data-testid={`event-${event.id}`}>
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <CardContent className="p-8">
                    <div className="gradient-border-content p-6">
                      <div className="flex items-center gap-2 mb-4">
                        {event.featured && (
                          <Badge className="bg-primary text-primary-foreground">⭐ Featured</Badge>
                        )}
                        <Badge variant="secondary">{event.type}</Badge>
                        <span className="text-sm text-muted-foreground">{event.seatsLeft} seats left</span>
                      </div>
                      <h4 className="text-2xl font-bold mb-3 gradient-text">{event.title}</h4>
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
                      <Button className="w-full btn-gradient text-white shadow-gradient">
                        Register Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-8 gradient-text">Ready to Transform Your Life?</h3>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands who have already experienced profound transformation through our events and workshops.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/events">
                <Button className="btn-gradient text-white shadow-gradient floating-element" size="lg">
                  Browse All Events
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="floating-element-reverse">
                  Contact Us
                </Button>
              </Link>
            </div>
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