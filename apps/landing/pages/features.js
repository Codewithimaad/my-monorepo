export default function Features() {
  return (
    <main>
      <div className="container">
        <h1 className="headline">Features</h1>
        <p className="subtext">Everything you need to build fast and look great.</p>
        
        <div className="features-grid">
          <div className="feature-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: '#fff' }}>
              Lightning Fast
            </h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
              Built with performance in mind. Our components are optimized for speed and efficiency.
            </p>
          </div>
          
          <div className="feature-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: '#fff' }}>
              Beautiful Design
            </h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
              Modern, clean aesthetics that adapt to your brand. Every pixel is crafted with care.
            </p>
          </div>
          
          <div className="feature-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: '#fff' }}>
              Developer Friendly
            </h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
              Clean APIs, comprehensive documentation, and intuitive patterns that developers love.
            </p>
          </div>
          
          <div className="feature-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: '#fff' }}>
              Responsive
            </h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
              Works perfectly on all devices. Mobile-first approach ensures great UX everywhere.
            </p>
          </div>
          
          <div className="feature-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: '#fff' }}>
              Customizable
            </h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
              Easy to customize and extend. Build exactly what you need without compromises.
            </p>
          </div>
          
          <div className="feature-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: '#fff' }}>
              Accessible
            </h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
              Built with accessibility in mind. WCAG compliant and screen reader friendly.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
