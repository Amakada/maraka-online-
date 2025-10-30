import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
// import { FiCookie } from 'react-icons/fi'

export default function Cookie() {
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            {/* Header */}
            <div className="text-center mb-8">
              <FiCookie className="w-16 h-16 text-primary mx-auto mb-4" />
              <h1 className="text-4xl font-bold mb-2">Cookie Policy</h1>
              <p className="text-base-content/70">Last Updated: October 29th 2025</p>
            </div>

            {/* Introduction */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Understanding Cookies</h2>
              <p className="text-base-content/70 leading-relaxed">
                This Cookie Policy explains what cookies are, how Maraka Online Academy ("we", "us", or "our") uses cookies 
                on our website and learning management system, and your choices regarding cookies. By continuing to use our Service, 
                you agree to the use of cookies as described in this policy.
              </p>
            </div>

            {/* What are Cookies */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">1. What Are Cookies?</h2>
              <div className="text-base-content/70">
                <p className="mb-3">Cookies are small text files that are placed on your device (computer, tablet, or mobile phone) 
                when you visit a website. They are widely used to make websites work more efficiently and to provide information to 
                website owners.</p>
                
                <p>Cookies allow websites to:</p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>Remember your preferences and settings</li>
                  <li>Recognize you when you return to our website</li>
                  <li>Understand how you use our Service</li>
                  <li>Improve your user experience</li>
                  <li>Provide personalized content and advertisements</li>
                </ul>
              </div>
            </div>

            {/* Types of Cookies */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">2. Types of Cookies We Use</h2>
              <div className="space-y-4 text-base-content/70">
                <div>
                  <h3 className="text-xl font-semibold mb-2">2.1 Essential Cookies (Required)</h3>
                  <p className="mb-2">These cookies are necessary for the Service to function and cannot be switched off in our systems.</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Session management and authentication</li>
                    <li>Security and fraud prevention</li>
                    <li>Language preferences</li>
                    <li>Load balancing and system performance</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">2.2 Functional Cookies</h3>
                  <p className="mb-2">These cookies enable enhanced functionality and personalization.</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Remembering your login status</li>
                    <li>Saving your course progress and preferences</li>
                    <li>Providing enhanced features based on your choices</li>
                    <li>Maintaining chat history and communications</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">2.3 Performance and Analytics Cookies</h3>
                  <p className="mb-2">These cookies help us understand how visitors interact with our Service.</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Page views and navigation patterns</li>
                    <li>Time spent on pages and user engagement</li>
                    <li>Error tracking and debugging</li>
                    <li>Course completion rates and learning analytics</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">2.4 Targeting and Advertising Cookies</h3>
                  <p className="mb-2">These cookies may be used to deliver relevant advertisements and track campaign effectiveness.</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Interest-based advertising</li>
                    <li>Cross-site tracking (subject to your consent)</li>
                    <li>Campaign performance measurement</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Specific Cookies */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">3. Specific Cookies We Use</h2>
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead>
                    <tr>
                      <th>Cookie Name</th>
                      <th>Purpose</th>
                      <th>Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>auth_token</td>
                      <td>Maintains your login session</td>
                      <td>7 days</td>
                    </tr>
                    <tr>
                      <td>course_progress</td>
                      <td>Tracks your progress in courses</td>
                      <td>Permanent</td>
                    </tr>
                    <tr>
                      <td>preferences</td>
                      <td>Stores your user preferences</td>
                      <td>1 year</td>
                    </tr>
                    <tr>
                      <td>analytics_id</td>
                      <td>Analytics and performance tracking</td>
                      <td>2 years</td>
                    </tr>
                    <tr>
                      <td>session_id</td>
                      <td>Server session management</td>
                      <td>Session</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Third Party Cookies */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">4. Third-Party Cookies</h2>
              <div className="space-y-3 text-base-content/70">
                <p>In addition to our own cookies, we may also use various third-party cookies to report usage statistics of the Service 
                and deliver advertisements on and through the Service.</p>
                
                <div className="mb-3">
                  <h3 className="text-xl font-semibold mb-2">Service Providers We Use:</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li><strong>Payment Processors:</strong> For secure payment processing</li>
                    <li><strong>Analytics Services:</strong> Google Analytics, Firebase Analytics</li>
                    <li><strong>Cloud Storage:</strong> Amazon S3, CloudFront</li>
                    <li><strong>Content Delivery:</strong> CDN services for faster loading</li>
                    <li><strong>Communication Services:</strong> Email and messaging services</li>
                  </ul>
                </div>

                <p>These third parties may use cookies and similar technologies to provide their services, track activities, 
                and measure performance.</p>
              </div>
            </div>

            {/* Managing Cookies */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">5. Managing Your Cookie Preferences</h2>
              <div className="space-y-3 text-base-content/70">
                <p>You have several options for managing cookies:</p>
                
                <h3 className="text-xl font-semibold mt-4 mb-2">Browser Settings</h3>
                <p>Most web browsers automatically accept cookies, but you can usually modify your browser settings to decline cookies:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies</li>
                  <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies</li>
                  <li><strong>Safari:</strong> Preferences → Privacy → Cookies</li>
                  <li><strong>Edge:</strong> Settings → Privacy → Cookies</li>
                </ul>

                <h3 className="text-xl font-semibold mt-4 mb-2">Our Cookie Consent Tool</h3>
                <p>When you first visit our Service, you can accept or customize your cookie preferences using our cookie consent banner.</p>

                <h3 className="text-xl font-semibold mt-4 mb-2">Important Note</h3>
                <p>If you choose to disable cookies, some features of our Service may not function properly. Essential cookies 
                cannot be disabled as they are required for the Service to operate.</p>
              </div>
            </div>

            {/* Do Not Track */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">6. Do Not Track Signals</h2>
              <div className="text-base-content/70">
                <p>Some browsers include a "Do Not Track" (DNT) feature that signals to websites that you do not want to be 
                tracked. Currently, there is no standard for how websites should respond to DNT signals. We honor DNT signals 
                by not engaging in cross-site tracking when a DNT signal is present in your browser.</p>
              </div>
            </div>

            {/* Mobile Apps */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">7. Cookies in Mobile Applications</h2>
              <div className="text-base-content/70">
                <p>When you use our mobile applications, we may use similar technologies to cookies, including:</p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li><strong>App Identifiers:</strong> To track app installations and usage</li>
                  <li><strong>Device Information:</strong> Device ID, model, and operating system</li>
                  <li><strong>Location Data:</strong> If you grant location permissions</li>
                  <li><strong>Usage Analytics:</strong> How you interact with the app</li>
                </ul>
                <p className="mt-3">You can manage these settings through your device's privacy settings.</p>
              </div>
            </div>

            {/* Updates */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">8. Updates to This Cookie Policy</h2>
              <div className="text-base-content/70">
                <p>We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our 
                practices. We will notify you of any material changes by posting the updated policy on this page with a new 
                "Last Updated" date. We encourage you to review this Cookie Policy periodically.</p>
              </div>
            </div>

            {/* Contact */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
              <div className="text-base-content/70">
                <p>If you have any questions about our use of cookies or this Cookie Policy, please contact us:</p>
                <ul className="mt-3 space-y-1">
                  <li>Email: privacy@marakalearn.com</li>
                  <li>Address: 123 Learning Street, Education City, EC 12345</li>
                  <li>Phone: +1 (234) 567-8900</li>
                </ul>
              </div>
            </div>

            {/* Separator */}
            <div className="divider"></div>

            {/* Footer */}
            <div className="text-center text-sm text-base-content/50">
              <p>We respect your privacy choices. By understanding our cookie usage, you can make informed decisions about 
              your online experience.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

