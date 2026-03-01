import { useNavigate } from 'react-router-dom'
import { useOrders } from '../context/OrderContext'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const { orders, getStats } = useOrders()
  const stats = getStats()

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate))
    .slice(0, 5)

  const lowInventory = orders.filter(order => {
    const percentage = (order.remainingQuantity / order.quantity) * 100
    return percentage < 20 && percentage > 0
  })

  const expiringOrders = orders.filter(order => {
    if (!order.expiryDate) return false
    const daysUntilExpiry = Math.ceil(
      (new Date(order.expiryDate) - new Date()) / (1000 * 60 * 60 * 24)
    )
    return daysUntilExpiry > 0 && daysUntilExpiry <= 30
  })

  const topVendor = Object.entries(stats.favoriteVendors)
    .sort(([, a], [, b]) => b - a)[0]

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Total Orders</h3>
            <p className="stat-value">{stats.totalOrders}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Spent</h3>
            <p className="stat-value">${stats.totalSpent.toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🍵</div>
          <div className="stat-content">
            <h3>Active Inventory</h3>
            <p className="stat-value">{stats.activeInventory}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <h3>Top Vendor</h3>
            <p className="stat-value">{topVendor ? topVendor[0] : 'N/A'}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {lowInventory.length > 0 && (
          <div className="dashboard-section">
            <h3>Low Inventory Alerts</h3>
            <div className="alert-list">
              {lowInventory.map(order => (
                <div key={order.id} className="alert-item">
                  <strong>{order.productName}</strong>
                  <span>{order.remainingQuantity}g / {order.quantity}g remaining</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {expiringOrders.length > 0 && (
          <div className="dashboard-section">
            <h3>Expiring Soon</h3>
            <div className="alert-list">
              {expiringOrders.map(order => {
                const daysUntilExpiry = Math.ceil(
                  (new Date(order.expiryDate) - new Date()) / (1000 * 60 * 60 * 24)
                )
                return (
                  <div key={order.id} className="alert-item">
                    <strong>{order.productName}</strong>
                    <span>Expires in {daysUntilExpiry} days</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="dashboard-section">
          <div className="section-header">
            <h3>Recent Orders</h3>
            <button className="btn btn-primary" onClick={() => navigate('/orders')}>
              View All
            </button>
          </div>
          {recentOrders.length > 0 ? (
            <div className="recent-orders">
              {recentOrders.map(order => (
                <div key={order.id} className="recent-order-item">
                  <div className="order-info">
                    <strong>{order.productName}</strong>
                    <span className="vendor-name">{order.vendorName}</span>
                  </div>
                  <div className="order-meta">
                    <span>{formatDate(order.purchaseDate)}</span>
                    <span className="price">${order.price}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-message">No orders yet. Start tracking your matcha!</p>
          )}
        </div>
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="btn btn-primary" onClick={() => navigate('/add')}>
            Add New Order
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/inventory')}>
            Manage Inventory
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/analytics')}>
            View Analytics
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
