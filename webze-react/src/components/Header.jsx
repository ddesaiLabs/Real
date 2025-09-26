import { useState, useEffect } from 'react'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    // Handle sticky header
    const handleScroll = () => {
      const header = document.getElementById('sticky-header')
      if (header) {
        if (window.scrollY > 100) {
          header.classList.add('sticky-menu')
        } else {
          header.classList.remove('sticky-menu')
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    })
    setIsMobileMenuOpen(false)
  }

  return (
    <header id="home">
      <div id="sticky-header" className="tg-header__area transparent-header">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="tgmenu__wrap">
                <nav className="tgmenu__nav">
                  <div className="logo">
                    <a href="index.html">
                      <img src="/assets/img/logo/logo.svg" alt="Logo" />
                    </a>
                  </div>
                  <div className="tgmenu__navbar-wrap tgmenu__main-menu d-none d-lg-flex">
                    <ul className="navigation">
                      <li>
                        <a
                          href="#home"
                          className="section-link"
                          onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
                        >
                          Home
                        </a>
                      </li>
                      <li>
                        <a
                          href="#features"
                          className="section-link"
                          onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
                        >
                          features
                        </a>
                      </li>
                      <li>
                        <a
                          href="#token"
                          className="section-link"
                          onClick={(e) => { e.preventDefault(); scrollToSection('token'); }}
                        >
                          token
                        </a>
                      </li>
                      <li>
                        <a
                          href="#work"
                          className="section-link"
                          onClick={(e) => { e.preventDefault(); scrollToSection('work'); }}
                        >
                          how it works
                        </a>
                      </li>
                      <li>
                        <a
                          href="#roadmap"
                          className="section-link"
                          onClick={(e) => { e.preventDefault(); scrollToSection('roadmap'); }}
                        >
                          roadmap
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="tgmenu__action">
                    <ul className="list-wrap">
                      <li className="header-btn">
                        <a href="#!" className="tg-btn">buy now</a>
                      </li>
                    </ul>
                  </div>
                  <div
                    className="mobile-nav-toggler"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  >
                    <i className="tg-flaticon-menu-1"></i>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`tgmobile__menu ${isMobileMenuOpen ? 'mobile-menu-visible' : ''}`}>
        <nav className="tgmobile__menu-box">
          <div
            className="close-btn"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="tg-flaticon-close-1"></i>
          </div>
          <div className="nav-logo">
            <a href="index.html">
              <img src="/assets/img/logo/logo.svg" alt="Logo" />
            </a>
          </div>
          <div className="tgmobile__search">
            <form action="#">
              <input type="text" placeholder="Search here..." />
              <button type="button">
                <i className="fas fa-search"></i>
              </button>
            </form>
          </div>
          <div className="tgmobile__menu-outer">
            <nav className="navigation">
              <ul>
                <li>
                  <a
                    href="#home"
                    onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
                  >
                    features
                  </a>
                </li>
                <li>
                  <a
                    href="#token"
                    onClick={(e) => { e.preventDefault(); scrollToSection('token'); }}
                  >
                    token
                  </a>
                </li>
                <li>
                  <a
                    href="#work"
                    onClick={(e) => { e.preventDefault(); scrollToSection('work'); }}
                  >
                    how it works
                  </a>
                </li>
                <li>
                  <a
                    href="#roadmap"
                    onClick={(e) => { e.preventDefault(); scrollToSection('roadmap'); }}
                  >
                    roadmap
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="social-links">
            <ul className="list-wrap">
              <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
              <li><a href="#"><i className="fab fa-twitter"></i></a></li>
              <li><a href="#"><i className="fab fa-instagram"></i></a></li>
              <li><a href="#"><i className="fab fa-linkedin-in"></i></a></li>
              <li><a href="#"><i className="fab fa-youtube"></i></a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div
        className={`tgmobile__menu-backdrop ${isMobileMenuOpen ? 'mobile-menu-visible' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />
    </header>
  )
}

export default Header