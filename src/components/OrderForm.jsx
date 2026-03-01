import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useOrders } from '../context/OrderContext'
import './OrderForm.css'

function OrderForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addOrder, updateOrder, getOrderById } = useOrders()
  const isEditMode = Boolean(id)

  const [formData, setFormData] = useState({
    vendorName: '',
    matchaType: 'ceremonial',
    productName: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    price: '',
    quantity: '',
    remainingQuantity: '',
    origin: '',
    region: '',
    openedDate: '',
    expiryDate: '',
    rating: 3,
    flavorNotes: '',
    photoUrl: '',
    isFavorite: false,
    status: 'unopened'
  })

  useEffect(() => {
    if (isEditMode) {
      const order = getOrderById(id)
      if (order) {
        setFormData({
          ...order,
          purchaseDate: order.purchaseDate?.split('T')[0] || '',
          openedDate: order.openedDate?.split('T')[0] || '',
          expiryDate: order.expiryDate?.split('T')[0] || ''
        })
      }
    }
  }, [id, isEditMode, getOrderById])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const orderData = {
      ...formData,
      price: parseFloat(formData.price) || 0,
      quantity: parseFloat(formData.quantity) || 0,
      remainingQuantity: parseFloat(formData.remainingQuantity || formData.quantity) || 0,
      rating: parseInt(formData.rating) || 3
    }

    if (isEditMode) {
      updateOrder(id, orderData)
    } else {
      addOrder(orderData)
    }

    navigate('/orders')
  }

  return (
    <div className="order-form-container">
      <h2>{isEditMode ? 'Edit Order' : 'Add New Order'}</h2>
      <form onSubmit={handleSubmit} className="order-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="vendorName">Vendor Name *</label>
            <input
              type="text"
              id="vendorName"
              name="vendorName"
              value={formData.vendorName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="productName">Product Name *</label>
            <input
              type="text"
              id="productName"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="matchaType">Matcha Type</label>
            <select
              id="matchaType"
              name="matchaType"
              value={formData.matchaType}
              onChange={handleChange}
            >
              <option value="ceremonial">Ceremonial</option>
              <option value="premium">Premium</option>
              <option value="culinary">Culinary</option>
              <option value="organic">Organic</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="purchaseDate">Purchase Date</label>
            <input
              type="date"
              id="purchaseDate"
              name="purchaseDate"
              value={formData.purchaseDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price ($)</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              step="0.01"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity (g)</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="remainingQuantity">Remaining Quantity (g)</label>
            <input
              type="number"
              id="remainingQuantity"
              name="remainingQuantity"
              value={formData.remainingQuantity}
              onChange={handleChange}
              min="0"
              placeholder={formData.quantity}
            />
          </div>

          <div className="form-group">
            <label htmlFor="origin">Origin</label>
            <input
              type="text"
              id="origin"
              name="origin"
              value={formData.origin}
              onChange={handleChange}
              placeholder="e.g., Japan"
            />
          </div>

          <div className="form-group">
            <label htmlFor="region">Region</label>
            <input
              type="text"
              id="region"
              name="region"
              value={formData.region}
              onChange={handleChange}
              placeholder="e.g., Uji, Shizuoka"
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="unopened">Unopened</option>
              <option value="open">Open</option>
              <option value="finished">Finished</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="openedDate">Opened Date</label>
            <input
              type="date"
              id="openedDate"
              name="openedDate"
              value={formData.openedDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="expiryDate">Expiry Date</label>
            <input
              type="date"
              id="expiryDate"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating (1-5)</label>
            <input
              type="number"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              min="1"
              max="5"
            />
          </div>

          <div className="form-group">
            <label htmlFor="photoUrl">Photo URL</label>
            <input
              type="url"
              id="photoUrl"
              name="photoUrl"
              value={formData.photoUrl}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="flavorNotes">Flavor Notes</label>
          <textarea
            id="flavorNotes"
            name="flavorNotes"
            value={formData.flavorNotes}
            onChange={handleChange}
            rows="4"
            placeholder="Describe the flavor profile..."
          />
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="isFavorite"
              checked={formData.isFavorite}
              onChange={handleChange}
            />
            Mark as Favorite
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditMode ? 'Update Order' : 'Add Order'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/orders')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default OrderForm
