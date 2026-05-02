import React from 'react';
import Footer from './Footer';
import './Contact.css';

function Contact() {
  return (
    <div>
      <div className="contact-container">
        <h1 className="contact-title">Contact Us</h1>
        
        <div className="contact-content">
          <div className="contact-left">
            <div className="contact-location">
              <h3 className="contact-location-title">Ameerpet</h3>
              <p className="contact-address">
                Behind Rahmath Complex, Near Ameerpet 'X' Road, Hyderabad.
              </p>
              <p className="contact-phone">
                +91 9121222301, +91 9121222302
              </p>
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.3697!2d78.4456!3d17.4375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI2JzE1LjAiTiA3OMKwMjYnNDQuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Ameerpet Location"
                ></iframe>
              </div>
            </div>

            <div className="contact-location">
              <h3 className="contact-location-title">Madhura Nagar</h3>
              <p className="contact-address">
                D-112, Opp. Community Hall, Madhura Nagar 'X' Roads, Hyderabad.
              </p>
              <p className="contact-phone">
                +91 9121222303, +91 9121222304
              </p>
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5!2d78.4567!3d17.4289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI1JzQ0LjAiTiA3OMKwMjcnMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Madhura Nagar Location"
                ></iframe>
              </div>
            </div>

            <div className="contact-location">
              <h3 className="contact-location-title">Mothi Nagar</h3>
              <p className="contact-address">
                #4&5, Shanta Estates, Near Mothinagar 'X' Roads, Hyderabad.
              </p>
              <p className="contact-phone">
                +91 9121222305, +91 9121222306
              </p>
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.7!2d78.4234!3d17.4156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI0JzU2LjAiTiA3OMKwMjUnMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Mothi Nagar Location"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="contact-right">
            <div className="contact-form-container">
              <h2 className="contact-form-title">Get In Touch</h2>
              <form className="contact-form">
                <div className="contact-form-group">
                  <label className="contact-label">Name</label>
                  <input type="text" className="contact-input" placeholder="Enter your name" />
                </div>

                <div className="contact-form-group">
                  <label className="contact-label">Email</label>
                  <input type="email" className="contact-input" placeholder="Enter your email" />
                </div>

                <div className="contact-form-group">
                  <label className="contact-label">Phone</label>
                  <input type="tel" className="contact-input" placeholder="Enter your phone number" />
                </div>

                <div className="contact-form-group">
                  <label className="contact-label">Message</label>
                  <textarea className="contact-textarea" rows="5" placeholder="Enter your message"></textarea>
                </div>

                <button type="submit" className="contact-submit-btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contact;
