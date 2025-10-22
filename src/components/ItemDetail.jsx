import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";

function ItemDetail({ item }) {
  const { addItem } = useCart();

  if (!item) return <p style={{ padding: "1rem" }}>Producto no encontrado.</p>;

  function handleAdd(qty) {
    addItem(item, qty);
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h2>{item.title}</h2>
      <img src={item.img} alt={item.title} style={{ width: "300px", borderRadius: "8px" }} />
      <p>{item.description}</p>
      <p>Precio: ${item.price}</p>
      <p>Stock disponible: {item.stock}</p>
      <ItemCount stock={item.stock} onAdd={handleAdd} />
    </div>
  );
}

export default ItemDetail;


