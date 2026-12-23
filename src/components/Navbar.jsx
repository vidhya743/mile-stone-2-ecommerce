import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { count } = useCart();
  return (
    <header className="navbar">
      <Link to="/" className="brand">MyStore</Link>
      <Link to="/cart">Cart <span className="badge">{count}</span></Link>
    </header>
  );
}
