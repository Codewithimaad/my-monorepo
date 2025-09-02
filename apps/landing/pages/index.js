import { GlassButton } from '@your-namespace/ui';

export default function Home() {
  return (
    <main>
      <div className="container">
        <h1 className="headline">Welcome to Our Landing Page</h1>
        <p className="subtext">
          Build beautiful experiences fast with our modern UI kit and a clean, handcrafted CSS theme.
        </p>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <GlassButton onClick={() => alert('Clicked!')}>Get Started</GlassButton>
        </div>
        
        {/* Hero section with stats */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '2rem', 
          marginBottom: '4rem',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#22d3ee', marginBottom: '0.5rem' }}>
              10K+
            </div>
            <div style={{ color: '#cbd5e1' }}>Happy Developers</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#a78bfa', marginBottom: '0.5rem' }}>
              50+
            </div>
            <div style={{ color: '#cbd5e1' }}>Components</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#f472b6', marginBottom: '0.5rem' }}>
              99.9%
            </div>
            <div style={{ color: '#cbd5e1' }}>Uptime</div>
          </div>
        </div>
        
        {/* CTA section */}
        <div style={{ 
          background: 'rgba(255, 255, 255, 0.05)', 
          border: '1px solid rgba(255, 255, 255, 0.1)', 
          borderRadius: '1rem', 
          padding: '3rem', 
          textAlign: 'center',
          backdropFilter: 'blur(20px)'
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem', color: '#fff' }}>
            Ready to get started?
          </h2>
          <p style={{ color: '#cbd5e1', marginBottom: '2rem', fontSize: '1.125rem' }}>
            Join thousands of developers building amazing products with our tools.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <GlassButton onClick={() => alert('Sign up clicked!')}>Sign Up Free</GlassButton>
            <GlassButton onClick={() => alert('Demo clicked!')} style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
              Watch Demo
            </GlassButton>
          </div>
        </div>
      </div>
    </main>
  );
}
