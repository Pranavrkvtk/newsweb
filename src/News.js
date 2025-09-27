import React from 'react';

const articles = [
  {
    title: "🚀 React 18 Released",
    content:
      "React 18 introduces concurrent rendering, automatic batching, and more. Developers are thrilled about building faster, more responsive apps.",
    date: "September 27, 2025",
  },
  {
    title: "💡 JavaScript Continues to Evolve",
    content:
      "New ECMAScript proposals are making JavaScript more powerful, intuitive, and developer-friendly than ever before.",
    date: "September 26, 2025",
  },
  {
    title: "🌐 Web Development Trends",
    content:
      "From serverless to AI-powered tooling, web development is undergoing massive changes. Stay informed on what's next.",
    date: "September 25, 2025",
  },
];

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f0f2f5',
    fontFamily: 'Segoe UI, Roboto, sans-serif',
    color: '#333',
  },
  header: {
    background: 'linear-gradient(to right, #0f2027, #203a43, #2c5364)',
    color: '#fff',
    padding: '3rem 1rem',
    textAlign: 'center',
  },
  main: {
    maxWidth: '1000px',
    margin: '2rem auto',
    padding: '0 1rem',
  },
  article: {
    background: '#fff',
    borderRadius: '10px',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
  },
  articleHover: {
    transform: 'scale(1.02)',
    boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
  },
  date: {
    color: '#888',
    fontSize: '0.85rem',
    marginTop: '1rem',
    display: 'block',
  },
  footer: {
    textAlign: 'center',
    padding: '1.5rem 0',
    background: '#222',
    color: '#fff',
    marginTop: '3rem',
  },
};

function News() {
  const [hoveredIndex, setHoveredIndex] = React.useState(null);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>📰 Latest Tech News</h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
          Stay updated with what's happening in the dev world
        </p>
      </header>

      <main style={styles.main}>
        {articles.map((article, index) => (
          <article
            key={index}
            style={{
              ...styles.article,
              ...(hoveredIndex === index ? styles.articleHover : {}),
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <h2>{article.title}</h2>
            <p>{article.content}</p>
            <time style={styles.date}>{article.date}</time>
          </article>
        ))}
      </main>

      <footer style={styles.footer}>
        &copy; 2025 News Portal. All rights reserved.
      </footer>
    </div>
  );
}

export default News;
