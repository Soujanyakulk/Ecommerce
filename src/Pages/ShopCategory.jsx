// src/Pages/ShopCategory.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import './CSS/ShopCategory.css';
import { ShopContext } from '../Context/ShopContext'; // Assuming you're using context for managing product data
import Item from '../Components/Item/Item'; // Assuming you have an Item component to display individual products
import dropdown_icon from '../Components/Assets/dropdown_icon.png'; 

const ShopCategory = (props) => {
  // Get all products from context (or props if you're passing the data through props)
  const { all_product } = useContext(ShopContext);

  // Filter products based on category (women, men, kids)
  const filteredProducts = all_product.filter(
    (item) => item.category.toLowerCase() === props.category.toLowerCase()
  );

  // If user is not logged in, display login prompt
  if (!props.isLoggedIn) {
    return (
      <div className="login-prompt">
        <p>
          Please <Link to="/login">log in</Link> to view products in the {props.category} category.
        </p>
      </div>
    );
  }

  return (
    <div className="shop-category">
      {/* Display Banner */}
      <img className="shopcategory-banner" src={props.banner} alt={`${props.category} banner`} />

      {/* Sorting and Index Information */}
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing {filteredProducts.length} </span> out of {filteredProducts.length} products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt="Sort dropdown" />
        </div>
      </div>

      {/* Display filtered products */}
      <div className="shopcategory-products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <Item
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        ) : (
          <p>No products available in this category.</p>
        )}
      </div>
      <div className="shopcategory-loadmore">
        Explore More
      </div>
    </div>
  );
};

export default ShopCategory;
