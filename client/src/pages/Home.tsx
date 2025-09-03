import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "wouter";
import { 
  Calendar,
  Clock,
  Users,
  Star,
  Heart,
  Brain,
  UserCheck,
  BookOpen,
  Sparkles,
  Target,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import type { Webinar } from "@shared/schema";

const benefitCategories = [
  {
    icon: Heart,
    title: "Emotional & Mental Health",
    description: "Overcome anxiety, depression, and emotional struggles",
    color: "from-red-500 to-pink-500"
  },
  {
    icon: Users,
    title: "Relationship & Family Issues", 
    description: "Heal conflicts and strengthen family bonds",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: BookOpen,
    title: "Academic & Career Pressure",
    description: "Navigate stress and find clarity in your path",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Sparkles,
    title: "Spiritual & Personal Growth",
    description: "Discover your true potential and life purpose", 
    color: "from-purple-500 to-violet-500"
  },
  {
    icon: Zap,
    title: "Physical & Energy Imbalance",
    description: "Restore harmony in body, mind, and spirit",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: UserCheck,
    title: "Social & Adjustment Issues",
    description: "Build confidence and improve social connections",
    color: "from-indigo-500 to-blue-500"
  },
  {
    icon: Target,
    title: "Special Situations", 
    description: "Unique challenges requiring personalized approach",
    color: "from-teal-500 to-cyan-500"
  },
  {
    icon: Shield,
    title: "Life Transitions",
    description: "Navigate major life changes with confidence",
    color: "from-rose-500 to-red-500"
  }
];

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    rating: 5,
    text: "I found peace & clarity! Tushar's guidance helped me overcome years of anxiety and rebuild my confidence. His compassionate approach made all the difference."
  },
  {
    name: "Rajesh Kumar", 
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    rating: 5,
    text: "My relationship with my family completely transformed. Tushar's healing sessions brought harmony back to our home. Forever grateful!"
  },
  {
    name: "Anjali Patel",
    location: "Bangalore", 
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    rating: 5,
    text: "The personalized life analysis was incredibly accurate. Tushar's guidance helped me make important career decisions with confidence."
  }
];

const stats = [
  { number: "15+", label: "Years Experience" },
  { number: "10K+", label: "Lives Transformed" },
  { number: "500+", label: "Workshops" }
];

export default function Home() {
  const { user } = useAuth();

  const { data: webinars = [] } = useQuery({
    queryKey: ["/api/webinars"],
  });

  const upcomingWebinars = Array.isArray(webinars) ? webinars.filter((w: any) => w.date && new Date(w.date) > new Date()).slice(0, 3) : [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden gradient-hero" data-testid="hero-section">
        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full floating"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full floating-delay"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-full floating-slow"></div>
          <div className="absolute bottom-32 right-1/3 w-24 h-24 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full floating"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-text" data-testid="hero-title">
              Welcome to<br />Happinez Within
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Life Coach | Healer | Author | Motivational Speaker
            </p>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Transform your life with personalized coaching, healing sessions, and spiritual guidance. 
              Discover inner peace, strengthen relationships, and unlock your true potential with Tushar Mehta.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/events">
                <Button className="btn-gradient px-8 py-4 text-lg" data-testid="cta-register">
                  Register for Free Webinar
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" className="px-8 py-4 text-lg border-2" data-testid="cta-learn">
                  Learn About Tushar
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2" data-testid={`stat-${index}`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Benefit Section */}
      <section className="py-20 section-bg" data-testid="who-can-benefit">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Who Can Benefit from Happinez Within?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transformative guidance for every stage of life
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefitCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div key={index} className="benefit-card group" data-testid={`benefit-${index}`}>
                  <div className={`benefit-icon bg-gradient-to-r ${category.color} group-hover:scale-110 transition-transform`}>
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">{category.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{category.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Suitable For Everyone</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {["Students", "Parents", "Couples", "Professionals", "Housewives", "Elderly", "Anyone Seeking Growth"].map((group, index) => (
                <Badge key={index} variant="secondary" className="px-4 py-2 text-sm bg-white border border-gray-200">
                  {group}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20" data-testid="testimonials">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">Real transformations, real stories</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card" data-testid={`testimonial-${index}`}>
                <div className="flex items-center mb-4">
                  <Avatar className="w-12 h-12 mr-4">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      {upcomingWebinars.length > 0 && (
        <section className="py-20 section-bg" data-testid="upcoming-events">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
                Upcoming Events
              </h2>
              <p className="text-xl text-gray-600">Join our transformative experiences</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {upcomingWebinars.map((webinar: Webinar) => (
                <div key={webinar.id} className="event-card" data-testid={`event-${webinar.id}`}>
                  <div className="relative h-48 bg-gradient-to-br from-purple-100 to-blue-100">
                    {webinar.imagePath ? (
                      <img 
                        src={`/api/serve${webinar.imagePath}`} 
                        alt={webinar.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <Calendar className="h-16 w-16 text-gray-400" />
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-600 text-white">
                        {webinar.price || "Free"}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3">{webinar.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm line-clamp-2">{webinar.description}</p>
                    
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {new Date(webinar.date).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{webinar.duration} minutes duration</span>
                      </div>
                    </div>
                    
                    <Button className="w-full btn-gradient">
                      Register Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/events">
                <Button variant="outline" className="px-8 py-3">
                  View All Events <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20" data-testid="cta-section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Ready to Transform Your Life?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands who have already experienced profound transformation through our events and workshops.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/events">
                <Button className="btn-gradient px-8 py-4 text-lg">
                  Browse All Events
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="px-8 py-4 text-lg border-2">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}