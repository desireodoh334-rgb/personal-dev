import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub } from "react-icons/fa";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
function Contact() {
  const form = useRef();

  const handleSubmit = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_n9nlqtb",
      "template_8q5g2xb",
      form.current,
      "hmvCLNWaWH_tPwINw"
    )
    .then(() => {
      alert("Message sent successfully!");
      e.target.reset();
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to send message.");
    });
};
  return (
    <section className="contact" id="contact">

      <h4 className="section-title">Get In Touch</h4>
      <h2 className="contact-heading">Let's Work Together</h2>

      <div className="contact-container">

        <div className="contact-info">

          <div className="contact-card">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <a href="mailto:cassandravickyflex@gmail.com">
  cassandravickyflex@gmail.com
</a>
            </div>
          </div>

          <div className="contact-card">
            <FaPhoneAlt />
            <div>
              <h3>Phone</h3>
              <a
  href="https://wa.me/2348140228656"
  target="_blank"
  rel="noopener noreferrer"
>
  08140228656
</a>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt />
            <div>
              <h3>Location</h3>
              <p>Lagos, Nigeria</p>
            </div>
          </div>

          <div className="contact-card">
            <FaGithub />
            <div>
              <h3>GitHub</h3>
              <a
  href="https://github.com/desireodoh334-rgb"
  target="_blank"
  rel="noopener noreferrer"
>
  github.com/desireodoh334-rgb
</a>
            </div>
          </div>

        </div>

        <form
  ref={form}
  className="contact-form"
  onSubmit={handleSubmit}
>

          <input
  type="text"
  name="name"
  placeholder="Your Name"
  required
/>

          <input
  type="email"
  name="email"
  placeholder="Your Email"
  required
/>
          <textarea
  name="message"
  rows="6"
  placeholder="Your Message"
  required
></textarea>

          <button className="hero-btn">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;