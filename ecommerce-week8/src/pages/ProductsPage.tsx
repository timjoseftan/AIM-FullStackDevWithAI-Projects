import { useEffect, useState } from "react";
import { getProducts } from "../api";
import type { Product } from "../types";
import { ProductCard } from "../components/ProductCard";


export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { getProducts().then(setProducts).catch((reason: Error) => setError(reason.message)).finally(() => setLoading(false)); }, []);
  
  return <main className="container page">
            <section className="hero">
              <p className="eyebrow">
                Data Used is From https://fakestoreapi.com/products/ 
                <br/><br/>
                UI was designed with AI's help
              </p>      
            </section>
            
            {loading && <p>Loading products...</p>}
            {error && <p className="error">{error}</p>}
            
            <div className="product-grid">
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          </main>;
}
