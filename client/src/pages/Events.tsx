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

        {/* Moments that Mark the Beginning of a Transformational Journey */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
            Moments that Mark the Beginning of a Transformational Journey
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">📚</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Book Launches & Literary Contributions</h3>
                    <p className="text-muted-foreground text-sm">
                      Released Echoes of Being Understood and Gujarati edition કોઈ તો સમજો મને — exploring emotional healing and self-awareness.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">🎤</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Podcast Appearances</h3>
                    <p className="text-muted-foreground text-sm">
                      Featured on Jalso Gujarati Podcast and other platforms to share insights on relationships, healing, and self-transformation.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">🎨</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Content Creation & Awareness</h3>
                    <p className="text-muted-foreground text-sm">
                      Shared healing messages, emotional insights, and lifestyle wisdom through poems, blogs, and social media posts under the Happinez Within banner.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">🎓</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Certification Milestones</h3>
                    <p className="text-muted-foreground text-sm">
                      Completed certified courses in Chakra Healing, Aura Scanning, NLP, and Relationship Coaching as foundational pillars for our offerings.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">🧘‍♂️</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">One-on-One Healing Trials</h3>
                    <p className="text-muted-foreground text-sm">
                      Successfully conducted personalized healing sessions for select individuals using our six-science life report approach.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-muted-foreground mb-4">
                Every step we take is rooted in purpose—to serve, heal, and inspire.
              </p>
              <p className="text-muted-foreground">
                Stay tuned for upcoming workshops, group sessions, and community healing events.
              </p>
            </div>
          </div>
        </section>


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
