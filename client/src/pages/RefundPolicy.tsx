import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="gap-2 mb-4">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Refund Policy</h1>
          <p className="text-gray-600">Last updated: January 2025</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Our Refund Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <section className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h2 className="text-xl font-semibold mb-3 text-red-800">No Refund Policy</h2>
              <p className="text-red-700 font-medium">
                All sales are final. We do not provide any refunds for our services, programs, or digital products.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Services Covered</h2>
              <p className="text-gray-700 mb-4">
                This no-refund policy applies to all services and products offered by Happinez Within, including but not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Personal consultation sessions</li>
                <li>Chakra healing workshops and webinars</li>
                <li>Life coaching programs</li>
                <li>Online courses and digital content</li>
                <li>Group healing sessions</li>
                <li>Spiritual guidance sessions</li>
                <li>Meditation workshops</li>
                <li>Any other services or products purchased through our platform</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Why We Have This Policy</h2>
              <p className="text-gray-700 mb-4">
                Our no-refund policy exists because:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>We provide personalized time and energy to each client</li>
                <li>Our services involve sharing knowledge, techniques, and spiritual guidance</li>
                <li>We offer detailed descriptions of all services before purchase</li>
                <li>We provide opportunities to ask questions before booking</li>
                <li>Our commitment to quality ensures valuable experiences for all participants</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Before You Purchase</h2>
              <p className="text-gray-700 mb-4">
                We encourage you to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Read all service descriptions carefully</li>
                <li>Contact us with any questions before making a purchase</li>
                <li>Ensure you understand what is included in your selected service</li>
                <li>Verify that you can attend scheduled sessions or access digital content</li>
                <li>Review our terms and conditions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Service Changes or Cancellations</h2>
              <p className="text-gray-700 mb-4">
                While we do not offer refunds, we understand that circumstances may change:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li><strong>Rescheduling:</strong> Personal sessions can be rescheduled with 24-hour notice</li>
                <li><strong>Our Cancellations:</strong> If we need to cancel or reschedule a service, we will work with you to find an alternative time</li>
                <li><strong>Technical Issues:</strong> If technical problems prevent access to digital content, we will provide technical support</li>
                <li><strong>Emergency Situations:</strong> Exceptional circumstances will be reviewed on a case-by-case basis</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Payment Processing</h2>
              <p className="text-gray-700">
                All payments are processed securely through our payment partners. Once a payment is completed, 
                it is considered final and non-refundable. Please ensure all payment information is correct 
                before completing your transaction.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Disputes</h2>
              <p className="text-gray-700">
                If you have concerns about your service experience, please contact us directly to discuss the matter. 
                We are committed to providing quality services and will work to address any legitimate concerns 
                within our policy framework.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Agreement</h2>
              <p className="text-gray-700">
                By purchasing any service or product from Happinez Within, you acknowledge that you have read, 
                understood, and agreed to this no-refund policy. This policy is part of our terms of service 
                and is legally binding.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
              <p className="text-gray-700">
                If you have questions about this refund policy or need assistance, please contact us:
              </p>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="font-medium">Happinez Within</p>
                <p>Email: happinezwithin@gmail.com</p>
                <p>Phone: +1 (470) 501-8240</p>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}