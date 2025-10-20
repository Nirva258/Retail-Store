import React from 'react';

// Footer component for the website
function Footer() {
  return (
    <footer className="footer-main" style={{
      backgroundColor: '#111827',
      color: 'white',
      padding: '3rem 1rem',
      marginTop: 'auto'
    }}>
      <div className="footer-container" style={{maxWidth: '80rem', margin: '0 auto'}}>
        <div className="footer-content" style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '2rem'
        }}>
          {/* Company info section */}
          <div className="company-info" style={{flex: '2'}}>
                   <h3 className="company-title" style={{
                     fontSize: '1.5rem',
                     fontWeight: '700',
                     color: '#fbbf24',
                     marginBottom: '1rem',
                     fontFamily: 'Georgia, serif',
                     letterSpacing: '0.1em',
                     textTransform: 'uppercase'
                   }}>
                     IRVA
                   </h3>
            <p className="company-desc" style={{
              color: '#d1d5db',
              marginBottom: '1.5rem',
              maxWidth: '28rem'
            }}>
              Your premier destination for the latest fashion trends and exclusive drops. 
              Discover curated collections that define your unique style.
            </p>
            <div className="social-links" style={{display: 'flex', gap: '1rem'}}>
              {/* Social media icons */}
              <a href="#" className="social-link" style={{
                color: '#9ca3af',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}>
                <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24" style={{width: '1.5rem', height: '1.5rem'}}>
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="social-link" style={{
                color: '#9ca3af',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}>
                <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24" style={{width: '1.5rem', height: '1.5rem'}}>
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </a>
              <a href="#" className="social-link" style={{
                color: '#9ca3af',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}>
                <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24" style={{width: '1.5rem', height: '1.5rem'}}>
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </a>
              <a href="#" className="social-link" style={{
                color: '#9ca3af',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}>
                <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24" style={{width: '1.5rem', height: '1.5rem'}}>
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div className="nav-links" style={{flex: '1'}}>
            <h4 className="section-title" style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              color: '#fbbf24',
              marginBottom: '1rem'
            }}>
              Quick Links
            </h4>
            <ul className="link-list" style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
              <li><a href="/" className="footer-link" style={{color: '#d1d5db', textDecoration: 'none', transition: 'color 0.2s'}}>Home</a></li>
              <li><a href="/products" className="footer-link" style={{color: '#d1d5db', textDecoration: 'none', transition: 'color 0.2s'}}>Shop</a></li>
              <li><a href="/about" className="footer-link" style={{color: '#d1d5db', textDecoration: 'none', transition: 'color 0.2s'}}>About</a></li>
              <li><a href="/contact" className="footer-link" style={{color: '#d1d5db', textDecoration: 'none', transition: 'color 0.2s'}}>Contact</a></li>
            </ul>
          </div>

          {/* Support links */}
          <div className="support-links" style={{flex: '1'}}>
            <h4 className="section-title" style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              color: '#fbbf24',
              marginBottom: '1rem'
            }}>
              Customer Service
            </h4>
            <ul className="link-list" style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
              <li><a href="/help" className="footer-link" style={{color: '#d1d5db', textDecoration: 'none', transition: 'color 0.2s'}}>Help Center</a></li>
              <li><a href="/shipping" className="footer-link" style={{color: '#d1d5db', textDecoration: 'none', transition: 'color 0.2s'}}>Shipping Info</a></li>
              <li><a href="/returns" className="footer-link" style={{color: '#d1d5db', textDecoration: 'none', transition: 'color 0.2s'}}>Returns</a></li>
              <li><a href="/size-guide" className="footer-link" style={{color: '#d1d5db', textDecoration: 'none', transition: 'color 0.2s'}}>Size Guide</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright section */}
        <div className="footer-bottom" style={{
          borderTop: '1px solid #374151',
          marginTop: '2rem',
          paddingTop: '2rem'
        }}>
          <div className="bottom-content" style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <p className="copyright-text" style={{
              color: '#9ca3af',
              fontSize: '0.875rem',
              margin: 0
            }}>
              © 2025 YourBrand. All rights reserved. | Follow us on social for latest drops.
            </p>
            <div className="policy-links" style={{display: 'flex', gap: '1.5rem'}}>
              <a href="/privacy" className="policy-link" style={{
                color: '#9ca3af',
                fontSize: '0.875rem',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}>
                Privacy Policy
              </a>
              <a href="/terms" className="policy-link" style={{
                color: '#9ca3af',
                fontSize: '0.875rem',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}>
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;