import { useParams, Link } from 'react-router-dom';
import { posts } from '../data/posts';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find(p => p.slug === slug);
  if (!post) return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Post Not Found</h1>
      <Link to="/blog" className="btn-primary rounded-lg inline-block">Browse Articles</Link>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-green-700">Home</Link> → <Link to="/blog" className="hover:text-green-700">Blog</Link> → <span className="text-green-800">{post.title}</span>
      </nav>
      <span className="text-xs font-semibold text-yellow-600 uppercase">{post.category}</span>
      <h1 className="text-4xl font-bold text-green-900 mt-2 mb-4" style={{ fontFamily: 'Merriweather, serif' }}>{post.title}</h1>
      <div className="flex gap-4 text-sm text-gray-500 mb-8">
        <span>{post.date}</span>
        <span>{post.readTime} min read</span>
      </div>
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
      <div className="mt-12 p-6 bg-green-50 rounded-xl">
        <h3 className="font-bold text-green-900 mb-2">Related Calculators</h3>
        <div className="flex flex-wrap gap-2">
          {post.relatedTools.map(t => (
            <Link key={t} to={`/tools/${t}`} className="bg-white border border-green-200 px-3 py-1 rounded-full text-sm text-green-800 hover:bg-green-100 transition">{t}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}
