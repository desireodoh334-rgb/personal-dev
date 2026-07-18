import { FaGithub, FaLinkedin, FaWhatsapp, FaArrowUp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <h2>CassieDev</h2>

      <p>
        Thanks for visiting my portfolio.
        Let's build something amazing together.
      </p>

      <div className="footer-icons">

        <a
          href="https://github.com/desireodoh334-rgb"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://wa.me/2348140228656"
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp />
        </a>

      </div>

      <a href="#home" className="back-top">
        <FaArrowUp />
      </a>

      <p className="copyright">
        © {new Date().getFullYear()} CassieDev. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;