import React, { useState } from 'react'
import axios from 'axios'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Toast from '../components/Toast'

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Using FormSubmit.co for direct email forwarding without backend config
      await axios.post('https://formsubmit.co/ajax/j59526627@gmail.com', {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone || "Not provided",
        _subject: formData.subject || "New Shoes Store Inquiry",
        message: formData.message
      }, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
      })
      
      window.dispatchEvent(
          new CustomEvent("show-toast", {
            detail: { message: "Successfully Submitted!", type: "success" },
          })
      );
      
      // Clear form
      setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' })
    } catch (error) {
       window.dispatchEvent(
          new CustomEvent("show-toast", {
            detail: { message: "Failed to send message. Please try again.", type: "error" },
          })
      );
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
    <Header/>
    <Toast />
      <div className="contact-page">

        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>Have a question or feedback? We'd love to hear from you.</p>
        </div>

        <div className="contact-container">

          <div className="contact-form">

            <h2>Send us a message</h2>

            <form onSubmit={handleSubmit}>

              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" required />

              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" required />

              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number (Optional)" />

              <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                required
              ></textarea>

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

            </form>

          </div>

          <div className="contact-info">

            <h2>Contact Information</h2>

            <p><strong>Email:</strong> j59526627@gmail.com</p>

            <p><strong>Phone:</strong> +91 9028822581</p>

            <p><strong>Address:</strong> Jalgaon, India</p>

            <p><strong>Working Hours:</strong> Mon - Sat (9AM - 6PM)</p>

          </div>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default Contact