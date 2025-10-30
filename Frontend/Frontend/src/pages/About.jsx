import { FiAward, FiUsers, FiBook, FiTarget } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function About() {
  const stats = [
    { icon: FiUsers, number: '50,000+', label: 'Students Enrolled' },
    { icon: FiBook, number: '8', label: 'Courses Available' },
    { icon: FiAward, number: '95%', label: 'Success Rate' },
    { icon: FiTarget, number: '100+', label: 'Expert Instructors' }
  ]

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient">
            About Our Online Learning Platform
          </h1>
          <p className="text-lg md:text-xl text-base-content/70 max-w-3xl mx-auto">
            Empowering learners worldwide with cutting-edge technology education
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow text-center p-4 md:p-6 animate-fade-in-delay">
                <Icon className="w-8 h-8 md:w-12 md:h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{stat.number}</h3>
                <p className="text-sm md:text-base text-base-content/70">{stat.label}</p>
              </div>
            )
          })}
        </div>

        {/* Mission Section */}
        <div className="card bg-base-100 shadow-lg mb-8 animate-fade-in">
          <div className="card-body p-6 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-base md:text-lg text-base-content/70 leading-relaxed mb-4">
              At our Online Learning Platform, we are dedicated to providing high-quality, 
              accessible education to learners around the globe. Our mission is to bridge the gap 
              between traditional education and modern technology needs.
            </p>
            <p className="text-base md:text-lg text-base-content/70 leading-relaxed">
              We believe that everyone deserves access to world-class education, regardless of 
              their location or background. Through innovative technology and expert instruction, 
              we empower students to achieve their career goals and reach their full potential.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Excellence',
                description: 'We strive for excellence in every course we offer, ensuring high-quality content and instruction.'
              },
              {
                title: 'Innovation',
                description: 'We embrace cutting-edge technology to deliver the best learning experience possible.'
              },
              {
                title: 'Accessibility',
                description: 'Education should be accessible to everyone, anytime, anywhere in the world.'
              }
            ].map((value, index) => (
              <div key={index} className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow p-6">
                <div className="badge badge-primary badge-lg mb-4">{value.title}</div>
                <p className="text-base-content/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="card bg-gradient-to-br from-primary/10 to-secondary/10 shadow-lg animate-fade-in">
          <div className="card-body p-6 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <FiTarget className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Industry Experts</h3>
                  <p className="text-base-content/70">Learn from professionals with years of real-world experience.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <FiBook className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Comprehensive Courses</h3>
                  <p className="text-base-content/70">In-depth curriculum covering everything you need to succeed.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <FiAward className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Certified Learning</h3>
                  <p className="text-base-content/70">Earn recognized certificates upon course completion.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <FiUsers className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Community Support</h3>
                  <p className="text-base-content/70">Join a thriving community of learners and experts.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

