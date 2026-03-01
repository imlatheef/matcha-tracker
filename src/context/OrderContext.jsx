import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const OrderContext = createContext()

export function useOrders() {
  const context = useContext(OrderContext)
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider')
  }
  return context
}

export function OrderProvider({ children }) {
  const [orders, setOrders] = useLocalStorage('matchaOrders', [])

  const addOrder = (order) => {
    const newOrder = {
      ...order,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    }
    setOrders([...orders, newOrder])
    return newOrder
  }

  const updateOrder = (id, updatedOrder) => {
    setOrders(orders.map(order =>
      order.id === id ? { ...order, ...updatedOrder } : order
    ))
  }

  const deleteOrder = (id) => {
    setOrders(orders.filter(order => order.id !== id))
  }

  const getOrderById = (id) => {
    return orders.find(order => order.id === id)
  }

  const updateInventory = (id, remainingQuantity) => {
    updateOrder(id, { remainingQuantity })
  }

  const toggleFavorite = (id) => {
    const order = getOrderById(id)
    if (order) {
      updateOrder(id, { isFavorite: !order.isFavorite })
    }
  }

  const getStats = () => {
    const totalOrders = orders.length
    const totalSpent = orders.reduce((sum, order) => sum + (parseFloat(order.price) || 0), 0)
    const activeInventory = orders.filter(order =>
      order.status === 'open' || order.status === 'unopened'
    ).length
    const favoriteVendors = {}

    orders.forEach(order => {
      if (order.vendorName) {
        favoriteVendors[order.vendorName] = (favoriteVendors[order.vendorName] || 0) + 1
      }
    })

    return {
      totalOrders,
      totalSpent,
      activeInventory,
      favoriteVendors
    }
  }

  const value = {
    orders,
    addOrder,
    updateOrder,
    deleteOrder,
    getOrderById,
    updateInventory,
    toggleFavorite,
    getStats
  }

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  )
}
