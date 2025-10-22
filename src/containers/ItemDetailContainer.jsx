import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "../components/ItemDetail.jsx";
import { fetchProductById } from "../data/products.js";

export default function ItemDetailContainer() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ok = true;
    (async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        if (ok) setItem(data);
      } catch (e) {
        console.error("Error cargando item:", e);
        if (ok) setItem(null);
      } finally {
        if (ok) setLoading(false);
      }
    })();
    return () => { ok = false; };
  }, [id]);

  if (loading) return <p style={{ padding: "1rem" }}>Cargando...</p>;
  if (!item) return <p style={{ padding: "1rem" }}>Producto no encontrado.</p>;

  return (
    <section style={{ padding: "1rem" }}>
      <ItemDetail item={item} />
    </section>
  );
}

