import { Link, useParams } from 'react-router-dom';
import Status from '../components/Status.jsx';
import { useCart } from '../context/CartContext.jsx';
import useFetch from '../hooks/useFetch.js';

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(`/products/${encodeURIComponent(id)}`);
  const { addToCart } = useCart();

  if (loading || error) return <Status loading={loading} error={error} />;
  if (!product) return <p>Product not found. <Link to="/">Back to products</Link></p>;

  return (
    <>
      <Link to="/">← Back to products</Link>
      <article className="details">
        <img src={product.image} alt={product.title} />
        <div>
          <h1>{product.title}</h1>
          <p>Category: {product.category}</p>
          <p>★ {product.rating.rate} ({product.rating.count} ratings)</p>
          <p className="price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <button onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </article>
    </>
  );
}
