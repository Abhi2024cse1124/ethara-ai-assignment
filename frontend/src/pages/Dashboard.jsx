import { useEffect, useMemo } from 'react'
import { Package, Users, ShoppingCart, AlertTriangle } from 'lucide-react'
import { useData } from '../context/DataContext'
import StatCard from '../components/dashboard/StatCard'
import RecentOrders from '../components/dashboard/RecentOrders'
import LowStockTable from '../components/dashboard/LowStockTable'
import InventoryChart from '../components/dashboard/InventoryChart'
import { LOW_STOCK_THRESHOLD } from '../utils/constants'

export default function Dashboard() {
  const { products, customers, orders, loading, loadProducts, loadCustomers, loadOrders } = useData()

  useEffect(() => {
    loadProducts()
    loadCustomers()
    loadOrders()
  }, [loadProducts, loadCustomers, loadOrders])

  const lowStock = useMemo(
    () => products.filter((p) => p.quantity_in_stock < LOW_STOCK_THRESHOLD),
    [products],
  )
  const customersById = useMemo(
    () => Object.fromEntries(customers.map((c) => [c.id, c])),
    [customers],
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-500">Overview of your inventory and orders</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Products" value={products.length} icon={Package} color="indigo" loading={loading.products} />
        <StatCard title="Total Customers" value={customers.length} icon={Users} color="emerald" loading={loading.customers} />
        <StatCard title="Total Orders" value={orders.length} icon={ShoppingCart} color="amber" loading={loading.orders} />
        <StatCard title="Low Stock" value={lowStock.length} icon={AlertTriangle} color="rose" loading={loading.products} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentOrders orders={orders} customersById={customersById} loading={loading.orders} />
        <LowStockTable products={lowStock} loading={loading.products} />
      </div>

      <InventoryChart products={products} loading={loading.products} />
    </div>
  )
}
