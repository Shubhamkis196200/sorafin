import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

export default function BlogIndex() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-900 mb-2" style={{ fontFamily: 'Merriweather, serif' }}>Financial Guides & Articles</h1>
      <p className="text-gray-600 mb-8">Expert advice to help you build wealth and financial security</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map(post => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="tool-card">
            <span className="text-xs font-semibold text-yellow-600 uppercase">{post.category}</span>
            <h2 className="font-semibold text-green-900 mt-1 mb-2 text-lg">{post.title}</h2>
            <p className="text-sm text-gray-500 mb-3">{post.excerpt}</p>
            <div className="flex justify-between text-xs text-gray-400">
              <span>{post.date}</span>
              <span>{post.readTime} min read</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
