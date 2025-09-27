import React from 'react';


function News() {
  return (
    <div style={{ minHeight: '100vh', background: '#f9f9f9', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ background: '#222', color: '#fff', padding: '2rem 0', textAlign: 'center' }}>
        <h1>Latest News</h1>
        <p>Stay updated with the most recent headlines</p>
      </header>
      <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '1rem' }}>
        <article style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '2rem', padding: '1.5rem' }}>
          <h2>React 18 Released</h2>
          <p>React 18 introduces concurrent rendering features, automatic batching, and more. Developers are excited about the new possibilities for building fast and responsive apps.</p>
          <span style={{ color: '#888', fontSize: '0.9rem' }}>September 27, 2025</span>
        </article>
        <article style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '2rem', padding: '1.5rem' }}>
          <h2>JavaScript Continues to Evolve</h2>
          <p>New ECMAScript proposals are shaping the future of JavaScript, making it more powerful and developer-friendly than ever before.</p>
          <span style={{ color: '#888', fontSize: '0.9rem' }}>September 26, 2025</span>
        </article>
        <article style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', padding: '1.5rem' }}>
          <h2>Web Development Trends</h2>
          <p>From serverless architectures to AI-powered tools, web development is rapidly changing. Stay tuned for more updates and insights.</p>
          <span style={{ color: '#888', fontSize: '0.9rem' }}>September 25, 2025</span>
        </article>
      </main>
      <footer style={{ textAlign: 'center', padding: '1rem 0', background: '#222', color: '#fff' }}>
        &copy; 2025 News Portal
      </footer>
    </div>
  );
}

export default News;
