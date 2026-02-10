import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { getTool } from '../data/tools';
import { ToolLayout } from '../components/Layout';
import { calculatorComponents } from '../components/tools';

export default function ToolPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getTool(slug) : undefined;

  useEffect(() => {
    if (tool) {
      document.title = `${tool.name} — Sorafin`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', tool.description);
      // JSON-LD
      let ld = document.getElementById('tool-jsonld');
      if (!ld) { ld = document.createElement('script'); ld.id = 'tool-jsonld'; ld.setAttribute('type', 'application/ld+json'); document.head.appendChild(ld); }
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        'name': tool.name,
        'description': tool.description,
        'url': `https://sorafin.com/tools/${slug}`,
        'applicationCategory': 'FinanceApplication',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' },
        'operatingSystem': 'Any',
        'browserRequirements': 'Requires JavaScript'
      });
    }
    return () => { const el = document.getElementById('tool-jsonld'); el?.remove(); };
  }, [tool, slug]);

  if (!tool || !slug) return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Calculator Not Found</h1>
      <Link to="/tools" className="btn-primary rounded-lg inline-block">Browse All Calculators</Link>
    </div>
  );

  const Calc = calculatorComponents[slug];
  return (
    <ToolLayout title={tool.name} description={tool.description}>
      {Calc ? <Calc /> : <p>Calculator coming soon.</p>}
    </ToolLayout>
  );
}
