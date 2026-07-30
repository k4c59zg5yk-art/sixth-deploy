import { Link } from 'react-router-dom'
import DecorativeDivider from './DecorativeDivider.jsx'
import './PageHero.css'

export default function PageHero({
  eyebrow,
  heading,
  body,
  image,
  imageAlt,
  cta,
  showDivider = false,
  variant = 'default',
}) {
  return (
    <section className={`page-hero page-hero--${variant}`}>
      <div className="container page-hero-grid">
        <div className="page-hero-text">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{heading}</h1>
          {body && <p className="page-hero-body">{body}</p>}
          {showDivider && <DecorativeDivider />}
          {cta && (
            <Link to={cta.to} className="btn btn-primary page-hero-cta">
              {cta.label}
            </Link>
          )}
        </div>
        {image && (
          <div className="page-hero-image">
            <img src={image} alt={imageAlt || ''} />
          </div>
        )}
      </div>
    </section>
  )
}
