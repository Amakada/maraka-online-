import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { FiShield, FiLock } from 'react-icons/fi'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            {/* Header */}
            <div className="text-center mb-8">
              <FiLock className="w-16 h-16 text-primary mx-auto mb-4" />
              <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
              <p className="text-base-content/70">Last Updated: January 2025</p>
            </div>

            {/* Introduction */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Your Privacy Matters</h2>
              <p className="text-base-content/70 leading-relaxed">
                At Maraka Online Academy ("we", "us", or "our"), we are committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and safeguard your information when you use our learning management system. 
                By using our Service, you consent to the data practices described in this policy.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
              <div className="space-y-4 text-base-content/70">
                <div>
                  <h3 className="text-xl font-semibold mb-2">1.1 Personal Information</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li><strong>Account Information:</strong> Name, email address, password, role (student/instructor/admin)</li>
                    <li><strong>Profile Information:</strong> Bio, location, website, avatar image</li>
                    <li><strong>Payment Information:</strong> Credit card details, billing address (processed securely by third-party payment processors)</li>
                    <li><strong>Communication Data:</strong> Messages, forum posts, and feedback you send to us</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">1.2 Usage Information</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Course progress, completion status, and learning analytics</li>
                    <li>Device information (IP address, browser type, operating system)</li>
                    <li>Log files and timestamps of your activities</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Use Information */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
              <div className="text-base-content/70">
                <p>We use the information we collect to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                  <li>Provide, maintain, and improve our educational services</li>
                  <li>Process your course enrollments and payments</li>
                  <li>Send you course updates, progress reports, and educational content</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Analyze usage patterns to improve our platform and course offerings</li>
                  <li>Detect and prevent fraud, abuse, or other harmful activities</li>
                  <li>Comply with legal obligations and enforce our Terms of Service</li>
                  <li>Personalize your learning experience and recommend relevant courses</li>
                </ul>
              </div>
            </div>

            {/* Information Sharing */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">3. Information Sharing and Disclosure</h2>
              <div className="space-y-3 text-base-content/70">
                <p><strong className="text-base-content">3.1 Service Providers:</strong> We may share your information with trusted 
                third-party service providers who assist us in operating our platform, processing payments, analyzing data, or 
                sending communications. These providers are bound by confidentiality agreements.</p>
                
                <p><strong className="text-base-content">3.2 Course Instructors:</strong> Instructors may access information about 
                students enrolled in their courses, including progress data and completed assignments, to provide personalized instruction.</p>
                
                <p><strong className="text-base-content">3.3 Legal Requirements:</strong> We may disclose your information if required 
                by law or in response to valid requests by public authorities (e.g., court orders, government agencies).</p>
                
                <p><strong className="text-base-content">3.4 Business Transfers:</strong> In the event of a merger, acquisition, or 
                sale of assets, your information may be transferred to the acquiring entity.</p>
                
                <p><strong className="text-base-content">3.5 We Do NOT Sell Your Data:</strong> We do not sell, rent, or trade your 
                personal information to third parties for their marketing purposes.</p>
              </div>
            </div>

            {/* Data Security */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
              <div className="space-y-3 text-base-content/70">
                <p>We implement appropriate technical and organizational measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. These measures include:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Encryption of sensitive data in transit and at rest</li>
                  <li>Secure password storage with hashing algorithms</li>
                  <li>Regular security assessments and vulnerability testing</li>
                  <li>Access controls and authentication mechanisms</li>
                  <li>Employee training on data protection best practices</li>
                </ul>
                <p className="mt-3">However, no method of transmission over the Internet or electronic storage is 100% secure. 
                While we strive to protect your information, we cannot guarantee absolute security.</p>
              </div>
            </div>

            {/* Cookies and Tracking */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">5. Cookies and Tracking Technologies</h2>
              <div className="space-y-3 text-base-content/70">
                <p>We use cookies and similar tracking technologies to track activity on our Service and hold certain information. 
                Cookies are files with a small amount of data which may include an anonymous unique identifier.</p>
                
                <p>Types of cookies we use:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong>Essential Cookies:</strong> Necessary for the Service to function</li>
                  <li><strong>Performance Cookies:</strong> Help us understand how visitors interact with our Service</li>
                  <li><strong>Functionality Cookies:</strong> Remember your preferences and settings</li>
                  <li><strong>Targeting Cookies:</strong> Used to deliver relevant content and advertisements</li>
                </ul>
                
                <p>You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, 
                if you do not accept cookies, you may not be able to use some portions of our Service.</p>
              </div>
            </div>

            {/* Your Rights */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">6. Your Privacy Rights</h2>
              <div className="space-y-3 text-base-content/70">
                <p>Depending on your location, you may have the following rights regarding your personal information:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Right to Access:</strong> Request copies of your personal data</li>
                  <li><strong>Right to Rectification:</strong> Request correction of inaccurate data</li>
                  <li><strong>Right to Erasure:</strong> Request deletion of your data under certain circumstances</li>
                  <li><strong>Right to Restrict Processing:</strong> Request limitations on how we process your data</li>
                  <li><strong>Right to Data Portability:</strong> Request transfer of your data to another service</li>
                  <li><strong>Right to Object:</strong> Object to processing of your data for certain purposes</li>
                  <li><strong>Withdraw Consent:</strong> Withdraw previously given consent at any time</li>
                </ul>
                <p className="mt-3">To exercise these rights, please contact us at privacy@marakalearn.com. We will respond 
                to your request within 30 days.</p>
              </div>
            </div>

            {/* Children's Privacy */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">7. Children's Privacy</h2>
              <div className="text-base-content/70">
                <p>Our Service is not intended for children under the age of 13. We do not knowingly collect personal information 
                from children under 13. If you are a parent or guardian and believe your child has provided us with personal 
                information, please contact us immediately. If we become aware that we have collected personal information from 
                children under 13 without parental consent, we will take steps to delete that information.</p>
              </div>
            </div>

            {/* Data Retention */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">8. Data Retention</h2>
              <div className="text-base-content/70">
                <p>We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy 
                Policy, unless a longer retention period is required or permitted by law. When we no longer need your personal 
                information, we will delete or anonymize it.</p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>Account information is retained while your account is active and for up to 7 years after closure</li>
                  <li>Course enrollment and progress data is retained for educational and certification purposes</li>
                  <li>Payment records are retained as required by financial regulations</li>
                </ul>
              </div>
            </div>

            {/* International Transfers */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">9. International Data Transfers</h2>
              <div className="text-base-content/70">
                <p>Your information may be transferred to and maintained on computers located outside of your state, province, 
                country, or other governmental jurisdiction where data protection laws may differ. By using our Service, you consent 
                to the transfer of your data. We will take appropriate measures to ensure your data is treated securely and in 
                accordance with this Privacy Policy.</p>
              </div>
            </div>

            {/* Policy Updates */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">10. Changes to This Privacy Policy</h2>
              <div className="text-base-content/70">
                <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new 
                Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy 
                periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>
              </div>
            </div>

            {/* Contact Us */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">11. Contact Us</h2>
              <div className="text-base-content/70">
                <p>If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
                <ul className="mt-3 space-y-1">
                  <li>Email: privacy@marakalearn.com</li>
                  <li>Address: 123 Learning Street, Education City, EC 12345</li>
                  <li>Phone: +1 (234) 567-8900</li>
                  <li>Data Protection Officer: dpo@marakalearn.com</li>
                </ul>
              </div>
            </div>

            {/* Separator */}
            <div className="divider"></div>

            {/* Footer */}
            <div className="text-center text-sm text-base-content/50">
              <p>Your privacy is important to us. We are committed to protecting your personal information and being transparent 
              about how we collect, use, and share it.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

