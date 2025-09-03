import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  FileText, 
  Video, 
  MessageSquare,
  TrendingUp,
  Calendar,
  Download,
  Eye,
  Edit,
  Trash2,
  Plus,
  Filter,
  Search
} from "lucide-react";
import { Link } from "wouter";
import { formApi, webinarApi, contactApi } from "@/lib/api";

export default function AdminDashboard() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");

  // Redirect if not authenticated or not admin
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
    
    if (!isLoading && isAuthenticated && !user?.isAdmin) {
      toast({
        title: "Access Denied",
        description: "Admin privileges required to access this page.",
        variant: "destructive",
      });
      return;
    }
  }, [isAuthenticated, isLoading, user, toast]);

  const { data: forms = [], isLoading: formsLoading } = useQuery({
    queryKey: ["/api/forms"],
    queryFn: () => formApi.getAll(),
  });

  const { data: formResponses = [], isLoading: responsesLoading } = useQuery({
    queryKey: ["/api/responses"],
    queryFn: () => formApi.getAllResponses(),
  });

  const { data: webinars = [], isLoading: webinarsLoading } = useQuery({
    queryKey: ["/api/webinars"],
    queryFn: () => webinarApi.getAll(),
  });

  const { data: webinarRegistrations = [], isLoading: registrationsLoading } = useQuery({
    queryKey: ["/api/registrations"],
    queryFn: () => webinarApi.getAllRegistrations(),
  });

  const { data: contacts = [], isLoading: contactsLoading } = useQuery({
    queryKey: ["/api/contact"],
    queryFn: () => contactApi.getAll(),
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated || !user?.isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
              <p className="text-muted-foreground">Admin privileges required to access this page.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = {
    totalForms: Array.isArray(forms) ? forms.length : 0,
    totalResponses: Array.isArray(formResponses) ? formResponses.length : 0,
    totalWebinars: Array.isArray(webinars) ? webinars.length : 0,
    totalRegistrations: Array.isArray(webinarRegistrations) ? webinarRegistrations.length : 0,
    totalContacts: Array.isArray(contacts) ? contacts.length : 0,
    unreadContacts: Array.isArray(contacts) ? contacts.filter((c: any) => !c.responded).length : 0
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2" data-testid="admin-dashboard-title">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage forms, webinars, and user interactions
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-4 text-center">
              <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold" data-testid="admin-stat-forms">{stats.totalForms}</div>
              <div className="text-sm text-muted-foreground">Forms</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold" data-testid="admin-stat-responses">{stats.totalResponses}</div>
              <div className="text-sm text-muted-foreground">Responses</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="p-4 text-center">
              <Video className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold" data-testid="admin-stat-webinars">{stats.totalWebinars}</div>
              <div className="text-sm text-muted-foreground">Webinars</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="p-4 text-center">
              <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold" data-testid="admin-stat-registrations">{stats.totalRegistrations}</div>
              <div className="text-sm text-muted-foreground">Registrations</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="p-4 text-center">
              <MessageSquare className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold" data-testid="admin-stat-contacts">{stats.totalContacts}</div>
              <div className="text-sm text-muted-foreground">Contacts</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold" data-testid="admin-stat-unread">{stats.unreadContacts}</div>
              <div className="text-sm text-muted-foreground">Unread</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview" data-testid="admin-tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="forms" data-testid="admin-tab-forms">Forms</TabsTrigger>
            <TabsTrigger value="webinars" data-testid="admin-tab-webinars">Webinars</TabsTrigger>
            <TabsTrigger value="responses" data-testid="admin-tab-responses">Responses</TabsTrigger>
            <TabsTrigger value="contacts" data-testid="admin-tab-contacts">Contacts</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Quick Actions */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link href="/admin/forms">
                    <Button className="w-full gradient-bg text-white justify-start" data-testid="admin-quick-create-form">
                      <Plus className="h-4 w-4 mr-2" />
                      Create New Form
                    </Button>
                  </Link>
                  
                  <Button className="w-full bg-secondary text-secondary-foreground justify-start hover:bg-secondary/90" data-testid="admin-quick-create-webinar">
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Webinar
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start" data-testid="admin-quick-export-data">
                    <Download className="h-4 w-4 mr-2" />
                    Export All Data
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Array.isArray(formResponses) && formResponses.slice(0, 5).map((response: any, index: number) => (
                      <div key={response.id} className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded" data-testid={`admin-recent-activity-${index}`}>
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">New form submission</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(response.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Analytics Charts Placeholder */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Analytics Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{Array.isArray(formResponses) ? formResponses.length : 0}</div>
                    <div className="text-sm text-muted-foreground">Total Form Submissions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary mb-2">{Array.isArray(webinarRegistrations) ? webinarRegistrations.length : 0}</div>
                    <div className="text-sm text-muted-foreground">Webinar Registrations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent mb-2">{Array.isArray(contacts) ? contacts.length : 0}</div>
                    <div className="text-sm text-muted-foreground">Contact Inquiries</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Forms Tab */}
          <TabsContent value="forms" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Forms Management</h2>
              <Link href="/admin/forms">
                <Button className="gradient-bg text-white" data-testid="admin-create-form-button">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Form
                </Button>
              </Link>
            </div>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {formsLoading ? (
                    <div className="text-center py-8">
                      <div className="loading-skeleton w-16 h-16 rounded-full mx-auto"></div>
                    </div>
                  ) : Array.isArray(forms) && forms.length > 0 ? (
                    forms.map((form: any) => (
                      <div key={form.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50" data-testid={`admin-form-${form.id}`}>
                        <div>
                          <h3 className="font-semibold">{form.title}</h3>
                          <p className="text-sm text-muted-foreground">{form.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant={form.isActive ? "default" : "secondary"}>
                              {form.isActive ? "Active" : "Inactive"}
                            </Badge>
                            <Badge variant="outline">{form.type}</Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" data-testid={`admin-view-form-${form.id}`}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" data-testid={`admin-edit-form-${form.id}`}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" data-testid={`admin-delete-form-${form.id}`}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">No forms found</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Other tabs would be implemented similarly */}
          <TabsContent value="webinars" className="space-y-6">
            <div className="text-center py-8">
              <Video className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Webinar management coming soon</p>
            </div>
          </TabsContent>

          <TabsContent value="responses" className="space-y-6">
            <div className="text-center py-8">
              <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Response analytics coming soon</p>
            </div>
          </TabsContent>

          <TabsContent value="contacts" className="space-y-6">
            <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Contact management coming soon</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
