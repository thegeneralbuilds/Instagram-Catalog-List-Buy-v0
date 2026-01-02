import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Men.css";

const menProducts = [
  // Jeans
  { id: 1, name: "Blue Denim Jeans", subcategory: "Jeans", price: "₹600", image: "https://via.placeholder.com/300x300?text=Blue+Jeans" },
  { id: 2, name: "Black Skinny Jeans", subcategory: "Jeans", price: "₹550", image: "https://via.placeholder.com/300x300?text=Black+Jeans" },
  { id: 3, name: "Vintage Washed Jeans", subcategory: "Jeans", price: "₹650", image: "https://via.placeholder.com/300x300?text=Washed+Jeans" },
  
  // Shirts
  { id: 4, name: "Checkered Shirt", subcategory: "Shirts", price: "₹450", image: "https://via.placeholder.com/300x300?text=Checkered+Shirt" },
  { id: 5, name: "Denim Shirt", subcategory: "Shirts", price: "₹500", image: "https://via.placeholder.com/300x300?text=Denim+Shirt" },
  { id: 6, name: "Casual Button-up", subcategory: "Shirts", price: "₹400", image: "https://via.placeholder.com/300x300?text=Button+Shirt" },
  
  // Tees
  { id: 7, name: "Band Tee - Rock", subcategory: "Tees", price: "₹350", image: "https://via.placeholder.com/300x300?text=Band+Tee" },
  { id: 8, name: "Vintage Graphic Tee", subcategory: "Tees", price: "₹300", image: "https://via.placeholder.com/300x300?text=Graphic+Tee" },
  { id: 9, name: "Solid Color Tee", subcategory: "Tees", price: "₹250", image: "https://via.placeholder.com/300x300?text=Solid+Tee" },
];

const menSubcategories = ["All", "Jeans", "Shirts", "Tees"];

function Men() {
  const navigate = useNavigate();
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");
  
  // Randomize products on load
  const randomizedProducts = useMemo(() => {
    return [...menProducts].sort(() => Math.random() - 0.5);
  }, []);

  const filteredProducts = selectedSubcategory === "All"
    ? randomizedProducts
    : randomizedProducts.filter(p => p.subcategory === selectedSubcategory);

  const instagramHandle = "sikkim_theethriftstore2021";
  const handleBuyClick = (productName) => {
    window.open(`https://www.instagram.com/direct/t/${instagramHandle}`, "_blank");
  };

  return (
    <div className="men-page">
      <button className="back-btn" onClick={() => navigate("/")}>← Back</button>
      
      <header className="men-header">
        <h1>Men's Collection</h1>
        <p>Premium vintage & thrifted clothing for men</p>
      </header>

      <nav className="subcategory-nav">
        {menSubcategories.map(sub => (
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

export default Men;
