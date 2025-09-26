import React from "react";

const ServiceCard = ({ title, description, items, price, category, priority }) => {
  const styles = {
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      borderLeft: '4px solid #dc3545',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative'
    },
    iconContainer: {
      width: '48px',
      height: '48px',
      backgroundColor: '#fef2f2',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '8px',
      marginBottom: '16px'
    },
    iconSquare: {
      width: '24px',
      height: '24px',
      backgroundColor: '#dc3545'
    },
    priorityBadge: {
      position: 'absolute',
      top: '16px',
      right: '16px',
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '600'
    },
    urgentBadge: {
      backgroundColor: '#ff4444',
      color: 'white'
    },
    normalBadge: {
      backgroundColor: '#28a745',
      color: 'white'
    },
    title: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '12px'
    },
    description: {
      color: '#666',
      marginBottom: '16px',
      lineHeight: '1.5',
      fontSize: '16px'
    },
    itemsList: {
      marginBottom: '16px',
      flex: 1
    },
    itemsTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#333',
      marginBottom: '8px'
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '14px',
      color: '#555',
      marginBottom: '4px'
    },
    bullet: {
      width: '6px',
      height: '6px',
      backgroundColor: '#dc3545',
      borderRadius: '50%',
      minWidth: '6px',
      minHeight: '6px'
    },
    priceSection: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px',
      paddingTop: '12px',
      borderTop: '1px solid #f1f1f1'
    },
    priceLabel: {
      fontSize: '14px',
      color: '#666'
    },
    price: {
      fontSize: '1.125rem',
      fontWeight: 'bold',
      color: '#dc3545'
    },
    categoryTag: {
      display: 'inline-block',
      backgroundColor: '#f8f9fa',
      color: '#666',
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '12px',
      marginBottom: '12px'
    },
    contactButton: {
      backgroundColor: '#dc3545',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
      alignSelf: 'flex-start'
    }
  };

  // Services par défaut si pas d'items fournis
  const defaultItems = [
    "Diagnostic gratuit",
    "Devis personnalisé",
    "Intervention rapide",
    "Garantie service"
  ];

  const serviceItems = items && items.length > 0 ? items : defaultItems;

  return (
    <div 
      style={styles.card}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
      }}
    >
      {/* Badge priorité */}
      {priority && (
        <div style={{
          ...styles.priorityBadge,
          ...(priority === 'Urgent' ? styles.urgentBadge : styles.normalBadge)
        }}>
          {priority}
        </div>
      )}

      {/* Icône du service */}
      <div style={styles.iconContainer}>
        <div style={styles.iconSquare}></div>
      </div>

      {/* Catégorie */}
      {category && (
        <div style={styles.categoryTag}>
          {category}
        </div>
      )}

      {/* Titre */}
      <h3 style={styles.title}>{title}</h3>

      {/* Description */}
      <p style={styles.description}>{description}</p>

      {/* Liste des services inclus */}
      <div style={styles.itemsList}>
        <div style={styles.itemsTitle}>Services inclus :</div>
        {serviceItems.map((item, index) => (
          <div key={index} style={styles.item}>
            <div style={styles.bullet}></div>
            <span>{item}</span>
          </div>
        ))}
      </div>

      {/* Prix si fourni */}
      {price && (
        <div style={styles.priceSection}>
          <div style={styles.priceLabel}>À partir de :</div>
          <div style={styles.price}>{price} DT</div>
        </div>
      )}

      {/* Bouton contact */}
      <button 
        style={styles.contactButton}
        onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
        onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
        onClick={() => alert(`Demander un devis pour: ${title}`)}
      >
        Demander un devis
      </button>
    </div>
  );
};

export default ServiceCard;