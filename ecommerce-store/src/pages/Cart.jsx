import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const { cart, removeFromCart, updateQuantity, grandTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty 🛒</h2>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />

          <div>
            <h3>{item.title}</h3>
            <p>${item.price.toFixed(2)}</p>

            <button onClick={() => updateQuantity(item.id, -1)}>
              -
            </button>

            <span> {item.quantity} </span>

            <button onClick={() => updateQuantity(item.id, 1)}>
              +
            </button>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>

          <h3>${(item.price * item.quantity).toFixed(2)}</h3>
        </div>
      ))}

      <h2>Grand Total: ${grandTotal.toFixed(2)}</h2>

      <Link to="/">Continue Shopping</Link>
    </div>
  );
}

export default Cart;