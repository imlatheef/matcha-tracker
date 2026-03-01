import { useState } from 'react'
import { useOrders } from '../context/OrderContext'
import './InventoryTracker.css'

function InventoryTracker() {
  const { orders, updateInventory, updateOrder } = useOrders()
  const [updateAmount, setUpdateAmount] = useState({})

  const activeOrders = orders.filter(order =>
    order.status === 'open' || order.status === 'unopened'
  )

  const handleUpdateInventory = (orderId, currentRemaining) => {
    const amount = parseFloat(updateAmount[orderId])
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid amount')
      return
    }

    const newRemaining = Math.max(0, currentRemaining - amount)
    updateInventory(orderId, newRemaining)

    // Auto-update status to finished if empty
    if (newRemaining === 0) {
      updateOrder(orderId, { status: 'finished' })
    }

    setUpdateAmount({ ...updateAmount, [orderId]: '' })
  }

  const handleSetRemaining = (orderId, value) => {
    const amount = parseFloat(value)
    if (!isNaN(amount) && amount >= 0) {
      updateInventory(orderId, amount)

      // Auto-update status
      const order = orders.find(o => o.id === orderId)
      if (amount === 0 && order.status !== 'finished') {
        updateOrder(orderId, { status: 'finished' })
      }
    }
  }

  const getInventoryPercentage = (remaining, total) => {
    return ((remaining / total) * 100).toFixed(1)
  }

  const getStatusColor = (percentage) => {
    if (percentage >= 50) return '#4caf50'
    if (percentage >= 20) return '#ff9800'
    return '#f44336'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <div className="inventory-tracker">
      <h2>Inventory Tracker</h2>

      {activeOrders.length === 0 ? (
        <div className="empty-state">
          <p>No active inventory. All matcha orders are finished or you haven't added any yet.</p>
        </div>
      ) : (
        <div className="inventory-list">
          {activeOrders.map(order => {
            const percentage = getInventoryPercentage(order.remainingQuantity, order.quantity)
            const statusColor = getStatusColor(parseFloat(percentage))

            return (
              <div key={order.id} className="inventory-item">
                <div className="item-header">
                  <div>
                    <h3>{order.productName}</h3>
                    <p className="vendor">{order.vendorName}</p>
                  </div>
                  <div className="status-badge-inv">
                    {order.status}
                  </div>
                </div>

                <div className="inventory-details">
                  <div className="detail-row">
                    <span>Type:</span>
                    <span>{order.matchaType}</span>
                  </div>
                  {order.openedDate && (
                    <div className="detail-row">
                      <span>Opened:</span>
                      <span>{formatDate(order.openedDate)}</span>
                    </div>
                  )}
                  {order.expiryDate && (
                    <div className="detail-row">
                      <span>Expires:</span>
                      <span>{formatDate(order.expiryDate)}</span>
                    </div>
                  )}
                </div>

                <div className="progress-section">
                  <div className="progress-info">
                    <span className="remaining-text">
                      {order.remainingQuantity}g / {order.quantity}g
                    </span>
                    <span className="percentage" style={{ color: statusColor }}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: statusColor
                      }}
                    />
                  </div>
                </div>

                <div className="inventory-actions">
                  <div className="quick-consume">
                    <label>Consume amount (g):</label>
                    <input
                      type="number"
                      value={updateAmount[order.id] || ''}
                      onChange={(e) => setUpdateAmount({ ...updateAmount, [order.id]: e.target.value })}
                      placeholder="e.g., 2"
                      min="0"
                      step="0.1"
                    />
                    <button
                      className="btn btn-primary"
                      onClick={() => handleUpdateInventory(order.id, order.remainingQuantity)}
                    >
                      Update
                    </button>
                  </div>

                  <div className="set-remaining">
                    <label>Set remaining (g):</label>
                    <input
                      type="number"
                      value={order.remainingQuantity}
                      onChange={(e) => handleSetRemaining(order.id, e.target.value)}
                      min="0"
                      step="0.1"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default InventoryTracker
