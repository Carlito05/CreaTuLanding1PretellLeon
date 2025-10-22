import { useState } from "react";

export default function ItemCount({ stock, initial = 1, onAdd }) {
  const [qty, setQty] = useState(initial);

  function inc() {
    if (qty < stock) setQty(qty + 1);
  }
  function dec() {
    if (qty > 1) setQty(qty - 1);
  }
  function add() {
    if (onAdd) onAdd(qty);
  }

  return (
    <div style={{ marginTop: "1rem" }}>
      <button onClick={dec}>-</button>
      <span style={{ margin: "0 1rem" }}>{qty}</span>
      <button onClick={inc}>+</button>
      <br />
      <button onClick={add} style={{ marginTop: "0.5rem" }}>
        Agregar al carrito
      </button>
    </div>
  );
}



