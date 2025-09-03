import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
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

  // Debug log to see what webinars we're getting
  console.log('Webinars data:', webinars, 'Loading:', isLoading);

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
      seatsLeft: 7,
      price: "₹2,500",
      category: "Workshop"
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
      seatsLeft: 18,
      price: "Free",
      category: "Group Session"
    },
    {
      id: 3,
      title: "Chakra Healing Intensive",
      description: "Deep chakra healing and energy balancing workshop for complete mind-body wellness.",
      date: "Thursday, September 4, 2025",
      time: "11:00 AM • 4 hours",
      location: "Delhi Wellness Center",
      image: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      featured: true,
      seatsLeft: 12,
      price: "₹3,500",
      category: "Intensive"
    },
    {
      id: 4,
      title: "Aura Reading & Guidance Session",
      description: "Personal aura scanning with detailed life guidance and healing recommendations.",
      date: "Thursday, September 11, 2025",
      time: "2:00 PM • 2 hours",
      location: "Bangalore Holistic Center",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      featured: false,
      seatsLeft: 10,
      price: "₹1,800",
      category: "Reading"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      title: "Life Transformation Seminar",
      description: "3-day intensive program that transformed 150+ lives with practical healing techniques.",
      date: "Wednesday, July 9, 2025",
      attendees: 150,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    },
    {
      id: 2,
      title: "Corporate Wellness Workshop",
      description: "Stress management and team harmony session for leading tech companies.",
      date: "Thursday, July 24, 2025",
      attendees: 80,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    },
    {
      id: 3,
      title: "Relationship Healing Circle",
      description: "Monthly community gathering focusing on healing family and romantic relationships.",
      date: "Sunday, July 27, 2025",
      attendees: 45,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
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
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text" data-testid="events-hero-title">
            Events & Activities
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join our transformative experiences and connect with a community of growth-minded individuals
          </p>
          
          {/* Event Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {["All Events", "Workshops", "Webinars", "Retreats", "Group Sessions"].map((category) => (
              <Button
                key={category}
                variant={category === "All Events" ? "default" : "outline"}
                className={category === "All Events" ? "gradient-bg text-white" : ""}
                data-testid={`filter-${category.toLowerCase().replace(' ', '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Upcoming Events</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="shadow-card overflow-hidden card-hover" data-testid={`upcoming-event-${event.id}`}>
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    {event.featured && (
                      <Badge className="bg-primary text-primary-foreground">⭐ Featured</Badge>
                    )}
                    <Badge variant="secondary">{event.category}</Badge>
                    <span className="text-sm text-muted-foreground">{event.seatsLeft} seats left</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{event.description}</p>
                  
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
                  
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-bold text-primary">{event.price}</div>
                    <Link href="/webinar-registration">
                      <Button className="gradient-bg text-white">
                        Register Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Webinars from API */}
        {Array.isArray(webinars) && webinars.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Available Webinars</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {webinars.map((webinar: Webinar) => (
                <Card key={webinar.id} className="shadow-card card-hover" data-testid={`webinar-${webinar.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Video className="h-5 w-5 text-primary" />
                      <Badge variant="outline">Webinar</Badge>
                      <Badge className="bg-green-100 text-green-700">{webinar.price}</Badge>
                    </div>
                    
                    <h3 className="text-lg font-bold mb-3">{webinar.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{webinar.description}</p>
                    
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>{new Date(webinar.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{webinar.duration} minutes</span>
                      </div>
                      {webinar.maxAttendees && (
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-primary" />
                          <span>Max {webinar.maxAttendees} attendees</span>
                        </div>
                      )}
                    </div>
                    
                    <Link href="/webinar-registration">
                      <Button className="w-full gradient-bg text-white">
                        Register for Webinar
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Recent Activities */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Recent Activities</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentActivities.map((activity) => (
              <Card key={activity.id} className="shadow-card overflow-hidden" data-testid={`recent-activity-${activity.id}`}>
                <img 
                  src={activity.image} 
                  alt={activity.title}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${i < Math.floor(activity.rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                      <span className="text-sm font-medium ml-1">{activity.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3">{activity.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{activity.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{activity.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{activity.attendees} attended</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Event Benefits */}
        <section className="mb-16">
          <Card className="shadow-soft bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4 gradient-text">Why Attend Our Events?</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Experience transformation in a supportive community environment
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Community Connection</h3>
                  <p className="text-muted-foreground">
                    Connect with like-minded individuals on similar journeys of growth and transformation
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Practical Techniques</h3>
                  <p className="text-muted-foreground">
                    Learn hands-on healing methods and tools you can apply immediately in your daily life
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Lasting Impact</h3>
                  <p className="text-muted-foreground">
                    Experience profound shifts that continue to unfold long after the event ends
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="shadow-soft gradient-bg text-white">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Life?</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Join thousands who have already experienced profound transformation through our events and workshops.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/webinar-registration">
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-gray-50"
                    data-testid="events-cta-webinar"
                  >
                    <Video className="h-5 w-5 mr-2" />
                    Join Free Webinar
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-2 border-white text-white hover:bg-white hover:text-primary"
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
    </div>
  );
}
