import { useMemo, useState } from "react";
import { createOrder } from "../data/orders";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, totalPrice, clear } = useCart();
  const total = useMemo(() => totalPrice, [totalPrice]);

  const [buyer, setBuyer] = useState({ name: "", phone: "", email: "", email2: "" });
  const [saving, setSaving] = useState(false);
  const [orderId, setOrderId] = useState("");

  const disabled =
    saving ||
    !buyer.name.trim() ||
    !buyer.phone.trim() ||
    !buyer.email.trim() ||
    buyer.email !== buyer.email2 ||
    items.length === 0;

  async function onSubmit(e) {
    e.preventDefault();
    if (disabled) return;
    setSaving(true);
    try {
      const id = await createOrder({
        buyer: { name: buyer.name, phone: buyer.phone, email: buyer.email },
        items,
        total,
      });
      setOrderId(id);
      clear();
    } catch (err) {
      alert("Error al crear la orden");
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  if (orderId) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>Gracias por tu compra</h2>
        <p>Este es el ID de tu orden:</p>
        <pre style={{ background: "#f5f5f5", padding: "1rem" }}>{orderId}</pre>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", maxWidth: 520 }}>
      <h2>Checkout</h2>

      {items.length === 0 ? (
        <p>Carrito vacio.</p>
      ) : (
        <div style={{ margin: "1rem 0" }}>
          <h4>Resumen</h4>
          <ul>
            {items.map((it) => (
              <li key={it.id}>
                {it.title} x {it.quantity} — ${Number(it.price) * Number(it.quantity)}
              </li>
            ))}
          </ul>
          <p><b>Total: ${total.toFixed(2)}</b></p>
        </div>
      )}

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
        <input placeholder="Nombre" value={buyer.name} onChange={(e) => setBuyer({ ...buyer, name: e.target.value })} />
        <input placeholder="Telefono" value={buyer.phone} onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })} />
        <input placeholder="Email" type="email" value={buyer.email} onChange={(e) => setBuyer({ ...buyer, email: e.target.value })} />
        <input placeholder="Repite tu Email" type="email" value={buyer.email2} onChange={(e) => setBuyer({ ...buyer, email2: e.target.value })} />
        <button type="submit" disabled={disabled}>{saving ? "Creando orden..." : "Confirmar compra"}</button>
      </form>
    </div>
  );
}



