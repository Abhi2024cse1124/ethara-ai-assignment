import Modal from '../ui/Modal'
import { formatCurrency, formatDate } from '../../utils/format'

export default function OrderDetailsModal({ open, onClose, order, productsById, customersById }) {
  if (!order) return null
  const customer = customersById[order.customer_id]

  return (
    <Modal open={open} onClose={onClose} title={`Order #${order.id}`}>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-slate-400">Customer</p>
            <p className="font-medium">
              {customer?.full_name || `Customer #${order.customer_id}`}
            </p>
          </div>
          <div>
            <p className="text-slate-400">Date</p>
            <p className="font-medium">{formatDate(order.created_at)}</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-400">
                <th className="px-3 py-2 font-medium">Product</th>
                <th className="px-3 py-2 font-medium">Qty</th>
                <th className="px-3 py-2 font-medium">Unit</th>
                <th className="px-3 py-2 text-right font-medium">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {order.items.map((it, i) => (
                <tr key={i}>
                  <td className="px-3 py-2">
                    {productsById[it.product_id]?.name || `Product #${it.product_id}`}
                  </td>
                  <td className="px-3 py-2">{it.quantity}</td>
                  <td className="px-3 py-2">{formatCurrency(it.unit_price)}</td>
                  <td className="px-3 py-2 text-right">
                    {formatCurrency(it.unit_price * it.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="font-medium text-slate-600">Total</span>
          <span className="text-lg font-semibold">{formatCurrency(order.total_amount)}</span>
        </div>
      </div>
    </Modal>
  )
}
