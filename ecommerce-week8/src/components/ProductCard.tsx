import { Link } from "react-router-dom";
import type { Product } from "../types";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";
import { useCartStore } from "../store/cartStore";


export function ProductCard({ product }: { product: Product }) {

  const addToCart = useCartStore((state) => state.addToCart);
  
  return <Card className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.title} className="product-image" />
      </Link>
      
      <div className="product-info">
        <p className="category">{product.category}</p>
        <Link to={`/products/${product.id}`} className="product-title">{product.title}</Link>
        <div className="product-bottom">
          <strong>₱{(product.price * 56).toFixed(2)}</strong>
          <Button onClick={() => addToCart(product)}>Add</Button>
        </div>
      </div>
    </Card>
}
