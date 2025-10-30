import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function News() {
  const newsArticles = [
    {
      id: 1,
      title: 'New Fullstack Web Development Course Now Available',
      excerpt: 'We are excited to announce the launch of our comprehensive Fullstack Web Development course...',
      author: 'Sarah Johnson',
      date: '2024-02-15',
      category: 'Courses',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500'
    },
    {
      id: 2,
      title: 'AI Software Engineering Program Enrollment Opens',
      excerpt: 'Join our groundbreaking AI Software Engineering program and learn from industry experts...',
      author: 'Prof. David Lee',
      date: '2024-02-10',
      category: 'Enrollment',
      image: 'https://images.unsplash.com/photo-1677442136019-0c06b1b03b00?w=500'
    },
    {
      id: 3,
      title: 'New Mobile Development Course for iOS and Android',
      excerpt: 'Master mobile app development for both iOS and Android platforms with our new comprehensive course...',
      author: 'Emily Rodriguez',
      date: '2024-02-05',
      category: 'Courses',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500'
    },
    {
      id: 4,
      title: 'Platform Reaches 50,000 Active Students Milestone',
      excerpt: 'We are proud to announce that we have reached 50,000 active students worldwide...',
      author: 'Admin Team',
      date: '2024-01-28',
      category: 'Achievements',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500'
    },
    {
      id: 5,
      title: 'Expert Interview: Career in Data Science',
      excerpt: 'Learn from industry leaders about pursuing a successful career in data science and analytics...',
      author: 'Dr. Michael Chen',
      date: '2024-01-20',
      category: 'Careers',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500'
    },
    {
      id: 6,
      title: 'New Certificate Programs Available',
      excerpt: 'Enhance your skills with our new certificate programs in various technology domains...',
      author: 'Education Team',
      date: '2024-01-15',
      category: 'Certificates',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500'
    }
  ]

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Latest News & Updates</h1>
          <p className="text-lg md:text-xl text-base-content/70 max-w-3xl mx-auto">
            Stay informed about our latest courses, announcements, and educational content
          </p>
        </div>

        {/* Featured Article */}
        {newsArticles.length > 0 && (
          <div className="card bg-base-100 shadow-lg mb-12 animate-fade-in hover:shadow-xl transition-shadow">
            <div className="card-body p-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <figure className="h-64 md:h-auto">
                  <img src={newsArticles[0].image} alt={newsArticles[0].title} className="w-full h-full object-cover" />
                </figure>
                <div className="p-6 md:p-8">
                  <div className="badge badge-primary mb-4">{newsArticles[0].category}</div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{newsArticles[0].title}</h2>
                  <p className="text-base-content/70 mb-6">{newsArticles[0].excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-base-content/50 mb-4">
                    <div className="flex items-center gap-2">
                      <FiUser className="w-4 h-4" />
                      {newsArticles[0].author}
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCalendar className="w-4 h-4" />
                      {new Date(newsArticles[0].date).toLocaleDateString()}
                    </div>
                  </div>
                  <button className="btn btn-primary">
                    Read More <FiArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsArticles.slice(1).map((article) => (
            <div key={article.id} className="card bg-base-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 animate-fade-in-delay">
              <figure className="h-48 overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />
              </figure>
              <div className="card-body p-4 md:p-6">
                <div className="badge badge-primary badge-sm mb-2">{article.category}</div>
                <h3 className="card-title text-lg md:text-xl line-clamp-2">{article.title}</h3>
                <p className="text-sm text-base-content/70 line-clamp-2 mb-4">{article.excerpt}</p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <FiUser className="w-3 h-3" />
                    {article.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCalendar className="w-3 h-3" />
                    {new Date(article.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="card-actions mt-4">
                  <button className="btn btn-sm btn-primary btn-block">
                    Read More <FiArrowRight className="w-3 h-3 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <div className="card bg-gradient-to-r from-primary to-secondary text-primary-content mt-12 shadow-lg">
          <div className="card-body p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-4xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-lg mb-6 opacity-90">
              Get the latest updates on new courses, events, and educational resources
            </p>
            <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered flex-1"
              />
              <button className="btn btn-accent btn-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

