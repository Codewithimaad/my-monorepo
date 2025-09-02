export default function Blog() {
  return (
    <main>
      <div className="container">
        <h1 className="headline">Blog</h1>
        <p className="subtext">Insights, tutorials, and product updates.</p>
        
        <div className="blog-grid">
          <div className="blog-card">
            <div className="blog-image">🚀</div>
            <div className="blog-content">
              <h3 className="blog-title">Getting Started with Modern UI</h3>
              <p className="blog-excerpt">
                Learn how to build beautiful interfaces with our component library and design system.
              </p>
            </div>
          </div>
          
          <div className="blog-card">
            <div className="blog-image">⚡</div>
            <div className="blog-content">
              <h3 className="blog-title">Performance Optimization Tips</h3>
              <p className="blog-excerpt">
                Discover techniques to make your applications faster and more responsive.
              </p>
            </div>
          </div>
          
          <div className="blog-card">
            <div className="blog-image">🎨</div>
            <div className="blog-content">
              <h3 className="blog-title">Design System Best Practices</h3>
              <p className="blog-excerpt">
                Create consistent and scalable design systems that your team will love.
              </p>
            </div>
          </div>
          
          <div className="blog-card">
            <div className="blog-image">🔧</div>
            <div className="blog-content">
              <h3 className="blog-title">Developer Workflow Improvements</h3>
              <p className="blog-excerpt">
                Streamline your development process with these productivity hacks.
              </p>
            </div>
          </div>
          
          <div className="blog-card">
            <div className="blog-image">📱</div>
            <div className="blog-content">
              <h3 className="blog-title">Mobile-First Design</h3>
              <p className="blog-excerpt">
                Why mobile-first design is crucial for modern web applications.
              </p>
            </div>
          </div>
          
          <div className="blog-card">
            <div className="blog-image">🌐</div>
            <div className="blog-content">
              <h3 className="blog-title">Accessibility Guidelines</h3>
              <p className="blog-excerpt">
                Make your applications accessible to everyone with these essential guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
