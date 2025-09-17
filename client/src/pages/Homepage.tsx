import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Mic, 
  Heart, 
  BarChart3, 
  Leaf, 
  Star, 
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Video,
  Users,
  Award,
  ArrowRight,
  Quote
} from "lucide-react";

export default function Homepage() {
  const stats = [
    { value: "15+", label: "Years Experience" },
    { value: "10K+", label: "Lives Transformed" },
    { value: "500+", label: "Workshops" },
  ];

  const services = [
    {
      icon: Mic,
      title: "Motivational Speaking",
      description: "Keynote sessions for schools, colleges, and corporates. Inspiring talks for youth, professionals, and entrepreneurs.",
    },
    {
      icon: Heart,
      title: "Life Coaching & Personal Counseling",
      description: "One-on-one coaching to overcome life's challenges. Self-growth and mindset transformation.",
    },
    {
      icon: BarChart3,
      title: "Full Life Analysis Report",
      description: "Personalized report using aura scanning, chakra healing, astrology, numerology. Identifying root causes of stress and roadblocks.",
    },
    {
      icon: Leaf,
      title: "Aura Scanning & Chakra Healing",
      description: "Holistic healing sessions to balance energy and emotions. Techniques to restore inner peace and positivity.",
    },
    {
      icon: Star,
      title: "Astrology & Numerology",
      description: "Personalized guidance for life decisions and relationships. Detailed horoscope and numerology analysis.",
    },
    {
      icon: Sparkles,
      title: "Guided Meditation",
      description: "Stress relief, focus, and emotional healing. Group and individual meditation guidance.",
    },
  ];

  const events = [
    {
      id: 1,
      title: "Healing Hearts Workshop",
      description: "Transform your relationships and find inner peace through guided healing sessions.",
      date: "August 14, 2025",
      time: "10:00 AM • 3 hours",
      location: "Mumbai Community Center",
      image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      featured: true,
      spotsLeft: 7,
    },
    {
      id: 2,
      title: "Monthly Meditation Circle",
      description: "Join our regular meditation practice for deeper spiritual connection and inner clarity.",
      date: "August 21, 2025",
      time: "6:00 PM • 1.5 hours",
      location: "Online",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      featured: false,
      spotsLeft: 18,
    },
    {
      id: 3,
      title: "Chakra Healing Intensive",
      description: "Deep chakra healing and energy balancing workshop for complete mind-body wellness.",
      date: "September 4, 2025",
      time: "11:00 AM • 4 hours",
      location: "Delhi Wellness Center",
      image: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      featured: true,
      spotsLeft: 12,
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      text: "I found peace & clarity! Tushar's guidance helped me overcome years of anxiety and rebuild my confidence. His compassionate approach made all the difference.",
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      text: "My relationship with my family completely transformed. Tushar's healing sessions brought harmony back to our home. Forever grateful!",
    },
    {
      name: "Anjali Patel",
      location: "Bangalore",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      text: "The personalized life analysis was incredibly accurate. Tushar's guidance helped me make important career decisions with confidence.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" data-testid="hero-title">
              Welcome to<br/>
              <span className="text-white">Happinez Within</span>
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-white/90" data-testid="hero-subtitle">
              Life Coach | Healer | Author | Motivational Speaker
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto text-white/80 leading-relaxed" data-testid="hero-description">
              Transform your life with personalized coaching, healing sessions, and spiritual guidance. 
              Discover inner peace, strengthen relationships, and unlock your true potential with Tushar Mehta.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/webinar-registration">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-gray-50 text-lg px-8 py-4 h-auto"
                  data-testid="hero-cta-webinar"
                >
                  Register for Free Webinar
                </Button>
              </Link>
              <Link href="/about">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4 h-auto"
                  data-testid="hero-cta-about"
                >
                  Learn About Tushar
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center" data-testid={`hero-stat-${index}`}>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-sm"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full blur-sm"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 gradient-text" data-testid="about-title">About Tushar Mehta</h2>
              <h3 className="text-xl text-muted-foreground mb-6">Life & Relationship Coach, Founder of Happinez Within</h3>
              <p className="text-lg mb-6 leading-relaxed" data-testid="about-description">
                Tushar Mehta is a Life & Relationship Coach and the founder of Happinez Within, 
                a heart-centered platform dedicated to healing, growth, and conscious relationships. 
                Blending spiritual insight with practical tools, Tushar guides individuals, couples, 
                families, students, and professionals to dissolve inner blocks, strengthen relationships, 
                and live with clarity and purpose.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <Card className="shadow-card">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-primary mb-2">Holistic Healing</h4>
                    <p className="text-sm text-muted-foreground">Six integrated sciences for complete transformation</p>
                  </CardContent>
                </Card>
                <Card className="shadow-card">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-secondary mb-2">Spiritual Growth</h4>
                    <p className="text-sm text-muted-foreground">Practical wisdom for everyday life</p>
                  </CardContent>
                </Card>
              </div>
              
              <Link href="/about">
                <Button className="gradient-bg text-white" data-testid="about-cta">
                  Learn More About My Journey
                </Button>
              </Link>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
                alt="Tushar Mehta - Life Coach and Spiritual Healer" 
                className="rounded-2xl shadow-soft w-full"
                data-testid="about-image"
              />
              <Card className="absolute -bottom-6 -right-6 shadow-card">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold gradient-text">15+ Years</div>
                  <div className="text-sm text-muted-foreground">Experience</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="founder-title">Founder of Happinez Within</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet the visionary behind the transformative healing journey
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className="shadow-soft hover:shadow-lg transition-shadow overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-2/5 p-8 flex justify-center items-center bg-gradient-to-br from-rose-50 to-orange-50">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 rounded-full opacity-20 blur-xl"></div>
                    <img 
                      src="https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%208.58.16%20AM_1753947603288-C224xjkw_1756930719759-DZYcAFBG.jpeg"
                      alt="Tushar Mehta - Founder of Happinez Within" 
                      className="relative w-80 h-80 rounded-full object-cover border-8 border-white/70 shadow-2xl"
                      data-testid="founder-profile-image"
                    />
                  </div>
                </div>
                
                <CardContent className="lg:w-3/5 p-12">
                  <Badge className="px-4 py-2 bg-gradient-to-r from-rose-100 to-orange-100 text-slate-700 border border-rose-200 mb-6">
                    Spiritual Guide & Life Coach
                  </Badge>
                  
                  <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                    Tushar Mehta
                  </h3>
                  
                  <p className="text-xl font-semibold text-muted-foreground mb-6">
                    Life & Relationship Coach | Healer | Author | Motivational Speaker
                  </p>
                  
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    Tushar Mehta is a Life & Relationship Coach and the founder of Happinez Within, 
                    a heart-centered platform dedicated to healing, growth, and conscious relationships. 
                    Blending spiritual insight with practical tools, Tushar guides individuals, couples, 
                    families, students, and professionals to dissolve inner blocks, strengthen relationships, 
                    and live with clarity and purpose.
                  </p>
                  
                  {/* Quote */}
                  <div className="bg-gradient-to-r from-rose-50 to-orange-50 rounded-2xl p-6 mb-8 border border-rose-200">
                    <Quote className="h-8 w-8 text-rose-500 mx-auto mb-4" />
                    <p className="text-lg italic font-medium text-slate-700 text-center">
                      "The path to healing begins with understanding, and understanding begins with love."
                    </p>
                  </div>
                  
                  {/* Credentials */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    <span className="px-3 py-1 bg-gradient-to-r from-rose-100 to-orange-100 text-sm font-medium text-slate-700 rounded-full border border-rose-200">
                      15+ Years Experience
                    </span>
                    <span className="px-3 py-1 bg-gradient-to-r from-rose-100 to-orange-100 text-sm font-medium text-slate-700 rounded-full border border-rose-200">
                      Published Author
                    </span>
                    <span className="px-3 py-1 bg-gradient-to-r from-rose-100 to-orange-100 text-sm font-medium text-slate-700 rounded-full border border-rose-200">
                      Certified Healer
                    </span>
                    <span className="px-3 py-1 bg-gradient-to-r from-rose-100 to-orange-100 text-sm font-medium text-slate-700 rounded-full border border-rose-200">
                      Motivational Speaker
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/about">
                      <Button className="gradient-bg text-white px-6 py-3" data-testid="founder-about-cta">
                        Read Full Journey
                      </Button>
                    </Link>
                    <Link href="/personal-consultancy">
                      <Button variant="outline" className="border-2 border-rose-300 text-slate-700 px-6 py-3" data-testid="founder-consult-cta">
                        Book Consultation
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="services-title">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive programs designed to transform your life
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="shadow-card hover:shadow-soft transition-shadow group card-hover"
                data-testid={`service-card-${index}`}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="text-white text-xl" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Button variant="ghost" className="text-primary font-semibold p-0 h-auto">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="events-title">Events & Activities</h2>
            <p className="text-xl text-muted-foreground">Join our transformative experiences</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <Card 
                key={event.id} 
                className="shadow-card hover:shadow-soft transition-shadow overflow-hidden card-hover"
                data-testid={`event-card-${event.id}`}
              >
                <div className="relative">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {event.featured && (
                      <Badge className="bg-primary text-primary-foreground">
                        ⭐ Featured
                      </Badge>
                    )}
                    <Badge variant="secondary">
                      {event.spotsLeft} seats left
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <p className="text-muted-foreground mb-4">{event.description}</p>
                  <div className="text-sm text-muted-foreground mb-4 space-y-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {event.location === "Online" ? (
                        <Video className="h-4 w-4 text-primary" />
                      ) : (
                        <MapPin className="h-4 w-4 text-primary" />
                      )}
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <Button className="gradient-bg text-white w-full" data-testid={`event-register-${event.id}`}>
                    Register Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="testimonials-title">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground">Real transformations, real stories</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card" data-testid={`testimonial-${index}`}>
                <CardContent className="p-6">
                  <img 
                    src={testimonial.image} 
                    alt={`${testimonial.name} testimonial`}
                    className="w-16 h-16 rounded-full mb-4 object-cover"
                  />
                  <div className="mb-4">
                    <div className="flex text-secondary mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Published Works Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="books-title">Published Works & Wisdom</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transformative books that guide you on your journey of self-discovery and healing
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Book 1 */}
            <Card className="shadow-card hover:shadow-soft transition-shadow overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 p-6 flex justify-center">
                  <img 
                    src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2011_05_43%20AM_1753940507199-CWi7jr0s.png"
                    alt="Echoes of Being Understood"
                    className="w-32 h-40 rounded-lg shadow-lg object-cover"
                  />
                </div>
                <CardContent className="md:w-2/3 p-6">
                  <h3 className="text-2xl font-bold mb-2 gradient-text">
                    Echoes of Being Understood
                  </h3>
                  <p className="text-lg font-semibold text-muted-foreground mb-3">A Journey of Self-Discovery</p>
                  <Badge className="px-3 py-1 bg-green-100 text-green-700 text-sm mb-4">
                    Available Now
                  </Badge>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    A profound exploration of the human need to be truly understood and the transformative power of authentic connection.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button className="gradient-bg text-white">
                      📚 Buy on Amazon
                    </Button>
                    <Button variant="outline">
                      🛒 Buy on Flipkart
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>

            {/* Book 2 */}
            <Card className="shadow-card hover:shadow-soft transition-shadow overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 p-6 flex justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400"
                    alt="Somebody Understands Me"
                    className="w-32 h-40 rounded-lg shadow-lg object-cover"
                  />
                </div>
                <CardContent className="md:w-2/3 p-6">
                  <h3 className="text-2xl font-bold mb-2 gradient-text">
                    Somebody Understands Me
                  </h3>
                  <p className="text-lg font-semibold text-muted-foreground mb-3">Finding Connection & Healing</p>
                  <Badge className="px-3 py-1 bg-green-100 text-green-700 text-sm mb-4">
                    Available Now
                  </Badge>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    A compassionate guide to overcoming isolation and building meaningful relationships that heal and transform.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href="https://www.amazon.com/dp/1965413935" target="_blank" rel="noopener noreferrer">
                      <Button className="gradient-bg text-white w-full sm:w-auto">
                        📚 Get on Amazon
                      </Button>
                    </a>
                  </div>
                  
                  {/* Gujarati Edition Info */}
                  <div className="mt-4 p-3 bg-muted rounded-lg">
                    <p className="text-sm font-semibold text-muted-foreground mb-1">Also Available in Gujarati</p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">કોઈ મને સમજે છે</span> - Connect with your roots through healing wisdom
                    </p>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6" data-testid="cta-title">Ready to Transform Your Life?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90" data-testid="cta-description">
            Join thousands who have already experienced profound transformation through our events and workshops.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/webinar-registration">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-gray-50 text-lg px-8 py-4 h-auto"
                data-testid="cta-webinar"
              >
                Register for Free Webinar
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4 h-auto"
                data-testid="cta-contact"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
