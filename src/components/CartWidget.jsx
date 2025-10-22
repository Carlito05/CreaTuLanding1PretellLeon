import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartWidget() {
  const { totalQuantity } = useCart();
  return (
    <Link to="/checkout" style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "white" }}>
      🛒 <span style={{ marginLeft: 5 }}>{totalQuantity}</span>
    </Link>
  );
}
