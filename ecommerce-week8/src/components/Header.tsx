import { Link, NavLink } from "react-router-dom";
import { useCartStore } from "../store/cartStore";


export function Header() {
  
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  return <header className="header">
            <div className="container header-inner">
              <Link to="/" className="brand">Week 8 Mini Project </Link>
              <nav>
                <NavLink to="/">Products</NavLink>
                <NavLink to="/cart" className="cart-link">
                  Cart <span className="cart-count">{count}</span>
                </NavLink>
              </nav>
            </div>
  </header>;
}
