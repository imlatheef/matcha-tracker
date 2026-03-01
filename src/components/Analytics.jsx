import { useOrders } from '../context/OrderContext'
import './Analytics.css'

function Analytics() {
  const { orders } = useOrders()

  // Calculate spending over time
  const spendingByMonth = orders.reduce((acc, order) => {
    if (order.purchaseDate) {
      const date = new Date(order.purchaseDate)
      const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      acc[monthYear] = (acc[monthYear] || 0) + parseFloat(order.price || 0)
    }
    return acc
  }, {})

  const sortedMonths = Object.entries(spendingByMonth)
    .sort(([a], [b]) => a.localeCompare(b))

  // Top vendors by order count
  const vendorCounts = orders.reduce((acc, order) => {
    if (order.vendorName) {
      acc[order.vendorName] = (acc[order.vendorName] || 0) + 1
    }
    return acc
  }, {})

  const topVendors = Object.entries(vendorCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  // Spending by vendor
  const vendorSpending = orders.reduce((acc, order) => {
    if (order.vendorName) {
      acc[order.vendorName] = (acc[order.vendorName] || 0) + parseFloat(order.price || 0)
    }
    return acc
  }, {})

  const topSpendingVendors = Object.entries(vendorSpending)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  // Matcha type distribution
  const typeDistribution = orders.reduce((acc, order) => {
    const type = order.matchaType || 'unknown'
    acc[type] = (acc[type] || 0) + 1
    return acc
  }, {})

  const typeData = Object.entries(typeDistribution)
    .sort(([, a], [, b]) => b - a)

  // Average price per gram
  const avgPricePerGram = orders.length > 0
    ? orders.reduce((sum, order) => {
        const price = parseFloat(order.price || 0)
        const quantity = parseFloat(order.quantity || 1)
        return sum + (price / quantity)
      }, 0) / orders.length
    : 0

  // Total statistics
  const totalSpent = orders.reduce((sum, order) => sum + parseFloat(order.price || 0), 0)
  const totalQuantity = orders.reduce((sum, order) => sum + parseFloat(order.quantity || 0), 0)
  const avgRating = orders.length > 0
    ? orders.reduce((sum, order) => sum + (order.rating || 0), 0) / orders.length
    : 0

  const maxSpending = Math.max(...Object.values(spendingByMonth), 0)

  const formatMonth = (monthYear) => {
    const [year, month] = monthYear.split('-')
    const date = new Date(year, month - 1)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  return (
    <div className="analytics">
      <h2>Analytics</h2>

      <div className="analytics-summary">
        <div className="summary-card">
          <h3>Total Spent</h3>
          <p className="summary-value">${totalSpent.toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h3>Total Quantity</h3>
          <p className="summary-value">{totalQuantity.toFixed(0)}g</p>
        </div>
        <div className="summary-card">
          <h3>Avg Price/Gram</h3>
          <p className="summary-value">${avgPricePerGram.toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h3>Avg Rating</h3>
          <p className="summary-value">{avgRating.toFixed(1)} ★</p>
        </div>
      </div>

      {sortedMonths.length > 0 && (
        <div className="analytics-section">
          <h3>Spending Over Time</h3>
          <div className="chart">
            {sortedMonths.map(([month, amount]) => (
              <div key={month} className="chart-bar-container">
                <div className="chart-label">{formatMonth(month)}</div>
                <div className="chart-bar-wrapper">
                  <div
                    className="chart-bar"
                    style={{ width: `${(amount / maxSpending) * 100}%` }}
                  >
                    <span className="bar-value">${amount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="analytics-grid">
        {topVendors.length > 0 && (
          <div className="analytics-section">
            <h3>Top Vendors by Orders</h3>
            <div className="ranking-list">
              {topVendors.map(([vendor, count], index) => (
                <div key={vendor} className="ranking-item">
                  <span className="rank">#{index + 1}</span>
                  <span className="name">{vendor}</span>
                  <span className="count">{count} orders</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {topSpendingVendors.length > 0 && (
          <div className="analytics-section">
            <h3>Top Vendors by Spending</h3>
            <div className="ranking-list">
              {topSpendingVendors.map(([vendor, amount], index) => (
                <div key={vendor} className="ranking-item">
                  <span className="rank">#{index + 1}</span>
                  <span className="name">{vendor}</span>
                  <span className="count">${amount.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {typeData.length > 0 && (
        <div className="analytics-section">
          <h3>Matcha Type Distribution</h3>
          <div className="type-grid">
            {typeData.map(([type, count]) => (
              <div key={type} className="type-card">
                <div className="type-name">{type}</div>
                <div className="type-count">{count}</div>
                <div className="type-percentage">
                  {((count / orders.length) * 100).toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {orders.length === 0 && (
        <div className="empty-state">
          <p>No data available yet. Add some orders to see analytics!</p>
        </div>
      )}
    </div>
  )
}

export default Analytics
