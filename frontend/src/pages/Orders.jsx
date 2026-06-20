import { useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useData } from '../context/DataContext'
import OrderTable from '../components/orders/OrderTable'
import OrderDetailsModal from '../components/orders/OrderDetailsModal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import SearchBar from '../components/ui/SearchBar'
import Pagination from '../components/ui/Pagination'
import Button from '../components/ui/Button'
import { PAGE_SIZE } from '../utils/constants'
import { getErrorMessage } from '../utils/errors'

export default function Orders() {
  const { orders, products, customers, loading, loadOrders, loadProducts, loadCustomers, deleteOrder } =
    useData()
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [details, setDetails] = useState(null)
  const [confirm, setConfirm] = useState({ open: false, order: null })

  useEffect(() => {
    loadOrders()
    loadProducts()
    loadCustomers()
  }, [loadOrders, loadProducts, loadCustomers])

  const productsById = useMemo(
    () => Object.fromEntries(products.map((p) => [p.id, p])),
    [products],
  )
  const customersById = useMemo(
    () => Object.fromEntries(customers.map((c) => [c.id, c])),
    [customers],
  )

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return [...orders]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .filter((o) => {
        const name = customersById[o.customer_id]?.full_name?.toLowerCase() || ''
        return String(o.id).includes(q) || name.includes(q)
      })
  }, [orders, search, customersById])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleDelete = async () => {
    try {
      await deleteOrder(confirm.order.id)
    } catch (e) {
      toast.error(getErrorMessage(e))
    }
    setConfirm({ open: false, order: null })
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Orders</h1>
          <p className="text-sm text-slate-500">{filtered.length} order(s)</p>
        </div>
        <Button onClick={() => navigate('/orders/new')}>
          <Plus size={16} />
          Create Order
        </Button>
      </div>

      <SearchBar
        value={search}
        onChange={(v) => {
          setSearch(v)
          setPage(1)
        }}
        placeholder="Search by order # or customer..."
      />

      <OrderTable
        orders={paged}
        customersById={customersById}
        loading={loading.orders}
        onView={(o) => setDetails(o)}
        onDelete={(o) => setConfirm({ open: true, order: o })}
      />

      <Pagination page={page} totalPages={totalPages} onPage={setPage} />

      <OrderDetailsModal
        open={!!details}
        order={details}
        productsById={productsById}
        customersById={customersById}
        onClose={() => setDetails(null)}
      />

      <ConfirmDialog
        open={confirm.open}
        message={`Delete order #${confirm.order?.id}? This cannot be undone.`}
        onConfirm={handleDelete}
        onClose={() => setConfirm({ open: false, order: null })}
      />
    </div>
  )
}
