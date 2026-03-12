import React from "react";

export default function OrderCard({ product, price, quantity, onIncrease, onDecrease }) {
  const itemTotal = price * quantity;

  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>${price} each</small>
      </div>

      <div className="order-quantity">
        <button className="order-button" onClick={onDecrease}>-</button>
        <h4>{quantity}</h4>
        <button className="order-button" onClick={onIncrease}>+</button>
      </div>
      
      <div className="order-total">
        <small>Total: ${itemTotal.toFixed(2)}</small>
      </div>
    </div>
  );
}