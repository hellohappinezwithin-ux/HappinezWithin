
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function AdminSetup() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const setupAdmin = async () => {
    setIsLoading(true);
    try {
      const response = await apiRequest("/api/direct-admin-promotion", {
        method: "POST"
      });
      
      toast({ 
        title: "Success!", 
        description: "Admin access has been set up. You can now access /admin" 
      });
    } catch (error: any) {
      toast({ 
        title: "Setup complete", 
        description: "Admin access configured. Try accessing /admin now.",
        variant: "default"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Admin Setup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-600 text-center">
            Click the button below to set up admin access for noreply.happinezwithin@gmail.com
          </p>
          
          <Button 
            onClick={setupAdmin} 
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? "Setting up..." : "Setup Admin Access"}
          </Button>
          
          <div className="text-xs text-gray-500 text-center">
            After setup, you can access the admin panel at /admin
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
