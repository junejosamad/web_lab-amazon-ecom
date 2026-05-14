import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState(0);
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      const fetchProduct = async () => {
        setLoading(true);
        try {
          const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
          setName(data.name);
          setPrice(data.price);
          setImageUrl(data.imageUrl);
          setCategory(data.category);
          setStock(data.stock);
          setDescription(data.description);
          setRating(data.rating || 0);
        } catch (err) {
          setError('Error fetching product');
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isEdit]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const productData = { name, price, imageUrl, category, stock, description, rating };

      if (isEdit) {
        await axios.put(`http://localhost:5000/api/products/${id}`, productData, config);
      } else {
        await axios.post('http://localhost:5000/api/products', productData, config);
      }
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-form-container">
      <h1 className="page-title">{isEdit ? 'Edit Product' : 'Create Product'}</h1>
      <button className="btn-back" onClick={() => navigate('/admin')}>Go Back</button>

      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}

      <form onSubmit={submitHandler} className="admin-form">
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input type="number" step="0.01" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
        </div>
        <div className="form-group">
          <label>Image URL</label>
          <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Category</label>
          <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Stock Count</label>
          <input type="number" value={stock} onChange={(e) => setStock(Number(e.target.value))} required />
        </div>
        <div className="form-group">
          <label>Rating (0-5)</label>
          <input type="number" step="0.1" min="0" max="5" value={rating} onChange={(e) => setRating(Number(e.target.value))} />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea rows="4" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
        </div>
        <button type="submit" className="btn-submit">
          {isEdit ? 'Update Product' : 'Create Product'}
        </button>
      </form>
    </div>
  );
};

export default AdminProductForm;
