import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import ScrollToTop from '@/components/ScrollToTop';
import { 
  Calendar,
  Clock,
  MapPin,
  Users,
  Star,
  CheckCircle,
  Video,
  Award,
  Sparkles
} from "lucide-react";
import { webinarApi } from "@/lib/api";
import type { Webinar } from "@shared/schema";

export default function Events() {
  const { data: webinars = [], isLoading } = useQuery<Webinar[]>({
    queryKey: ["/api/webinars"],
    queryFn: () => webinarApi.getAll(),
    refetchOnWindowFocus: true,
    staleTime: 0, // Always refetch fresh data
  });



  const recentActivities = [
    {
      id: 1,
      title: "Life Transformation Seminar",
      description: "3-day intensive program that transformed 150+ lives with practical healing techniques.",
      date: "Wednesday, July 9, 2025",
      attendees: 150,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen py-8 flex items-center justify-center">
        <div className="loading-skeleton w-16 h-16 rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        
        {/* Hero Section with Better Spacing */}
        <section className="text-center py-24">
          <h1 className="text-6xl lg:text-7xl font-bold mb-8 text-primary" data-testid="events-hero-title">
            Events & Activities
          </h1>
          <p className="text-2xl text-foreground/80 mb-16 max-w-4xl mx-auto leading-relaxed">
            Join our transformative experiences and connect with a community of growth-minded individuals
          </p>
          
          {/* Event Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {["All Events", "Workshops", "Webinars", "Retreats", "Group Sessions"].map((category) => (
              <Button
                key={category}
                size="lg"
                variant={category === "All Events" ? "default" : "outline"}
                className={category === "All Events" ? "bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg rounded-2xl" : "border-primary text-primary hover:bg-primary/10 px-8 py-3 text-lg rounded-2xl"}
                data-testid={`filter-${category.toLowerCase().replace(' ', '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </section>

        {/* Backend Created Events/Webinars */}
        {Array.isArray(webinars) && webinars.length > 0 && (
          <section className="mb-32">
            <h2 className="text-5xl lg:text-6xl font-bold text-center mb-20 text-primary">Upcoming Events</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {webinars.map((webinar: Webinar) => (
                <Card key={webinar.id} className="shadow-lg hover:shadow-xl overflow-hidden transition-all duration-300 border border-border rounded-3xl" data-testid={`event-${webinar.id}`}>
                  {/* Event Image Section */}
                  <div className="relative h-64 bg-gradient-to-br from-primary/10 to-secondary/10">
                    {webinar.imagePath ? (
                      <img 
                        src={`/api/serve${webinar.imagePath}`} 
                        alt={webinar.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary/20 to-secondary/20">
                        <div className="text-center text-foreground/60">
                          <Calendar className="h-16 w-16 mx-auto mb-4 opacity-60" />
                          <p className="text-lg">Event Image</p>
                        </div>
                      </div>
                    )}
                    {/* Overlay badges */}
                    <div className="absolute top-4 left-4 flex gap-3">
                      {webinar.isFeatured && (
                        <Badge className="bg-secondary text-foreground shadow-lg px-3 py-1">⭐ Featured</Badge>
                      )}
                      <Badge className="bg-primary text-primary-foreground shadow-lg px-3 py-1">
                        {webinar.isOnline ? 'Online' : 'In-Person'}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-600 text-white shadow-lg text-sm font-bold px-3 py-1">
                        {webinar.price}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-4 line-clamp-2 text-foreground">{webinar.title}</h3>
                    <p className="text-foreground/80 mb-6 text-lg leading-relaxed line-clamp-3">{webinar.description}</p>
                    
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center gap-3 text-base">
                        <Calendar className="h-5 w-5 text-primary" />
                        <span className="font-medium">
                          {new Date(webinar.date).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-base">
                        <Clock className="h-5 w-5 text-primary" />
                        <span>{webinar.duration} minutes duration</span>
                      </div>
                      {webinar.maxAttendees && (
                        <div className="flex items-center gap-3 text-base">
                          <Users className="h-5 w-5 text-primary" />
                          <span>Max {webinar.maxAttendees} attendees</span>
                        </div>
                      )}
                      {webinar.location && (
                        <div className="flex items-center gap-3 text-base">
                          <MapPin className="h-5 w-5 text-primary" />
                          <span>{webinar.location}</span>
                        </div>
                      )}
                    </div>
                    
                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all rounded-2xl">
                      {webinar.ctaButtonText || 'Register Now'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Recent Activities */}
        <section className="mb-32 py-16 bg-accent/30">
          <h2 className="text-5xl lg:text-6xl font-bold text-center mb-20 text-primary">Recent Activities</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {recentActivities.map((activity) => (
              <Card key={activity.id} className="shadow-lg hover:shadow-xl overflow-hidden transition-all duration-300 border border-border rounded-3xl" data-testid={`recent-activity-${activity.id}`}>
                <img 
                  src={activity.image} 
                  alt={activity.title}
                  className="w-full h-64 object-cover"
                />
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-5 w-5 ${i < Math.floor(activity.rating) ? 'text-secondary fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                      <span className="text-lg font-semibold ml-2">{activity.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-foreground">{activity.title}</h3>
                  <p className="text-foreground/80 mb-6 text-lg leading-relaxed">{activity.description}</p>
                  
                  <div className="flex items-center justify-between text-base text-foreground/70">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5" />
                      <span>{activity.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5" />
                      <span>{activity.attendees} attended</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Event Benefits */}
        <section className="mb-32">
          <Card className="shadow-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-border rounded-3xl">
            <CardContent className="p-16">
              <div className="text-center mb-16">
                <h2 className="text-5xl lg:text-6xl font-bold mb-8 text-primary">Why Attend Our Events?</h2>
                <p className="text-2xl text-foreground/80 max-w-4xl mx-auto leading-relaxed">
                  Experience transformation in a supportive community environment
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-12">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6 text-foreground">Community Connection</h3>
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    Connect with like-minded individuals on similar journeys of growth and transformation
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6 text-foreground">Practical Techniques</h3>
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    Learn hands-on healing methods and tools you can apply immediately in your daily life
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6 text-foreground">Lasting Impact</h3>
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    Experience profound shifts that continue to unfold long after the event ends
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center py-16">
          <Card className="shadow-lg bg-gradient-to-r from-primary to-secondary text-white rounded-3xl border-none">
            <CardContent className="p-20">
              <h2 className="text-5xl lg:text-6xl font-bold mb-10">Ready to Transform Your Life?</h2>
              <p className="text-2xl mb-16 max-w-4xl mx-auto opacity-90 leading-relaxed">
                Join thousands who have already experienced profound transformation through our events and workshops.
              </p>
              <div className="flex flex-col sm:flex-row gap-8 justify-center">
                <Link href="/webinar-registration">
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-white/90 px-10 py-5 text-xl rounded-2xl font-semibold"
                    data-testid="events-cta-webinar"
                  >
                    <Video className="h-6 w-6 mr-3" />
                    Join Free Webinar
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-2 border-white text-white hover:bg-white hover:text-primary px-10 py-5 text-xl rounded-2xl font-semibold"
                    data-testid="events-cta-contact"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
      
      <ScrollToTop />
    </div>
  );
}
