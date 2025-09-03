import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Trash2, 
  GripVertical, 
  Save, 
  Eye,
  Settings,
  Type,
  Mail,
  Phone,
  Calendar,
  Clock,
  List,
  CheckSquare,
  Circle,
  FileText
} from "lucide-react";
import { formApi } from "@/lib/api";

interface FormField {
  id: string;
  type: string;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: Array<{ value: string; label: string }>;
}

interface FormData {
  title: string;
  description: string;
  type: string;
  fields: FormField[];
}

export default function FormBuilder() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    type: "custom",
    fields: []
  });

  const [previewMode, setPreviewMode] = useState(false);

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

  const createFormMutation = useMutation({
    mutationFn: (data: any) => formApi.create(data),
    onSuccess: () => {
      toast({
        title: "Form created successfully!",
        description: "Your form has been saved and is now available for use.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/forms"] });
      // Reset form
      setFormData({
        title: "",
        description: "",
        type: "custom",
        fields: []
      });
    },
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
      toast({
        title: "Failed to create form",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const fieldTypes = [
    { value: "text", label: "Text Input", icon: Type },
    { value: "email", label: "Email", icon: Mail },
    { value: "tel", label: "Phone", icon: Phone },
    { value: "textarea", label: "Long Text", icon: FileText },
    { value: "select", label: "Dropdown", icon: List },
    { value: "radio", label: "Radio Buttons", icon: Circle },
    { value: "checkbox", label: "Checkboxes", icon: CheckSquare },
    { value: "date", label: "Date", icon: Calendar },
    { value: "time", label: "Time", icon: Clock },
  ];

  const addField = (type: string) => {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      type,
      label: `New ${type} field`,
      placeholder: type === "textarea" ? "Enter your response..." : `Enter ${type}`,
      required: false,
      options: (type === "select" || type === "radio" || type === "checkbox") ? [
        { value: "option1", label: "Option 1" },
        { value: "option2", label: "Option 2" }
      ] : undefined
    };

    setFormData(prev => ({
      ...prev,
      fields: [...prev.fields, newField]
    }));
  };

  const updateField = (fieldId: string, updates: Partial<FormField>) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.map(field =>
        field.id === fieldId ? { ...field, ...updates } : field
      )
    }));
  };

  const removeField = (fieldId: string) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.filter(field => field.id !== fieldId)
    }));
  };

  const addOption = (fieldId: string) => {
    const field = formData.fields.find(f => f.id === fieldId);
    if (!field || !field.options) return;

    const newOption = {
      value: `option${field.options.length + 1}`,
      label: `Option ${field.options.length + 1}`
    };

    updateField(fieldId, {
      options: [...field.options, newOption]
    });
  };

  const updateOption = (fieldId: string, optionIndex: number, updates: { value?: string; label?: string }) => {
    const field = formData.fields.find(f => f.id === fieldId);
    if (!field || !field.options) return;

    const updatedOptions = field.options.map((option, index) =>
      index === optionIndex ? { ...option, ...updates } : option
    );

    updateField(fieldId, { options: updatedOptions });
  };

  const removeOption = (fieldId: string, optionIndex: number) => {
    const field = formData.fields.find(f => f.id === fieldId);
    if (!field || !field.options) return;

    const updatedOptions = field.options.filter((_, index) => index !== optionIndex);
    updateField(fieldId, { options: updatedOptions });
  };

  const handleSaveForm = () => {
    if (!formData.title || !formData.description || formData.fields.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields and add at least one form field.",
        variant: "destructive",
      });
      return;
    }

    createFormMutation.mutate({
      title: formData.title,
      description: formData.description,
      type: formData.type,
      fields: formData.fields,
      isActive: true
    });
  };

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

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold gradient-text" data-testid="form-builder-title">
                Form Builder
              </h1>
              <p className="text-muted-foreground">Create custom forms for data collection</p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => setPreviewMode(!previewMode)}
                data-testid="form-builder-preview-toggle"
              >
                <Eye className="h-4 w-4 mr-2" />
                {previewMode ? "Edit" : "Preview"}
              </Button>
              
              <Button
                onClick={handleSaveForm}
                className="gradient-bg text-white"
                disabled={createFormMutation.isPending}
                data-testid="form-builder-save"
              >
                <Save className="h-4 w-4 mr-2" />
                {createFormMutation.isPending ? "Saving..." : "Save Form"}
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Form Settings */}
            <div className="space-y-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Form Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="form-title">Form Title *</Label>
                    <Input
                      id="form-title"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter form title"
                      data-testid="form-builder-title-input"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="form-description">Description *</Label>
                    <Textarea
                      id="form-description"
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Enter form description"
                      rows={3}
                      data-testid="form-builder-description-input"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="form-type">Form Type</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger data-testid="form-builder-type-select">
                        <SelectValue placeholder="Select form type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal_consultancy">Personal Consultancy</SelectItem>
                        <SelectItem value="webinar_registration">Webinar Registration</SelectItem>
                        <SelectItem value="course_interest">Course Interest</SelectItem>
                        <SelectItem value="custom">Custom Form</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Field Types */}
              {!previewMode && (
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>Add Fields</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {fieldTypes.map((fieldType) => (
                        <Button
                          key={fieldType.value}
                          variant="outline"
                          size="sm"
                          onClick={() => addField(fieldType.value)}
                          className="h-auto p-3 flex flex-col items-center gap-2"
                          data-testid={`add-field-${fieldType.value}`}
                        >
                          <fieldType.icon className="h-4 w-4" />
                          <span className="text-xs">{fieldType.label}</span>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Form Builder / Preview */}
            <div className="lg:col-span-2">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{previewMode ? "Form Preview" : "Form Fields"}</span>
                    <Badge variant="outline">{formData.fields.length} fields</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Form Header Preview */}
                  <div className="border-b border-border pb-6">
                    <h2 className="text-2xl font-bold gradient-text mb-2">
                      {formData.title || "Form Title"}
                    </h2>
                    <p className="text-muted-foreground">
                      {formData.description || "Form description will appear here"}
                    </p>
                  </div>

                  {/* Fields */}
                  {formData.fields.length > 0 ? (
                    <div className="space-y-6">
                      {formData.fields.map((field, index) => (
                        <div key={field.id} className="space-y-4" data-testid={`form-field-${index}`}>
                          
                          {!previewMode && (
                            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                              <div className="flex items-center gap-2">
                                <GripVertical className="h-4 w-4 text-muted-foreground" />
                                <Badge variant="outline">{field.type}</Badge>
                                <span className="text-sm font-medium">{field.label}</span>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => removeField(field.id)}
                                data-testid={`remove-field-${index}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          )}

                          {/* Field Configuration */}
                          {!previewMode && (
                            <div className="grid md:grid-cols-2 gap-4 pl-6">
                              <div className="space-y-2">
                                <Label>Label</Label>
                                <Input
                                  value={field.label}
                                  onChange={(e) => updateField(field.id, { label: e.target.value })}
                                  placeholder="Field label"
                                  data-testid={`field-label-${index}`}
                                />
                              </div>
                              
                              <div className="space-y-2">
                                <Label>Placeholder</Label>
                                <Input
                                  value={field.placeholder || ""}
                                  onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                                  placeholder="Placeholder text"
                                  data-testid={`field-placeholder-${index}`}
                                />
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id={`required-${field.id}`}
                                  checked={field.required}
                                  onCheckedChange={(checked) => updateField(field.id, { required: checked as boolean })}
                                  data-testid={`field-required-${index}`}
                                />
                                <Label htmlFor={`required-${field.id}`}>Required field</Label>
                              </div>
                            </div>
                          )}

                          {/* Options for select/radio/checkbox */}
                          {!previewMode && field.options && (
                            <div className="pl-6 space-y-3">
                              <div className="flex items-center justify-between">
                                <Label>Options</Label>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addOption(field.id)}
                                  data-testid={`add-option-${index}`}
                                >
                                  <Plus className="h-3 w-3 mr-1" />
                                  Add Option
                                </Button>
                              </div>
                              
                              {field.options.map((option, optionIndex) => (
                                <div key={optionIndex} className="flex items-center gap-2">
                                  <Input
                                    value={option.label}
                                    onChange={(e) => updateOption(field.id, optionIndex, { 
                                      label: e.target.value,
                                      value: e.target.value.toLowerCase().replace(/\s+/g, '-')
                                    })}
                                    placeholder="Option text"
                                    className="flex-1"
                                    data-testid={`option-${index}-${optionIndex}`}
                                  />
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => removeOption(field.id, optionIndex)}
                                    data-testid={`remove-option-${index}-${optionIndex}`}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Field Preview */}
                          <div className="pl-6">
                            <Label className="text-sm font-medium">
                              {field.label} {field.required && <span className="text-red-500">*</span>}
                            </Label>
                            
                            {/* Render appropriate input based on field type */}
                            <div className="mt-2">
                              {field.type === "textarea" ? (
                                <Textarea
                                  placeholder={field.placeholder}
                                  disabled
                                  className="bg-muted/50"
                                />
                              ) : field.type === "select" ? (
                                <Select disabled>
                                  <SelectTrigger className="bg-muted/50">
                                    <SelectValue placeholder={field.placeholder} />
                                  </SelectTrigger>
                                </Select>
                              ) : field.type === "radio" && field.options ? (
                                <div className="space-y-2">
                                  {field.options.map((option, optIndex) => (
                                    <div key={optIndex} className="flex items-center space-x-2">
                                      <input type="radio" disabled className="rounded" />
                                      <Label className="text-sm">{option.label}</Label>
                                    </div>
                                  ))}
                                </div>
                              ) : field.type === "checkbox" && field.options ? (
                                <div className="space-y-2">
                                  {field.options.map((option, optIndex) => (
                                    <div key={optIndex} className="flex items-center space-x-2">
                                      <Checkbox disabled />
                                      <Label className="text-sm">{option.label}</Label>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <Input
                                  type={field.type}
                                  placeholder={field.placeholder}
                                  disabled
                                  className="bg-muted/50"
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <FileText className="h-12 w-12 mx-auto mb-4" />
                      <p>No fields added yet</p>
                      <p className="text-sm">Add fields from the sidebar to get started</p>
                    </div>
                  )}

                  {/* Submit Button Preview */}
                  {formData.fields.length > 0 && (
                    <div className="pt-6 border-t border-border">
                      <Button className="w-full gradient-bg text-white" disabled>
                        Submit Form
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
