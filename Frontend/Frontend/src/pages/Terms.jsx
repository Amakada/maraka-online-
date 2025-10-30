import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { FiShield, FiFileText } from 'react-icons/fi'

export default function Terms() {
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            {/* Header */}
            <div className="text-center mb-8">
              <FiFileText className="w-16 h-16 text-primary mx-auto mb-4" />
              <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
              <p className="text-base-content/70">Last Updated: January 2025</p>
            </div>

            {/* Introduction */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Welcome to Maraka Online Academy</h2>
              <p className="text-base-content/70 leading-relaxed">
                These Terms of Service ("Terms") govern your access to and use of the Maraka Online Academy 
                learning management system ("Service", "Platform", "we", "us", or "our"). By accessing or 
                using our Service, you agree to be bound by these Terms. If you disagree with any part of 
                these terms, you may not access the Service.
              </p>
            </div>

            {/* User Accounts */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">1. User Accounts</h2>
              <div className="space-y-3 text-base-content/70">
                <p><strong className="text-base-content">1.1 Account Creation:</strong> To access certain features of the Service, 
                you must register for an account. You must provide accurate, current, and complete information 
                during the registration process.</p>
                
                <p><strong className="text-base-content">1.2 Account Security:</strong> You are responsible for maintaining the 
                confidentiality of your account credentials. You agree to notify us immediately of any unauthorized 
                access to or use of your account.</p>
                
                <p><strong className="text-base-content">1.3 User Responsibilities:</strong> You are responsible for all activities 
                that occur under your account. You agree to use the Service only for lawful purposes and in accordance 
                with these Terms.</p>
              </div>
            </div>

            {/* Course Enrollment and Payment */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">2. Course Enrollment and Payment</h2>
              <div className="space-y-3 text-base-content/70">
                <p><strong className="text-base-content">2.1 Enrollment:</strong> By enrolling in a course, you agree to pay all 
                fees associated with that course as displayed at the time of enrollment.</p>
                
                <p><strong className="text-base-content">2.2 Payment Processing:</strong> All payments are processed securely through 
                our payment partners. You agree to provide valid payment information.</p>
                
                <p><strong className="text-base-content">2.3 Refund Policy:</strong> Refunds for course fees are available within 
                14 days of enrollment if you have not accessed more than 25% of the course content. No refunds are 
                available after this period.</p>
                
                <p><strong className="text-base-content">2.4 Price Changes:</strong> We reserve the right to modify course prices 
                at any time. Changes will not affect courses you have already purchased.</p>
              </div>
            </div>

            {/* User Conduct */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">3. User Conduct</h2>
              <div className="space-y-3 text-base-content/70">
                <p>You agree not to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Share your account credentials with any third party</li>
                  <li>Attempt to gain unauthorized access to any part of the Service</li>
                  <li>Use the Service to transmit viruses, malicious code, or any harmful materials</li>
                  <li>Harass, threaten, or harm instructors or other users</li>
                  <li>Copy, reproduce, or distribute course materials without authorization</li>
                  <li>Use automated systems to access the Service without permission</li>
                  <li>Impersonate any person or entity or misrepresent your affiliation</li>
                </ul>
              </div>
            </div>

            {/* Intellectual Property */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">4. Intellectual Property Rights</h2>
              <div className="space-y-3 text-base-content/70">
                <p><strong className="text-base-content">4.1 Our Content:</strong> All content provided on the Service, including 
                courses, videos, text, graphics, logos, and software, is the property of Maraka Online Academy or its 
                content suppliers and protected by copyright and other intellectual property laws.</p>
                
                <p><strong className="text-base-content">4.2 Limited License:</strong> We grant you a limited, non-exclusive, 
                non-transferable license to access and use course content solely for your personal, non-commercial educational purposes.</p>
                
                <p><strong className="text-base-content">4.3 Prohibited Uses:</strong> You may not copy, modify, distribute, sell, 
                lease, or create derivative works from any content without our prior written permission.</p>
                
                <p><strong className="text-base-content">4.4 Your Content:</strong> By submitting content to the Service (including 
                forum posts and assignments), you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, 
                and distribute such content.</p>
              </div>
            </div>

            {/* Prohibited Uses */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">5. Prohibited Uses</h2>
              <div className="text-base-content/70">
                <p>You may not use the Service:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                  <li>In any way that violates any applicable federal, state, local, or international law</li>
                  <li>To transmit or procure the sending of any advertising or promotional material without our prior consent</li>
                  <li>To impersonate or attempt to impersonate the company, an employee, another user, or any other person</li>
                  <li>To engage in any other conduct that restricts or inhibits anyone's use of the Service</li>
                </ul>
              </div>
            </div>

            {/* Disclaimers */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">6. Disclaimers</h2>
              <div className="space-y-3 text-base-content/70">
                <p><strong className="text-base-content">6.1 Service Availability:</strong> We strive to keep the Service available 
                at all times but do not guarantee uninterrupted access. We may perform maintenance or experience technical difficulties.</p>
                
                <p><strong className="text-base-content">6.2 Educational Content:</strong> While we strive to provide high-quality 
                educational content, we do not guarantee specific results from taking our courses. Success depends on individual effort 
                and circumstances.</p>
                
                <p><strong className="text-base-content">6.3 Third-Party Links:</strong> Our Service may contain links to third-party 
                websites. We are not responsible for the content or practices of these external sites.</p>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">7. Limitation of Liability</h2>
              <div className="text-base-content/70">
                <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, MARAKA ONLINE ACADEMY SHALL NOT BE LIABLE FOR ANY INDIRECT, 
                INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER 
                INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING 
                FROM YOUR USE OF THE SERVICE.</p>
              </div>
            </div>

            {/* Termination */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">8. Termination</h2>
              <div className="space-y-3 text-base-content/70">
                <p><strong className="text-base-content">8.1 By You:</strong> You may terminate your account at any time by 
                contacting us or using the account deletion feature.</p>
                
                <p><strong className="text-base-content">8.2 By Us:</strong> We reserve the right to suspend or terminate your 
                account immediately, without notice, for any breach of these Terms or for any other reason we deem necessary.</p>
                
                <p><strong className="text-base-content">8.3 Effect of Termination:</strong> Upon termination, your right to use 
                the Service will immediately cease. Any fees paid are non-refundable except as required by law.</p>
              </div>
            </div>

            {/* Changes to Terms */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">9. Changes to Terms</h2>
              <div className="text-base-content/70">
                <p>We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the 
                new Terms on this page and updating the "Last Updated" date. Your continued use of the Service after such 
                modifications constitutes your acceptance of the updated Terms.</p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">10. Contact Information</h2>
              <div className="text-base-content/70">
                <p>If you have any questions about these Terms, please contact us:</p>
                <ul className="mt-3 space-y-1">
                  <li>Email: legal@marakalearn.com</li>
                  <li>Address: 123 Learning Street, Education City, EC 12345</li>
                  <li>Phone: +1 (234) 567-8900</li>
                </ul>
              </div>
            </div>

            {/* Governing Law */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">11. Governing Law</h2>
              <div className="text-base-content/70">
                <p>These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which 
                Maraka Online Academy operates, without regard to its conflict of law provisions.</p>
              </div>
            </div>

            {/* Separator */}
            <div className="divider"></div>

            {/* Footer */}
            <div className="text-center text-sm text-base-content/50">
              <p>By using Maraka Online Academy, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

