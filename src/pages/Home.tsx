import React, { useState, useEffect } from 'react';
import { useTheme } from '../ThemeContext';
import { productsApi, type Product } from '../services/api';
import styles from './Home.module.css';
import layoutStyles from '../components/Layout.module.css';

const Home: React.FC = () => {
  const { theme } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productsApi.getAllProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const renderContent = () => {
    if (loading) {
      return <div className={styles.loadingSpinner}>Loading products...</div>;
    }

    if (error) {
      return <div className={styles.errorMessage}>{error}</div>;
    }

    return (
      <div className={styles.productGrid}>
        {products.map((product) => (
          <div key={product.id} className={styles.productCard}>
            <img 
              src={product.image} 
              alt={product.title} 
              className={styles.productImage}
            />
            <h3 className={styles.productTitle}>{product.title}</h3>
            <div className={styles.productPrice}>${product.price}</div>
            <div className={styles.productRating}>
              <span className={styles.starRating}>★</span>
              {product.rating.rate} ({product.rating.count} reviews)
            </div>
          </div>
        ))}
      </div>
    );
  };

  switch (theme.layout) {
    case 'sidebar':
      return (
        <div className={layoutStyles.pageContainer}>
          <div className={layoutStyles.sidebarLayout}>
            <aside className={layoutStyles.sidebar}>
              <h2>Categories</h2>
              <nav>
                <ul>
                  <li>All Products</li>
                  <li>Electronics</li>
                  <li>Clothing</li>
                  <li>Home & Garden</li>
                  <li>Sports</li>
                </ul>
              </nav>
            </aside>
            <main className={layoutStyles.mainContent}>
              <div className="content-header">
                <h1>Welcome to Hipster Store</h1>
                <p>Discover amazing products with our unique themes</p>
              </div>
              {renderContent()}
            </main>
          </div>
        </div>
      );

    case 'grid':
      return (
        <div className={layoutStyles.pageContainer}>
          <div className={layoutStyles.gridLayout}>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemHero}`}>
              <h2>Welcome to Hipster Store</h2>
              <p>Discover amazing products with our unique themes</p>
            </div>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemFeature}`}>
              <h3>Featured Products</h3>
              <p>Check out our latest arrivals</p>
            </div>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemInfo}`}>
              <h3>Product Categories</h3>
              <ul>
                <li>Electronics</li>
                <li>Clothing</li>
                <li>Home & Garden</li>
                <li>Sports</li>
              </ul>
            </div>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemFooter}`}>
              {renderContent()}
            </div>
          </div>
        </div>
      );

    default: // minimalist
      return (
        <div className={layoutStyles.pageContainer}>
          <div className={layoutStyles.minimalistContent}>
            <div className="minimalist-header">
              <h2>Welcome to Hipster Store</h2>
              <p>Discover amazing products with our unique themes</p>
            </div>
            {renderContent()}
          </div>
        </div>
      );
  }
};

export default Home; 