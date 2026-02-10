import { Link, useSearchParams } from 'react-router-dom';
import { tools, categories } from '../data/tools';

export default function ToolsIndex() {
  const [params] = useSearchParams();
  const cat = params.get('category');
  const filtered = cat ? tools.filter(t => t.category === cat) : tools;
  const catInfo = categories.find(c => c.id === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-900 mb-2" style={{ fontFamily: 'Merriweather, serif' }}>
        {catInfo ? `${catInfo.icon} ${catInfo.name}` : 'All Financial Calculators'}
      </h1>
      <p className="text-gray-600 mb-6">{filtered.length} free tools to help you manage your money</p>

      <div className="flex flex-wrap gap-2 mb-8">
        <Link to="/tools" className={`px-4 py-2 rounded-full text-sm font-medium transition ${!cat ? 'bg-green-800 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>All</Link>
        {categories.map(c => (
          <Link key={c.id} to={`/tools?category=${c.id}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${cat === c.id ? 'bg-green-800 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            {c.icon} {c.name}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(tool => (
          <Link key={tool.slug} to={`/tools/${tool.slug}`} className="tool-card">
            <div className="text-2xl mb-2">{tool.icon}</div>
            <h3 className="font-semibold text-green-900 mb-1">{tool.name}</h3>
            <p className="text-sm text-gray-500">{tool.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
