import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";

export function CartPage() {
  
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const total = items.reduce((sum, item) => sum + item.product.price * 56 * item.quantity, 0);
  
  return <main className="container page">
            <div className="section-heading"><div>
            
            <h1>Your cart</h1>
            
            <p>Review the items you want to buy.</p>
            
            </div>
              <Link to="/" className="back-link">Continue shopping</Link>
            </div>{items.length === 0 ? 
                <Card className="empty-cart">              
                    <h2>Your cart is empty</h2>                    
                    <p>Looks like you haven't added anything yet.</p>                    
                    <Link to="/">
                        <Button>Browse products</Button>
                    </Link>
                </Card> : 
                
                <div className="cart-layout">
                  <div className="cart-items">{items.map(({ product, quantity }) => <Card className="cart-item" key={product.id}>
                    <img src={product.image} alt={product.title} />
                      <div className="cart-item-info"><Link to={`/products/${product.id}`}>{product.title}
                        </Link><strong>₱{(product.price * 56).toFixed(2)}</strong>
                          <div className="quantity"><Button variant="outline" onClick={() => updateQuantity(product.id, quantity - 1)} aria-label="Decrease quantity">−
                            </Button>
                              <span>{quantity}</span>
                            <Button variant="outline" onClick={() => updateQuantity(product.id, quantity + 1)} aria-label="Increase quantity">+
                            </Button><button className="remove" onClick={() => removeFromCart(product.id)}>Remove</button></div></div></Card>)}
                            </div>
                            
                            <Card className="summary">
                              <h2>Order summary</h2>
                                <div className="summary-line">
                                    <span>Subtotal</span><strong>₱{total.toFixed(2)}</strong>
                                </div>
                                
                                <div className="summary-line">
                                    <span>Shipping</span><span>Free</span>
                                </div><hr/>
                                
                                <div className="summary-line total">
                                  <span>Total</span><strong>₱{total.toFixed(2)}</strong>
                                </div>
                                
                                <Button className="checkout" 
                                  onClick={() => alert("This is a demo store. Checkout is not connected yet.")}>
                                      Checkout
                                </Button>

                                </Card>
                </div>}
          </main>;
}
