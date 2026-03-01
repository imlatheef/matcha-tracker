import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { OrderProvider } from './context/OrderContext'
import Dashboard from './components/Dashboard'
import OrderList from './components/OrderList'
import OrderForm from './components/OrderForm'
import InventoryTracker from './components/InventoryTracker'
import Analytics from './components/Analytics'
import './App.css'

function App() {
  return (
    <OrderProvider>
      <Router>
        <div className="app">
          <nav className="navbar">
            <h1 className="app-title">Matcha Tracker</h1>
            <ul className="nav-links">
              <li><Link to="/">Dashboard</Link></li>
              <li><Link to="/orders">Orders</Link></li>
              <li><Link to="/add">Add Order</Link></li>
              <li><Link to="/inventory">Inventory</Link></li>
              <li><Link to="/analytics">Analytics</Link></li>
            </ul>
          </nav>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/orders" element={<OrderList />} />
              <Route path="/add" element={<OrderForm />} />
              <Route path="/edit/:id" element={<OrderForm />} />
              <Route path="/inventory" element={<InventoryTracker />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </main>
        </div>
      </Router>
    </OrderProvider>
  )
}

export default App
