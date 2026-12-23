import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import Status from '../components/Status.jsx';
import useFetch from '../hooks/useFetch.js';

export default function Home() {
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const categories = useFetch('/products/categories');
  const products = useFetch(
    category ? `/products/category/${encodeURIComponent(category)}` : '/products'
  );

  const visible = (products.data ?? []).filter((product) =>
    product.title.toLowerCase().includes(search.trim().toLowerCase())
  );
  if (sort) {
    visible.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price));
  }

  return (
    <>
      <h1>Products</h1>
      <div className="filters">
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.data?.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
        <select aria-label="Sort by price" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Default order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      <Status loading={products.loading} error={products.error} />
      {products.data && visible.length === 0 && <p>No products match your search.</p>}
      <div className="grid">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
