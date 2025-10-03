import React, { useState, useEffect } from "react";

export default function Store() {
  const [products] = useState([
    { id: 1, name: "Ноутбук", price: 350000 },
    { id: 2, name: "Телефон", price: 200000 },
    { id: 3, name: "Наушники", price: 30000 },
  ]);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart([...cart, product]);
  }

  function clearCart() {
    setCart([]);
  }

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div>
      <h2>🛒 Мини-магазин</h2>
      {products.map((p) => (
        <div key={p.id}>
          {p.name} — {p.price} ₸
          <button onClick={() => addToCart(p)}>Добавить</button>
        </div>
      ))}
      <hr />
      <h3>Корзина ({cart.length})</h3>
      <button onClick={clearCart}>Очистить</button>
      <ul>
        {cart.map((p, i) => (
          <li key={i}>{p.name}</li>
        ))}
      </ul>
      <p>💰 Общая сумма: {total} ₸</p>
    </div>
  );
}
