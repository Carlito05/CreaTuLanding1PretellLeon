import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import CartWidget from "./CartWidget";
import biciplogo from "../assets/bicilogo.png";
import { fetchCategories } from "../data/products";

const NavBar = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let ok = true;
    (async () => {
      try {
        const cats = await fetchCategories();
        if (ok) setCategories(cats);
      } catch {
        if (ok) setCategories([]);
      }
    })();
    return () => { ok = false; };
  }, []);

    return (
<nav
  style={{
    backgroundColor: "#991010ff",
    color: "white",
    padding: "12px 24px",
    position: "sticky",
    top: 0,
    width: "100%",
    zIndex: 1000
  }}
>
  <div
    style={{
      maxWidth: 1200,
      margin: "0 auto",
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 16
    }}
  >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Link to="/">
              <img src={biciplogo} alt="logo" style={{ height: 72, width: "auto", display: "block" }} />
            </Link>
            <h1 style={{ margin: 0, fontSize: 44, lineHeight: 1, fontWeight: 700 }}>Bici Oso Shop</h1>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px", minHeight: 44 }}>
            <NavLink
              to="/"
              end
              style={({ isActive }) => ({
                textDecoration: isActive ? "underline" : "none",
                color: isActive ? "yellow" : "white",
                fontWeight: 600
              })}
            >
              Home
            </NavLink>

            {(categories && categories.length > 0 ? categories : [" "]).map((cat, i) =>
              cat.trim() ? (
                <NavLink
                  key={cat}
                  to={`/category/${cat}`}
                  style={({ isActive }) => ({
                    textDecoration: isActive ? "underline" : "none",
                    color: isActive ? "yellow" : "white",
                    fontWeight: 600
                  })}
                >
                  {cat}
                </NavLink>
              ) : (
                <span key={`placeholder-${i}`} style={{ display: "inline-block", width: 80 }} />
              )
            )}

            <CartWidget />
          </div>
        </div>
      </nav>
    );

};

export default NavBar;






