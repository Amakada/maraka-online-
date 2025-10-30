import { Link } from 'react-router-dom'
import { FiBook, FiUser, FiArrowRight, FiCheck, FiTrendingUp, FiUsers, FiAward } from 'react-icons/fi'
import { mockCourses } from '../utils/mockData'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="hero min-h-screen bg-gradient-to-br from-base-200 via-primary/10 to-secondary/10">
        <div className="hero-content text-center py-20">
          <div className="max-w-4xl animate-fade-in">
            <h1 className="mb-5 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-slide-down">
              Awaken the Genius in you
            </h1>
            <p className="mb-8 text-base sm:text-lg md:text-xl text-base-content/80 animate-fade-in-delay-1">
              Join thousands of students learning from expert instructors. 
              Start your journey today and transform your future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started
                <FiArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link to="/courses" className="btn btn-outline btn-lg">
                Browse Courses
              </Link>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8 mt-12">
              <div className="stat">
                <div className="stat-title">Students</div>
                <div className="stat-value text-primary">10K+</div>
              </div>
              <div className="stat">
                <div className="stat-title">Courses</div>
                <div className="stat-value text-secondary">200+</div>
              </div>
              <div className="stat">
                <div className="stat-title">Instructors</div>
                <div className="stat-value text-accent">50+</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 md:py-20 bg-base-100 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-base sm:text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto">
              We provide the best learning experience with cutting-edge technology
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {[
              {
                icon: FiBook,
                title: 'Interactive Courses',
                description: 'Engage with multimedia content, quizzes, and hands-on projects',
                color: 'primary'
              },
              {
                icon: FiUsers,
                title: 'Expert Instructors',
                description: 'Learn from industry professionals with years of experience',
                color: 'secondary'
              },
              {
                icon: FiAward,
                title: 'Certificates',
                description: 'Earn recognized certificates upon course completion',
                color: 'accent'
              },
              {
                icon: FiTrendingUp,
                title: 'Track Progress',
                description: 'Monitor your learning journey with detailed analytics',
                color: 'success'
              },
              {
                icon: FiCheck,
                title: 'Lifetime Access',
                description: 'Access your courses anytime, anywhere, forever',
                color: 'info'
              },
              {
                icon: FiBook,
                title: 'Community Support',
                description: 'Join a community of learners and get help when needed',
                color: 'warning'
              }
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card bg-base-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-delay">
                  <div className="card-body items-center text-center p-4 md:p-6">
                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full bg-${feature.color}/10 flex items-center justify-center mb-4 transition-transform hover:scale-110`}>
                      <Icon className={`w-6 h-6 md:w-8 md:h-8 text-${feature.color}`} />
                    </div>
                    <h3 className="card-title text-lg md:text-xl">{feature.title}</h3>
                    <p className="text-sm md:text-base text-base-content/70">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Popular Courses Preview */}
      <section id="courses" className="py-12 md:py-20 bg-gradient-to-br from-base-200 to-base-100 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Popular Courses</h2>
            <p className="text-base sm:text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto">
              Browse our most popular courses and start learning today
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {mockCourses.slice(0, 3).map((course, index) => (
              <Link key={index} to="/courses" className="card bg-base-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-delay">
                <figure className="h-40 md:h-48 overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />
                </figure>
                <div className="card-body p-4 md:p-6">
                  <h3 className="card-title text-base md:text-lg">{course.title}</h3>
                  <p className="text-xs md:text-sm text-base-content/70">{course.instructor}</p>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2 md:gap-4 text-xs md:text-sm">
                      <span className="flex items-center gap-1">
                        <FiUsers className="w-3 h-3 md:w-4 md:h-4" />
                        {course.enrolledStudents.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="text-yellow-400">★</span>
                        {course.rating}
                      </span>
                    </div>
                    <span className="text-lg md:text-xl font-bold text-primary">${course.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/courses" className="btn btn-primary btn-lg">
              View All Courses
              <FiArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="about" className="py-12 md:py-20 bg-primary text-primary-content scroll-mt-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Ready to Start Learning?</h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of students already learning with us. Start your journey today!
          </p>
          <Link to="/register" className="btn btn-lg btn-secondary animate-bounce-once">
            Create Free Account
            <FiArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
