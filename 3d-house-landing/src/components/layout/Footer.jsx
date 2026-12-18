import './Footer.css'
import { Link } from 'react-router-dom'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">

      <div className="footer__inner">

        {/* =========================================
            TOP
            ========================================= */}

        <div className="footer__top">

          {/* BRAND */}

          <div className="footer__brand">

            <Link
              href="/"
              className="footer__logo"
              aria-label="Premium Lining Solutions home"
            >
              <img
                src="/images/logos/pls-logo.svg"
                alt="Premium Lining Solutions"
                className="footer__logo-image"
              />
            </Link>

            <p className="footer__tagline">
              Complete lining solutions.
              <br />
              From frame to finish.
            </p>

            {/* INSTAGRAM */}

            <a
              href="https://www.instagram.com/premium_lining_solutions/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__instagram"
              aria-label="Follow Premium Lining Solutions on Instagram (opens in a new tab)"
            >
              <img
              
                src="/images/logos/insta-logo.svg"
                alt=""
                className="footer__instagram-icon"
                width="28"
                height="28"
                loading="lazy"
                decoding="async"
              />
              <span>Follow us on Instagram</span>
            </a>

          </div>


          {/* NAVIGATION */}

          <div className="footer__column">

            <span className="footer__label">
              NAVIGATION
            </span>

            <nav
              className="footer__nav"
              aria-label="Footer navigation"
            >
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                >
                  {item.label}

                  <span aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </nav>

          </div>


          {/* CONTACT */}

          <div className="footer__column">

            <span className="footer__label">
              CONTACT
            </span>

            <div className="footer__contact">

              <a href="tel:+61453550445">
                0413 550 445
              </a>

              <a href="mailto:orders@premiumliningsolutions.com.au">
                orders@premiumliningsolutions.com.au
              </a>

              <p>
                Melbourne, Victoria
                <br />
                Australia
              </p>

            </div>

          </div>


          {/* PROJECT CTA */}

          <div className="footer__column footer__project">

            <span className="footer__label">
              HAVE A PROJECT?
            </span>

            <p>
              Talk to our team about your
              next lining package.
            </p>

            <Link
              to="/contact#enquiry"
              className="footer__project-link"
            >
              START A PROJECT
              <span aria-hidden="true">
                →
              </span>
            </Link>

          </div>

        </div>


        {/* =========================================
            DIVIDER
            ========================================= */}

        <div
          className="footer__divider"
          aria-hidden="true"
        />


        {/* =========================================
            BOTTOM
            ========================================= */}

        <div className="footer__bottom">

          <p>
            © {currentYear} Premium Lining Solutions.
            All rights reserved.
          </p>


          <div className="footer__bottom-center">
            <span>
              MELBOURNE
            </span>

            <span className="footer__dot">
              •
            </span>

            <span>
              VICTORIA
            </span>
          </div>


          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }}
          >
            BACK TO TOP ↑
          </a>

        </div>

      </div>

    </footer>
  )
}

export default Footer