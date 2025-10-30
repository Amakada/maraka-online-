import { Link } from 'react-router-dom'
import { FiBook, FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer bg-base-200 text-base-content border-t border-base-300 mt-auto">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: About & Social */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FiBook className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold">Maraka Online Academy</span>
            </div>
            <p className="text-base-content/70 mb-4">
              Your trusted learning platform for professional development. Join thousands of students learning from expert instructors.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost hover:btn-primary transition-all"
                aria-label="Facebook"
              >
                <FiFacebook className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost hover:btn-primary transition-all"
                aria-label="Twitter"
              >
                <FiTwitter className="w-5 h-5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost hover:btn-primary transition-all"
                aria-label="Instagram"
              >
                <FiInstagram className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost hover:btn-primary transition-all"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <span className="footer-title">Quick Links</span>
            <Link to="/courses" className="link link-hover mb-2 block">
              Browse Courses
            </Link>
            <Link to="/about" className="link link-hover mb-2 block">
              About Us
            </Link>
            <Link to="/news" className="link link-hover mb-2 block">
              News & Updates
            </Link>
            <Link to="/contact" className="link link-hover mb-2 block">
              Contact Us
            </Link>
            <Link to="/dashboard" className="link link-hover mb-2 block">
              Dashboard
            </Link>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <span className="footer-title">Contact Information</span>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <FiMapPin className="w-5 h-5 text-primary" />
                <span className="text-sm">Kakuma Town Close to KCB Bank</span>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="w-5 h-5 text-primary" />
                <a href="tel:+254748515247" className="link link-hover text-sm">
                  +254748515247
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-primary" />
                <a href="mailto:support@marakalearn.com" className="link link-hover text-sm">
                  support@marakalearn.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="divider"></div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-base-content/70">
            © {currentYear} Maraka Online Academy. All rights reserved.
          </p>
            <div className="flex gap-6 text-sm">
            <Link to="/legal/terms" className="link link-hover">Terms of Service</Link>
            <Link to="/legal/privacy" className="link link-hover">Privacy Policy</Link>
            <Link to="/legal/cookie" className="link link-hover">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

