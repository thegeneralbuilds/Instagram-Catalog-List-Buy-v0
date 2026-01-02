import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

// Sale items
const saleProducts = [
  {
    id: 1,
    name: "Vintage Denim Jacket",
    price: "₹800",
    image: "https://via.placeholder.com/300x300?text=Denim+Jacket",
  },
  {
    id: 2,
    name: "Floral Dress",
    price: "₹650",
    image: "https://via.placeholder.com/300x300?text=Floral+Dress",
  },
  {
    id: 3,
    name: "Vintage Band Tee",
    price: "₹400",
    image: "https://via.placeholder.com/300x300?text=Band+Tee",
  },
  {
    id: 4,
    name: "Leather Jacket",
    price: "₹1200",
    image: "https://via.placeholder.com/300x300?text=Leather+Jacket",
  },
];

function Home() {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/${category.toLowerCase()}`);
  };

  const instagramHandle = "your_instagram_handle";
  const handleBuyClick = (productName) => {
    window.open(`https://www.instagram.com/direct/t/${instagramHandle}`, "_blank");
  };

  return (
    <div className="home-page">
      {/* Banner */}
      <header className="banner">
        <h1>The General Store</h1>
        <p>Premium Vintage & Thrifted Clothing</p>
      </header>

      {/* Category Buttons */}
      <div className="category-buttons">
        <button className="cat-btn men-btn" onClick={() => handleCategoryClick("men")}>
          👕 Men
        </button>
        <button className="cat-btn women-btn" onClick={() => handleCategoryClick("women")}>
          👗 Women
        </button>
        <button className="cat-btn sold-btn" onClick={() => handleCategoryClick("sold")}>
          ✓ Sold
        </button>
        <button className="cat-btn reviews-btn" onClick={() => handleCategoryClick("reviews")}>
          ⭐ Reviews
        </button>
      </div>

      {/* Sale Section */}
      <section className="sale-section">
        <h2 className="sale-heading">Sale</h2>
        <div className="sale-grid">
          {saleProducts.map(product => (
            <div key={product.id} className="sale-card">
              <div className="sale-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="sale-info">
                <h3>{product.name}</h3>
                <p className="sale-price">{product.price}</p>
                <button 
                  className="sale-buy-btn"
                  onClick={() => handleBuyClick(product.name)}
                >
                  Buy via Instagram
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;

