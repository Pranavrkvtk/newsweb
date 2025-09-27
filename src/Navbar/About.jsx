import React from 'react'

function About() {
  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '2rem', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <h2>About Us</h2>
      <p>Welcome to our news portal! We are dedicated to providing the latest updates and stories across various categories including technology, business, sports, and entertainment.</p>
      <h2 style={{ marginTop: '2rem' }}>Our Mission</h2>
      <p>Our mission is to deliver accurate, timely, and engaging news to our readers, helping you stay informed about the world around you.</p>
      <h2 style={{ marginTop: '2rem' }}>Contact</h2>
      <p>For feedback or inquiries, please email us at <a href="mailto:info@newsportal.com">info@newsportal.com</a>.</p>
    </div>
  )
}

export default About