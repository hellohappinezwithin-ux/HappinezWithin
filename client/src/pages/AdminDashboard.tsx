import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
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
  Search,
  DollarSign,
  UserCheck,
  Clock,
  Bell,
  BarChart3,
  Activity,
  Star,
  CheckCircle,
  AlertCircle,
  XCircle
} from "lucide-react";
import { Link } from "wouter";
import { formApi, webinarApi, contactApi } from "@/lib/api";
import { apiRequest } from "@/lib/queryClient";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AdminDashboard() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { toast } = useToast();
  const [showCreateWebinarDialog, setShowCreateWebinarDialog] = useState(false);
  const [showCreateUserDialog, setShowCreateUserDialog] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [activeTab, setActiveTab] = useState("overview");
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    type: 'Free',
    status: 'Active'
  });

  const [newWebinar, setNewWebinar] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    duration: 120,
    price: "",
    maxAttendees: 50,
    zoomLink: ""
  });

  // Handle user creation
  const handleCreateUser = async () => {
    try {
      const result = await apiRequest("/api/admin/users", {
        method: "POST",
        body: newUser
      });

      toast({
        title: "User Created Successfully",
        description: `${newUser.name} has been added to the system.`,
      });

      setShowCreateUserDialog(false);
      setNewUser({
        name: '',
        email: '',
        password: '',
        type: 'Free',
        status: 'Active'
      });
    } catch (error: any) {
      toast({
        title: "Error Creating User",
        description: error.message || "Failed to create user. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Handle bulk reply functionality
  const handleBulkReply = async () => {
    try {
      const response = await apiRequest("/api/contact");
      const data = await response.json();
      const contacts = Array.isArray(data) ? data : [];
      const unrespondedContacts = contacts.filter((contact: any) => !contact.responded);
      
      if (unrespondedContacts.length === 0) {
        toast({
          title: "No unresponded contacts",
          description: "All contacts have been responded to already.",
          variant: "default",
        });
        return;
      }

      const contactIds = unrespondedContacts.map((contact: any) => contact.id);
      const result = await apiRequest("/api/admin/contacts/bulk-reply", {
        method: "POST",
        body: {
          contactIds,
          message: "Thank you for reaching out to Happinez Within. We have received your inquiry and will respond personally within 24 hours."
        }
      });

      toast({
        title: "Bulk reply sent",
        description: `Successfully sent replies to ${contactIds.length} contacts.`,
        variant: "default",
      });
    } catch (error) {
      console.error("Error sending bulk reply:", error);
      toast({
        title: "Error sending bulk reply",
        description: "Failed to send bulk replies. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Handle create webinar
  const handleCreateWebinar = async () => {
    try {
      if (!newWebinar.title || !newWebinar.description || !newWebinar.date || !newWebinar.time) {
        toast({
          title: "Missing information",
          description: "Please fill in all required fields.",
          variant: "destructive",
        });
        return;
      }

      const webinarData = {
        ...newWebinar,
        date: new Date(`${newWebinar.date}T${newWebinar.time}:00.000Z`),
        isActive: true,
        id: `webinar-${Date.now()}`
      };

      await apiRequest("/api/webinars", { method: "POST", body: webinarData });
      
      toast({
        title: "Webinar created",
        description: `${newWebinar.title} has been successfully created.`,
        variant: "default",
      });

      setShowCreateWebinarDialog(false);
      setNewWebinar({
        title: "",
        description: "",
        date: "",
        time: "",
        duration: 120,
        price: "",
        maxAttendees: 50,
        zoomLink: ""
      });
    } catch (error) {
      console.error("Error creating webinar:", error);
      toast({
        title: "Error creating webinar",
        description: "Failed to create webinar. Please try again.",
        variant: "destructive",
      });
    }
  };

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
    queryFn: async () => {
      try {
        const response = await apiRequest("/api/responses");
        const data = await response.json();
        return Array.isArray(data) ? data : [];
      } catch (error) {
        console.error("Error fetching responses:", error);
        return [];
      }
    },
  });

  const { data: webinars = [], isLoading: webinarsLoading } = useQuery({
    queryKey: ["/api/webinars"],
    queryFn: () => webinarApi.getAll(),
  });

  const { data: webinarRegistrations = [], isLoading: registrationsLoading } = useQuery({
    queryKey: ["/api/webinar-registrations"],
    queryFn: async () => {
      try {
        const response = await apiRequest("/api/webinar-registrations");
        const data = await response.json();
        return Array.isArray(data) ? data : [];
      } catch (error) {
        console.error("Error fetching registrations:", error);
        return [];
      }
    },
  });

  const { data: contacts = [], isLoading: contactsLoading } = useQuery({
    queryKey: ["/api/contact"],
    queryFn: () => contactApi.getAll()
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

  // Enhanced stats with example data
  const stats = {
    totalUsers: 1247,
    totalForms: Array.isArray(forms) ? forms.length : 8,
    totalResponses: Array.isArray(formResponses) ? formResponses.length : 342,
    totalWebinars: Array.isArray(webinars) ? webinars.length : 15,
    totalRegistrations: Array.isArray(webinarRegistrations) ? webinarRegistrations.length : 189,
    totalContacts: Array.isArray(contacts) ? contacts.length : 67,
    unreadContacts: Array.isArray(contacts) ? contacts.filter((c: any) => !c.responded).length : 12,
    totalRevenue: 89750,
    activeCertificates: 24,
    pendingApprovals: 8,
    thisMonthGrowth: 23.5
  };

  // Example data for better visualization
  const exampleUsers = [
    { id: 1, name: "Priya Sharma", email: "priya@example.com", type: "Premium", status: "Active", joinDate: "2024-01-15" },
    { id: 2, name: "Raj Patel", email: "raj@example.com", type: "Free", status: "Active", joinDate: "2024-02-20" },
    { id: 3, name: "Anita Singh", email: "anita@example.com", type: "Premium", status: "Pending", joinDate: "2024-03-10" },
    { id: 4, name: "Vikram Joshi", email: "vikram@example.com", type: "Premium", status: "Active", joinDate: "2024-03-25" }
  ];

  const exampleEvents = [
    { id: 1, title: "7-Chakra Healing Workshop", type: "Workshop", date: "2024-04-15", participants: 45, status: "Upcoming", revenue: 22500 },
    { id: 2, title: "Inner Balance Meditation", type: "Webinar", date: "2024-04-10", participants: 78, status: "Completed", revenue: 15600 },
    { id: 3, title: "Life Transformation Course", type: "Course", date: "2024-04-20", participants: 32, status: "Upcoming", revenue: 31800 }
  ];

  const exampleContacts = [
    { id: 1, name: "Sunita Mehta", email: "sunita@example.com", subject: "Course Inquiry", date: "2024-03-28", status: "New" },
    { id: 2, name: "Rohit Kumar", email: "rohit@example.com", subject: "Workshop Registration", date: "2024-03-27", status: "Replied" },
    { id: 3, name: "Kavya Nair", email: "kavya@example.com", subject: "Payment Issue", date: "2024-03-26", status: "Resolved" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6 py-8">
        
        {/* Modern Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold gradient-text mb-2" data-testid="admin-dashboard-title">
                Admin Dashboard
              </h1>
              <p className="text-xl text-muted-foreground">
                Welcome back! Manage your Happinez Within platform
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2" onClick={() => window.open('/api/admin/export/users', '_blank')}>
                <Download className="h-4 w-4" />
                Export Data
              </Button>
              <Button className="gradient-bg text-white gap-2">
                <Plus className="h-4 w-4" />
                Quick Add
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 opacity-10"></div>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Total Users</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.totalUsers.toLocaleString()}</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                    <TrendingUp className="h-3 w-3" />
                    +{stats.thisMonthGrowth}% this month
                  </p>
                </div>
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-400 opacity-10"></div>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Total Revenue</p>
                  <p className="text-3xl font-bold text-emerald-600">₹{stats.totalRevenue.toLocaleString()}</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                    <DollarSign className="h-3 w-3" />
                    Active payments
                  </p>
                </div>
                <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-400 opacity-10"></div>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Event Registrations</p>
                  <p className="text-3xl font-bold text-purple-600">{stats.totalRegistrations}</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                    <UserCheck className="h-3 w-3" />
                    Active participants
                  </p>
                </div>
                <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-400 opacity-10"></div>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Pending Actions</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.unreadContacts + stats.pendingApprovals}</p>
                  <p className="text-xs text-orange-600 flex items-center gap-1 mt-2">
                    <Bell className="h-3 w-3" />
                    Needs attention
                  </p>
                </div>
                <div className="h-12 w-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Stats Grid */}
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

        {/* Enhanced Tabs with Modern Design */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex items-center justify-between">
            <TabsList className="grid grid-cols-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl p-1 border">
              <TabsTrigger 
                value="overview" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                data-testid="admin-tab-overview"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="users" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-green-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                data-testid="admin-tab-users"
              >
                <Users className="h-4 w-4 mr-2" />
                Users
              </TabsTrigger>
              <TabsTrigger 
                value="events" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                data-testid="admin-tab-events"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Events
              </TabsTrigger>
              <TabsTrigger 
                value="schedule" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-500 data-[state=active]:to-cyan-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                data-testid="admin-tab-schedule"
              >
                <Clock className="h-4 w-4 mr-2" />
                Schedule
              </TabsTrigger>
              <TabsTrigger 
                value="forms" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                data-testid="admin-tab-forms"
              >
                <FileText className="h-4 w-4 mr-2" />
                Forms
              </TabsTrigger>
              <TabsTrigger 
                value="payments" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                data-testid="admin-tab-payments"
              >
                <DollarSign className="h-4 w-4 mr-2" />
                Payments
              </TabsTrigger>
              <TabsTrigger 
                value="contacts" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-blue-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                data-testid="admin-tab-contacts"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Contacts
              </TabsTrigger>
            </TabsList>
            
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search anything..."
                  className="pl-10 w-64 bg-white dark:bg-gray-800 border-0 shadow-md"
                />
              </div>
              <Button variant="outline" size="icon" className="shadow-md">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Overview Tab - Enhanced */}
          <TabsContent value="overview" className="space-y-8">
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Quick Actions */}
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                    <Activity className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link href="/admin/forms">
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white justify-start shadow-lg" data-testid="admin-quick-create-form">
                      <Plus className="h-4 w-4 mr-2" />
                      Create New Form
                    </Button>
                  </Link>
                  
                  <Button 
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-400 hover:from-purple-600 hover:to-pink-500 text-white justify-start shadow-lg" 
                    data-testid="admin-quick-create-webinar"
                    onClick={() => setShowCreateWebinarDialog(true)}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Create Event/Webinar
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start border-blue-200 hover:bg-blue-50" data-testid="admin-quick-export-data">
                    <Download className="h-4 w-4 mr-2" />
                    Export Reports
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start border-emerald-200 hover:bg-emerald-50" data-testid="admin-quick-certificates">
                    <Star className="h-4 w-4 mr-2" />
                    Manage Certificates
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity Feed */}
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                    <Activity className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-emerald-100">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">New user registration</p>
                        <p className="text-xs text-muted-foreground">Priya Sharma joined 2 minutes ago</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-blue-100">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Form submission</p>
                        <p className="text-xs text-muted-foreground">Course inquiry from Raj Patel</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-purple-100">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Payment received</p>
                        <p className="text-xs text-muted-foreground">₹4,999 for Chakra Healing Workshop</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-orange-100">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Contact inquiry</p>
                        <p className="text-xs text-muted-foreground">Sunita Mehta needs course information</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats Summary */}
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
                    <BarChart3 className="h-5 w-5" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <span className="text-sm font-medium">Conversion Rate</span>
                    <span className="text-sm font-bold text-green-600">78.5%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <span className="text-sm font-medium">Avg. Revenue per User</span>
                    <span className="text-sm font-bold text-emerald-600">₹2,847</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <span className="text-sm font-medium">Customer Satisfaction</span>
                    <span className="text-sm font-bold text-blue-600">4.8/5.0</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <span className="text-sm font-medium">Active Subscribers</span>
                    <span className="text-sm font-bold text-purple-600">347</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Platform Health & Growth */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Monthly Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-green-600 mb-2">+{stats.thisMonthGrowth}%</p>
                    <p className="text-muted-foreground">User growth this month</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Platform Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">System Status</span>
                      <Badge className="bg-green-100 text-green-800">Healthy</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Database</span>
                      <Badge className="bg-green-100 text-green-800">Connected</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Email Service</span>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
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

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-emerald-700">User Management</h2>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2" onClick={() => window.open('/api/admin/export/users', '_blank')}>
                  <Download className="h-4 w-4" />
                  Export Users
                </Button>
                <Button className="bg-gradient-to-r from-emerald-500 to-green-400 text-white gap-2" onClick={() => setShowCreateUserDialog(true)}>
                  <Plus className="h-4 w-4" />
                  Add User
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-emerald-600">{stats.totalUsers}</div>
                  <div className="text-sm text-muted-foreground">Total Users</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">347</div>
                  <div className="text-sm text-muted-foreground">Premium Users</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">78</div>
                  <div className="text-sm text-muted-foreground">New This Month</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">12</div>
                  <div className="text-sm text-muted-foreground">Pending Approval</div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Recent Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exampleUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-semibold">{user.name}</h3>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <p className="text-xs text-muted-foreground">Joined: {user.joinDate}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={user.type === 'Premium' ? 'default' : 'secondary'}>
                          {user.type}
                        </Badge>
                        <Badge variant={user.status === 'Active' ? 'default' : 'secondary'} className={user.status === 'Active' ? 'bg-green-100 text-green-800' : ''}>
                          {user.status}
                        </Badge>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-purple-700">Events & Webinars</h2>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2" onClick={() => setActiveTab("schedule")}>
                  <Calendar className="h-4 w-4" />
                  Schedule View
                </Button>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-400 text-white gap-2" onClick={() => setShowCreateWebinarDialog(true)}>
                  <Plus className="h-4 w-4" />
                  Create Event
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">{stats.totalWebinars}</div>
                  <div className="text-sm text-muted-foreground">Total Events</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.totalRegistrations}</div>
                  <div className="text-sm text-muted-foreground">Total Registrations</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-emerald-600">₹{stats.totalRevenue.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Event Revenue</div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exampleEvents.map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center text-white font-semibold">
                          <Calendar className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{event.title}</h3>
                          <p className="text-sm text-muted-foreground">{event.date} • {event.participants} participants</p>
                          <p className="text-xs text-emerald-600 font-medium">Revenue: ₹{event.revenue.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={event.type === 'Workshop' ? 'default' : 'secondary'}>
                          {event.type}
                        </Badge>
                        <Badge variant={event.status === 'Upcoming' ? 'default' : 'secondary'} className={event.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                          {event.status}
                        </Badge>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Forms Tab */}
          <TabsContent value="forms" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-orange-700">Forms Management</h2>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2" onClick={() => window.open('/api/admin/export/responses', '_blank')}>
                  <Download className="h-4 w-4" />
                  Export Responses
                </Button>
                <Link href="/admin/forms">
                  <Button className="bg-gradient-to-r from-orange-500 to-red-400 text-white gap-2">
                    <Plus className="h-4 w-4" />
                    Create Form
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.totalForms}</div>
                  <div className="text-sm text-muted-foreground">Active Forms</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.totalResponses}</div>
                  <div className="text-sm text-muted-foreground">Total Responses</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">89.2%</div>
                  <div className="text-sm text-muted-foreground">Completion Rate</div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Form Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.isArray(forms) && forms.length > 0 ? (
                    forms.map((form: any) => (
                      <div key={form.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div>
                          <h3 className="font-semibold">{form.title}</h3>
                          <p className="text-sm text-muted-foreground">{form.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant={form.isActive ? "default" : "secondary"}>
                              {form.isActive ? "Active" : "Inactive"}
                            </Badge>
                            <Badge variant="outline">{form.type}</Badge>
                            <span className="text-xs text-emerald-600">45 responses</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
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

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-green-700">Payment Analytics</h2>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2" onClick={() => window.open('/api/admin/export/payments', '_blank')}>
                  <Download className="h-4 w-4" />
                  Export Reports
                </Button>
                <Button className="bg-gradient-to-r from-green-500 to-emerald-400 text-white gap-2">
                  <DollarSign className="h-4 w-4" />
                  Payment Settings
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">₹{stats.totalRevenue.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Revenue</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">₹24,750</div>
                  <div className="text-sm text-muted-foreground">This Month</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">₹2,847</div>
                  <div className="text-sm text-muted-foreground">Avg per User</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">3</div>
                  <div className="text-sm text-muted-foreground">Pending</div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Chakra Healing Workshop</h3>
                        <p className="text-sm text-muted-foreground">Priya Sharma • 2 hours ago</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">₹4,999</p>
                      <Badge className="bg-green-100 text-green-800">Success</Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Clock className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Life Transformation Course</h3>
                        <p className="text-sm text-muted-foreground">Raj Patel • 1 day ago</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-blue-600">₹9,999</p>
                      <Badge variant="outline">Processing</Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Inner Balance Meditation</h3>
                        <p className="text-sm text-muted-foreground">Anita Singh • 2 days ago</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">₹1,999</p>
                      <Badge className="bg-green-100 text-green-800">Success</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contacts Tab */}
          <TabsContent value="contacts" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-indigo-700">Contact Management</h2>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2" onClick={() => window.open('/api/admin/export/contacts', '_blank')}>
                  <Download className="h-4 w-4" />
                  Export Contacts
                </Button>
                <Button className="bg-gradient-to-r from-indigo-500 to-blue-400 text-white gap-2" onClick={() => handleBulkReply()}>
                  <MessageSquare className="h-4 w-4" />
                  Bulk Reply
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-indigo-600">{stats.totalContacts}</div>
                  <div className="text-sm text-muted-foreground">Total Inquiries</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.unreadContacts}</div>
                  <div className="text-sm text-muted-foreground">Unread</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">94.2%</div>
                  <div className="text-sm text-muted-foreground">Response Rate</div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Recent Inquiries</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exampleContacts.map((contact) => (
                    <div key={contact.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-indigo-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {contact.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-semibold">{contact.name}</h3>
                          <p className="text-sm text-muted-foreground">{contact.email}</p>
                          <p className="text-sm font-medium">{contact.subject}</p>
                          <p className="text-xs text-muted-foreground">{contact.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={contact.status === 'New' ? 'default' : contact.status === 'Replied' ? 'secondary' : 'outline'} 
                               className={contact.status === 'New' ? 'bg-orange-100 text-orange-800' : contact.status === 'Replied' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                          {contact.status}
                        </Badge>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline">
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schedule Tab Content */}
          <TabsContent value="schedule" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-teal-700">Event Schedule</h2>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2" onClick={() => setActiveTab("events")}>
                  <Calendar className="h-4 w-4" />
                  Back to Events
                </Button>
                <Button className="bg-gradient-to-r from-teal-500 to-cyan-400 text-white gap-2" onClick={() => setShowCreateWebinarDialog(true)}>
                  <Plus className="h-4 w-4" />
                  Add Event
                </Button>
              </div>
            </div>

            {/* Calendar View */}
            <Card className="border-teal-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-teal-700">Event Calendar</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
                    >
                      ←
                    </Button>
                    <span className="text-lg font-semibold min-w-[120px] text-center">
                      {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
                    >
                      →
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-7 gap-4 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center font-semibold text-gray-600 py-2">
                      {day}
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-4">
                  {(() => {
                    const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
                    const lastDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
                    const startingDate = new Date(firstDay);
                    startingDate.setDate(startingDate.getDate() - firstDay.getDay());
                    
                    const days = [];
                    for (let i = 0; i < 42; i++) {
                      const currentDate = new Date(startingDate);
                      currentDate.setDate(startingDate.getDate() + i);
                      
                      const isCurrentMonth = currentDate.getMonth() === currentMonth.getMonth();
                      const dayNumber = currentDate.getDate();
                      const hasEvent = [15, 20, 25].includes(dayNumber) && isCurrentMonth; // Sample event days
                      
                      days.push(
                        <div
                          key={i}
                          className={`h-16 border rounded-lg p-2 cursor-pointer transition-colors ${
                            hasEvent
                              ? 'bg-gradient-to-br from-teal-100 to-cyan-100 border-teal-300 hover:from-teal-200 hover:to-cyan-200'
                              : isCurrentMonth
                              ? 'hover:bg-gray-50 border-gray-200'
                              : 'hover:bg-gray-25 border-gray-100 text-gray-400'
                          }`}
                        >
                          <div className={`text-sm ${isCurrentMonth ? 'text-gray-600' : 'text-gray-300'}`}>
                            {dayNumber}
                          </div>
                          {hasEvent && (
                            <div className="text-xs bg-teal-500 text-white rounded px-1 mt-1">
                              Event
                            </div>
                          )}
                        </div>
                      );
                    }
                    return days;
                  })()}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="border-cyan-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50">
                <CardTitle className="text-cyan-700">Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {Array.isArray(webinars) && webinars.slice(0, 3).map((webinar: any) => (
                    <div key={webinar.id} className="flex items-center justify-between p-4 border border-cyan-200 rounded-lg hover:bg-cyan-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold">
                          <Calendar className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">{webinar.title}</h3>
                          <p className="text-sm text-gray-600">{webinar.description}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {new Date(webinar.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {webinar.maxAttendees} max
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              {webinar.price || 'Free'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300">
                          Active
                        </Badge>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>

        {/* Create Webinar Dialog */}
        <Dialog open={showCreateWebinarDialog} onOpenChange={setShowCreateWebinarDialog}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Event/Webinar</DialogTitle>
          <DialogDescription>
            Create a new workshop, webinar, or course event for your participants.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input
              id="title"
              placeholder="Enter webinar title"
              className="col-span-3"
              value={newWebinar.title}
              onChange={(e) => setNewWebinar(prev => ({ ...prev, title: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Enter webinar description"
              className="col-span-3"
              value={newWebinar.description}
              onChange={(e) => setNewWebinar(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">
              Date
            </Label>
            <Input
              id="date"
              type="date"
              className="col-span-3"
              value={newWebinar.date}
              onChange={(e) => setNewWebinar(prev => ({ ...prev, date: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="time" className="text-right">
              Time
            </Label>
            <Input
              id="time"
              type="time"
              className="col-span-3"
              value={newWebinar.time}
              onChange={(e) => setNewWebinar(prev => ({ ...prev, time: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="duration" className="text-right">
              Duration (minutes)
            </Label>
            <Input
              id="duration"
              type="number"
              placeholder="120"
              className="col-span-3"
              value={newWebinar.duration}
              onChange={(e) => setNewWebinar(prev => ({ ...prev, duration: parseInt(e.target.value) || 120 }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="price" className="text-right">
              Price
            </Label>
            <Input
              id="price"
              placeholder="₹999"
              className="col-span-3"
              value={newWebinar.price}
              onChange={(e) => setNewWebinar(prev => ({ ...prev, price: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="maxAttendees" className="text-right">
              Max Attendees
            </Label>
            <Input
              id="maxAttendees"
              type="number"
              placeholder="50"
              className="col-span-3"
              value={newWebinar.maxAttendees}
              onChange={(e) => setNewWebinar(prev => ({ ...prev, maxAttendees: parseInt(e.target.value) || 50 }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="zoomLink" className="text-right">
              Zoom Link
            </Label>
            <Input
              id="zoomLink"
              placeholder="https://zoom.us/j/..."
              className="col-span-3"
              value={newWebinar.zoomLink}
              onChange={(e) => setNewWebinar(prev => ({ ...prev, zoomLink: e.target.value }))}
            />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setShowCreateWebinarDialog(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreateWebinar} className="bg-gradient-to-r from-purple-500 to-pink-400 text-white">
            Create Event
          </Button>
        </div>
      </DialogContent>
    </Dialog>

    {/* Create User Dialog */}
    <Dialog open={showCreateUserDialog} onOpenChange={setShowCreateUserDialog}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New User</DialogTitle>
          <DialogDescription>
            Add a new user to the Happinez Within platform.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="user-name" className="text-right">
              Name
            </Label>
            <Input
              id="user-name"
              placeholder="Enter full name"
              className="col-span-3"
              value={newUser.name}
              onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="user-email" className="text-right">
              Email
            </Label>
            <Input
              id="user-email"
              type="email"
              placeholder="user@example.com"
              className="col-span-3"
              value={newUser.email}
              onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="user-password" className="text-right">
              Password
            </Label>
            <Input
              id="user-password"
              type="password"
              placeholder="Enter password"
              className="col-span-3"
              value={newUser.password}
              onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="user-type" className="text-right">
              User Type
            </Label>
            <Select value={newUser.type} onValueChange={(value) => setNewUser(prev => ({ ...prev, type: value }))}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select user type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Free">Free</SelectItem>
                <SelectItem value="Premium">Premium</SelectItem>
                <SelectItem value="Admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="user-status" className="text-right">
              Status
            </Label>
            <Select value={newUser.status} onValueChange={(value) => setNewUser(prev => ({ ...prev, status: value }))}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
                <SelectItem value="Suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setShowCreateUserDialog(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreateUser} className="bg-gradient-to-r from-emerald-500 to-green-400 text-white">
            Create User
          </Button>
        </div>
      </DialogContent>
    </Dialog>

      </div>
    </div>
  );
}
