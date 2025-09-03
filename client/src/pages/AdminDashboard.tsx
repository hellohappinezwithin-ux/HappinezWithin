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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Users, Video, FileText, DollarSign, Plus, Calendar, Download } from "lucide-react";
import { formApi, webinarApi, contactApi } from "@/lib/api";
import { apiRequest } from "@/lib/queryClient";

export default function AdminDashboard() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { toast } = useToast();
  
  // Dialog states
  const [showCreateEventDialog, setShowCreateEventDialog] = useState(false);
  const [showCreateUserDialog, setShowCreateUserDialog] = useState(false);
  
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
    price: ''
  });

  // Data queries
  const { data: forms = [] } = useQuery({
    queryKey: ["/api/forms"],
    queryFn: () => formApi.getAll(),
  });

  const { data: webinars = [] } = useQuery({
    queryKey: ["/api/webinars"],
    queryFn: () => webinarApi.getAll(),
  });

  const { data: contacts = [] } = useQuery({
    queryKey: ["/api/contact"],
    queryFn: () => contactApi.getAll()
  });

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
      await apiRequest("/api/webinars", {
        method: "POST",
        body: { 
          ...newEvent, 
          maxAttendees: 50,
          duration: 120 
        }
      });
      
      toast({ title: "Event created successfully" });
      setShowCreateEventDialog(false);
      setNewEvent({ title: '', description: '', date: '', time: '', price: '' });
    } catch (error: any) {
      toast({ 
        title: "Error creating event", 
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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your platform</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Users className="h-8 w-8 text-blue-600" />
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Total Users</p>
                      <p className="text-2xl font-bold">1,247</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Video className="h-8 w-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Events</p>
                      <p className="text-2xl font-bold">{Array.isArray(webinars) ? webinars.length : 0}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <FileText className="h-8 w-8 text-purple-600" />
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Forms</p>
                      <p className="text-2xl font-bold">{Array.isArray(forms) ? forms.length : 0}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <DollarSign className="h-8 w-8 text-orange-600" />
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Revenue</p>
                      <p className="text-2xl font-bold">₹45,320</p>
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
                <Button 
                  onClick={() => {
                    console.log('Add User clicked, opening dialog');
                    setShowCreateUserDialog(true);
                    console.log('Dialog state set to true');
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "John Doe", email: "john@example.com", type: "Premium" },
                    { name: "Jane Smith", email: "jane@example.com", type: "Free" },
                    { name: "Bob Johnson", email: "bob@example.com", type: "Premium" }
                  ].map((user, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded ${
                        user.type === 'Premium' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.type}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Events & Webinars</CardTitle>
                <Button 
                  onClick={() => {
                    console.log('Create Event clicked, opening dialog');
                    setShowCreateEventDialog(true);
                    console.log('Event dialog state set to true');
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Event
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.isArray(webinars) ? webinars.slice(0, 5).map((webinar: any) => (
                    <div key={webinar.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{webinar.title}</h3>
                        <p className="text-sm text-gray-600">{webinar.description}</p>
                        <p className="text-xs text-gray-500">{webinar.date}</p>
                      </div>
                      <span className="text-green-600 font-medium">
                        {webinar.price || 'Free'}
                      </span>
                    </div>
                  )) : <div className="text-gray-500">No events found</div>}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="forms">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Forms</CardTitle>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.isArray(forms) ? forms.map((form: any) => (
                    <div key={form.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{form.title}</h3>
                        <p className="text-sm text-gray-600">{form.description}</p>
                      </div>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                  )) : null}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Payment Management</CardTitle>
                <Button variant="outline" onClick={() => window.open('/api/admin/export/payments', '_blank')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Payments
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">₹45,320</div>
                      <div className="text-sm text-gray-600">Total Revenue</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">156</div>
                      <div className="text-sm text-gray-600">Total Payments</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-orange-600">₹290</div>
                      <div className="text-sm text-gray-600">Average Payment</div>
                    </CardContent>
                  </Card>
                </div>
                <div className="space-y-4">
                  {[
                    { id: "PAY001", user: "John Doe", amount: "₹999", date: "2024-01-15", status: "Completed" },
                    { id: "PAY002", user: "Jane Smith", amount: "₹499", date: "2024-01-14", status: "Completed" },
                    { id: "PAY003", user: "Bob Johnson", amount: "₹1299", date: "2024-01-13", status: "Pending" }
                  ].map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{payment.id}</h3>
                        <p className="text-sm text-gray-600">{payment.user}</p>
                        <p className="text-xs text-gray-500">{payment.date}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{payment.amount}</div>
                        <span className={`text-xs px-2 py-1 rounded ${
                          payment.status === 'Completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {payment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Create User Dialog */}
      {console.log('Rendering Create User Dialog with state:', showCreateUserDialog)}
      <Dialog open={showCreateUserDialog} onOpenChange={setShowCreateUserDialog}>
        <DialogContent style={{ 
          position: 'fixed', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)',
          zIndex: 1000000,
          background: 'white',
          border: '2px solid red',
          padding: '20px',
          borderRadius: '8px'
        }}>
          <DialogHeader>
            <DialogTitle>Create New User</DialogTitle>
            <DialogDescription>Add a new user to the platform</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter full name"
                value={newUser.name}
                onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="user@example.com"
                value={newUser.email}
                onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={newUser.password}
                onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="type">User Type</Label>
              <Select value={newUser.type} onValueChange={(value) => setNewUser(prev => ({ ...prev, type: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Free">Free</SelectItem>
                  <SelectItem value="Premium">Premium</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setShowCreateUserDialog(false)}>Cancel</Button>
            <Button onClick={handleCreateUser}>Create User</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Event Dialog */}
      {console.log('Rendering Create Event Dialog with state:', showCreateEventDialog)}
      <Dialog open={showCreateEventDialog} onOpenChange={setShowCreateEventDialog}>
        <DialogContent style={{ 
          position: 'fixed', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)',
          zIndex: 1000000,
          background: 'white',
          border: '2px solid blue',
          padding: '20px',
          borderRadius: '8px'
        }}>
          <DialogHeader>
            <DialogTitle>Create New Event</DialogTitle>
            <DialogDescription>Create a new webinar or workshop</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Event Title</Label>
              <Input
                id="title"
                placeholder="Enter event title"
                value={newEvent.title}
                onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter event description"
                value={newEvent.description}
                onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={newEvent.time}
                onChange={(e) => setNewEvent(prev => ({ ...prev, time: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                placeholder="₹999 or Free"
                value={newEvent.price}
                onChange={(e) => setNewEvent(prev => ({ ...prev, price: e.target.value }))}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setShowCreateEventDialog(false)}>Cancel</Button>
            <Button onClick={handleCreateEvent}>Create Event</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}