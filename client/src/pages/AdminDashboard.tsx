import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Users, Video, FileText, DollarSign, Plus, Calendar, Download, Eye, Edit, MessageSquare, ChevronLeft, ChevronRight, Filter, Trash } from "lucide-react";
import { formApi, webinarApi, contactApi, servicesApi } from "@/lib/api";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { ObjectUploader } from "@/components/ObjectUploader";

export default function AdminDashboard() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { toast } = useToast();
  
  // Dialog states
  const [showCreateEventDialog, setShowCreateEventDialog] = useState(false);
  const [showCreateUserDialog, setShowCreateUserDialog] = useState(false);
  const [showEditEventDialog, setShowEditEventDialog] = useState(false);
  const [showCreateServiceDialog, setShowCreateServiceDialog] = useState(false);
  const [showEditServiceDialog, setShowEditServiceDialog] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [activeTab, setActiveTab] = useState("overview");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    formType: 'all',
    dateFrom: '',
    dateTo: '',
    search: ''
  });
  
  // Form states
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    type: 'Free'
  });
  
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    price: '',
    maxAttendees: 50,
    duration: 120,
    zoomLink: '',
    imagePath: ''
  });

  const [editEvent, setEditEvent] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    price: '',
    maxAttendees: 50,
    duration: 120,
    zoomLink: '',
    imagePath: ''
  });

  const [newService, setNewService] = useState({
    iconName: '',
    title: '',
    category: '',
    description: '',
    features: [] as string[],
    price: '₹2999',
    duration: '60 minutes',
    sortOrder: 0
  });

  const [editService, setEditService] = useState({
    iconName: '',
    title: '',
    category: '',
    description: '',
    features: [] as string[],
    price: '₹2999',
    duration: '60 minutes',
    sortOrder: 0
  });

  // Data queries
  const { data: forms = [] } = useQuery({
    queryKey: ["/api/forms"],
    queryFn: async () => {
      try {
        const data = await formApi.getAll();
        return Array.isArray(data) ? data : [];
      } catch (error) {
        return [];
      }
    },
  });

  const { data: formResponses = [] } = useQuery({
    queryKey: ["/api/unified-registrations"],
    queryFn: async () => {
      try {
        const response = await apiRequest("/api/unified-registrations");
        const data = await response.json();
        return Array.isArray(data) ? data : [];
      } catch (error) {
        return [];
      }
    },
  });

  const { data: webinars = [] } = useQuery({
    queryKey: ["/api/webinars"],
    queryFn: () => webinarApi.getAll(),
  });

  const { data: webinarRegistrations = [] } = useQuery({
    queryKey: ["/api/webinar-registrations"],
    queryFn: async () => {
      try {
        const response = await apiRequest("/api/webinar-registrations");
        const data = await response.json();
        return Array.isArray(data) ? data : [];
      } catch (error) {
        return [];
      }
    },
  });

  const { data: contacts = [] } = useQuery({
    queryKey: ["/api/contact"],
    queryFn: () => contactApi.getAll()
  });

  const { data: services = [] } = useQuery({
    queryKey: ["/api/services"],
    queryFn: () => servicesApi.getAll(),
  });

  const { data: users = [] } = useQuery({
    queryKey: ["/api/users"],
    queryFn: async () => {
      try {
        const response = await apiRequest("/api/users");
        const data = await response.json();
        return Array.isArray(data) ? data : [];
      } catch (error) {
        return [];
      }
    },
  });

  // Filter form responses
  const filteredResponses = formResponses.filter((response: any) => {
    const formData = JSON.parse(response.formData || '{}');
    const submitDate = new Date(response.submittedAt);
    const searchTerm = filters.search.toLowerCase();
    
    // Form type filter
    if (filters.formType !== 'all') {
      const responseType = response.type || 'unknown';
      if (filters.formType !== responseType) return false;
    }
    
    // Date range filter
    if (filters.dateFrom && submitDate < new Date(filters.dateFrom)) return false;
    if (filters.dateTo && submitDate > new Date(filters.dateTo + 'T23:59:59')) return false;
    
    // Search filter
    if (filters.search) {
      const searchableText = `${formData.fullName || ''} ${formData.email || ''} ${formData.phone || ''} ${response.formId || ''}`.toLowerCase();
      if (!searchableText.includes(searchTerm)) return false;
    }
    
    return true;
  });

  // Payment status helper
  const getPaymentStatus = (response: any) => {
    const formData = JSON.parse(response.formData || '{}');
    if (formData.paymentStatus) return formData.paymentStatus;
    if (response.type === 'consultancy' && formData.preferredSessionType) {
      return formData.preferredSessionType.includes('Free') ? 'Free' : 'Pending';
    }
    return 'Free';
  };

  // Payment amount helper
  const getPaymentAmount = (response: any) => {
    const formData = JSON.parse(response.formData || '{}');
    if (formData.amount) return `₹${formData.amount}`;
    if (response.type === 'consultancy' && formData.preferredSessionType) {
      if (formData.preferredSessionType.includes('₹')) {
        const match = formData.preferredSessionType.match(/₹(\d+)/); 
        return match ? `₹${match[1]}` : '₹0';
      }
    }
    return '₹0';
  };

  // Export functionality
  const exportAllData = () => {
    const csvData = filteredResponses.map((response: any, index: number) => {
      const formData = JSON.parse(response.formData || '{}');
      return {
        'Row#': index + 1,
        'Form Type': response.type || 'Unknown',
        'Form ID': response.formId || '-',
        'Full Name': formData.fullName || '-',
        'Email': formData.email || '-',
        'Phone': formData.phone || '-',
        'Age': formData.age || '-',
        'Gender': formData.gender || '-',
        'City': formData.city || '-',
        'Occupation': formData.occupation || '-',
        'Experience': formData.meditationExperience || formData.previousExperience || '-',
        'Session Type': formData.preferredSessionType || '-',
        'Concern Category': formData.concernCategory || '-',
        'Availability': formData.availability || '-',
        'Expectations': formData.expectations || '-',
        'Questions': formData.specificQuestions || '-',
        'How Found': formData.howDidYouFindUs || '-',
        'Emergency Contact': formData.emergencyContact || '-',
        'Medical History': formData.medicalHistory || '-',
        'Reason for Joining': formData.reasonForJoining || '-',
        'Special Requirements': formData.specialRequirements || '-',
        'Communication Preference': formData.communicationPreference || '-',
        'Profile Photo': formData.profilePhoto || '-',
        'Consent': formData.consent ? 'Yes' : 'No',
        'Payment Status': getPaymentStatus(response),
        'Amount': getPaymentAmount(response),
        'Submitted Date': new Date(response.submittedAt).toLocaleDateString()
      };
    });
    
    if (csvData.length === 0) {
      toast({
        title: "No data to export",
        description: "There are no form responses to export.",
        variant: "destructive"
      });
      return;
    }
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + [Object.keys(csvData[0]).join(',')]
        .concat(csvData.map(row => Object.values(row).map(val => `"${val}"`).join(',')))
        .join('\n');
    
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `happinez-within-responses-${new Date().toISOString().split('T')[0]}.csv`);
    link.click();
  };

  // Handlers
  const handleCreateUser = async () => {
    try {
      await apiRequest("/api/admin/users", {
        method: "POST",
        body: newUser
      });
      
      toast({ title: "User created successfully" });
      setShowCreateUserDialog(false);
      setNewUser({ name: '', email: '', password: '', type: 'Free' });
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      
      // Also refresh the cache immediately
      await queryClient.refetchQueries({ queryKey: ["/api/users"] });
    } catch (error: any) {
      toast({ 
        title: "Error creating user", 
        description: error.message,
        variant: "destructive" 
      });
    }
  };

  const handleCreateEvent = async () => {
    try {
      await apiRequest("/api/admin/webinars", {
        method: "POST",
        body: newEvent
      });
      
      toast({ title: "Event created successfully" });
      setShowCreateEventDialog(false);
      setNewEvent({ title: '', description: '', date: '', time: '', price: '', maxAttendees: 50, duration: 120, zoomLink: '', imagePath: '' });
      queryClient.invalidateQueries({ queryKey: ["/api/webinars"] });
      
      // Also refresh the cache immediately
      await queryClient.refetchQueries({ queryKey: ["/api/webinars"] });
    } catch (error: any) {
      toast({ 
        title: "Error creating event", 
        description: error.message,
        variant: "destructive" 
      });
    }
  };

  const handleEditEvent = (webinar: any) => {
    setEditingEventId(webinar.id);
    setEditEvent({
      title: webinar.title || '',
      description: webinar.description || '',
      date: webinar.date ? new Date(webinar.date).toISOString().split('T')[0] : '',
      time: webinar.date ? new Date(webinar.date).toISOString().split('T')[1].slice(0, 5) : '',
      price: webinar.price || '',
      maxAttendees: webinar.maxAttendees || 50,
      duration: webinar.duration || 120,
      zoomLink: webinar.zoomLink || '',
      imagePath: webinar.imagePath || ''
    });
    setShowEditEventDialog(true);
  };

  const handleUpdateEvent = async () => {
    if (!editingEventId) {
      toast({ 
        title: "Error: No event selected", 
        description: "Please try closing and reopening the edit dialog",
        variant: "destructive" 
      });
      return;
    }
    
    console.log('Updating event:', editingEventId, 'with data:', editEvent);
    
    try {
      await apiRequest(`/api/admin/webinars/${editingEventId}`, {
        method: "PUT",
        body: editEvent
      });
      
      toast({ title: "Event updated successfully" });
      setShowEditEventDialog(false);
      setEditingEventId(null);
      setEditEvent({ title: '', description: '', date: '', time: '', price: '', maxAttendees: 50, duration: 120, zoomLink: '', imagePath: '' });
      queryClient.invalidateQueries({ queryKey: ["/api/webinars"] });
      
      // Also refresh the cache immediately
      await queryClient.refetchQueries({ queryKey: ["/api/webinars"] });
    } catch (error: any) {
      console.error('Event update failed:', error);
      toast({ 
        title: "Error updating event", 
        description: error.message || "Unknown error occurred",
        variant: "destructive" 
      });
    }
  };

  const handleDeleteEvent = async (eventId: string, eventTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${eventTitle}"? This action cannot be undone.`)) {
      return;
    }
    
    try {
      await apiRequest(`/api/admin/webinars/${eventId}`, {
        method: "DELETE"
      });
      
      toast({ title: "Event deleted successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/webinars"] });
      
      // Also refresh the cache immediately
      await queryClient.refetchQueries({ queryKey: ["/api/webinars"] });
    } catch (error: any) {
      toast({ 
        title: "Error deleting event", 
        description: error.message,
        variant: "destructive" 
      });
    }
  };

  // Service handlers
  const handleCreateService = async () => {
    try {
      await apiRequest("/api/services", {
        method: "POST",
        body: newService
      });
      
      setNewService({
        iconName: '',
        title: '',
        category: '',
        description: '',
        features: [],
        price: '₹2999',
        duration: '60 minutes',
        sortOrder: 0
      });
      
      setShowCreateServiceDialog(false);
      toast({ title: "Service created successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
    } catch (error: any) {
      toast({ 
        title: "Error creating service", 
        description: error.message,
        variant: "destructive" 
      });
    }
  };

  const handleEditService = (service: any) => {
    setEditService(service);
    setEditingServiceId(service.id);
    setShowEditServiceDialog(true);
  };

  const handleUpdateService = async () => {
    if (!editingServiceId) return;
    
    try {
      await apiRequest(`/api/services/${editingServiceId}`, {
        method: "PUT",
        body: editService
      });
      
      setShowEditServiceDialog(false);
      setEditingServiceId(null);
      toast({ title: "Service updated successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
    } catch (error: any) {
      toast({ 
        title: "Error updating service", 
        description: error.message,
        variant: "destructive" 
      });
    }
  };

  const handleDeleteService = async (serviceId: string, serviceTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${serviceTitle}"? This action cannot be undone.`)) {
      return;
    }
    
    try {
      await apiRequest(`/api/services/${serviceId}`, {
        method: "DELETE"
      });
      
      toast({ title: "Service deleted successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
    } catch (error: any) {
      toast({ 
        title: "Error deleting service", 
        description: error.message,
        variant: "destructive" 
      });
    }
  };

  const handleBulkReply = async () => {
    try {
      const unrespondedContacts = Array.isArray(contacts) ? contacts.filter((contact: any) => !contact.responded) : [];
      
      if (unrespondedContacts.length === 0) {
        toast({ title: "No unresponded contacts" });
        return;
      }

      const contactIds = unrespondedContacts.map((contact: any) => contact.id);
      await apiRequest("/api/admin/contacts/bulk-reply", {
        method: "POST",
        body: {
          contactIds,
          subject: "Thank you for contacting Happinez Within",
          message: "We have received your inquiry and will respond personally within 24 hours."
        }
      });
      
      toast({ title: `Bulk reply sent to ${contactIds.length} contacts` });
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    } catch (error: any) {
      toast({ 
        title: "Error sending bulk reply", 
        description: error.message,
        variant: "destructive" 
      });
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!isAuthenticated || !user?.isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-96">
          <CardContent className="pt-6 text-center">
            <h1 className="text-xl font-bold text-red-600 mb-2">Access Denied</h1>
            <p>Admin privileges required.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = {
    totalUsers: 1247,
    totalForms: Array.isArray(forms) ? forms.length : 0,
    totalResponses: Array.isArray(formResponses) ? formResponses.length : 0,
    totalWebinars: Array.isArray(webinars) ? webinars.length : 0,
    totalRegistrations: Array.isArray(webinarRegistrations) ? webinarRegistrations.length : 0,
    totalContacts: Array.isArray(contacts) ? contacts.length : 0,
    totalRevenue: 45320
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your platform</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Users className="h-8 w-8 text-red-600" />
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Total Users</p>
                      <p className="text-2xl font-bold">{stats.totalUsers}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Video className="h-8 w-8 text-purple-600" />
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Events</p>
                      <p className="text-2xl font-bold">{stats.totalWebinars}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <FileText className="h-8 w-8 text-amber-600" />
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Form Responses</p>
                      <p className="text-2xl font-bold">{stats.totalResponses}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <DollarSign className="h-8 w-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Revenue</p>
                      <p className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>User Management</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => window.open('/api/admin/export/users', '_blank')}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Users
                  </Button>
                  <Button onClick={() => setShowCreateUserDialog(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add User
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.isArray(users) && users.length > 0 ? users.map((user: any, index: number) => (
                    <div key={user.id || index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{user.firstName || user.name || 'N/A'} {user.lastName || ''}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        {user.createdAt && (
                          <p className="text-xs text-gray-500">Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={user.isAdmin ? 'default' : 'secondary'}>
                          {user.isAdmin ? 'Admin' : 'User'}
                        </Badge>
                        <Badge variant="outline">
                          Active
                        </Badge>
                      </div>
                    </div>
                  )) : <div className="text-gray-500 text-center py-8">No users found</div>}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Events & Webinars</CardTitle>
                <Button onClick={() => setShowCreateEventDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Event
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.isArray(webinars) ? webinars.slice(0, 5).map((webinar: any) => (
                    <div key={webinar.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-medium">{webinar.title}</h3>
                        <p className="text-sm text-gray-600">{webinar.description}</p>
                        <p className="text-xs text-gray-500">{new Date(webinar.date).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-green-600 font-medium">
                          {webinar.price || 'Free'}
                        </span>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditEvent(webinar)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleDeleteEvent(webinar.id, webinar.title)}
                          >
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )) : <div className="text-gray-500">No events found</div>}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="services">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Services Management</CardTitle>
                <Button onClick={() => setShowCreateServiceDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Service
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.isArray(services) ? services.map((service: any) => (
                    <div key={service.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-medium">{service.title}</h3>
                          <Badge variant="secondary">{service.category}</Badge>
                          <span className="text-green-600 font-medium">{service.price}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                        <p className="text-xs text-gray-500">Duration: {service.duration}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {Array.isArray(service.features) && service.features.slice(0, 3).map((feature: string, idx: number) => (
                            <Badge key={idx} variant="outline" className="text-xs">{feature}</Badge>
                          ))}
                          {Array.isArray(service.features) && service.features.length > 3 && (
                            <Badge variant="outline" className="text-xs">+{service.features.length - 3} more</Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditService(service)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleDeleteService(service.id, service.title)}
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )) : <div className="text-gray-500">No services found</div>}
                  
                  {Array.isArray(services) && services.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <div className="mb-4">No services created yet</div>
                      <Button onClick={() => setShowCreateServiceDialog(true)}>
                        <Plus className="h-4 w-4 mr-2" />
                        Create Your First Service
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Event Calendar</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-lg font-semibold min-w-[140px] text-center">
                      {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center font-semibold text-gray-600 py-2">
                      {day}
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-2">
                  {(() => {
                    const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
                    const startingDate = new Date(firstDay);
                    startingDate.setDate(startingDate.getDate() - firstDay.getDay());
                    
                    const days = [];
                    for (let i = 0; i < 42; i++) {
                      const currentDate = new Date(startingDate);
                      currentDate.setDate(startingDate.getDate() + i);
                      
                      const isCurrentMonth = currentDate.getMonth() === currentMonth.getMonth();
                      const dayNumber = currentDate.getDate();
                      const hasEvent = [15, 20, 25].includes(dayNumber) && isCurrentMonth;
                      
                      days.push(
                        <div
                          key={i}
                          className={`h-12 border rounded p-2 text-sm cursor-pointer transition-colors ${
                            hasEvent
                              ? 'bg-blue-100 border-blue-300 hover:bg-blue-200'
                              : isCurrentMonth
                              ? 'hover:bg-gray-50 border-gray-200'
                              : 'text-gray-400 border-gray-100'
                          }`}
                        >
                          <div className={isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}>
                            {dayNumber}
                          </div>
                          {hasEvent && (
                            <div className="text-xs bg-blue-500 text-white rounded px-1">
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
          </TabsContent>

          <TabsContent value="forms">
            <div className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Forms & Responses</CardTitle>
                  <Button variant="outline" onClick={() => window.open('/api/admin/export/responses', '_blank')}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Responses
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600">{stats.totalForms}</div>
                        <div className="text-sm text-gray-600">Active Forms</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-green-600">{stats.totalResponses}</div>
                        <div className="text-sm text-gray-600">Total Responses</div>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="space-y-4">
                    {Array.isArray(forms) ? forms.map((form: any) => (
                      <div key={form.id} className="p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">{form.title}</h3>
                          <p className="text-sm text-gray-600">{form.description}</p>
                          <p className="text-xs text-gray-500">Form ID: {form.id}</p>
                        </div>
                      </div>
                    )) : <div className="text-gray-500">No forms found</div>}
                  </div>
                </CardContent>
              </Card>

              {/* Comprehensive Excel-like Form Responses Table */}
              <Card>
                <CardHeader className="space-y-4">
                  <div className="flex justify-between items-center">
                    <CardTitle>All Form Responses - Complete View</CardTitle>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
                        <Filter className="h-4 w-4 mr-2" />
                        {showFilters ? 'Hide Filters' : 'Show Filters'}
                      </Button>
                      <Button variant="outline" size="sm" onClick={exportAllData}>
                        <Download className="h-4 w-4 mr-2" />
                        Export All Data
                      </Button>
                    </div>
                  </div>
                  
                  {showFilters && (
                    <div className="grid md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Form Type</label>
                        <Select value={filters.formType} onValueChange={(value) => setFilters(prev => ({...prev, formType: value}))}>
                          <SelectTrigger>
                            <SelectValue placeholder="All Forms" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Forms</SelectItem>
                            <SelectItem value="consultancy">Personal Consultancy</SelectItem>
                            <SelectItem value="webinar">Webinar Registration</SelectItem>
                            <SelectItem value="event">Event Registration</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium mb-2 block">Date Range</label>
                        <Input
                          type="date"
                          placeholder="From date"
                          value={filters.dateFrom}
                          onChange={(e) => setFilters(prev => ({...prev, dateFrom: e.target.value}))}
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium mb-2 block">To Date</label>
                        <Input
                          type="date"
                          placeholder="To date"
                          value={filters.dateTo}
                          onChange={(e) => setFilters(prev => ({...prev, dateTo: e.target.value}))}
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium mb-2 block">Search</label>
                        <Input
                          placeholder="Search name, email..."
                          value={filters.search}
                          onChange={(e) => setFilters(prev => ({...prev, search: e.target.value}))}
                        />
                      </div>
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    {Array.isArray(formResponses) && formResponses.length > 0 ? (
                      <table className="w-full border-collapse border border-gray-300 text-xs">
                        <thead>
                          <tr className="bg-gray-50">
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">#</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Form</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Name</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Email</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Phone/WhatsApp</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Age/Group</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Gender</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Occupation</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Challenges/Issues</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Goals/Achievement</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Urgency</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Previous Experience</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Heard About Us</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Primary Struggle</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Meditation Experience</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Time Slot</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Payment Mode</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">City</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">DOB</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Time of Birth</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Place of Birth</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Consent</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Payment Status</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Amount</th>
                            <th className="border border-gray-300 px-2 py-1 text-left font-semibold">Submitted Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredResponses.map((response: any, index: number) => {
                            const formData = response.responses || {};
                            const formTitle = forms.find((f: any) => f.id === response.formId)?.title || response.formId;
                            const formType = formTitle.includes('Personal') ? 'Personal Consultancy' : 
                                           formTitle.includes('Stage 1') ? 'Stage 1 Webinar' :
                                           formTitle.includes('Stage 2') ? 'Stage 2 Webinar' :
                                           formTitle.includes('Stage 3') ? 'Stage 3 Webinar' : 'Other';
                            
                            return (
                              <tr key={response.id} className="hover:bg-gray-50">
                                <td className="border border-gray-300 px-2 py-1 text-center font-mono text-sm">
                                  {index + 1}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  <Badge variant="outline" className="text-xs">
                                    {formType}
                                  </Badge>
                                </td>
                                <td className="border border-gray-300 px-2 py-1 font-medium">
                                  {formData.fullName || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.email || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.phone || formData.whatsappNumber || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.age || formData.ageGroup || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.gender || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.occupation || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1 max-w-xs">
                                  <div className="truncate" title={Array.isArray(formData.challenges) ? formData.challenges.join(', ') : formData.challenges || formData.biggestChallenge || '-'}>
                                    {Array.isArray(formData.challenges) ? 
                                      formData.challenges.join(', ') : 
                                      formData.challenges || formData.biggestChallenge || '-'}
                                  </div>
                                </td>
                                <td className="border border-gray-300 px-2 py-1 max-w-xs">
                                  <div className="truncate" title={formData.goals || formData.goalAchievement || '-'}>
                                    {formData.goals || formData.goalAchievement || '-'}
                                  </div>
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.urgency || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.previousExperience || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.heardAboutUs || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.primaryStruggle || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.meditationExperience || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.timeSlot || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.paymentMode || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.city || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.dateOfBirth || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.timeOfBirth || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.placeOfBirth || '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {formData.consent ? '✓' : formData.consent === false ? '✗' : '-'}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  <Badge variant={getPaymentStatus(response) === 'Paid' ? 'default' : getPaymentStatus(response) === 'Pending' ? 'secondary' : 'outline'}>
                                    {getPaymentStatus(response)}
                                  </Badge>
                                </td>
                                <td className="border border-gray-300 px-2 py-1 font-mono">
                                  {getPaymentAmount(response)}
                                </td>
                                <td className="border border-gray-300 px-2 py-1">
                                  {new Date(response.submittedAt).toLocaleDateString()}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        No form submissions found
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contacts">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Contact Management</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => window.open('/api/admin/export/contacts', '_blank')}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Contacts
                  </Button>
                  <Button onClick={handleBulkReply}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Bulk Reply
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-orange-600">{stats.totalContacts}</div>
                      <div className="text-sm text-gray-600">Total Contacts</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-red-600">
                        {Array.isArray(contacts) ? contacts.filter((c: any) => !c.responded).length : 0}
                      </div>
                      <div className="text-sm text-gray-600">Pending Responses</div>
                    </CardContent>
                  </Card>
                </div>
                <div className="space-y-4">
                  {Array.isArray(contacts) ? contacts.slice(0, 10).map((contact: any) => (
                    <div key={contact.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{contact.name}</h3>
                        <p className="text-sm text-gray-600">{contact.email}</p>
                        <p className="text-xs text-gray-500">{contact.message?.substring(0, 100)}...</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={contact.responded ? 'default' : 'destructive'}>
                          {contact.responded ? 'Replied' : 'Pending'}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )) : <div className="text-gray-500">No contacts found</div>}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Create User Modal - Simple Custom Modal */}
      {showCreateUserDialog && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]"
          onClick={() => setShowCreateUserDialog(false)}
        >
          <div 
            className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">Create New User</h2>
            <p className="text-gray-600 mb-4">Add a new user to the platform</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="Enter full name"
                  value={newUser.name}
                  onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  className="w-full p-2 border rounded"
                  placeholder="user@example.com"
                  value={newUser.email}
                  onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                  type="password"
                  className="w-full p-2 border rounded"
                  placeholder="Enter password"
                  value={newUser.password}
                  onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">User Type</label>
                <select
                  className="w-full p-2 border rounded"
                  value={newUser.type}
                  onChange={(e) => setNewUser(prev => ({ ...prev, type: e.target.value }))}
                >
                  <option value="Free">Free</option>
                  <option value="Premium">Premium</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end gap-2 mt-6">
              <button 
                className="px-4 py-2 border rounded hover:bg-gray-50"
                onClick={() => setShowCreateUserDialog(false)}
              >
                Cancel
              </button>
              <button 
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={handleCreateUser}
              >
                Create User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Event Modal */}
      {showEditEventDialog && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]"
          onClick={() => setShowEditEventDialog(false)}
        >
          <div 
            className="bg-white p-6 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">Edit Event</h2>
            <p className="text-gray-600 mb-4">Update event details</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Event Title</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="Enter event title"
                  value={editEvent.title}
                  onChange={(e) => setEditEvent(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Price</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="₹499 or Free"
                  value={editEvent.price}
                  onChange={(e) => setEditEvent(prev => ({ ...prev, price: e.target.value }))}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  className="w-full p-2 border rounded h-20"
                  placeholder="Event description"
                  value={editEvent.description}
                  onChange={(e) => setEditEvent(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  className="w-full p-2 border rounded"
                  value={editEvent.date}
                  onChange={(e) => setEditEvent(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Time</label>
                <input
                  type="time"
                  className="w-full p-2 border rounded"
                  value={editEvent.time}
                  onChange={(e) => setEditEvent(prev => ({ ...prev, time: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Duration (minutes)</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded"
                  placeholder="120"
                  value={editEvent.duration}
                  onChange={(e) => setEditEvent(prev => ({ ...prev, duration: parseInt(e.target.value) || 120 }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Max Attendees</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded"
                  placeholder="50"
                  value={editEvent.maxAttendees}
                  onChange={(e) => setEditEvent(prev => ({ ...prev, maxAttendees: parseInt(e.target.value) || 50 }))}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Zoom/Meeting Link</label>
                <input
                  type="url"
                  className="w-full p-2 border rounded"
                  placeholder="https://zoom.us/j/..."
                  value={editEvent.zoomLink}
                  onChange={(e) => setEditEvent(prev => ({ ...prev, zoomLink: e.target.value }))}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Event Image</label>
                <ObjectUploader
                  onUploadComplete={(fileUrl: string) => {
                    setEditEvent(prev => ({ ...prev, imagePath: fileUrl }));
                  }}
                  maxFileSizeMB={5}
                  className="w-full"
                />
                {editEvent.imagePath && (
                  <p className="text-xs text-gray-500 mt-1">Image uploaded successfully</p>
                )}
              </div>
            </div>
            
            <div className="flex justify-end gap-2 mt-6">
              <button 
                className="px-4 py-2 border rounded hover:bg-gray-50"
                onClick={() => setShowEditEventDialog(false)}
              >
                Cancel
              </button>
              <button 
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={handleUpdateEvent}
              >
                Update Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Event Modal - Simple Custom Modal */}
      {showCreateEventDialog && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]"
          onClick={() => setShowCreateEventDialog(false)}
        >
          <div 
            className="bg-white p-6 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">Create New Event</h2>
            <p className="text-gray-600 mb-4">Create a new webinar or workshop</p>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Event Title</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="Enter event title"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Price</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="₹999 or Free"
                  value={newEvent.price}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, price: e.target.value }))}
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  className="w-full p-2 border rounded"
                  rows={3}
                  placeholder="Enter event description"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  className="w-full p-2 border rounded"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Time</label>
                <input
                  type="time"
                  className="w-full p-2 border rounded"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, time: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Max Attendees</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded"
                  placeholder="50"
                  value={newEvent.maxAttendees}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, maxAttendees: parseInt(e.target.value) || 50 }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Duration (minutes)</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded"
                  placeholder="120"
                  value={newEvent.duration}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, duration: parseInt(e.target.value) || 120 }))}
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Zoom Link</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="https://zoom.us/j/..."
                  value={newEvent.zoomLink}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, zoomLink: e.target.value }))}
                />
              </div>
              
              {/* Event Image Upload */}
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-2">Event Image</label>
                <ObjectUploader
                  onUploadComplete={(imageUrl) => setNewEvent(prev => ({ ...prev, imagePath: imageUrl }))}
                  acceptedFileTypes={["image/jpeg", "image/png", "image/webp"]}
                  maxFileSizeMB={5}
                  className="w-full"
                />
                {newEvent.imagePath && (
                  <p className="text-sm text-green-600 mt-1">✓ Event image uploaded successfully</p>
                )}
              </div>
            </div>
            
            <div className="flex justify-end gap-2 mt-6">
              <button 
                className="px-4 py-2 border rounded hover:bg-gray-50"
                onClick={() => setShowCreateEventDialog(false)}
              >
                Cancel
              </button>
              <button 
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                onClick={handleCreateEvent}
              >
                Create Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Service Dialog */}
      {showCreateServiceDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Create New Service</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Icon</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="heart, brain, star, etc."
                  value={newService.iconName}
                  onChange={(e) => setNewService(prev => ({ ...prev, iconName: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  className="w-full p-2 border rounded"
                  value={newService.category}
                  onChange={(e) => setNewService(prev => ({ ...prev, category: e.target.value }))}
                >
                  <option value="">Select Category</option>
                  <option value="Healing">Healing</option>
                  <option value="Coaching">Coaching</option>
                  <option value="Consultation">Consultation</option>
                  <option value="Therapy">Therapy</option>
                  <option value="Workshop">Workshop</option>
                </select>
              </div>
              
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="Service title"
                  value={newService.title}
                  onChange={(e) => setNewService(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  className="w-full p-2 border rounded"
                  rows={3}
                  placeholder="Service description"
                  value={newService.description}
                  onChange={(e) => setNewService(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Price</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  value={newService.price}
                  onChange={(e) => setNewService(prev => ({ ...prev, price: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Duration</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="60 minutes"
                  value={newService.duration}
                  onChange={(e) => setNewService(prev => ({ ...prev, duration: e.target.value }))}
                />
              </div>
              
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Features (one per line)</label>
                <textarea
                  className="w-full p-2 border rounded"
                  rows={4}
                  placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                  value={newService.features.join('\n')}
                  onChange={(e) => setNewService(prev => ({ 
                    ...prev, 
                    features: e.target.value.split('\n').filter(f => f.trim())
                  }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Display Order</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded"
                  placeholder="0"
                  value={newService.sortOrder}
                  onChange={(e) => setNewService(prev => ({ ...prev, sortOrder: parseInt(e.target.value) || 0 }))}
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-2 mt-6">
              <button 
                className="px-4 py-2 border rounded hover:bg-gray-50"
                onClick={() => setShowCreateServiceDialog(false)}
              >
                Cancel
              </button>
              <button 
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                onClick={handleCreateService}
              >
                Create Service
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Service Dialog */}
      {showEditServiceDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Edit Service</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Icon</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="heart, brain, star, etc."
                  value={editService.iconName}
                  onChange={(e) => setEditService(prev => ({ ...prev, iconName: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  className="w-full p-2 border rounded"
                  value={editService.category}
                  onChange={(e) => setEditService(prev => ({ ...prev, category: e.target.value }))}
                >
                  <option value="">Select Category</option>
                  <option value="Healing">Healing</option>
                  <option value="Coaching">Coaching</option>
                  <option value="Consultation">Consultation</option>
                  <option value="Therapy">Therapy</option>
                  <option value="Workshop">Workshop</option>
                </select>
              </div>
              
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="Service title"
                  value={editService.title}
                  onChange={(e) => setEditService(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  className="w-full p-2 border rounded"
                  rows={3}
                  placeholder="Service description"
                  value={editService.description}
                  onChange={(e) => setEditService(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Price</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  value={editService.price}
                  onChange={(e) => setEditService(prev => ({ ...prev, price: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Duration</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded"
                  placeholder="60 minutes"
                  value={editService.duration}
                  onChange={(e) => setEditService(prev => ({ ...prev, duration: e.target.value }))}
                />
              </div>
              
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Features (one per line)</label>
                <textarea
                  className="w-full p-2 border rounded"
                  rows={4}
                  placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                  value={Array.isArray(editService.features) ? editService.features.join('\n') : ''}
                  onChange={(e) => setEditService(prev => ({ 
                    ...prev, 
                    features: e.target.value.split('\n').filter(f => f.trim())
                  }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Display Order</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded"
                  placeholder="0"
                  value={editService.sortOrder}
                  onChange={(e) => setEditService(prev => ({ ...prev, sortOrder: parseInt(e.target.value) || 0 }))}
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-2 mt-6">
              <button 
                className="px-4 py-2 border rounded hover:bg-gray-50"
                onClick={() => setShowEditServiceDialog(false)}
              >
                Cancel
              </button>
              <button 
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={handleUpdateService}
              >
                Update Service
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}