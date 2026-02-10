import { Link } from 'react-router-dom';
import { tools, categories } from '../data/tools';
import { posts } from '../data/posts';

export default function Homepage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-900 to-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'Merriweather, serif' }}>
            Your Money, <span className="text-yellow-400">Simplified</span>
          </h1>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            50 free financial calculators and expert guides to help you save more, invest smarter, and build wealth.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/tools" className="btn-gold rounded-lg">Explore Calculators</Link>
            <Link to="/blog" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-900 transition">Read Guides</Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-green-900 mb-10" style={{ fontFamily: 'Merriweather, serif' }}>
          Financial Tools for Every Need
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map(cat => (
            <Link key={cat.id} to={`/tools?category=${cat.id}`} className="tool-card text-center hover:border-green-700">
              <div className="text-3xl mb-2">{cat.icon}</div>
              <h3 className="font-semibold text-green-900">{cat.name}</h3>
              <p className="text-sm text-gray-500">{tools.filter(t => t.category === cat.id).length} tools</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Tools */}
      <section className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-green-900 mb-10" style={{ fontFamily: 'Merriweather, serif' }}>
            Most Popular Calculators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.slice(0, 8).map(tool => (
              <Link key={tool.slug} to={`/tools/${tool.slug}`} className="tool-card">
                <div className="text-2xl mb-2">{tool.icon}</div>
                <h3 className="font-semibold text-green-900 mb-1">{tool.name}</h3>
                <p className="text-sm text-gray-500">{tool.description}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/tools" className="btn-primary rounded-lg inline-block">View All 50 Calculators →</Link>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-green-900 mb-10" style={{ fontFamily: 'Merriweather, serif' }}>
          Latest Financial Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.slice(0, 3).map(post => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="tool-card">
              <span className="text-xs font-semibold text-yellow-600 uppercase">{post.category}</span>
              <h3 className="font-semibold text-green-900 mt-1 mb-2">{post.title}</h3>
              <p className="text-sm text-gray-500">{post.excerpt}</p>
              <p className="text-xs text-gray-400 mt-3">{post.readTime} min read</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-yellow-500 to-yellow-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Merriweather, serif' }}>
            Start Making Smarter Financial Decisions Today
          </h2>
          <p className="text-yellow-100 mb-8 text-lg">All calculators are 100% free. No signup required.</p>
          <Link to="/tools" className="bg-green-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-800 transition inline-block">
            Get Started →
          </Link>
        </div>
      </section>
    </div>
  );
}
