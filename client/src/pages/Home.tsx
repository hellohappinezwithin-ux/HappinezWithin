import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  Calendar,
  Clock,
  Video,
  Award,
  CheckCircle,
  Star,
  TrendingUp,
  Users,
  BookOpen,
  Heart,
  BarChart3,
  Leaf,
  Sparkles,
  Users2,
  GraduationCap,
  Presentation,
  Mic
} from "lucide-react";
import { webinarApi, formApi } from "@/lib/api";
import type { Webinar, Form } from "@shared/schema";

export default function Home() {
  const { user } = useAuth();
  
  console.log('🏠 Home component rendered', { user });

  const { data: webinars = [] } = useQuery({
    queryKey: ["/api/webinars"],
  });

  const { data: forms = [] } = useQuery({
    queryKey: ["/api/forms"],
  });

  const upcomingWebinars = Array.isArray(webinars) ? webinars.filter((w: any) => w.date && new Date(w.date) > new Date()).slice(0, 3) : [];
  const recentActivity = [
    { type: "webinar", title: "Registered for Chakra Healing Workshop", time: "2 days ago", icon: Video },
    { type: "form", title: "Completed Personal Consultation Form", time: "5 days ago", icon: BookOpen },
    { type: "achievement", title: "Earned Meditation Certificate", time: "1 week ago", icon: Award },
  ];

  const featuredServices = [
    {
      icon: BarChart3,
      title: "Full Life Report",
      category: "Analysis",
      description: "Based on six transformative sciences: Aura Scanning, Chakra Analysis, Astrology, Palmistry, Face Reading, and NLP"
    },
    {
      icon: Leaf,
      title: "Chakra Healing & Aura Cleansing",
      category: "Healing",
      description: "Through guided meditation"
    },
    {
      icon: Heart,
      title: "Life & Relationship Coaching",
      category: "Coaching",
      description: "For students, couples, parents, retired individuals, housewives, and professionals"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-2">
      <div className="container mx-auto px-4">
        
        {/* Welcome Header */}
        <div className="mb-2">
          <div className="flex items-center gap-4 mb-1">
            <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text" data-testid="home-welcome">
                Welcome back, {user?.firstName || "Friend"}!
              </h1>
              <p className="text-sm text-muted-foreground">Continue your journey of transformation and growth</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-1">
            <Card className="shadow-card">
              <CardContent className="p-3 text-center">
                <TrendingUp className="h-6 w-6 text-primary mx-auto mb-1" />
                <div className="text-xl font-bold" data-testid="stat-progress">85%</div>
                <div className="text-xs text-muted-foreground">Progress</div>
              </CardContent>
            </Card>
            <Card className="shadow-card">
              <CardContent className="p-3 text-center">
                <Video className="h-6 w-6 text-secondary mx-auto mb-1" />
                <div className="text-xl font-bold" data-testid="stat-webinars">3</div>
                <div className="text-xs text-muted-foreground">Webinars</div>
              </CardContent>
            </Card>
            <Card className="shadow-card">
              <CardContent className="p-3 text-center">
                <Award className="h-6 w-6 text-accent mx-auto mb-1" />
                <div className="text-xl font-bold" data-testid="stat-certificates">2</div>
                <div className="text-xs text-muted-foreground">Certificates</div>
              </CardContent>
            </Card>
            <Card className="shadow-card">
              <CardContent className="p-3 text-center">
                <Heart className="h-6 w-6 text-pink-500 mx-auto mb-1" />
                <div className="text-xl font-bold" data-testid="stat-hours">12.5</div>
                <div className="text-xs text-muted-foreground">Hours</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Quick Actions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="gradient-text">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <Link href="/personal-consultancy">
                    <Button className="w-full gradient-bg text-white h-auto p-6 flex flex-col items-start" data-testid="quick-action-consultation">
                      <BookOpen className="h-6 w-6 mb-2" />
                      <div className="text-left">
                        <div className="font-semibold">Book Personal Consultation</div>
                        <div className="text-sm opacity-90">One-on-one guidance session</div>
                      </div>
                    </Button>
                  </Link>
                  
                  <Link href="/webinar-registration">
                    <Button className="w-full bg-secondary text-secondary-foreground h-auto p-6 flex flex-col items-start hover:bg-secondary/90" data-testid="quick-action-webinar">
                      <Video className="h-6 w-6 mb-2" />
                      <div className="text-left">
                        <div className="font-semibold">Join Free Webinar</div>
                        <div className="text-sm opacity-90">Transform your life journey</div>
                      </div>
                    </Button>
                  </Link>
                  
                  <Link href="/services">
                    <Button variant="outline" className="w-full h-auto p-6 flex flex-col items-start" data-testid="quick-action-services">
                      <Users className="h-6 w-6 mb-2" />
                      <div className="text-left">
                        <div className="font-semibold">Explore Services</div>
                        <div className="text-sm opacity-70">All healing programs</div>
                      </div>
                    </Button>
                  </Link>
                  
                  <Link href="/dashboard">
                    <Button variant="outline" className="w-full h-auto p-6 flex flex-col items-start" data-testid="quick-action-dashboard">
                      <TrendingUp className="h-6 w-6 mb-2" />
                      <div className="text-left">
                        <div className="font-semibold">View Dashboard</div>
                        <div className="text-sm opacity-70">Track your progress</div>
                      </div>
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Webinars */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 gradient-text">
                  <Calendar className="h-5 w-5" />
                  Upcoming Webinars
                </CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingWebinars.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingWebinars.map((webinar) => (
                      <div key={webinar.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors" data-testid={`home-webinar-${webinar.id}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{webinar.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{webinar.description}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                <span>{new Date(webinar.date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{webinar.duration} min</span>
                              </div>
                            </div>
                          </div>
                          <div className="ml-4 flex flex-col items-end gap-2">
                            <Badge className="bg-green-100 text-green-700">
                              {webinar.price}
                            </Badge>
                            <Link href="/webinar-registration">
                              <Button size="sm" className="gradient-bg text-white">
                                Register
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Video className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No upcoming webinars available</p>
                    <Link href="/events">
                      <Button variant="outline" size="sm" className="mt-2">
                        View All Events
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Featured Services */}
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="gradient-text">Featured Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {featuredServices.map((service, index) => (
                    <div key={index} className="border rounded-lg p-3 hover:bg-muted/50 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                          <service.icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-sm">{service.title}</h4>
                            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">{service.category}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{service.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-center">
                  <Link href="/services">
                    <Button variant="outline" size="sm" className="w-full">
                      View All Services
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-2">
            
            {/* Recent Activity */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 gradient-text">
                  <CheckCircle className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded" data-testid={`home-activity-${index}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        activity.type === 'webinar' ? 'bg-primary/10 text-primary' :
                        activity.type === 'form' ? 'bg-secondary/10 text-secondary' :
                        'bg-green-100 text-green-600'
                      }`}>
                        <activity.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Inspirational Quote */}
            <Card className="shadow-card gradient-bg text-white">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">💫</div>
                <p className="italic mb-4">
                  "Understanding heals, love sustains. Every step on your journey 
                  brings you closer to your true self."
                </p>
                <p className="text-sm opacity-80">- Tushar Mehta</p>
              </CardContent>
            </Card>

            {/* Available Forms */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 gradient-text">
                  <BookOpen className="h-5 w-5" />
                  Available Forms
                </CardTitle>
              </CardHeader>
              <CardContent>
                {Array.isArray(forms) && forms.length > 0 ? (
                  <div className="space-y-3">
                    {(forms as any[]).slice(0, 3).map((form: any) => (
                      <div key={form.id} className="p-3 border rounded-lg hover:bg-muted/50 transition-colors" data-testid={`home-form-${form.id}`}>
                        <h4 className="font-medium text-sm">{form.title}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{form.description}</p>
                        <Link href={form.type === 'personal_consultancy' ? '/personal-consultancy' : '/webinar-registration'}>
                          <Button size="sm" variant="outline" className="text-xs h-6">
                            Fill Form
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No forms available
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Contact Support */}
            <Card className="shadow-card">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold mb-2">Need Support?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Our team is here to help you on your transformation journey
                </p>
                <div className="space-y-2">
                  <Link href="/contact">
                    <Button variant="outline" size="sm" className="w-full" data-testid="home-contact-support">
                      Contact Us
                    </Button>
                  </Link>
                  <a href="https://wa.me/14705018240">
                    <Button variant="outline" size="sm" className="w-full" data-testid="home-whatsapp-support">
                      WhatsApp Support
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
