import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header, { Footer } from './components/Layout';
import Homepage from './pages/Homepage';
import ToolsIndex from './pages/ToolsIndex';
import ToolPage from './pages/ToolPage';
import BlogIndex from './pages/BlogIndex';
import BlogPost from './pages/BlogPost';
import { About, Contact } from './pages/Static';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/tools" element={<ToolsIndex />} />
            <Route path="/tools/:slug" element={<ToolPage />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
