import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteProduct, fetchProducts } from '../api/products.js';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchProducts({ search: search || undefined, sort: sort || undefined });
      setProducts(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete product');
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();
    load();
  };

  return (
    <section>
      <div className="toolbar">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort: newest</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="name_asc">Name: A to Z</option>
          </select>
          <button type="submit" className="btn">
            Apply
          </button>
        </form>
      </div>

      {loading && <p className="muted">Loading products...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && products.length === 0 && (
        <div className="empty-state">
          <p>No products yet.</p>
          <Link to="/products/new" className="btn btn-primary">
            Create your first product
          </Link>
        </div>
      )}

      <div className="product-grid">
        {products.map((product) => (
          <article key={product._id} className="card">
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} className="card-image" />
            ) : (
              <div className="card-image placeholder">No image</div>
            )}
            <div className="card-body">
              <h3>
                <Link to={`/products/${product._id}`}>{product.name}</Link>
              </h3>
              <p className="muted small">
                {product.category} &middot; Stock: {product.stock}
              </p>
              <p className="price">${Number(product.price).toFixed(2)}</p>
              <p className="description">{product.description || 'No description.'}</p>
              <div className="card-actions">
                <Link to={`/products/${product._id}/edit`} className="btn">
                  Edit
                </Link>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDelete(product._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
