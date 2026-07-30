import { Phone, Mail, MapPin } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <h2 className="visually-hidden">Contact information</h2>
        <div className="footer-contact-row">
          <a href="tel:+18603680078" className="footer-contact-item">
            <Phone size={18} aria-hidden="true" />
            <span>(860) 368 - 0078</span>
          </a>
          <a href="mailto:mmonti@montilcsw.com" className="footer-contact-item">
            <Mail size={18} aria-hidden="true" />
            <span>mmonti@montilcsw.com</span>
          </a>
          <div className="footer-contact-item">
            <MapPin size={18} aria-hidden="true" />
            <span>35 Cold Spring Rd, Unit 412, Rocky Hill, CT 06067</span>
          </div>
        </div>
        <p className="footer-copyright">
          © 2026 Maddalena Monti, LCSW LLC. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
