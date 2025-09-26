import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const styles = {
    header: {
      backgroundColor: 'white',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    },
    mainHeader: {
      backgroundColor: 'white',
      padding: '16px 0'
    },
    headerContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    logoContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start'
    },
    logo: {
      fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
      fontWeight: 'bold',
      color: '#dc3545',
      textDecoration: 'none',
      cursor: 'pointer',
      border: '2px solid #dc3545',
      padding: '8px 16px',
      borderRadius: '8px'
    },
    logoSubtext: {
      fontSize: 'clamp(10px, 2vw, 12px)',
      color: '#666',
      marginTop: '4px',
      textAlign: 'left'
    },
    // Navigation desktop
    nav: {
      display: 'flex',
      gap: '0px',
      alignItems: 'center',
      backgroundColor: '#f8f9fa',
      padding: '8px 16px',
      borderRadius: '8px'
    },
    navLink: {
      color: '#333',
      textDecoration: 'none',
      padding: '12px 16px',
      fontSize: '16px',
      fontWeight: '500',
      transition: 'all 0.3s ease',
      borderRadius: '6px',
      position: 'relative',
      whiteSpace: 'nowrap'
    },
    separator: {
      color: '#ddd',
      margin: '0 4px'
    },
    // Menu mobile
    mobileMenuButton: {
      display: 'none',
      backgroundColor: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '8px'
    },
    mobileMenu: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      zIndex: 999
    },
    mobileNavLink: {
      display: 'block',
      padding: '16px 20px',
      color: '#333',
      textDecoration: 'none',
      borderBottom: '1px solid #eee',
      fontSize: '16px',
      fontWeight: '500',
      backgroundColor: 'transparent',
      border: 'none',
      textAlign: 'left',
      width: '100%',
      cursor: 'pointer'
    },
    searchSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    searchBox: {
      padding: '8px 12px',
      border: '2px solid #e9ecef',
      borderRadius: '6px',
      fontSize: '14px',
      width: 'clamp(150px, 20vw, 200px)',
      transition: 'border-color 0.3s ease'
    },
    searchButton: {
      backgroundColor: '#dc3545',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'background-color 0.3s ease',
      whiteSpace: 'nowrap'
    }
  };

  // Media queries via CSS-in-JS
  const mobileStyles = `
    @media (max-width: 768px) {
      .desktop-nav { display: none !important; }
      .mobile-menu-button { display: block !important; }
      .search-section { display: none !important; }
    }
    @media (max-width: 480px) {
      .header-container { padding: 0 12px !important; }
      .logo { padding: 6px 12px !important; }
    }
  `;

  const handleNavLinkHover = (e) => {
    e.target.style.backgroundColor = '#fef2f2';
    e.target.style.color = '#dc3545';
  };

  const handleNavLinkLeave = (e) => {
    e.target.style.backgroundColor = 'transparent';
    e.target.style.color = '#333';
  };

  const handleSearchFocus = (e) => {
    e.target.style.borderColor = '#dc3545';
  };

  const handleSearchBlur = (e) => {
    e.target.style.borderColor = '#e9ecef';
  };

  const navigateTo = (path) => {
    window.location.href = path;
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <style>{mobileStyles}</style>
      <header style={styles.header}>
        <div style={styles.mainHeader}>
          <div style={styles.headerContainer} className="header-container">
            <div style={styles.logoSection}>
              <div style={styles.logoContainer}>
                <div 
                  style={styles.logo}
                  className="logo"
                  onClick={() => navigateTo('/')}
                >
                  GENERAL IT
                </div>
                <div style={styles.logoSubtext}>
                  Informatique & Télécommunications
                </div>
              </div>
            </div>

            {/* Navigation desktop */}
            <nav style={styles.nav} className="desktop-nav">
              <div 
                style={styles.navLink}
                onMouseOver={handleNavLinkHover}
                onMouseOut={handleNavLinkLeave}
                onClick={() => navigateTo('/')}
              >
                Accueil
              </div>
              <span style={styles.separator}>|</span>
              
              <div 
                style={styles.navLink}
                onMouseOver={handleNavLinkHover}
                onMouseOut={handleNavLinkLeave}
                onClick={() => navigateTo('/products')}
              >
                Produits
              </div>
              <span style={styles.separator}>|</span>
              
              <div 
                style={styles.navLink}
                onMouseOver={handleNavLinkHover}
                onMouseOut={handleNavLinkLeave}
                onClick={() => navigateTo('/services')}
              >
                Services
              </div>
              <span style={styles.separator}>|</span>
              
              <div 
                style={styles.navLink}
                onMouseOver={handleNavLinkHover}
                onMouseOut={handleNavLinkLeave}
                onClick={() => navigateTo('/about')}
              >
                À propos
              </div>
              <span style={styles.separator}>|</span>
              
              <div 
                style={styles.navLink}
                onMouseOver={handleNavLinkHover}
                onMouseOut={handleNavLinkLeave}
                onClick={() => navigateTo('/contact')}
              >
                Contact
              </div>
            </nav>

            {/* Bouton menu mobile */}
            <button 
              style={styles.mobileMenuButton}
              className="mobile-menu-button"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Section recherche desktop */}
            <div style={styles.searchSection} className="search-section">
              <input 
                type="text" 
                placeholder="Rechercher..."
                style={styles.searchBox}
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
              />
              <button 
                style={styles.searchButton}
                onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
                onClick={() => alert('Fonction de recherche')}
              >
                Rechercher
              </button>
            </div>
          </div>

          {/* Menu mobile */}
          {isMobileMenuOpen && (
            <div style={styles.mobileMenu}>
              <button 
                style={styles.mobileNavLink}
                onClick={() => navigateTo('/')}
              >
                Accueil
              </button>
              <button 
                style={styles.mobileNavLink}
                onClick={() => navigateTo('/products')}
              >
                Produits
              </button>
              <button 
                style={styles.mobileNavLink}
                onClick={() => navigateTo('/services')}
              >
                Services
              </button>
              <button 
                style={styles.mobileNavLink}
                onClick={() => navigateTo('/about')}
              >
                À propos
              </button>
              <button 
                style={styles.mobileNavLink}
                onClick={() => navigateTo('/contact')}
              >
                Contact
              </button>
              {/* Recherche dans le menu mobile */}
              <div style={{ padding: '16px 20px', borderTop: '1px solid #eee' }}>
                <input 
                  type="text" 
                  placeholder="Rechercher un produit..."
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e9ecef',
                    borderRadius: '6px',
                    fontSize: '16px'
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;