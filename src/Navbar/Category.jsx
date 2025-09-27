import React from 'react'

function Category() {
  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '2rem', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <h2>Categories</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li>Technology</li>
        <li>Business</li>
        <li>Sports</li>
        <li>Entertainment</li>
      </ul>
      <h2 style={{ marginTop: '2rem' }}>About</h2>
      <p>This section provides information about the different news categories available on our portal.</p>
      <h2 style={{ marginTop: '2rem' }}>Contact</h2>
      <p>For inquiries, please email us at <a href="mailto:contact@newsportal.com">contact@newsportal.com</a>.</p>
    </div>
  )
}

export default Category