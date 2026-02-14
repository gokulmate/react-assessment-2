import React, { Component } from "react";
import '../App.css';

import products from './products'; 

class EcommerceStore extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedCategory: "All",
      products: products, // imported array
    };
  }
  
  render() {
    const { products, selectedCategory } = this.state;
    const categories = ["All", "Phones", "Shoes", "Watches", "Clothes"];

    const filteredProducts =
      selectedCategory === "All"  // all click kelyavar  user la all products disel 
        ? products
        : products.filter((p) => p.category === selectedCategory); // Ani p category click lelyavar  user la specific product disel(shoes) 

    return (
      <div className="container">
        <h1>E-Commerce Store</h1>

         {/*Category Buttons*/} 
        <div className="category-buttons">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => this.setState({ selectedCategory: cat })}
              style={{
                margin: "5px",
                padding: "8px 15px",
                backgroundColor: selectedCategory === cat ? "blue" : "lightgray",
                color: selectedCategory === cat ? "white" : "black",
                border: "none",
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="products-container">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <img
                  src={product.image + "?w=300&h=300&fit=crop"}
                  alt={product.name}
                  className="img-fluid mb-2"
                />
                <h5>{product.name}</h5>
                <p>{product.category}</p>
                <p>₹{product.price.toLocaleString()}</p>
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </div>
    );
  }
}

export default EcommerceStore;
