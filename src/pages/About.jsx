import React from "react";

const About = () => {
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
      alignItems: 'start',
      marginBottom: '48px'
    },
    storySection: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '32px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      borderLeft: '4px solid #dc3545'
    },
    sectionTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '20px'
    },
    paragraph: {
      color: '#666',
      lineHeight: '1.6',
      marginBottom: '16px',
      fontSize: '16px'
    },
    valuesSection: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '32px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      borderLeft: '4px solid #dc3545'
    },
    valuesList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    valueItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px'
    },
    valueIcon: {
      width: '8px',
      height: '8px',
      backgroundColor: '#dc3545',
      borderRadius: '50%',
      marginTop: '8px',
      minWidth: '8px',
      minHeight: '8px'
    },
    teamSection: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '32px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      borderLeft: '4px solid #dc3545',
      marginBottom: '24px'
    },
    locationSection: {
      backgroundColor: '#2d3748',
      color: 'white',
      borderRadius: '12px',
      padding: '32px',
      marginTop: '48px'
    },
    locationTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '24px',
      textAlign: 'center'
    }
  };

  const values = [
    "Service client exceptionnel et écoute attentive",
    "Diagnostic gratuit et transparent sur tous nos services",
    "Utilisation de pièces de qualité et garanties",
    "Techniciens expérimentés et certifiés",
    "Prix compétitifs et devis détaillés",
    "Support après-vente et suivi personnalisé"
  ];

  return (
    <div style={styles.container}>
      <div style={styles.mainContent}>
        {/* En-tête de page */}
        <div style={styles.pageHeader}>
          <h1 style={styles.mainTitle}>À propos de General IT</h1>
          <p style={styles.subtitle}>
            Votre partenaire de confiance depuis 2018 pour tous vos besoins en informatique et télécommunications
          </p>
        </div>

        {/* Section histoire et valeurs */}
        <div style={styles.contentGrid}>
          <div style={styles.storySection}>
            <h2 style={styles.sectionTitle}>Notre Histoire</h2>
            <p style={styles.paragraph}>
              GENERAL IT existe depuis 2018 et s'est imposée comme une référence dans le domaine de la vente et de la réparation d'appareils électroniques à Monastir.
            </p>
            <p style={styles.paragraph}>
              Spécialisée en secteur informatique, GSM, réseaux, audio-visuel et les systèmes de surveillances.
            </p>
            <p style={styles.paragraph}>
              Notre expertise couvre un large éventail de services, de la simple réparation d'écran aux interventions techniques les plus complexes.
            </p>
          </div>

          <div style={styles.valuesSection}>
            <h2 style={styles.sectionTitle}>Nos Engagements</h2>
            <div style={styles.valuesList}>
              {values.map((value, index) => (
                <div key={index} style={styles.valueItem}>
                  <div style={styles.valueIcon}></div>
                  <div style={styles.valueText}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section équipe */}
        <div style={styles.teamSection}>
          <h2 style={styles.sectionTitle}>Notre Équipe</h2>
          <p style={styles.paragraph}>
            Notre équipe est composée de techniciens qualifiés et passionnés, formés aux dernières technologies et constamment à jour sur les évolutions du marché.
          </p>
          
          <div style={styles.valuesList}>
            <div style={styles.valueItem}>
              <div style={styles.valueIcon}></div>
              <div style={styles.valueText}>
                <strong>Techniciens Certifiés</strong><br/>
                Spécialistes en réparation smartphone et informatique
              </div>
            </div>
            <div style={styles.valueItem}>
              <div style={styles.valueIcon}></div>
              <div style={styles.valueText}>
                <strong>Conseillers Vente</strong><br/>
                Conseil et accompagnement client
              </div>
            </div>
            <div style={styles.valueItem}>
              <div style={styles.valueIcon}></div>
              <div style={styles.valueText}>
                <strong>Support Technique</strong><br/>
                Assistance et suivi après-vente
              </div>
            </div>
          </div>
        </div>

        {/* Section localisation */}
        <div style={styles.locationSection}>
          <h2 style={styles.locationTitle}>Nous Trouver</h2>
          <div style={styles.valuesList}>
            <div style={styles.valueItem}>
              <div style={styles.valueIcon}></div>
              <div style={{...styles.valueText, color: '#cbd5e0'}}>
                <strong>Adresse</strong><br/>
                Avenue 1er Juin 1955, Monastir, Tunisia
              </div>
            </div>
            <div style={styles.valueItem}>
              <div style={styles.valueIcon}></div>
              <div style={{...styles.valueText, color: '#cbd5e0'}}>
                <strong>Horaires</strong><br/>
                Lundi à Vendredi: 08:00 - 20:00
              </div>
            </div>
            <div style={styles.valueItem}>
              <div style={styles.valueIcon}></div>
              <div style={{...styles.valueText, color: '#cbd5e0'}}>
                <strong>Contact</strong><br/>
                22 027 285 - general.it.tunisia@gmail.com
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;