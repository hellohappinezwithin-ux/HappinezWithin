import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  Video, 
  Download, 
  CreditCard, 
  Settings,
  Calendar,
  Clock,
  Award,
  FileText,
  Play,
  CheckCircle,
  Star
} from "lucide-react";
import { webinarApi } from "@/lib/api";

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock user data - in a real app this would come from auth context
  const user = {
    id: "user-1",
    name: "John Doe",
    email: "john@example.com",
    initials: "JD",
    joinedDate: "March 2024",
    profileImage: "",
  };

  const { data: webinars = [] } = useQuery({
    queryKey: ["/api/webinars"],
    queryFn: () => webinarApi.getAll(),
  });

  const userStats = {
    webinarsAttended: 3,
    certificates: 2,
    hoursLearning: 12.5,
    completionRate: 85
  };

  const upcomingWebinars = [
    {
      id: 1,
      title: "Healing Hearts: Relationship Transformation",
      date: "September 15, 2025",
      time: "7:00 PM IST",
      status: "registered",
      zoomLink: "https://zoom.us/j/sample1"
    },
    {
      id: 2,
      title: "Chakra Balancing Masterclass",
      date: "September 22, 2025", 
      time: "7:00 PM IST",
      status: "available",
      price: "₹1,500"
    }
  ];

  const completedWebinars = [
    {
      id: 1,
      title: "Introduction to Mindful Living",
      date: "August 10, 2025",
      duration: "90 minutes",
      certificate: true,
      rating: 5
    },
    {
      id: 2,
      title: "Stress Management Techniques",
      date: "July 25, 2025",
      duration: "120 minutes", 
      certificate: true,
      rating: 4
    },
    {
      id: 3,
      title: "Building Healthy Relationships",
      date: "July 12, 2025",
      duration: "105 minutes",
      certificate: false,
      rating: 5
    }
  ];

  const downloads = [
    {
      id: 1,
      name: "Meditation Guide Workbook",
      type: "PDF",
      size: "2.3 MB",
      downloadedAt: "2 days ago"
    },
    {
      id: 2,
      name: "Chakra Healing Audio",
      type: "MP3",
      size: "12.5 MB",
      downloadedAt: "5 days ago"
    },
    {
      id: 3,
      name: "Relationship Harmony Checklist",
      type: "PDF", 
      size: "1.1 MB",
      downloadedAt: "1 week ago"
    }
  ];

  const paymentHistory = [
    {
      id: 1,
      item: "Chakra Healing Workshop",
      amount: "₹2,500",
      date: "Aug 15, 2025",
      status: "completed"
    },
    {
      id: 2,
      item: "Personal Consultation",
      amount: "₹3,000", 
      date: "Jul 28, 2025",
      status: "completed"
    }
  ];

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-6 mb-6">
            <Avatar className="w-20 h-20">
              <AvatarImage src={user.profileImage} />
              <AvatarFallback className="text-2xl gradient-bg text-white">
                {user.initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold gradient-text" data-testid="dashboard-welcome">
                Welcome back, {user.name}!
              </h1>
              <p className="text-muted-foreground">Member since {user.joinedDate}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card className="shadow-card">
              <CardContent className="p-4 text-center">
                <Video className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold" data-testid="stat-webinars">{userStats.webinarsAttended}</div>
                <div className="text-sm text-muted-foreground">Webinars</div>
              </CardContent>
            </Card>
            <Card className="shadow-card">
              <CardContent className="p-4 text-center">
                <Award className="h-8 w-8 text-secondary mx-auto mb-2" />
                <div className="text-2xl font-bold" data-testid="stat-certificates">{userStats.certificates}</div>
                <div className="text-sm text-muted-foreground">Certificates</div>
              </CardContent>
            </Card>
            <Card className="shadow-card">
              <CardContent className="p-4 text-center">
                <Clock className="h-8 w-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold" data-testid="stat-hours">{userStats.hoursLearning}</div>
                <div className="text-sm text-muted-foreground">Hours</div>
              </CardContent>
            </Card>
            <Card className="shadow-card">
              <CardContent className="p-4 text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold" data-testid="stat-completion">{userStats.completionRate}%</div>
                <div className="text-sm text-muted-foreground">Complete</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="webinars" data-testid="tab-webinars">Webinars</TabsTrigger>
            <TabsTrigger value="downloads" data-testid="tab-downloads">Downloads</TabsTrigger>
            <TabsTrigger value="billing" data-testid="tab-billing">Billing</TabsTrigger>
            <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Upcoming Webinars */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Upcoming Webinars
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingWebinars.map((webinar) => (
                    <div key={webinar.id} className="border rounded-lg p-4" data-testid={`upcoming-webinar-${webinar.id}`}>
                      <h4 className="font-semibold">{webinar.title}</h4>
                      <p className="text-sm text-muted-foreground">{webinar.date} • {webinar.time}</p>
                      <div className="flex items-center justify-between mt-3">
                        <Badge variant={webinar.status === "registered" ? "default" : "secondary"}>
                          {webinar.status}
                        </Badge>
                        {webinar.status === "registered" ? (
                          <Button size="sm" className="gradient-bg text-white">Join</Button>
                        ) : (
                          <Button size="sm" variant="outline">Register</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Completed "Stress Management"</p>
                        <p className="text-xs text-muted-foreground">2 days ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Downloaded meditation guide</p>
                        <p className="text-xs text-muted-foreground">5 days ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Registered for new workshop</p>
                        <p className="text-xs text-muted-foreground">1 week ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Progress Overview */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Overall Completion</span>
                      <span className="text-sm text-muted-foreground">{userStats.completionRate}%</span>
                    </div>
                    <Progress value={userStats.completionRate} className="h-2" />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 mt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{userStats.webinarsAttended}</div>
                      <div className="text-sm text-muted-foreground">Webinars Completed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-secondary">{userStats.hoursLearning}h</div>
                      <div className="text-sm text-muted-foreground">Total Learning Time</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">{userStats.certificates}</div>
                      <div className="text-sm text-muted-foreground">Certificates Earned</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Webinars Tab */}
          <TabsContent value="webinars" className="space-y-6">
            <div className="grid gap-6">
              
              {/* Upcoming */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Upcoming Webinars</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingWebinars.map((webinar) => (
                      <div key={webinar.id} className="border rounded-lg p-4 hover:bg-muted/50" data-testid={`webinar-upcoming-${webinar.id}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold">{webinar.title}</h4>
                            <p className="text-sm text-muted-foreground">{webinar.date} • {webinar.time}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={webinar.status === "registered" ? "default" : "secondary"}>
                              {webinar.status}
                            </Badge>
                            {webinar.status === "registered" ? (
                              <Button size="sm" className="gradient-bg text-white">
                                <Video className="h-4 w-4 mr-2" />
                                Join
                              </Button>
                            ) : (
                              <Button size="sm" variant="outline">Register - {webinar.price}</Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Completed */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Completed Webinars</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {completedWebinars.map((webinar) => (
                      <div key={webinar.id} className="border rounded-lg p-4 hover:bg-muted/50" data-testid={`webinar-completed-${webinar.id}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold">{webinar.title}</h4>
                            <p className="text-sm text-muted-foreground">{webinar.date} • {webinar.duration}</p>
                            <div className="flex items-center gap-1 mt-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-3 w-3 ${i < webinar.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                                />
                              ))}
                              <span className="text-xs text-muted-foreground ml-1">({webinar.rating}/5)</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {webinar.certificate && (
                              <Badge className="bg-green-100 text-green-700">
                                <Award className="h-3 w-3 mr-1" />
                                Certificate
                              </Badge>
                            )}
                            <Button size="sm" variant="outline">
                              <Play className="h-4 w-4 mr-2" />
                              Replay
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Downloads Tab */}
          <TabsContent value="downloads" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Your Downloads
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {downloads.map((download) => (
                    <div key={download.id} className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg" data-testid={`download-${download.id}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <FileText className={`h-5 w-5 ${download.type === 'PDF' ? 'text-red-500' : 'text-green-500'}`} />
                        </div>
                        <div>
                          <p className="font-medium">{download.name}</p>
                          <p className="text-sm text-muted-foreground">{download.type} • {download.size} • Downloaded {download.downloadedAt}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {paymentHistory.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg" data-testid={`payment-${payment.id}`}>
                      <div>
                        <p className="font-medium">{payment.item}</p>
                        <p className="text-sm text-muted-foreground">{payment.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-lg">{payment.amount}</p>
                        <Badge className="bg-green-100 text-green-700">
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={user.profileImage} />
                      <AvatarFallback className="text-2xl gradient-bg text-white">
                        {user.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" size="sm">Change Photo</Button>
                      <p className="text-sm text-muted-foreground mt-2">JPG, PNG up to 2MB</p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Full Name</label>
                      <p className="p-2 bg-muted rounded mt-1">{user.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Email</label>
                      <p className="p-2 bg-muted rounded mt-1">{user.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Member Since</label>
                      <p className="p-2 bg-muted rounded mt-1">{user.joinedDate}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Account Status</label>
                      <Badge className="bg-green-100 text-green-700 mt-1">Active</Badge>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button className="gradient-bg text-white">Update Profile</Button>
                    <Button variant="outline">Change Password</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
