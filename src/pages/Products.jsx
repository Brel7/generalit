import React, { useState, useMemo } from "react";

// Données statiques des produits (en dehors du composant)
const products = [
  { 
    id: 1,
    name: "iPhone 15 Pro", 
    description: "Smartphone Apple dernière génération avec puce A17 Pro", 
    image: "/images/iphone15.jpg", 
    price: "3299", 
    category: "Smartphones", 
    stock: 5 
  },
  { 
    id: 2,
    name: "Samsung Galaxy S24", 
    description: "Flagship Samsung avec IA intégrée et caméra 200MP", 
    image: "/images/galaxy-s24.jpg", 
    price: "2899", 
    category: "Smartphones", 
    stock: 8 
  },
  { 
    id: 3,
    name: "MacBook Air M3", 
    description: "Ultrabook Apple avec puce M3 et écran Liquid Retina", 
    image: "/images/macbook-air.jpg", 
    price: "4599", 
    category: "Informatique", 
    stock: 3 
  },
  { 
    id: 4,
    name: "Baffle JBL Charge 5", 
    description: "Enceinte bluetooth portable étanche avec power bank", 
    image: "/images/jbl-charge5.jpg", 
    price: "399", 
    category: "Audio", 
    stock: 12 
  },
  { 
    id: 5,
    name: "iPad Air 11\"", 
    description: "Tablette Apple avec puce M2 et écran Liquid Retina", 
    image: "/images/ipad-air.jpg", 
    price: "2199", 
    category: "Tablettes", 
    stock: 6 
  },
  { 
    id: 6,
    name: "Chargeur Sans Fil 15W", 
    description: "Chargeur sans fil rapide compatible Qi avec indicateur LED", 
    image: "/images/wireless-charger.jpg", 
    price: "89", 
    category: "Accessoires", 
    stock: 20 
  },
  { 
    id: 7,
    name: "Xiaomi Redmi Note 13", 
    description: "Smartphone milieu de gamme avec excellent rapport qualité-prix", 
    image: "/images/redmi-note13.jpg", 
    price: "899", 
    category: "Smartphones", 
    stock: 15 
  },
  { 
    id: 8,
    name: "Dell XPS 13", 
    description: "Ultrabook professionnel avec écran InfinityEdge", 
    image: "/images/dell-xps13.jpg", 
    price: "3799", 
    category: "Informatique", 
    stock: 2 
  },
  { 
    id: 9,
    name: "AirPods Pro 2", 
    description: "Écouteurs sans fil Apple avec réduction de bruit active", 
    image: "/images/airpods-pro2.jpg", 
    price: "899", 
    category: "Audio", 
    stock: 10 
  },
  { 
    id: 10,
    name: "Coque iPhone Protection", 
    description: "Coque de protection renforcée anti-choc transparente", 
    image: "/images/iphone-case.jpg", 
    price: "45", 
    category: "Accessoires", 
    stock: 50 
  }
];

// Composant ProductCard pour la page de détails
const ProductCard = ({ product, onBack }) => {
  if (!product) return null;

  return (
    <div style={{ 
      padding: '40px', 
      backgroundColor: '#f8f9fa', 
      minHeight: '100vh' 
    }}>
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
          fontWeight: '500'
        }}
      >
        ← Retour aux produits
      </button>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '40px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          marginBottom: '30px'
        }}>
          <div>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />
          </div>
          
          <div>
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
            
            <h1 style={{
              fontSize: '2.2rem',
              fontWeight: 'bold',
              color: '#333',
              marginBottom: '16px',
              lineHeight: '1.3'
            }}>
              {product.name}
            </h1>
            
            <p style={{
              color: '#666',
              lineHeight: '1.6',
              marginBottom: '24px',
              fontSize: '16px'
            }}>
              {product.description}
            </p>
            
            <div style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: '#dc3545',
              marginBottom: '20px'
            }}>
              {product.price} DT
            </div>
            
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
                gap: '8px'
              }}
            >
              Nous contacter
            </button>
          </div>
        </div>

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
            {['Garantie incluse', 'Service après-vente', 'Support technique', 'Installation offerte'].map((feature, index) => (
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
                <span style={{ fontSize: '14px', color: '#555' }}>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant pour chaque produit dans la liste
const ProductListCard = ({ product, onClick }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      borderLeft: '4px solid #dc3545',
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      position: 'relative',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    }}
    onClick={() => onClick(product)}
    >
      {/* Badge catégorie */}
      <div style={{
        position: 'absolute',
        top: '16px',
        right: '16px',
        backgroundColor: '#dc3545',
        color: 'white',
        padding: '4px 8px',
        borderRadius: '12px',
        fontSize: '11px',
        fontWeight: '600'
      }}>
        {product.category}
      </div>

      {/* Image */}
      <img 
        src={product.image} 
        alt={product.name} 
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '8px',
          marginBottom: '16px'
        }} 
      />
      
      {/* Titre */}
      <h3 style={{
        fontSize: '1.125rem',
        fontWeight: 'bold',
        color: '#333',
        marginBottom: '8px',
        lineHeight: '1.3'
      }}>
        {product.name}
      </h3>
      
      {/* Description */}
      <p style={{
        color: '#666',
        marginBottom: '12px',
        fontSize: '14px',
        lineHeight: '1.4',
        flex: 1
      }}>
        {product.description}
      </p>
      
      {/* Prix et disponibilité */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8px'
      }}>
        <div style={{
          fontSize: '1.25rem',
          fontWeight: 'bold',
          color: '#dc3545'
        }}>
          {product.price} DT
        </div>
        <div style={{
          fontSize: '12px',
          fontWeight: '500',
          padding: '2px 6px',
          borderRadius: '10px',
          backgroundColor: product.stock > 0 ? '#d1f2eb' : '#faddd8',
          color: product.stock > 0 ? '#00695c' : '#d32f2f'
        }}>
          {product.stock > 0 ? 'Disponible' : 'Rupture'}
        </div>
      </div>
      
      {/* Stock */}
      <div style={{
        fontSize: '12px',
        color: '#666',
        marginBottom: '12px'
      }}>
        {product.stock > 0 ? `Stock: ${product.stock} unité${product.stock > 1 ? 's' : ''}` : 'Plus en stock'}
      </div>
      
      {/* Bouton */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClick(product);
        }}
        style={{
          backgroundColor: '#dc3545',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '6px',
          fontSize: '14px',
          cursor: 'pointer',
          width: '100%',
          fontWeight: '500'
        }}
      >
        Voir détails
      </button>
    </div>
  );
};

