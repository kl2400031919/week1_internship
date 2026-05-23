import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Card from "../components/Card";
import Button from "../components/Button";
import Form from "../components/Form";

function ComponentsPractice() {
  const products = [
    {
      id: 1,
      name: "React Basics",
      price: 299,
      description: "Learn components, props and JSX."
    },
    {
      id: 2,
      name: "JavaScript Guide",
      price: 399,
      description: "Understand functions, arrays and objects."
    },
    {
      id: 3,
      name: "CSS Design",
      price: 249,
      description: "Improve layouts, colors and responsiveness."
    }
  ];

  const [cart, setCart] = useState([]);
  const [showForm, setShowForm] = useState(true);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div className="page">
      <Header title="Advanced React Components Practice" />

      <div className="card">
        <h2>Component Concepts Used</h2>
        <p>
          This page demonstrates reusable components, props, state, event
          handling, conditional rendering, and list rendering.
        </p>
      </div>

      <h2 className="section-title">Course Cards</h2>

      <div className="blog-grid">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <h3>₹{product.price}</h3>

            <Button
              text="Add to Cart"
              onClick={() => addToCart(product)}
            />
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Cart Summary</h2>

        {cart.length === 0 ? (
          <p>No items added yet.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <p>
                  {item.name} - ₹{item.price}
                </p>
                <button className="remove-btn" onClick={() => removeItem(index)}>
                  Remove
                </button>
              </div>
            ))}

            <h3>
              Total: ₹
              {cart.reduce((total, item) => total + item.price, 0)}
            </h3>
          </>
        )}
      </div>

      <div className="card">
        <h2>Form Component</h2>
        <Button
          text={showForm ? "Hide Form" : "Show Form"}
          onClick={() => setShowForm(!showForm)}
        />

        {showForm ? <Form /> : <p>Form is hidden using conditional rendering.</p>}
      </div>

      <Card
        heading="Reusable Card Component"
        description="This card receives heading and description using props."
      />

      <Footer />
    </div>
  );
}

export default ComponentsPractice;