import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <Link to="/">
            <Button variant="ghost" className="mb-6 p-0 h-auto hover:bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-text-primary mb-4">Terms of Service</h1>
          <p className="text-text-secondary">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="space-y-8 text-text-primary">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p className="text-text-secondary leading-relaxed">
                By accessing and using AnvilX ("the Service"), you accept and agree to be bound by the 
                terms and provision of this agreement. If you do not agree to abide by the above, 
                please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
              <p className="text-text-secondary leading-relaxed">
                AnvilX is a blockchain development platform that provides tools and services for building, 
                deploying, and managing blockchain applications. The service includes but is not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary mt-4">
                <li>Development environment and tools</li>
                <li>Deployment services</li>
                <li>Monitoring and analytics</li>
                <li>Documentation and support</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">3. User Responsibilities</h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                As a user of AnvilX, you agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Use the service in compliance with all applicable laws</li>
                <li>Not engage in any activity that could harm the service or other users</li>
                <li>Respect intellectual property rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Prohibited Uses</h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                You may not use AnvilX for:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary">
                <li>Illegal or fraudulent activities</li>
                <li>Violating any applicable laws or regulations</li>
                <li>Transmitting malicious code or viruses</li>
                <li>Attempting to gain unauthorized access to our systems</li>
                <li>Interfering with the proper working of the service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Intellectual Property</h2>
              <p className="text-text-secondary leading-relaxed">
                The AnvilX platform, including all content, features, and functionality, is owned by 
                AnvilX and is protected by copyright, trademark, and other intellectual property laws. 
                You retain ownership of the content you create using our platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Limitation of Liability</h2>
              <p className="text-text-secondary leading-relaxed">
                AnvilX shall not be liable for any indirect, incidental, special, consequential, or 
                punitive damages resulting from your use of the service. Our total liability shall not 
                exceed the amount paid by you for the service in the 12 months preceding the claim.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Termination</h2>
              <p className="text-text-secondary leading-relaxed">
                We may terminate or suspend your account and access to the service at our sole discretion, 
                without prior notice, for conduct that we believe violates these Terms of Service or is 
                harmful to other users, us, or third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Changes to Terms</h2>
              <p className="text-text-secondary leading-relaxed">
                We reserve the right to modify these terms at any time. We will notify users of any 
                significant changes. Your continued use of the service after such modifications 
                constitutes acceptance of the updated terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">9. Contact Information</h2>
              <p className="text-text-secondary leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at legal@anvilx.dev
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;