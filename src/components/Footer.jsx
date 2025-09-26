import React from "react";
import { MapPin, Mail, Clock, Facebook, MessageCircle, Phone, RefreshCw, Unlock, Zap, HardDrive, Sparkles, Network } from "lucide-react";

const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: '#2d3748',
      color: 'white',
      padding: 'clamp(12px, 2vw, 16px) 0',
      marginTop: 'auto'
    },
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '0 16px'
    },
    footerContent: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: 'clamp(12px, 2vw, 16px)',
      marginBottom: 'clamp(8px, 1.5vw, 12px)'
    },
    leftSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      textAlign: 'center'
    },
    logo: {
      fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
      fontWeight: 'bold',
      color: 'white',
      border: '2px solid white',
      padding: 'clamp(6px, 2vw, 8px) clamp(12px, 3vw, 16px)',
      borderRadius: '8px',
      display: 'inline-block',
      alignSelf: 'center'
    },
    infoSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    },
    infoItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      justifyContent: 'center'
    },
    infoIcon: {
      marginTop: '2px',
      minWidth: '16px',
      minHeight: '16px',
      flexShrink: 0
    },
    infoText: {
      color: '#cbd5e0',
      fontSize: 'clamp(12px, 2.5vw, 14px)',
      lineHeight: '1.5',
      textAlign: 'left'
    },
    rightSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    sectionTitle: {
      fontSize: 'clamp(1rem, 3vw, 1.125rem)',
      fontWeight: 'bold',
      marginBottom: '16px',
      color: 'white',
      textAlign: 'center'
    },
    servicesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
      gap: '12px'
    },
    serviceItem: {
      backgroundColor: '#4a5568',
      padding: 'clamp(6px, 2vw, 8px) clamp(8px, 2vw, 12px)',
      borderRadius: '6px',
      fontSize: 'clamp(10px, 2vw, 12px)',
      textAlign: 'center',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
      minHeight: 'clamp(32px, 6vw, 36px)',
      position: 'relative'
    },
    serviceIcon: {
      opacity: 0,
      transition: 'opacity 0.3s ease',
      position: 'absolute'
    },
    serviceText: {
      opacity: 1,
      transition: 'opacity 0.3s ease'
    },
    bottomSection: {
      borderTop: '1px solid #4a5568',
      paddingTop: '20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px'
    },
    copyright: {
      color: '#cbd5e0',
      fontSize: 'clamp(11px, 2vw, 14px)',
      textAlign: 'center',
      flex: '1'
    },
    socialLinks: {
      display: 'flex',
      gap: 'clamp(12px, 3vw, 16px)',
      justifyContent: 'center'
    },
    socialIcon: {
      width: 'clamp(28px, 6vw, 32px)',
      height: 'clamp(28px, 6vw, 32px)',
      backgroundColor: '#dc3545',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
      position: 'relative'
    },
    tooltip: {
      position: 'absolute',
      bottom: '40px',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: '#333',
      color: 'white',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      whiteSpace: 'nowrap',
      opacity: 0,
      visibility: 'hidden',
      transition: 'opacity 0.3s ease, visibility 0.3s ease'
    }
  };

  // Media queries CSS
  const mobileStyles = `
    @media (min-width: 768px) {
      .footer-content { 
        grid-template-columns: 1fr 1fr !important; 
      }
      .left-section { 
        text-align: left !important; 
      }
      .logo { 
        align-self: flex-start !important; 
      }
      .info-item { 
        justify-content: flex-start !important; 
      }
      .section-title { 
        text-align: left !important; 
      }
      .services-grid {
        grid-template-columns: repeat(2, 1fr) !important;
      }
    }
    @media (max-width: 480px) {
      .bottom-section {
        flex-direction: column !important;
        text-align: center !important;
      }
      .services-grid {
        grid-template-columns: repeat(2, 1fr) !important;
      }
      .info-item {
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
      }
      .info-text {
        text-align: center !important;
      }
    }
  `;

  const specialServices = [
    { name: "Mise à jour", icon: RefreshCw },
    { name: "Déblocage", icon: Unlock },
    { name: "Flashage", icon: Zap },
    { name: "Formatage", icon: HardDrive },
    { name: "Nettoyage", icon: Sparkles },
    { name: "Réseaux", icon: Network }
  ];

  const handleServiceHover = (e) => {
    e.currentTarget.style.backgroundColor = '#28a745';
    const icon = e.currentTarget.querySelector('.service-icon');
    const text = e.currentTarget.querySelector('.service-text');
    if (icon && text) {
      icon.style.opacity = '1';
      text.style.opacity = '0';
    }
  };

  const handleServiceLeave = (e) => {
    e.currentTarget.style.backgroundColor = '#4a5568';
    const icon = e.currentTarget.querySelector('.service-icon');
    const text = e.currentTarget.querySelector('.service-text');
    if (icon && text) {
      icon.style.opacity = '0';
      text.style.opacity = '1';
    }
  };

  return (
    <>
      <style>{mobileStyles}</style>
      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={styles.footerContent} className="footer-content">
            {/* Section gauche - Informations générales */}
            <div style={styles.leftSection} className="left-section">
              <div style={styles.logo} className="logo">GENERAL IT</div>
              
              <div style={styles.infoSection}>
                <div style={styles.infoItem} className="info-item">
                  <MapPin size={16} color="#cbd5e0" style={styles.infoIcon} />
                  <div style={styles.infoText} className="info-text">
                    Avenue 1er Juin 1955<br />
                    Monastir, Tunisia
                  </div>
                </div>
                
                <div style={styles.infoItem} className="info-item">
                  <Mail size={16} color="#cbd5e0" style={styles.infoIcon} />
                  <div style={styles.infoText} className="info-text">
                    general.it.tunisia@gmail.com
                  </div>
                </div>
                
                <div style={styles.infoItem} className="info-item">
                  <Clock size={16} color="#cbd5e0" style={styles.infoIcon} />
                  <div style={styles.infoText} className="info-text">
                    Lundi à Vendredi<br />
                    08:00 - 20:00
                  </div>
                </div>
              </div>
            </div>

            {/* Section droite - Services spécialisés */}
            <div style={styles.rightSection}>
              <h4 style={styles.sectionTitle} className="section-title">Services Spécialisés</h4>
              <div style={styles.servicesGrid} className="services-grid">
                {specialServices.map((service, index) => {
                  const IconComponent = service.icon;
                  return (
                    <div 
                      key={index} 
                      style={styles.serviceItem}
                      onMouseOver={handleServiceHover}
                      onMouseOut={handleServiceLeave}
                    >
                      <IconComponent 
                        size={clamp(12, 16)} 
                        color="white" 
                        className="service-icon"
                        style={styles.serviceIcon}
                      />
                      <span className="service-text" style={styles.serviceText}>{service.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section du bas */}
          <div style={styles.bottomSection} className="bottom-section">
            <div style={styles.copyright}>
              © 2026 GENERAL IT - Général Informatique & Télécommunications
            </div>
            
            <div style={styles.socialLinks}>
              <div 
                style={styles.socialIcon}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#c82333';
                  const tooltip = e.currentTarget.querySelector('.tooltip');
                  if (tooltip) {
                    tooltip.style.opacity = '1';
                    tooltip.style.visibility = 'visible';
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#dc3545';
                  const tooltip = e.currentTarget.querySelector('.tooltip');
                  if (tooltip) {
                    tooltip.style.opacity = '0';
                    tooltip.style.visibility = 'hidden';
                  }
                }}
                onClick={() => window.open('https://www.facebook.com/share/16KWXnmFpm/?mibextid=wwXIfr', '_blank')}
              >
                <Facebook size={clamp(12, 16)} color="white" />
                <div className="tooltip" style={styles.tooltip}>Facebook</div>
              </div>
              
              <div 
                style={styles.socialIcon}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#c82333';
                  const tooltip = e.currentTarget.querySelector('.tooltip');
                  if (tooltip) {
                    tooltip.style.opacity = '1';
                    tooltip.style.visibility = 'visible';
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#dc3545';
                  const tooltip = e.currentTarget.querySelector('.tooltip');
                  if (tooltip) {
                    tooltip.style.opacity = '0';
                    tooltip.style.visibility = 'hidden';
                  }
                }}
                onClick={() => window.open('https://api.whatsapp.com/send?phone=%2B21622027285&fbclid=IwVERDUAMnAAJleHRuA2FlbQIxMAABHga5XUia-kVYOi77Zyiq55yLUpKYKhgOvebANBhGC3Nw9AVFtLRxawlUEQFB_aem_nECj-MV8tTWcRYXSHZ5XqA', '_blank')}
              >
                <MessageCircle size={clamp(12, 16)} color="white" />
                <div className="tooltip" style={styles.tooltip}>WhatsApp</div>
              </div>
              
              <div 
                style={styles.socialIcon}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#c82333';
                  const tooltip = e.currentTarget.querySelector('.tooltip');
                  if (tooltip) {
                    tooltip.style.opacity = '1';
                    tooltip.style.visibility = 'visible';
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#dc3545';
                  const tooltip = e.currentTarget.querySelector('.tooltip');
                  if (tooltip) {
                    tooltip.style.opacity = '0';
                    tooltip.style.visibility = 'hidden';
                  }
                }}
                onClick={() => window.location.href = 'tel:22027285'}
              >
                <Phone size={clamp(12, 16)} color="white" />
                <div className="tooltip" style={styles.tooltip}>Téléphone</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

// Fonction helper pour clamp
const clamp = (min, max) => Math.min(Math.max(min, window.innerWidth / 50), max);

export default Footer;