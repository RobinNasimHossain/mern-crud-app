import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteProduct, fetchProduct } from '../api/products.js';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchProduct(id);
        if (!cancelled) setProduct(data);
      } catch (err) {
        if (!cancelled) setError(err.response?.data?.message || 'Failed to load product');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete');
    }
  };

  if (loading) return <p className="muted">Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!product) return null;

  return (
    <article className="detail">
      {product.imageUrl ? (
        <img src={product.imageUrl} alt={product.name} className="detail-image" />
      ) : (
        <div className="detail-image placeholder">No image</div>
      )}
      <div>
        <h2>{product.name}</h2>
        <p className="muted">
          {product.category} &middot; Stock: {product.stock}
        </p>
        <p className="price large">${Number(product.price).toFixed(2)}</p>
        <p>{product.description || 'No description.'}</p>
        <div className="form-actions">
          <Link to={`/products/${product._id}/edit`} className="btn btn-primary">
            Edit
          </Link>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
          <Link to="/" className="btn">
            Back
          </Link>
        </div>
      </div>
    </article>
  );
}
