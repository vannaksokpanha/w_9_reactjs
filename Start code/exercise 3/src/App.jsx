import React, { useState } from "react";
import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];

export default function App() {
  const [orders, setOrders] = useState(ORDERS);

  const calculateTotal = () => {
    return orders.reduce((total, order) => {
      return total + (order.price * order.quantity);
    }, 0);
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 0) return; 
    const updatedOrders = [...orders];
    updatedOrders[index] = {
      ...updatedOrders[index],
      quantity: newQuantity
    };
    setOrders(updatedOrders);
  };
  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((order, index) => (
          <OrderCard 
            key={index}
            product={order.product}
            price={order.price}
            quantity={order.quantity}
            onIncrease={() => updateQuantity(index, order.quantity + 1)}
            onDecrease={() => updateQuantity(index, order.quantity - 1)}
          />
        ))}
      </div>
      <CheckoutButton total={calculateTotal()} />
    </>
  );
}