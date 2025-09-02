export default function Pricing() {
  return (
    <main>
      <div className="container">
        <h1 className="headline">Pricing</h1>
        <p className="subtext">Simple, transparent pricing that scales with you.</p>
        
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem', color: '#fff' }}>
              Starter
            </h3>
            <div style={{ fontSize: '3rem', fontWeight: '800', color: '#22d3ee', marginBottom: '1rem' }}>
              $9
            </div>
            <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>Perfect for small projects</p>
            <ul style={{ color: '#cbd5e1', marginBottom: '2rem', listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>✓ Up to 5 projects</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Basic support</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Core features</li>
            </ul>
            <button className="glass-button" style={{ width: '100%' }}>Get Started</button>
          </div>
          
          <div className="pricing-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem', color: '#fff' }}>
              Pro
            </h3>
            <div style={{ fontSize: '3rem', fontWeight: '800', color: '#a78bfa', marginBottom: '1rem' }}>
              $29
            </div>
            <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>For growing teams</p>
            <ul style={{ color: '#cbd5e1', marginBottom: '2rem', listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>✓ Unlimited projects</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Priority support</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Advanced features</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Team collaboration</li>
            </ul>
            <button className="glass-button" style={{ width: '100%' }}>Get Started</button>
          </div>
          
          <div className="pricing-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem', color: '#fff' }}>
              Enterprise
            </h3>
            <div style={{ fontSize: '3rem', fontWeight: '800', color: '#f472b6', marginBottom: '1rem' }}>
              $99
            </div>
            <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>For large organizations</p>
            <ul style={{ color: '#cbd5e1', marginBottom: '2rem', listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>✓ Everything in Pro</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Custom integrations</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Dedicated support</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ SLA guarantees</li>
            </ul>
            <button className="glass-button" style={{ width: '100%' }}>Contact Sales</button>
          </div>
        </div>
      </div>
    </main>
  );
}
