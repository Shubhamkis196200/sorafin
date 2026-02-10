export function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-900 mb-6" style={{ fontFamily: 'Merriweather, serif' }}>About Sorafin</h1>
      <div className="prose">
        <p>Sorafin provides <strong>free, accurate financial calculators</strong> and expert guides to help you make smarter money decisions. We believe everyone deserves access to professional-grade financial tools.</p>
        <h2>Our Mission</h2>
        <p>Financial literacy shouldn't be locked behind paywalls. Every calculator on Sorafin uses validated mathematical formulas — the same ones used by banks and financial advisors.</p>
        <h2>What We Offer</h2>
        <ul>
          <li><strong>50 Financial Calculators</strong> covering loans, savings, budgeting, credit, and taxes</li>
          <li><strong>In-Depth Guides</strong> with actionable advice, not fluff</li>
          <li><strong>Interactive Charts</strong> to visualize your financial future</li>
          <li><strong>Zero Data Collection</strong> — your numbers stay in your browser</li>
        </ul>
        <h2>Disclaimer</h2>
        <p>Sorafin provides tools and information for educational purposes only. We are not financial advisors. Always consult a qualified professional before making major financial decisions.</p>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-900 mb-6" style={{ fontFamily: 'Merriweather, serif' }}>Contact Us</h1>
      <div className="prose">
        <p>Have a question, suggestion, or found a bug? We'd love to hear from you.</p>
        <p>Email us at: <a href="mailto:hello@sorafin.com" className="text-green-700 font-semibold">hello@sorafin.com</a></p>
        <p>We typically respond within 24-48 hours.</p>
        <h2>Feature Requests</h2>
        <p>Want to see a specific calculator or guide? Let us know! We're always looking to add tools that help you manage your finances better.</p>
      </div>
    </div>
  );
}
