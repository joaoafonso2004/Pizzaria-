import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand-col">
          <div className="footer-brand">Neapolitan Space</div>
          <p>Elevated wood-fired pizza, crafted for the artisanal palate.</p>
        </div>

        <div className="footer-col">
          <h4>Visit</h4>
          <p>Via Toledo 142<br />80132 Napoli, Italia</p>
        </div>

        <div className="footer-col">
          <h4>Hours</h4>
          <p>Tue – Sun<br />12:00 – 23:00</p>
        </div>

        <div className="footer-col">
          <h4>Follow</h4>
          <div className="footer-links">
            <a href="#instagram">Instagram</a>
            <a href="#press">Press</a>
            <a href="#careers">Careers</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2024 Neapolitan Space</span>
        <div className="footer-legal">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>
    </footer>
  )
}
