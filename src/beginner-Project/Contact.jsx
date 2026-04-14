import React from 'react'

const Contact = () => {
  return (
    <div className="contact">
        <h1>Contact Us</h1>
        <p>we'd love to hear from you!</p>
<form className="contact-form">
    <input type="text" placeholder="Name" required />
    <input type="email" placeholder="mail" required />
    <textarea placeholder="your message" rows="5" required></textarea>
    <button type="submit">Send Message</button>
</form>
    </div>
  )
}

export default Contact