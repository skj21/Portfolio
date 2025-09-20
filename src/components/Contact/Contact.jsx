import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_em44ltc",   // ✅ Your EmailJS Service ID
        "template_salfled",   // ✅ Your EmailJS Template ID
        form.current,
        "SrD6qjrujJJd-pgas"    // ✅ Your EmailJS Public Key
      )
      .then(
        (result) => {
          alert("Message sent successfully ✅");
          form.current.reset(); // clear form after submit
        },
        (error) => {
          alert("Failed to send ❌ " + error.text);
        }
      );
  };
  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">CONTACT</h2>
      <p className="contact-subtitle">
        I'd love to hear from you—reach out for any questions!
      </p>

      <div className="contact-card">
        <h3 className="contact-card-title">Connect With Me 🚀</h3>
        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <input type="email" name="user_email" placeholder="Your Email" required />
          <input type="text" name="user_name" placeholder="Your Name" required />
          <input type="text" name="subject" placeholder="Subject" />
          <textarea name="message" placeholder="Message" rows="4"></textarea>
          <button type="submit" className="send-btn">Send</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
