import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Women.css";

const womenProducts = [
  // Bags
  { id: 1, name: "Vintage Leather Bag", subcategory: "Bags", price: "₹900", image: "https://via.placeholder.com/300x300?text=Leather+Bag" },
  { id: 2, name: "Canvas Tote Bag", subcategory: "Bags", price: "₹500", image: "https://via.placeholder.com/300x300?text=Tote+Bag" },
  { id: 3, name: "Crossbody Sling", subcategory: "Bags", price: "₹600", image: "https://via.placeholder.com/300x300?text=Sling+Bag" },
  
  // Tees
  { id: 4, name: "Graphic Tee - Floral", subcategory: "Tees", price: "₹350", image: "https://via.placeholder.com/300x300?text=Floral+Tee" },
  { id: 5, name: "Oversized Band Tee", subcategory: "Tees", price: "₹400", image: "https://via.placeholder.com/300x300?text=Band+Tee" },
  { id: 6, name: "Vintage Solid Tee", subcategory: "Tees", price: "₹300", image: "https://via.placeholder.com/300x300?text=Solid+Tee" },
  
  // Jackets
  { id: 7, name: "Denim Jacket", subcategory: "Jackets", price: "₹800", image: "https://via.placeholder.com/300x300?text=Denim+Jacket" },
  { id: 8, name: "Leather Jacket", subcategory: "Jackets", price: "₹1200", image: "https://via.placeholder.com/300x300?text=Leather+Jacket" },
  { id: 9, name: "Vintage Corduroy Jacket", subcategory: "Jackets", price: "₹700", image: "https://via.placeholder.com/300x300?text=Corduroy+Jacket" },
];

const womenSubcategories = ["All", "Bags", "Tees", "Jackets"];

function Women() {
  const navigate = useNavigate();
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");
  
  // Randomize products on load
  const randomizedProducts = useMemo(() => {
    return [...womenProducts].sort(() => Math.random() - 0.5);
  }, []);

  const filteredProducts = selectedSubcategory === "All"
    ? randomizedProducts
    : randomizedProducts.filter(p => p.subcategory === selectedSubcategory);

  const instagramHandle = "your_instagram_handle";
  const handleBuyClick = (productName) => {
    window.open(`https://www.instagram.com/direct/t/${instagramHandle}`, "_blank");
  };

  return (
    <div className="women-page">
      <button className="back-btn" onClick={() => navigate("/")}>← Back</button>
      
      <header className="women-header">
        <h1>Women's Collection</h1>
        <p>Premium vintage & thrifted clothing for women</p>
      </header>

      <nav className="subcategory-nav">
        {womenSubcategories.map(sub => (
          <button
            key={sub}
            className={`sub-btn ${selectedSubcategory === sub ? "active" : ""}`}
            onClick={() => setSelectedSubcategory(sub)}
          >
            {sub}
          </button>
        ))}
      </nav>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="price">{product.price}</p>
              <button 
                className="buy-btn"
                onClick={() => handleBuyClick(product.name)}
              >
                Buy via Instagram
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Women;
