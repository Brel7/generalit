import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      padding: '40px 0'
    },
    mainContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 16px'
    },
    pageHeader: {
      textAlign: 'center',
      marginBottom: '48px'
    },
    mainTitle: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '16px'
    },
    subtitle: {
      fontSize: '1.125rem',
      color: '#666',
      maxWidth: '600px',
      margin: '0 auto'
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '48px',
      alignItems: 'start'
    },
    formSection: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '32px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      borderLeft: '4px solid #dc3545'
    },
    formTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '24px'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#333'
    },
    input: {
      padding: '12px 16px',
      border: '2px solid #e9ecef',
      borderRadius: '8px',
      fontSize: '16px',
      transition: 'border-color 0.3s ease',
      backgroundColor: '#fff'
    },
    textarea: {
      padding: '12px 16px',
      border: '2px solid #e9ecef',
      borderRadius: '8px',
      fontSize: '16px',
      minHeight: '120px',
      resize: 'vertical',
      fontFamily: 'inherit',
      transition: 'border-color 0.3s ease',
      backgroundColor: '#fff'
    },
    submitButton: {
      backgroundColor: '#dc3545',
      color: 'white',
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
      alignSelf: 'flex-start'
    },
    infoSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    infoCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      borderLeft: '4px solid #dc3545'
    },
    infoHeader: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '16px'
    },
    infoIcon: {
      width: '48px',
      height: '48px',
      backgroundColor: '#fef2f2',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '12px',
      flexShrink: 0
    },
    infoTitle: {
      fontSize: '1.125rem',
      fontWeight: 'bold',
      color: '#333',
      margin: 0
    },
    infoContent: {
      color: '#666',
      lineHeight: '1.6',
      margin: 0
    },
    businessHours: {
      backgroundColor: '#2d3748',
      color: 'white',
      borderRadius: '12px',
      padding: '24px',
      marginTop: '24px'
    },
    businessTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      marginBottom: '16px',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    clockIcon: {
      width: '24px',
      height: '24px'
    },
    hoursGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '8px'
    },
    hourItem: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '4px 0'
    },
    dayLabel: {
      fontWeight: '500'
    },
    timeLabel: {
      color: '#cbd5e0'
    }
  };

  const handleInputFocus = (e) => {
    e.target.style.borderColor = '#dc3545';
  };

  const handleInputBlur = (e) => {
    e.target.style.borderColor = '#e9ecef';
  };

  return (
    <div style={styles.container}>
      <div style={styles.mainContent}>
        {/* En-tête de page */}
        <div style={styles.pageHeader}>
          <h1 style={styles.mainTitle}>Contactez-nous</h1>
          <p style={styles.subtitle}>
            Nous sommes là pour vous aider. N'hésitez pas à nous contacter pour toute question 
            ou demande de devis concernant nos produits et services.
          </p>
        </div>

        {/* Grille principale */}
        <div style={styles.contentGrid}>
          {/* Section formulaire */}
          <div style={styles.formSection}>
            <h3 style={styles.formTitle}>Envoyez-nous un message</h3>
            <div style={styles.form}>
              <div style={styles.inputGroup}>
                <div style={styles.label}>Nom complet</div>
                <input 
                  type="text" 
                  placeholder="Votre nom complet" 
                  style={styles.input}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                />
              </div>
              
              <div style={styles.inputGroup}>
                <div style={styles.label}>Adresse email</div>
                <input 
                  type="email" 
                  placeholder="votre.email@exemple.com" 
                  style={styles.input}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                />
              </div>
              
              <div style={styles.inputGroup}>
                <div style={styles.label}>Téléphone</div>
                <input 
                  type="tel" 
                  placeholder="Votre numéro de téléphone" 
                  style={styles.input}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                />
              </div>
              
              <div style={styles.inputGroup}>
                <div style={styles.label}>Message</div>
                <textarea 
                  placeholder="Décrivez votre demande en détail..." 
                  style={styles.textarea}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                ></textarea>
              </div>
              
              <button 
                style={styles.submitButton}
                onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
                onClick={() => alert('Message envoyé !')}
              >
                Envoyer le message
              </button>
            </div>
          </div>

          {/* Section informations */}
          <div style={styles.infoSection}>
            {/* Téléphone */}
            <div style={styles.infoCard}>
              <div style={styles.infoHeader}>
                <div style={styles.infoIcon}>
                  <Phone size={24} color="#dc3545" />
                </div>
                <h4 style={styles.infoTitle}>Téléphone</h4>
              </div>
              <p style={styles.infoContent}>
                22 027 285<br/>
                Disponible pendant les heures d'ouverture
              </p>
            </div>

            {/* Email */}
            <div style={styles.infoCard}>
              <div style={styles.infoHeader}>
                <div style={styles.infoIcon}>
                  <Mail size={24} color="#dc3545" />
                </div>
                <h4 style={styles.infoTitle}>Email</h4>
              </div>
              <p style={styles.infoContent}>
                general.it.tunisia@gmail.com<br/>
                Réponse sous 24h maximum
              </p>
            </div>

            {/* Adresse */}
            <div style={styles.infoCard}>
              <div style={styles.infoHeader}>
                <div style={styles.infoIcon}>
                  <MapPin size={24} color="#dc3545" />
                </div>
                <h4 style={styles.infoTitle}>Adresse</h4>
              </div>
              <p style={styles.infoContent}>
                Avenue 1er Juin 1955<br/>
                Monastir, Tunisia 
              </p>
            </div>

            {/* Horaires d'ouverture */}
            <div style={styles.businessHours}>
              <h4 style={styles.businessTitle}>
                <Clock size={24} color="white" style={styles.clockIcon} />
                Horaires d'ouverture
              </h4>
              <div style={styles.hoursGrid}>
                <div style={styles.hourItem}>
                  <span style={styles.dayLabel}>Lundi - Vendredi</span>
                  <span style={styles.timeLabel}>08:00 - 20:00</span>
                </div>
                <div style={styles.hourItem}>
                  <span style={styles.dayLabel}>Samedi</span>
                  <span style={styles.timeLabel}>Fermé</span>
                </div>
                <div style={styles.hourItem}>
                  <span style={styles.dayLabel}>Dimanche</span>
                  <span style={styles.timeLabel}>Fermé</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;