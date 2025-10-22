import { db } from "../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

const colRef = collection(db, "products");

export async function fetchProducts(categoryId) {
  if (categoryId) return fetchProductsByCategory(categoryId);
  const snap = await getDocs(colRef);
  return snap.docs.map(d => ({ id: d.data().id, _docId: d.id, ...d.data() }));
}

export async function fetchProductsByCategory(categoryId) {
  const q = query(colRef, where("category", "==", categoryId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.data().id, _docId: d.id, ...d.data() }));
}

export async function fetchProductById(id) {
  const q = query(colRef, where("id", "==", id));
  const snap = await getDocs(q);
  if (snap.empty) throw new Error("product not found");
  const d = snap.docs[0];
  return { id: d.data().id, _docId: d.id, ...d.data() };
}

export async function fetchCategories() {
  const snap = await getDocs(colRef);
  const set = new Set();
  snap.forEach(d => {
    const data = d.data();
    if (data && data.category) set.add(data.category);
  });
  return Array.from(set);
}



