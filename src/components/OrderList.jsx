import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOrders } from '../context/OrderContext'
import './OrderList.css'

function OrderList() {
  const navigate = useNavigate()
  const { orders, deleteOrder, toggleFavorite } = useOrders()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredOrders = orders.filter(order => {
    const matchesSearch =
      order.vendorName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.origin?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = filterType === 'all' || order.matchaType === filterType
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      deleteOrder(id)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <div className="order-list-container">
      <div className="list-header">
        <h2>Matcha Orders</h2>
        <button className="btn btn-primary" onClick={() => navigate('/add')}>
          Add New Order
        </button>
      </div>

      <div className="filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search by vendor, product, or origin..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="filter-select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="ceremonial">Ceremonial</option>
          <option value="premium">Premium</option>
          <option value="culinary">Culinary</option>
          <option value="organic">Organic</option>
          <option value="other">Other</option>
        </select>

        <select
          className="filter-select"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="unopened">Unopened</option>
          <option value="open">Open</option>
          <option value="finished">Finished</option>
        </select>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="empty-state">
          <p>No orders found. Add your first matcha order!</p>
        </div>
      ) : (
        <div className="orders-grid">
          {filteredOrders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-card-header">
                <h3>{order.productName}</h3>
                <button
                  className={`favorite-btn ${order.isFavorite ? 'active' : ''}`}
                  onClick={() => toggleFavorite(order.id)}
                  title="Toggle favorite"
                >
                  {order.isFavorite ? '★' : '☆'}
                </button>
              </div>

              <div className="order-details">
                <p><strong>Vendor:</strong> {order.vendorName}</p>
                <p><strong>Type:</strong> {order.matchaType}</p>
                <p><strong>Purchase Date:</strong> {formatDate(order.purchaseDate)}</p>
                <p><strong>Price:</strong> ${order.price}</p>
                <p><strong>Quantity:</strong> {order.quantity}g</p>
                <p><strong>Remaining:</strong> {order.remainingQuantity}g</p>
                {order.origin && <p><strong>Origin:</strong> {order.origin}</p>}
                {order.region && <p><strong>Region:</strong> {order.region}</p>}
                <p><strong>Status:</strong> <span className={`status-badge ${order.status}`}>{order.status}</span></p>
                {order.rating && (
                  <p><strong>Rating:</strong> {'★'.repeat(order.rating)}{'☆'.repeat(5 - order.rating)}</p>
                )}
                {order.flavorNotes && (
                  <p className="flavor-notes"><strong>Notes:</strong> {order.flavorNotes}</p>
                )}
              </div>

              <div className="order-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate(`/edit/${order.id}`)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(order.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default OrderList
