import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../api";
import type { Product } from "../types";
import { useCartStore } from "../store/cartStore";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

export function ProductPage() {
  const { id = "" } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const addToCart = useCartStore((state) => state.addToCart);
  
  useEffect(() => { getProduct(id).then(setProduct).catch((reason: Error) => setError(reason.message)); }, [id]);
  
  if (error) return <main className="container page"><p className="error">{error}</p><Link to="/">Back to products</Link></main>;

  if (!product) return <main className="container page">Loading product...</main>;

  return <main className="container page">
            <Link to="/" className="back-link">
                Back to products   
            </Link>         
            <section className="detail-layout">
                <div className="detail-image">
                  <img src={product.image} alt={product.title} />
                </div>
                
                <div className="detail-info">
                  <Badge>{product.category}</Badge>
                  
                  <h1>{product.title}</h1>
                    <p className="rating"> {product.rating.rate} 
                      <span>({product.rating.count} reviews)</span>
                    </p>
                    
                  <h2 className="detail-price">{(product.price * 56).toFixed(2)}</h2>
                    <p className="description">
                      {product.description}
                    </p>
                <Button className="add-large" onClick={() => addToCart(product)}>Add to cart</Button>
                </div>
            </section>
          </main>;
}
