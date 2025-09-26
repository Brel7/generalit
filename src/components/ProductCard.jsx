import React from "react";
import { Phone } from "lucide-react";

const ProductCard = ({ product, onBack }) => {
  if (!product) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        backgroundColor: '#f8f9fa',
        minHeight: '100vh'
      }}>
        <h2>Produit non trouvé</h2>
        <button 
          onClick={onBack}
          style={{
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Retour aux produits
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '40px', 
      backgroundColor: '#f8f9fa', 
      minHeight: '100vh' 
    }}>
      {/* Bouton retour */}
      <button 
        onClick={onBack}
        style={{
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '6px',
          marginBottom: '30px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        ← Retour aux produits
      </button>

      {/* Contenu principal */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '40px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        {/* Section principale avec image et infos */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          marginBottom: '30px'
        }}>
          {/* Image */}
          <div>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '8px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
              }}
            />
          </div>
          
          {/* Informations produit */}
          <div>
            {/* Badge catégorie */}
            <div style={{
              backgroundColor: '#dc3545',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '15px',
              fontSize: '12px',
              fontWeight: '600',
              display: 'inline-block',
              marginBottom: '16px'
            }}>
              {product.category}
            </div>
            
            {/* Titre */}
            <h1 style={{
              fontSize: '2.2rem',
              fontWeight: 'bold',
              color: '#333',
              marginBottom: '16px',
              lineHeight: '1.3'
            }}>
              {product.name}
            </h1>
            
            {/* Description */}
            <p style={{
              color: '#666',
              lineHeight: '1.6',
              marginBottom: '24px',
              fontSize: '16px'
            }}>
              {product.description}
            </p>
            
            {/* Prix */}
            <div style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: '#dc3545',
              marginBottom: '20px'
            }}>
              {product.price} DT
            </div>
            
            {/* Statut stock */}
            <div style={{
              padding: '12px 16px',
              backgroundColor: product.stock > 0 ? '#d1f2eb' : '#faddd8',
              borderRadius: '8px',
              marginBottom: '24px'
            }}>
              <span style={{
                color: product.stock > 0 ? '#00695c' : '#d32f2f',
                fontWeight: '500',
                fontSize: '14px'
              }}>
                {product.stock > 0 
                  ? `✓ En stock (${product.stock} unité${product.stock > 1 ? 's' : ''} disponible${product.stock > 1 ? 's' : ''})`
                  : '✗ Rupture de stock'
                }
              </span>
            </div>

            {/* Bouton contact */}
            <button 
              onClick={() => alert(`Contactez-nous au 22 027 285 pour ${product.name}`)}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '16px 32px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                width: '100%',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'background-color 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
            >
              <Phone size={20} />
              Nous contacter
            </button>
          </div>
        </div>

        {/* Section caractéristiques */}
        <div style={{
          borderTop: '1px solid #eee',
          paddingTop: '24px'
        }}>
          <h3 style={{ 
            color: '#333', 
            marginBottom: '16px',
            fontSize: '1.3rem',
            fontWeight: 'bold'
          }}>
            Caractéristiques :
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px'
          }}>
            {[
              'Garantie incluse', 
              'Service après-vente', 
              'Support technique', 
              'Installation offerte'
            ].map((feature, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 0'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#dc3545',
                  borderRadius: '50%'
                }}></div>
                <span style={{ 
                  fontSize: '14px', 
                  color: '#555' 
                }}>
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section informations supplémentaires */}
        <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <h4 style={{
            color: '#333',
            marginBottom: '12px',
            fontSize: '1.1rem'
          }}>
            Informations produit
          </h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            fontSize: '14px'
          }}>
            <div>
              <strong>Catégorie:</strong> {product.category}
            </div>
            <div>
              <strong>Stock:</strong> {product.stock} unité{product.stock > 1 ? 's' : ''}
            </div>
            <div>
              <strong>Prix:</strong> {product.price} DT
            </div>
            <div>
              <strong>Disponibilité:</strong> {product.stock > 0 ? 'En stock' : 'Rupture'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;