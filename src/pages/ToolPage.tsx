import { useParams, Link } from 'react-router-dom';
import { getTool } from '../data/tools';
import { ToolLayout } from '../components/Layout';
import { calculatorComponents } from '../components/tools';

export default function ToolPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getTool(slug) : undefined;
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
