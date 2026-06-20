import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Trash2, Info, ShoppingCart } from 'lucide-react'
import { toast } from 'react-toastify'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import { formatCurrency } from '../utils/format'
import { getErrorMessage } from '../utils/errors'

export default function CreateOrder() {
  const { products, customers, loadProducts, loadCustomers, createOrder } = useData()
  const { user, isAdmin } = useAuth()
  const navigate = useNavigate()

  const [customerId, setCustomerId] = useState('')
  const [lines, setLines] = useState([{ product_id: '', quantity: 1 }])
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadProducts()
    loadCustomers()
  }, [loadProducts, loadCustomers])

  // Default the customer selector to the signed-in account when available.
  useEffect(() => {
    if (!customerId && user) setCustomerId(String(user.id))
  }, [user, customerId])

  const productsById = useMemo(
    () => Object.fromEntries(products.map((p) => [p.id, p])),
    [products],
  )

  const addLine = () => setLines((prev) => [...prev, { product_id: '', quantity: 1 }])
  const removeLine = (i) => setLines((prev) => prev.filter((_, idx) => idx !== i))
  const updateLine = (i, field, value) =>
    setLines((prev) => prev.map((l, idx) => (idx === i ? { ...l, [field]: value } : l)))

  const summary = useMemo(() => {
    let total = 0
    const rows = lines
      .filter((l) => l.product_id && l.quantity > 0)
      .map((l) => {
        const product = productsById[Number(l.product_id)]
        const subtotal = product ? product.price * l.quantity : 0
        total += subtotal
        const overStock = product && l.quantity > product.quantity_in_stock
        return { product, quantity: l.quantity, subtotal, overStock }
      })
    return { rows, total }
  }, [lines, productsById])

  const hasStockIssue = summary.rows.some((r) => r.overStock)

  const handleSubmit = async () => {
    const items = lines
      .filter((l) => l.product_id && l.quantity > 0)
      .map((l) => ({ product_id: Number(l.product_id), quantity: Number(l.quantity) }))

    if (items.length === 0) return toast.error('Add at least one product')
    if (hasStockIssue) return toast.error('One or more items exceed available stock')

    setSubmitting(true)
    try {
      await createOrder(items)
      navigate('/orders')
    } catch (e) {
      toast.error(getErrorMessage(e))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold">Create Order</h1>
        <p className="text-sm text-slate-500">Select products and place an order</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: builder */}
        <div className="space-y-5 lg:col-span-2">
          <div className="card p-5">
            <label className="label">Customer</label>
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="input"
              disabled={!isAdmin}
            >
              {customers.length === 0 && <option value={user?.id}>You ({user?.role})</option>}
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.full_name} ({c.email})
                </option>
              ))}
            </select>
            {/* <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-700">
              <Info size={15} className="mt-0.5 shrink-0" />
              <span>
                The backend records new orders against the <strong>signed-in account</strong> (the
                customer is derived from the auth token). To place an order for a specific customer,
                sign in as that customer.
              </span>
            </div> */}
          </div>

          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">Products</h3>
              <Button variant="secondary" onClick={addLine} className="px-3 py-1.5">
                <Plus size={15} />
                Add Item
              </Button>
            </div>
            <div className="space-y-3">
              {lines.map((line, i) => {
                const product = productsById[Number(line.product_id)]
                return (
                  <div key={i} className="flex items-start gap-2">
                    <div className="flex-1">
                      <select
                        value={line.product_id}
                        onChange={(e) => updateLine(i, 'product_id', e.target.value)}
                        className="input"
                      >
                        <option value="">Select a product...</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id} disabled={p.quantity_in_stock === 0}>
                            {p.name} — {formatCurrency(p.price)} ({p.quantity_in_stock} in stock)
                          </option>
                        ))}
                      </select>
                      {product && line.quantity > product.quantity_in_stock && (
                        <p className="mt-1 text-xs text-rose-500">
                          Only {product.quantity_in_stock} in stock
                        </p>
                      )}
                    </div>
                    <input
                      type="number"
                      min="1"
                      value={line.quantity}
                      onChange={(e) => updateLine(i, 'quantity', Number(e.target.value))}
                      className="input w-24"
                    />
                    <button
                      onClick={() => removeLine(i)}
                      className="btn btn-secondary px-2.5 py-2"
                      disabled={lines.length === 1}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right: summary */}
        <div className="card h-fit p-5">
          <h3 className="mb-4 font-semibold">Order Summary</h3>
          {summary.rows.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-400">No items selected yet.</p>
          ) : (
            <div className="space-y-2">
              {summary.rows.map((r, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-slate-600">
                    {r.product?.name} × {r.quantity}
                  </span>
                  <span className="font-medium">{formatCurrency(r.subtotal)}</span>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="font-medium text-slate-600">Total</span>
            <span className="text-xl font-semibold">{formatCurrency(summary.total)}</span>
          </div>
          <Button
            className="mt-4 w-full"
            onClick={handleSubmit}
            disabled={submitting || summary.rows.length === 0 || hasStockIssue}
          >
            <ShoppingCart size={16} />
            {submitting ? 'Placing...' : 'Place Order'}
          </Button>
        </div>
      </div>
    </div>
  )
}
