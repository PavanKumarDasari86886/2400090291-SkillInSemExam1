import React, { useState } from 'react';
import './ProductList.css'; // Create this file for styling

const products = [
  {
    id: 1,
    name: 'KL Hoodie',
    price: '₹899',
    shortDesc: 'Comfortable KL-branded hoodie.',
    fullDesc: 'This hoodie is made of 100% organic cotton. Perfect for KL winters and stylish outings.',
    image: 'https://via.placeholder.com/300x200?text=KL+Hoodie'
  },
  {
    id: 2,
    name: 'KL University Mug',
    price: '₹299',
    shortDesc: 'Official branded ceramic mug.',
    fullDesc: 'High-quality ceramic mug with the KL University logo. Microwave and dishwasher safe.',
    image: 'https://via.placeholder.com/300x200?text=KL+Mug'
  },
  {
    id: 3,
    name: 'KL Notebook',
    price: '₹149',
    shortDesc: 'Spiral notebook with KL branding.',
    fullDesc: '80 ruled pages. Lightweight and easy to carry. Ideal for lecture notes.',
    image: 'https://via.placeholder.com/300x200?text=KL+Notebook'
  }
];

function ProductList() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openPopup = (product) => {
    setSelectedProduct(product);
  };

  const closePopup = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="product-list-container">
      <h1>KL University Store</h1>
      <div className="product-list">
        {products.map(product => (
          <div key={product.id} className="product-card" onClick={() => openPopup(product)}>
            <h2>{product.name}</h2>
            <p>{product.price}</p>
            <p>{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={closePopup}>X</button>
            <h2>{selectedProduct.name}</h2>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <p><strong>Price:</strong> {selectedProduct.price}</p>
            <p>{selectedProduct.fullDesc}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductList;
