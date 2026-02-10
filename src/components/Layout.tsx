import { Link } from 'react-router-dom';
import { tools, categories } from '../data/tools';

export default function Header() {
  return (
    <header className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold" style={{ fontFamily: 'Merriweather, serif' }}>
          <span className="text-yellow-400">$</span> Sorafin
        </Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link to="/tools" className="hover:text-yellow-400 transition">Calculators</Link>
          <Link to="/blog" className="hover:text-yellow-400 transition">Blog</Link>
          <Link to="/about" className="hover:text-yellow-400 transition">About</Link>
          <Link to="/contact" className="hover:text-yellow-400 transition">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-green-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Merriweather, serif' }}>
            <span className="text-yellow-400">$</span> Sorafin
          </h3>
          <p className="text-green-200 text-sm">Free financial calculators and guides to help you make smarter money decisions.</p>
        </div>
        {categories.slice(0, 3).map(cat => (
          <div key={cat.id}>
            <h4 className="font-semibold mb-2">{cat.icon} {cat.name}</h4>
            <ul className="text-sm text-green-200 space-y-1">
              {tools.filter(t => t.category === cat.id).slice(0, 4).map(t => (
                <li key={t.slug}><Link to={`/tools/${t.slug}`} className="hover:text-yellow-400 transition">{t.name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-green-800 text-center py-4 text-sm text-green-300">
        © 2026 Sorafin. All rights reserved. For informational purposes only.
      </div>
    </footer>
  );
}

export function ToolLayout({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-green-700">Home</Link> → <Link to="/tools" className="hover:text-green-700">Calculators</Link> → <span className="text-green-800">{title}</span>
      </nav>
      <h1 className="text-3xl font-bold text-green-900 mb-2" style={{ fontFamily: 'Merriweather, serif' }}>{title}</h1>
      <p className="text-gray-600 mb-8">{description}</p>
      {children}
    </div>
  );
}
