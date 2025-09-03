import { useState, useRef } from "react";
import { Upload, X, Image, File } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface ObjectUploaderProps {
  onUploadComplete?: (fileUrl: string) => void;
  onUploadStart?: () => void;
  acceptedFileTypes?: string[];
  maxFileSizeMB?: number;
  className?: string;
}

export function ObjectUploader({
  onUploadComplete,
  onUploadStart,
  acceptedFileTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"],
  maxFileSizeMB = 10,
  className = ""
}: ObjectUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = async (file: File) => {
    // Validate file type
    if (!acceptedFileTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: `Please upload one of: ${acceptedFileTypes.join(", ")}`,
        variant: "destructive"
      });
      return;
    }

    // Validate file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxFileSizeMB) {
      toast({
        title: "File too large",
        description: `Please upload a file smaller than ${maxFileSizeMB}MB`,
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);
    onUploadStart?.();

    try {
      // Get upload URL from backend
      const response = await fetch("/api/objects/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to get upload URL");
      }

      const { uploadURL } = await response.json();

      // Upload file directly to object storage
      const uploadResponse = await fetch(uploadURL, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload file");
      }

      // Create preview if it's an image
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setPreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);
      }

      setUploadedFile(uploadURL);
      onUploadComplete?.(uploadURL);
      
      toast({
        title: "Upload successful",
        description: "Your file has been uploaded successfully.",
      });

    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: "Please try again or contact support.",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };

  const clearUpload = () => {
    setUploadedFile(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (uploadedFile && preview) {
    return (
      <div className={`relative ${className}`}>
        <div className="relative border rounded-lg overflow-hidden">
          <img 
            src={preview} 
            alt="Uploaded preview" 
            className="w-full h-48 object-cover"
          />
          <Button
            variant="destructive"
            size="sm"
            className="absolute top-2 right-2"
            onClick={clearUpload}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-sm text-green-600 mt-2">✓ File uploaded successfully</p>
      </div>
    );
  }

  return (
    <div className={className}>
      <div
        className={`
          border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
          ${isDragOver ? "border-blue-400 bg-blue-50" : "border-gray-300 hover:border-gray-400"}
          ${isUploading ? "opacity-50 pointer-events-none" : ""}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept={acceptedFileTypes.join(",")}
          onChange={handleFileSelect}
        />

        {isUploading ? (
          <div className="space-y-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-sm text-gray-600">Uploading...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 text-gray-400">
              <Image className="w-full h-full" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                Drop your photo here, or <span className="text-blue-600">click to browse</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                PNG, JPG, WEBP up to {maxFileSizeMB}MB
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}