import React from 'react'

function Condact() {
  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '2rem', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <h2>Contact Us</h2>
      <p>If you have any questions, suggestions, or feedback, feel free to reach out to us!</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li>Email: <a href="mailto:support@newsportal.com">support@newsportal.com</a></li>
        <li>Phone: +1 (555) 123-4567</li>
        <li>Address: 123 News Street, Media City, Country</li>
      </ul>
      <h2 style={{ marginTop: '2rem' }}>Follow Us</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><a href="#">Twitter</a></li>
        <li><a href="#">Facebook</a></li>
        <li><a href="#">Instagram</a></li>
      </ul>
    </div>
  )
}

export default Condact