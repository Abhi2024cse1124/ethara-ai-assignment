import { createContext, useContext, useState, useCallback } from 'react'
import { toast } from 'react-toastify'
import * as productService from '../services/productService'
import * as customerService from '../services/customerService'
import * as orderService from '../services/orderService'
import * as authService from '../services/authService'
import { getErrorMessage } from '../utils/errors'

const DataContext = createContext()

export function DataProvider({ children }) {
  const [products, setProducts] = useState([])
  const [customers, setCustomers] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState({ products: false, customers: false, orders: false })

  const setL = (key, val) => setLoading((prev) => ({ ...prev, [key]: val }))

  // ---- loaders ----
  const loadProducts = useCallback(async () => {
    setL('products', true)
    try {
      setProducts(await productService.getAll())
    } catch (e) {
      toast.error(getErrorMessage(e))
    } finally {
      setL('products', false)
    }
  }, [])

  const loadCustomers = useCallback(async () => {
    setL('customers', true)
    try {
      setCustomers(await customerService.getAll())
    } catch (e) {
      // 403 just means the logged-in user isn't an admin — not a real error.
      if (e?.response?.status !== 403) toast.error(getErrorMessage(e))
      setCustomers([])
    } finally {
      setL('customers', false)
    }
  }, [])

  const loadOrders = useCallback(async () => {
    setL('orders', true)
    try {
      setOrders(await orderService.getAll())
    } catch (e) {
      toast.error(getErrorMessage(e))
    } finally {
      setL('orders', false)
    }
  }, [])

  // ---- products ----
  const createProduct = async (data) => {
    const p = await productService.create(data)
    setProducts((prev) => [...prev, p])
    toast.success('Product created')
  }
  const updateProduct = async (id, data) => {
    const p = await productService.update(id, data)
    setProducts((prev) => prev.map((x) => (x.id === id ? p : x)))
    toast.success('Product updated')
  }
  const deleteProduct = async (id) => {
    await productService.remove(id)
    setProducts((prev) => prev.filter((x) => x.id !== id))
    toast.success('Product deleted')
  }

  // ---- customers ----
  const createCustomer = async (data) => {
    await authService.register(data)
    toast.success('Customer added')
    await loadCustomers()
  }
  const deleteCustomer = async (id) => {
    await customerService.remove(id)
    setCustomers((prev) => prev.filter((x) => x.id !== id))
    toast.success('Customer deleted')
  }

  // ---- orders ----
  const createOrder = async (items) => {
    const o = await orderService.create(items)
    setOrders((prev) => [o, ...prev])
    toast.success('Order placed')
    return o
  }
  const deleteOrder = async (id) => {
    await orderService.remove(id)
    setOrders((prev) => prev.filter((x) => x.id !== id))
    toast.success('Order deleted')
  }

  const value = {
    products,
    customers,
    orders,
    loading,
    loadProducts,
    loadCustomers,
    loadOrders,
    createProduct,
    updateProduct,
    deleteProduct,
    createCustomer,
    deleteCustomer,
    createOrder,
    deleteOrder,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => useContext(DataContext)
