import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Sold.css";

const soldProducts = [
  { id: 1, name: "Vintage Denim Jacket", price: "₹800", image: "https://via.placeholder.com/300x300?text=Denim+Jacket" },
  { id: 2, name: "Floral Dress", price: "₹650", image: "https://via.placeholder.com/300x300?text=Floral+Dress" },
  { id: 3, name: "Leather Jacket", price: "₹1200", image: "https://via.placeholder.com/300x300?text=Leather+Jacket" },
  { id: 4, name: "Classic Tee", price: "₹400", image: "https://via.placeholder.com/300x300?text=Classic+Tee" },
  { id: 5, name: "Vintage Saree", price: "₹750", image: "https://via.placeholder.com/300x300?text=Vintage+Saree" },
  { id: 6, name: "Corduroy Pants", price: "₹500", image: "https://via.placeholder.com/300x300?text=Corduroy+Pants" },
  { id: 7, name: "Band Tee", price: "₹350", image: "https://via.placeholder.com/300x300?text=Band+Tee" },
  { id: 8, name: "Checkered Shirt", price: "₹450", image: "https://via.placeholder.com/300x300?text=Checkered+Shirt" },
];

function Sold() {
  const navigate = useNavigate();

  return (
    <div className="sold-page">
      <button className="back-btn" onClick={() => navigate("/")}>← Back</button>
      
      <header className="sold-header">
        <h1>Sold Out Items</h1>
        <p>Check back soon for more items!</p>
      </header>

      <div className="sold-grid">
        {soldProducts.map(product => (
          <div key={product.id} className="sold-card">
            <div className="sold-image">
              <img src={product.image} alt={product.name} />
              <div className="sold-badge">SOLD</div>
            </div>
            <div className="sold-info">
              <p className="sold-price">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sold;
