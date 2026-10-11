import React from 'react';
import { Link } from 'react-router-dom';
import './Shop.css';

const Shop: React.FC = () => {
  return (
    <div className="shop-page">
      <main className="shop-main">
        <section className="shop-content">
          <header className="shop-header">
            <p className="shop-eyebrow">Northstar Politics</p>
            <h1 className="shop-title">Shop</h1>
            <p className="shop-intro">Take a little piece of Northstar with you.</p>
          </header>

          <div className="shop-product">
            <div className="shop-gallery">
              <figure className="shop-photo shop-photo-main">
                <img
                  src="/images/3%20mugs.jpeg"
                  alt="Three red and white Northstar mugs on the podcast table"
                />
              </figure>
              <figure className="shop-photo shop-photo-secondary">
                <img
                  src="/images/sean%20and%20noah%20mug.jpeg"
                  alt="Sean and Noah holding Northstar mugs"
                />
              </figure>
            </div>

            <div className="shop-product-details">
              <h2>Northstar Mug</h2>
              <p className="shop-stock">Out of stock</p>
              <p className="shop-product-copy">
                More is coming soon.
              </p>
              <p className="shop-support-note">
                If you want to be ahead of the latest drops,{' '}
                <Link to="/support">support us monthly</Link>.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Shop;
