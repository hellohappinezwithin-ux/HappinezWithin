import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  Calendar,
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Banknote,
  Smartphone
} from "lucide-react";

interface PaymentData {
  registrationType: 'consultancy' | 'webinar' | 'course';
  userDetails: any;
  registrationId: string;
}

const pricingConfig = {
  consultancy: {
    title: "Personal Consultancy Session",
    price: 2999,
    currency: "₹",
    description: "One-on-one healing and life coaching session with Tushar Mehta",
    features: [
      "60-minute personal consultation", 
      "Personalized healing recommendations",
      "Follow-up support via WhatsApp",
      "Chakra analysis report"
    ]
  },
  webinar: {
    title: "Introductory Webinar",
    price: 0, // Free
    currency: "₹", 
    description: "50-minute introduction to chakra healing and self-discovery",
    features: [
      "Live interactive session",
      "Guided meditation experience", 
      "Q&A with Tushar Mehta",
      "Digital workbook"
    ]
  },
  course: {
    title: "Advanced Healing Course",
    price: 4999,
    currency: "₹",
    description: "Comprehensive 7-day transformation program", 
    features: [
      "7 days of intensive training",
      "Personal workbooks and materials",
      "Group meditation sessions",
      "Completion certificate",
      "Lifetime community access"
    ]
  }
};

export default function PaymentPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  useEffect(() => {
    const savedPaymentData = localStorage.getItem('pendingPayment');
    if (savedPaymentData) {
      try {
        const data = JSON.parse(savedPaymentData);
        setPaymentData(data);
      } catch (error) {
        toast({
          title: "Error",
          description: "Invalid payment data. Please try registering again.",
          variant: "destructive",
        });
        setLocation('/register');
      }
    } else {
      setLocation('/register');
    }
  }, [setLocation, toast]);

  if (!paymentData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const config = pricingConfig[paymentData.registrationType];
  const isFree = config.price === 0;

  const handlePayment = async (method: 'upi' | 'card' | 'netbanking') => {
    setIsProcessingPayment(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear payment data
      localStorage.removeItem('pendingPayment');
      
      toast({
        title: isFree ? "Registration Confirmed!" : "Payment Successful!",
        description: isFree 
          ? "You'll receive a confirmation email shortly with webinar details."
          : "Your payment has been processed. You'll receive confirmation details via email and WhatsApp.",
      });
      
      // Redirect to success page
      setLocation('/registration-success');
      
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleFreeRegistration = () => {
    handlePayment('upi'); // Just trigger the success flow
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/register')}
            className="absolute top-8 left-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Registration
          </Button>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">
            {isFree ? "Confirm Registration" : "Complete Payment"}
          </h1>
          <p className="text-xl text-muted-foreground">
            {isFree ? "Your free webinar registration is almost complete" : "Secure your spot with our trusted payment gateway"}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Registration Summary */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Registration Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Service Details */}
              <div>
                <h3 className="font-semibold text-lg mb-3">{config.title}</h3>
                <p className="text-muted-foreground mb-4">{config.description}</p>
                
                <div className="space-y-2">
                  {config.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* User Information */}
              <div>
                <h4 className="font-semibold mb-3">Personal Information</h4>
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>{paymentData.userDetails.fullName}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>{paymentData.userDetails.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>{paymentData.userDetails.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>{paymentData.userDetails.city}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>DOB: {new Date(paymentData.userDetails.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Pricing */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Service Fee</span>
                  <span className="font-semibold">
                    {isFree ? "Free" : `${config.currency}${config.price}`}
                  </span>
                </div>
                
                {!isFree && (
                  <>
                    <div className="flex justify-between items-center text-sm">
                      <span>Processing Fee</span>
                      <span>₹0</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total Amount</span>
                      <span className="text-blue-600">{config.currency}{config.price}</span>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Payment Options */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                {isFree ? <CheckCircle className="h-5 w-5 mr-2" /> : <CreditCard className="h-5 w-5 mr-2" />}
                {isFree ? "Confirm Registration" : "Payment Options"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {isFree ? (
                <div className="text-center space-y-4">
                  <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="font-semibold text-green-700 mb-2">Free Registration</h3>
                    <p className="text-green-600 text-sm">
                      This webinar is completely free. Click confirm to complete your registration.
                    </p>
                  </div>
                  
                  <Button
                    size="lg"
                    onClick={handleFreeRegistration}
                    disabled={isProcessingPayment}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    {isProcessingPayment ? "Processing..." : "Confirm Free Registration"}
                  </Button>
                </div>
              ) : (
                <>
                  {/* Payment Security */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2" />
                      <span className="font-semibold text-blue-700">Secure Payment</span>
                    </div>
                    <p className="text-blue-600 text-sm">
                      Your payment is processed securely with bank-grade encryption.
                    </p>
                  </div>

                  {/* Payment Methods */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Choose Payment Method</h4>
                    
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => handlePayment('upi')}
                      disabled={isProcessingPayment}
                      className="w-full justify-start h-16 border-2 hover:border-blue-500"
                    >
                      <Smartphone className="h-6 w-6 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">UPI Payment</div>
                        <div className="text-sm text-muted-foreground">Pay via Google Pay, PhonePe, Paytm</div>
                      </div>
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => handlePayment('card')}
                      disabled={isProcessingPayment}
                      className="w-full justify-start h-16 border-2 hover:border-blue-500"
                    >
                      <CreditCard className="h-6 w-6 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Credit/Debit Card</div>
                        <div className="text-sm text-muted-foreground">Visa, Mastercard, RuPay</div>
                      </div>
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => handlePayment('netbanking')}
                      disabled={isProcessingPayment}
                      className="w-full justify-start h-16 border-2 hover:border-blue-500"
                    >
                      <Banknote className="h-6 w-6 mr-3" />
                      <div className="text-left">
                        <div className="font-semibold">Net Banking</div>
                        <div className="text-sm text-muted-foreground">All major banks supported</div>
                      </div>
                    </Button>
                  </div>

                  {/* Money Back Guarantee */}
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <span className="font-semibold text-green-700">100% Satisfaction Guarantee</span>
                    </div>
                    <p className="text-green-600 text-sm">
                      If you're not completely satisfied, we offer a full refund within 7 days.
                    </p>
                  </div>
                </>
              )}

              {/* Contact Info */}
              <div className="text-center text-sm text-muted-foreground">
                <p>Need help? Contact us at</p>
                <p className="font-semibold">support@happinezwithin.com</p>
                <p>+91 98765 43210</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}