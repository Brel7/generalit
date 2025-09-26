import React from "react";
import { Smartphone, Monitor, Shield, ShoppingCart, Tablet, Headphones } from "lucide-react";

const ServiceCard = ({ title, description, items, icon: IconComponent }) => {
  // Fonction pour afficher les détails du service
  const showServiceDetails = () => {
    const serviceItems = items || [
      "Diagnostic complet gratuit",
      "Devis détaillé personnalisé", 
      "Pièces de qualité garanties",
      "Intervention rapide",
      "Garantie sur les réparations",
      "Support après-service"
    ];

    const modalContent = `
      <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 2000; display: flex; align-items: center; justify-content: center; padding: 20px;">
        <div style="background: white; padding: 40px; border-radius: 12px; max-width: 700px; width: 100%; max-height: 90vh; overflow-y: auto;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; border-bottom: 3px solid #dc3545; padding-bottom: 15px;">
            <h2 style="margin: 0; color: #dc3545; font-size: 1.8rem;">${title}</h2>
            <button onclick="closeServiceModal()" style="background: #dc3545; color: white; border: none; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; font-size: 20px; font-weight: bold;">×</button>
          </div>
          
          <div style="margin-bottom: 25px;">
            <h3 style="color: #333; margin-bottom: 10px; font-size: 1.2rem;">Description du service :</h3>
            <p style="color: #666; line-height: 1.6; font-size: 16px;">${description}</p>
          </div>
          
          <div style="margin-bottom: 25px;">
            <h3 style="color: #333; margin-bottom: 15px; font-size: 1.2rem;">Services inclus :</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              ${serviceItems.map(item => `
                <div style="display: flex; align-items: center; gap: 10px; padding: 8px; background: #fef2f2; border-radius: 8px;">
                  <div style="width: 8px; height: 8px; background: #dc3545; border-radius: 50%;"></div>
                  <span style="font-size: 14px; color: #333;">${item}</span>
                </div>
              `).join('')}
            </div>
          </div>
          
          <div style="display: flex; gap: 15px;">
            <button style="background: #dc3545; color: white; border: none; padding: 15px 30px; border-radius: 8px; font-weight: 600; cursor: pointer; flex: 1;" onclick="alert('Appelez-nous au 22 027 285 ou rendez-vous Avenue 1er Juin 1955, Monastir')">
              📞 Demander un devis
            </button>
            <button onclick="closeServiceModal()" style="background: #6c757d; color: white; border: none; padding: 15px 30px; border-radius: 8px; font-weight: 600; cursor: pointer;">
              Fermer
            </button>
          </div>
        </div>
      </div>
    `;
    
    const modalDiv = document.createElement('div');
    modalDiv.innerHTML = modalContent;
    modalDiv.id = 'serviceModal';
    
    window.closeServiceModal = () => {
      const modal = document.getElementById('serviceModal');
      if (modal) {
        modal.remove();
      }
      delete window.closeServiceModal;
    };
    
    document.body.appendChild(modalDiv);
  };

  const cardStyles = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    borderLeft: '4px solid #dc3545',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  };

  const iconStyles = {
    width: '48px',
    height: '48px',
    backgroundColor: '#fef2f2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    marginBottom: '16px'
  };

  const titleStyles = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '12px'
  };

  const descriptionStyles = {
    color: '#666',
    marginBottom: '16px',
    lineHeight: '1.5'
  };

  const itemsListStyles = {
    marginTop: '16px'
  };

  const itemStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '14px',
    color: '#555',
    marginBottom: '6px',
    padding: '2px 0'
  };

  const bulletStyles = {
    width: '8px',
    height: '8px',
    backgroundColor: '#dc3545',
    borderRadius: '50%',
    minWidth: '8px',
    minHeight: '8px'
  };

  const defaultItems = items || [
    "Diagnostic gratuit",
    "Devis personnalisé",
    "Intervention rapide",
    "Garantie service"
  ];

  return (
    <div 
      style={cardStyles}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
      }}
      onClick={showServiceDetails}
    >
      <div style={iconStyles}>
        {IconComponent ? <IconComponent size={24} color="#dc3545" /> : <div style={{width: '24px', height: '24px', backgroundColor: '#dc3545'}}></div>}
      </div>
      <h3 style={titleStyles}>{title}</h3>
      <p style={descriptionStyles}>{description}</p>
      
      <div style={itemsListStyles}>
        {defaultItems.map((item, index) => (
          <div key={index} style={itemStyles}>
            <div style={bulletStyles}></div>
            <div>{item}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Services = () => {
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
    servicesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '24px',
      marginBottom: '48px'
    },
    specialServicesSection: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '32px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      borderLeft: '4px solid #dc3545',
      marginTop: '48px'
    },
    specialTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '24px',
      textAlign: 'center'
    },
    specialGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px'
    },
    specialItem: {
      backgroundColor: '#fef2f2',
      padding: '16px',
      borderRadius: '8px',
      textAlign: 'center',
      border: '2px solid #fee2e2',
      transition: 'all 0.3s ease'
    },
    specialItemTitle: {
      fontWeight: 'bold',
      color: '#dc3545',
      marginBottom: '8px'
    },
    specialItemDesc: {
      fontSize: '14px',
      color: '#666'
    },
    ctaSection: {
      backgroundColor: '#2d3748',
      color: 'white',
      borderRadius: '12px',
      padding: '32px',
      textAlign: 'center',
      marginTop: '48px'
    },
    ctaTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '16px'
    },
    ctaText: {
      marginBottom: '24px',
      color: '#cbd5e0'
    },
    ctaButton: {
      backgroundColor: '#dc3545',
      color: 'white',
      padding: '12px 32px',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease'
    }
  };

  const services = [
    { 
      title: "Réparation Smartphone", 
      description: "Service complet de réparation pour tous types de smartphones", 
      items: ["Remplacement écran", "Changement batterie", "Réparation boutons", "Remplacement connecteurs", "Diagnostic gratuit"],
      icon: Smartphone
    },
    { 
      title: "Réparation Ordinateur", 
      description: "Solutions complètes pour vos problèmes informatiques", 
      items: ["Installation système", "Réparation hardware", "Nettoyage interne", "Optimisation performances", "Récupération données"],
      icon: Monitor
    },
    { 
      title: "Accessoires & Protection", 
      description: "Large gamme d'accessoires pour protéger vos appareils", 
      items: ["Coques de protection", "Protections d'écran", "Chargeurs originaux", "Câbles USB", "Support et housses"],
      icon: Shield
    },
    { 
      title: "Vente d'Appareils", 
      description: "Appareils neufs et reconditionnés avec garantie", 
      items: ["Smartphones dernière génération", "Tablettes", "Ordinateurs portables", "Appareils reconditionnés", "Garantie incluse"],
      icon: ShoppingCart
    },
    { 
      title: "Réparation Tablette", 
      description: "Expertise en réparation de tablettes toutes marques", 
      items: ["Écrans tactiles", "Batteries", "Connecteurs charge", "Boutons volume", "Caméras"],
      icon: Tablet
    },
    { 
      title: "Support Technique", 
      description: "Assistance et formation personnalisée", 
      items: ["Configuration appareils", "Formation utilisation", "Résolution problèmes", "Conseil achat", "Support à distance"],
      icon: Headphones
    }
  ];

  const specialServices = [
    {
      title: "Mise à jour",
      description: "Firmware et logiciels"
    },
    {
      title: "Déblocage", 
      description: "Opérateurs et codes"
    },
    {
      title: "Flashage",
      description: "ROM et recovery"
    },
    {
      title: "Formatage",
      description: "Remise à zéro complète"
    },
    {
      title: "Nettoyage",
      description: "Hardware et software"
    },
    {
      title: "Réseaux",
      description: "Configuration et dépannage"
    }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.mainContent}>
        <div style={styles.pageHeader}>
          <h1 style={styles.mainTitle}>Nos Services</h1>
          <p style={styles.subtitle}>
            GENERAL IT vous propose une gamme complète de services pour tous vos appareils électroniques. 
            Expertise professionnelle et service de qualité garantis.
          </p>
        </div>

        <div style={styles.servicesGrid}>
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        <div style={styles.specialServicesSection}>
          <h2 style={styles.specialTitle}>Services Techniques Spécialisés</h2>
          <div style={styles.specialGrid}>
            {specialServices.map((item, index) => (
              <div 
                key={index} 
                style={styles.specialItem}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = '#dc3545';
                  e.currentTarget.style.backgroundColor = '#fff';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = '#fee2e2';
                  e.currentTarget.style.backgroundColor = '#fef2f2';
                }}
              >
                <div style={styles.specialItemTitle}>{item.title}</div>
                <div style={styles.specialItemDesc}>{item.description}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.ctaSection}>
          <h2 style={styles.ctaTitle}>Besoin d'un devis ?</h2>
          <p style={styles.ctaText}>
            Contactez-nous dès maintenant pour un diagnostic gratuit et un devis personnalisé
          </p>
          <button 
            style={styles.ctaButton}
            onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
            onClick={() => window.location.href = '/contact'}
          >
            Demander un devis
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;