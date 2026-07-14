function Contact() {
  return (
    <section className="contact">

      <h2>Contact Us</h2>

      <p>
        Interested in a property? Contact us through WhatsApp.
      </p>

      <div className="contact-info">
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Email:</strong> info@dreamhomes.com</p>
        <p><strong>Location:</strong> Hyderabad, Telangana</p>
      </div>

      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
      >
        <button>Book Appointment on WhatsApp</button>
      </a>

    </section>
  );
}

export default Contact;