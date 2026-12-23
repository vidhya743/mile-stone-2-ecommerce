import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, total, setQuantity } = useCart();

  if (items.length === 0) {
    return <p>Your cart is empty. <Link to="/">Continue Shopping</Link></p>;
  }

  return (
    <>
      <h1>Your cart</h1>
      <ul className="cart">
        {items.map((item) => (
          <li key={item.id}>
            <img src={item.image} alt="" />
            <div className="info">
              <Link to={`/product/${item.id}`}>{item.title}</Link>
              <p>${item.price.toFixed(2)} each</p>
            </div>
            <div className="quantity">
              <button aria-label={`Decrease ${item.title}`} onClick={() => setQuantity(item.id, item.quantity - 1)}>−</button>
              <span>{item.quantity}</span>
              <button aria-label={`Increase ${item.title}`} onClick={() => setQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            <button onClick={() => setQuantity(item.id, 0)}>Remove</button>
          </li>
        ))}
      </ul>
      <h2>Grand total: ${total.toFixed(2)}</h2>
    </>
  );
}
