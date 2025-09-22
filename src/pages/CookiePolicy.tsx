import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CookiePolicy = () => {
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
          <h1 className="text-4xl font-bold text-text-primary mb-4">Cookie Policy</h1>
          <p className="text-text-secondary">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="space-y-8 text-text-primary">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. What Are Cookies</h2>
              <p className="text-text-secondary leading-relaxed">
                Cookies are small text files that are placed on your computer or mobile device when you 
                visit a website. They are widely used to make websites work more efficiently and provide 
                information to website owners about how users interact with their sites.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">2. How We Use Cookies</h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                AnvilX uses cookies for several purposes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary">
                <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                <li><strong>Authentication Cookies:</strong> Keep you logged in to your account</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">3. Types of Cookies We Use</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium mb-2">Essential Cookies</h3>
                  <p className="text-text-secondary leading-relaxed">
                    These cookies are necessary for the website to function and cannot be switched off. 
                    They include authentication tokens, session management, and security features.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium mb-2">Analytics Cookies</h3>
                  <p className="text-text-secondary leading-relaxed">
                    We use analytics cookies to collect information about how visitors use our website. 
                    This helps us improve the user experience and understand which features are most popular.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium mb-2">Preference Cookies</h3>
                  <p className="text-text-secondary leading-relaxed">
                    These cookies remember your choices and preferences, such as your preferred language, 
                    theme settings, and other customization options.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Third-Party Cookies</h2>
              <p className="text-text-secondary leading-relaxed">
                We may use third-party services that place cookies on your device. These services include:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary mt-4">
                <li>Google Analytics for website analytics</li>
                <li>Authentication providers for secure login</li>
                <li>Content delivery networks for improved performance</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Managing Cookies</h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                You can control and manage cookies in several ways:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary">
                <li>Browser Settings: Most browsers allow you to view, delete, and block cookies</li>
                <li>Cookie Preferences: Use our cookie preference center to manage your choices</li>
                <li>Opt-out Tools: Use browser plugins or extensions to block tracking cookies</li>
              </ul>
              <p className="text-text-secondary leading-relaxed mt-4">
                Please note that disabling essential cookies may affect the functionality of our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Cookie Retention</h2>
              <p className="text-text-secondary leading-relaxed">
                Cookies have different lifespans:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-text-secondary mt-4">
                <li><strong>Session Cookies:</strong> Deleted when you close your browser</li>
                <li><strong>Persistent Cookies:</strong> Remain on your device for a set period or until manually deleted</li>
                <li><strong>Analytics Cookies:</strong> Typically expire after 2 years</li>
                <li><strong>Preference Cookies:</strong> Usually expire after 1 year</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Updates to This Policy</h2>
              <p className="text-text-secondary leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in technology, 
                law, or our business practices. We will notify you of any significant changes by 
                posting the updated policy on our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Contact Us</h2>
              <p className="text-text-secondary leading-relaxed">
                If you have any questions about our use of cookies or this Cookie Policy, 
                please contact us at cookies@anvilx.dev
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;