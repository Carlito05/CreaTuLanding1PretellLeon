import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "../components/ItemList.jsx";
import { fetchProducts, fetchProductsByCategory } from "../data/products.js";

const ItemListContainer = ({ greeting }) => {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        const data = categoryId
          ? await fetchProductsByCategory(categoryId)
          : await fetchProducts();
        if (alive) setItems(data);
      } catch (e) {
        console.error("Error cargando productos:", e);
        if (alive) setItems([]);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [categoryId]);

  if (loading) return <p style={{ padding: "1rem" }}>Cargando...</p>;
  if (!items.length) return <p style={{ padding: "1rem" }}>No hay productos</p>;

  return (
    <section style={{ padding: "1rem" }}>
      {greeting && <h2>{greeting}</h2>}
      <ItemList items={items} />
    </section>
  );
};

export default ItemListContainer;