// Composant principal Products
const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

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
      marginBottom: '40px'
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
    filtersSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      marginBottom: '32px',
      backgroundColor: 'white',
      padding: '24px',
      borderRadius: '12px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    filterRow: {
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
      flexWrap: 'wrap'
    },
    searchBox: {
      padding: '10px 16px',
      border: '2px solid #e9ecef',
      borderRadius: '8px',
      fontSize: '16px',
      width: '300px',
      transition: 'border-color 0.3s ease'
    },
    categoriesContainer: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap'
    },
    categoryButton: {
      padding: '8px 16px',
      border: '2px solid #dc3545',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      backgroundColor: 'white',
      color: '#dc3545'
    },
    categoryButtonActive: {
      backgroundColor: '#dc3545',
      color: 'white'
    },
    productsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '24px',
      marginBottom: '40px'
    },
    noResults: {
      textAlign: 'center',
      padding: '60px 20px',
      color: '#666'
    },
    statsBar: {
      backgroundColor: 'white',
      padding: '16px 24px',
      borderRadius: '8px',
      marginBottom: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    statsText: {
      color: '#666',
      fontSize: '14px'
    }
  };

  const categories = ['Tous', 'Smartphones', 'Audio', 'Accessoires', 'Informatique', 'Tablettes'];

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const randomizedFilteredProducts = useMemo(() => {
    const filtered = products.filter(product => {
      const matchesCategory = selectedCategory === 'Tous' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    
    return shuffleArray(filtered);
  }, [selectedCategory, searchTerm]);

  const handleSearchFocus = (e) => {
    e.target.style.borderColor = '#dc3545';
  };

  const handleSearchBlur = (e) => {
    e.target.style.borderColor = '#e9ecef';
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
  };

  // Si un produit est sélectionné, afficher la page de détails
  if (selectedProduct) {
    return <ProductCard product={selectedProduct} onBack={handleBackToProducts} />;
  }

  // Sinon, afficher la liste des produits
  return (
    <div style={styles.container}>
      <div style={styles.mainContent}>
        <div style={styles.pageHeader}>
          <h1 style={styles.mainTitle}>Nos Produits</h1>
          <p style={styles.subtitle}>
            Découvrez notre large gamme de produits électroniques de qualité. 
            Smartphones, ordinateurs, accessoires et bien plus encore.
          </p>
        </div>

        <div style={styles.filtersSection}>
          <div style={styles.filterRow}>
            <input 
              type="text" 
              placeholder="Rechercher un produit..."
              style={styles.searchBox}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
            />
            
            <div style={styles.categoriesContainer}>
              {categories.map(category => (
                <button
                  key={category}
                  style={{
                    ...styles.categoryButton,
                    ...(selectedCategory === category ? styles.categoryButtonActive : {})
                  }}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.statsBar}>
          <div style={styles.statsText}>
            {randomizedFilteredProducts.length} produit{randomizedFilteredProducts.length > 1 ? 's' : ''} trouvé{randomizedFilteredProducts.length > 1 ? 's' : ''}
            {selectedCategory !== 'Tous' && ` dans "${selectedCategory}"`}
            {searchTerm && ` pour "${searchTerm}"`}
          </div>
          <div style={styles.statsText}>
            Stock total: {randomizedFilteredProducts.reduce((sum, product) => sum + product.stock, 0)} unités
          </div>
        </div>

        {randomizedFilteredProducts.length > 0 ? (
          <div style={styles.productsGrid}>
            {randomizedFilteredProducts.map((product, index) => (
              <ProductListCard 
                key={`${product.name}-${index}`} 
                product={product} 
                onClick={handleProductClick}
              />
            ))}
          </div>
        ) : (
          <div style={styles.noResults}>
            <h3>Aucun produit trouvé</h3>
            <p>Essayez de modifier vos critères de recherche ou de sélectionner une autre catégorie.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;