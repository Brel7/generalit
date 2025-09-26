import React from "react";
import { MapPin, Clock, Phone, Zap, Award, Shield, RefreshCw, Unlock, HardDrive, Sparkles, Network } from "lucide-react";

const Home = () => {
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f8f9fa'
    },
    header: {
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      borderBottom: '2px solid #dc3545'
    },
    headerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '8px 16px',
      textAlign: 'right'
    },
    phoneNumber: {
      color: '#dc3545',
      fontWeight: '600',
      fontSize: 'clamp(12px, 2.5vw, 14px)'
    },
    redBand: {
      background: 'linear-gradient(to right, #dc3545, #c82333)',
      color: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
    redBandContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: 'clamp(20px, 5vw, 32px) 16px',
      textAlign: 'center'
    },
    mainTitle: {
      fontSize: 'clamp(1.8rem, 8vw, 3rem)',
      fontWeight: 'bold',
      marginBottom: '8px',
      letterSpacing: '2px',
      border: '3px solid white',
      padding: 'clamp(12px, 3vw, 16px) clamp(20px, 5vw, 32px)',
      borderRadius: '12px',
      display: 'inline-block'
    },
    subtitle: {
      fontSize: 'clamp(1rem, 3vw, 1.25rem)',
      marginBottom: '8px',
      fontWeight: '500'
    },
    servicesList: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 'clamp(12px, 3vw, 24px)',
      fontSize: 'clamp(14px, 3vw, 16px)',
      flexWrap: 'wrap'
    },
    serviceBullet: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    bullet: {
      width: '8px',
      height: '8px',
      backgroundColor: 'white',
      borderRadius: '50%'
    },
    mainContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: 'clamp(24px, 6vw, 48px) 16px',
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: 'clamp(24px, 6vw, 48px)',
      alignItems: 'start'
    },
    contentSection: {
      padding: '0',
      order: 1
    },
    mainHeading: {
      fontSize: 'clamp(1.5rem, 5vw, 2rem)',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '24px',
      textAlign: 'center'
    },
    description: {
      color: '#666',
      marginBottom: '32px',
      fontSize: 'clamp(16px, 3vw, 18px)',
      lineHeight: '1.6',
      textAlign: 'center'
    },
    servicesSection: {
      marginBottom: '32px'
    },
    servicesTitle: {
      fontSize: 'clamp(1.1rem, 3vw, 1.25rem)',
      fontWeight: '600',
      color: '#333',
      marginBottom: '16px',
      textAlign: 'center'
    },
    servicesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
      gap: '12px'
    },
    serviceTag: {
      backgroundColor: '#fef2f2',
      color: '#dc3545',
      padding: 'clamp(8px, 2vw, 12px)',
      borderRadius: '8px',
      textAlign: 'center',
      fontWeight: '500',
      fontSize: 'clamp(12px, 2.5vw, 14px)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px',
      minHeight: '60px'
    },
    serviceIcon: {
      marginBottom: '4px'
    },
    buttonsContainer: {
      display: 'flex',
      gap: '16px',
      flexDirection: 'column'
    },
    primaryButton: {
      backgroundColor: '#dc3545',
      color: 'white',
      padding: 'clamp(12px, 3vw, 16px) clamp(20px, 5vw, 32px)',
      borderRadius: '8px',
      fontWeight: '600',
      textAlign: 'center',
      border: 'none',
      cursor: 'pointer',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      fontSize: 'clamp(14px, 3vw, 16px)'
    },
    secondaryButton: {
      backgroundColor: 'white',
      color: '#dc3545',
      padding: 'clamp(12px, 3vw, 16px) clamp(20px, 5vw, 32px)',
      borderRadius: '8px',
      fontWeight: '600',
      textAlign: 'center',
      border: '2px solid #dc3545',
      cursor: 'pointer',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      fontSize: 'clamp(14px, 3vw, 16px)'
    },
    advantagesSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      order: 2
    },
    advantageCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      padding: 'clamp(16px, 4vw, 24px)',
      borderLeft: '4px solid #dc3545'
    },
    advantageHeader: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '16px',
      gap: '16px'
    },
    advantageIcon: {
      width: 'clamp(40px, 8vw, 48px)',
      height: 'clamp(40px, 8vw, 48px)',
      backgroundColor: '#dc3545',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    },
    advantageTitle: {
      fontWeight: 'bold',
      color: '#333',
      margin: 0,
      fontSize: 'clamp(16px, 3vw, 18px)'
    },
    advantageDesc: {
      color: '#666',
      fontSize: 'clamp(12px, 2.5vw, 14px)',
      margin: 0
    },
    contactSection: {
      backgroundColor: '#a6a7a8ff',
      color: 'white',
      padding: 'clamp(32px, 6vw, 48px) 0'
    },
    contactContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 16px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: 'clamp(20px, 5vw, 32px)',
      textAlign: 'center'
    },
    contactCard: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    contactIcon: {
      width: 'clamp(48px, 10vw, 64px)',
      height: 'clamp(48px, 10vw, 64px)',
      backgroundColor: '#dc3545',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '16px'
    },
    contactTitle: {
      fontWeight: 'bold',
      marginBottom: '8px',
      fontSize: 'clamp(16px, 3vw, 18px)'
    },
    contactInfo: {
      color: '#cbd5e0',
      fontSize: 'clamp(12px, 2.5vw, 14px)',
      margin: 0
    }
  };

  // Media queries CSS
  const mobileStyles = `
    @media (min-width: 768px) {
      .main-content { 
        grid-template-columns: 1fr 1fr !important; 
        align-items: center !important;
      }
      .content-section { order: 0 !important; }
      .advantages-section { order: 0 !important; }
      .main-heading { text-align: left !important; }
      .description { text-align: left !important; }
      .services-title { text-align: left !important; }
      .services-grid { 
        grid-template-columns: repeat(3, 1fr) !important; 
      }
    }
    @media (max-width: 480px) {
      .services-grid {
        grid-template-columns: repeat(2, 1fr) !important;
      }
      .advantage-header {
        flex-direction: column !important;
        text-align: center !important;
      }
      .advantage-icon {
        margin-bottom: 12px !important;
      }
    }
  `;

  return (
    <>
      <style>{mobileStyles}</style>
      <div style={styles.container}>
        {/* Header avec numéro */}
        <div style={styles.header}>
          <div style={styles.headerContent}>
            <div style={styles.phoneNumber}>
              <span style={{...styles.bullet, backgroundColor: '#dc3545', display: 'inline-block', marginRight: '8px'}}></span>
              22 027 285 
            </div>
          </div>
        </div>

        {/* Bande rouge principale */}
        <div style={styles.redBand}>
          <div style={styles.redBandContent}>
            <h1 style={styles.mainTitle}>
              GENERAL IT
            </h1>
            <p style={styles.subtitle}>
              Général Informatique & Télécommunications
            </p>
            <div style={styles.servicesList}>
              <div style={styles.serviceBullet}>
                <span>Vente & Réparation Matériel & Accessoires informatique & Gsm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section principale */}
        <div style={styles.mainContent} className="main-content">
          {/* Contenu texte */}
          <div style={styles.contentSection} className="content-section">
            <h2 style={styles.mainHeading} className="main-heading">
              Bienvenue dans notre boutique électronique
            </h2>
            <p style={styles.description} className="description">
              Nous vendons et réparons tous types d'appareils électroniques avec plus de 7 ans d'expérience dans le domaine.
            </p>
            
            {/* Services spécialisés */}
            <div style={styles.servicesSection}>
              <h3 style={styles.servicesTitle} className="services-title">Nos services spécialisés :</h3>
              <div style={styles.servicesGrid} className="services-grid">
                <div style={styles.serviceTag}>
                  <RefreshCw size={clamp(16, 20)} color="#dc3545" style={styles.serviceIcon} />
                  <span>Mise à jour</span>
                </div>
                <div style={styles.serviceTag}>
                  <Unlock size={clamp(16, 20)} color="#dc3545" style={styles.serviceIcon} />
                  <span>Déblocage</span>
                </div>
                <div style={styles.serviceTag}>
                  <Zap size={clamp(16, 20)} color="#dc3545" style={styles.serviceIcon} />
                  <span>Flashage</span>
                </div>
                <div style={styles.serviceTag}>
                  <HardDrive size={clamp(16, 20)} color="#dc3545" style={styles.serviceIcon} />
                  <span>Formatage</span>
                </div>
                <div style={styles.serviceTag}>
                  <Sparkles size={clamp(16, 20)} color="#dc3545" style={styles.serviceIcon} />
                  <span>Nettoyage</span>
                </div>
                <div style={styles.serviceTag}>
                  <Network size={clamp(16, 20)} color="#dc3545" style={styles.serviceIcon} />
                  <span>Réseaux</span>
                </div>
              </div>
            </div>

            {/* Boutons de navigation */}
            <div style={styles.buttonsContainer}>
              <button 
                style={styles.primaryButton}
                onClick={() => window.location.href = '/products'}
                onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
              >
                <span style={{...styles.bullet, backgroundColor: 'white', display: 'inline-block', marginRight: '8px'}}></span>
                Voir nos produits
              </button>
              <button 
                style={styles.secondaryButton}
                onClick={() => window.location.href = '/services'}
                onMouseOver={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
              >
                <span style={{...styles.bullet, backgroundColor: '#dc3545', display: 'inline-block', marginRight: '8px'}}></span>
                Voir nos services
              </button>
            </div>
          </div>

          {/* Section avantages */}
          <div style={styles.advantagesSection} className="advantages-section">
            <div style={styles.advantageCard}>
              <div style={styles.advantageHeader} className="advantage-header">
                <div style={styles.advantageIcon} className="advantage-icon">
                  <Zap size={24} color="white" />
                </div>
                <div>
                  <h4 style={styles.advantageTitle}>Service Rapide</h4>
                  <p style={styles.advantageDesc}>Réparation express en 24h</p>
                </div>
              </div>
            </div>

            <div style={styles.advantageCard}>
              <div style={styles.advantageHeader} className="advantage-header">
                <div style={styles.advantageIcon} className="advantage-icon">
                  <Award size={24} color="white" />
                </div>
                <div>
                  <h4 style={styles.advantageTitle}>Expertise Reconnue</h4>
                  <p style={styles.advantageDesc}>Plus de 7 ans d'expérience</p>
                </div>
              </div>
            </div>

            <div style={styles.advantageCard}>
              <div style={styles.advantageHeader} className="advantage-header">
                <div style={styles.advantageIcon} className="advantage-icon">
                  <Shield size={24} color="white" />
                </div>
                <div>
                  <h4 style={styles.advantageTitle}>Qualité Garantie</h4>
                  <p style={styles.advantageDesc}>Garantie sur toutes nos interventions</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section informations contact */}
        <div style={styles.contactSection}>
          <div style={styles.contactContent}>
            <div style={styles.contactCard}>
              <div style={styles.contactIcon}>
                <MapPin size={clamp(24, 32)} color="white" />
              </div>
              <h4 style={styles.contactTitle}>Notre Adresse</h4>
              <p style={styles.contactInfo}>
                Avenue 1er Juin 1955<br />
                Monastir, Tunisia
              </p>
            </div>
            
            <div style={styles.contactCard}>
              <div style={styles.contactIcon}>
                <Clock size={clamp(24, 32)} color="white" />
              </div>
              <h4 style={styles.contactTitle}>Nos Horaires</h4>
              <p style={styles.contactInfo}>
                Lundi à Vendredi<br />
                08:00 - 20:00
              </p>
            </div>
            
            <div style={styles.contactCard}>
              <div style={styles.contactIcon}>
                <Phone size={clamp(24, 32)} color="white" />
              </div>
              <h4 style={styles.contactTitle}>Contactez-nous</h4>
              <p style={styles.contactInfo}>
                Tel: 22 027 285<br />
                Email: general.it.tunisia@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Fonction helper pour clamp
const clamp = (min, max) => Math.min(Math.max(min, window.innerWidth / 50), max);

export default Home;