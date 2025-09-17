import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Form, FormField } from "@shared/schema";

interface DynamicFormProps {
  form: Form;
  onSubmit: (data: any) => void;
  isSubmitting?: boolean;
}

export default function DynamicForm({ form, onSubmit, isSubmitting = false }: DynamicFormProps) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<Record<string, any>>({});

  // Create dynamic validation schema based on form fields
  const createValidationSchema = () => {
    const schemaObject: Record<string, any> = {};
    
    if (!form.fields || !Array.isArray(form.fields)) {
      return z.object({});
    }
    
    (form.fields as FormField[]).forEach((field) => {
      if (field.required) {
        switch (field.type) {
          case "email":
            schemaObject[field.id] = z.string().email("Please enter a valid email address");
            break;
          case "tel":
            schemaObject[field.id] = z.string().min(10, "Please enter a valid phone number");
            break;
          case "checkbox":
            if (field.options && field.options.length > 0) {
              schemaObject[field.id] = z.array(z.string()).min(1, "Please select at least one option");
            } else {
              schemaObject[field.id] = z.boolean().refine(val => val === true, "This field is required");
            }
            break;
          default:
            schemaObject[field.id] = z.string().min(1, "This field is required");
        }
      } else {
        switch (field.type) {
          case "email":
            schemaObject[field.id] = z.string().email("Please enter a valid email address").optional().or(z.literal(""));
            break;
          case "checkbox":
            if (field.options && field.options.length > 0) {
              schemaObject[field.id] = z.array(z.string()).optional();
            } else {
              schemaObject[field.id] = z.boolean().optional();
            }
            break;
          default:
            schemaObject[field.id] = z.string().optional();
        }
      }
    });
    
    return z.object(schemaObject);
  };

  const validationSchema = createValidationSchema();
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    setValue, 
    watch,
    reset 
  } = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: formData,
  });

  const handleFormSubmit = (data: any) => {
    onSubmit(data);
    reset();
    setFormData({});
  };

  const handleCheckboxChange = (fieldId: string, value: string, checked: boolean) => {
    const currentValues = watch(fieldId) || [];
    const newValues = checked 
      ? [...currentValues, value]
      : currentValues.filter((v: string) => v !== value);
    setValue(fieldId, newValues);
  };

  const handleSingleCheckboxChange = (fieldId: string, checked: boolean) => {
    setValue(fieldId, checked);
  };

  const renderField = (field: any) => {
    const error = errors[field.id];
    
    switch (field.type) {
      case "text":
      case "email":
      case "tel":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="form-label">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </Label>
            <Input
              id={field.id}
              type={field.type}
              placeholder={field.placeholder}
              {...register(field.id)}
              className="form-field"
              data-testid={`form-field-${field.id}`}
            />
            {error && (
              <p className="text-sm text-red-500" data-testid={`form-error-${field.id}`}>
                {error.message as string}
              </p>
            )}
          </div>
        );

      case "textarea":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="form-label">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </Label>
            <Textarea
              id={field.id}
              placeholder={field.placeholder}
              rows={4}
              {...register(field.id)}
              className="form-field"
              data-testid={`form-field-${field.id}`}
            />
            {error && (
              <p className="text-sm text-red-500" data-testid={`form-error-${field.id}`}>
                {error.message as string}
              </p>
            )}
          </div>
        );

      case "select":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="form-label">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </Label>
            <Select onValueChange={(value) => setValue(field.id, value)}>
              <SelectTrigger className="form-field" data-testid={`form-field-${field.id}`}>
                <SelectValue placeholder={`${t('common.select')} ${field.label.toLowerCase()}`} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((option: any) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {error && (
              <p className="text-sm text-red-500" data-testid={`form-error-${field.id}`}>
                {error.message as string}
              </p>
            )}
          </div>
        );

      case "radio":
        return (
          <div key={field.id} className="space-y-3">
            <Label className="form-label">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </Label>
            <RadioGroup 
              onValueChange={(value) => setValue(field.id, value)}
              data-testid={`form-field-${field.id}`}
            >
              {field.options?.map((option: any) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={`${field.id}-${option.value}`} />
                  <Label htmlFor={`${field.id}-${option.value}`} className="text-sm font-normal">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            {error && (
              <p className="text-sm text-red-500" data-testid={`form-error-${field.id}`}>
                {error.message as string}
              </p>
            )}
          </div>
        );

      case "checkbox":
        if (field.options && field.options.length > 0) {
          // Multiple checkbox options
          return (
            <div key={field.id} className="space-y-3">
              <Label className="form-label">
                {field.label} {field.required && <span className="text-red-500">*</span>}
              </Label>
              <div className="space-y-2" data-testid={`form-field-${field.id}`}>
                {field.options.map((option: any) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`${field.id}-${option.value}`}
                      onCheckedChange={(checked) => 
                        handleCheckboxChange(field.id, option.value, checked as boolean)
                      }
                    />
                    <Label htmlFor={`${field.id}-${option.value}`} className="text-sm font-normal">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
              {error && (
                <p className="text-sm text-red-500" data-testid={`form-error-${field.id}`}>
                  {error.message as string}
                </p>
              )}
            </div>
          );
        } else {
          // Single checkbox
          return (
            <div key={field.id} className="space-y-2">
              <div className="flex items-start space-x-2" data-testid={`form-field-${field.id}`}>
                <Checkbox
                  id={field.id}
                  onCheckedChange={(checked) => 
                    handleSingleCheckboxChange(field.id, checked as boolean)
                  }
                />
                <Label htmlFor={field.id} className="text-sm font-normal">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </Label>
              </div>
              {error && (
                <p className="text-sm text-red-500" data-testid={`form-error-${field.id}`}>
                  {error.message as string}
                </p>
              )}
            </div>
          );
        }

      default:
        return null;
    }
  };

  // Group fields by section if they have section headers
  const groupedFields = !form.fields || !Array.isArray(form.fields) ? [] : (form.fields as FormField[]).reduce((acc: any, field: any, index: number) => {
    if (field.type === "header") {
      acc.push({ type: "section", title: field.label, fields: [] });
    } else {
      if (acc.length === 0) {
        acc.push({ type: "section", title: null, fields: [] });
      }
      acc[acc.length - 1].fields.push(field);
    }
    return acc;
  }, []);

  if (groupedFields.length === 0) {
    groupedFields.push({ type: "section", title: null, fields: form.fields || [] });
  }

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="gradient-text" data-testid="form-title">
          {form.title}
        </CardTitle>
        {form.description && (
          <p className="text-muted-foreground" data-testid="form-description">
            {form.description}
          </p>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          {groupedFields.map((section: any, sectionIndex: number) => (
            <div key={sectionIndex}>
              {section.title && (
                <div className="bg-muted p-4 rounded-lg mb-4">
                  <h3 className="font-bold text-lg">{section.title}</h3>
                </div>
              )}
              <div className="space-y-4">
                {(section.fields || []).map(renderField)}
              </div>
            </div>
          ))}
          
          <Button 
            type="submit" 
            className="w-full btn-gradient text-white text-lg py-6 shadow-gradient"
            disabled={isSubmitting}
            data-testid="form-submit-button"
          >
            {isSubmitting ? t('forms.unified_registration.buttons.submitting') : t('forms.submit')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
