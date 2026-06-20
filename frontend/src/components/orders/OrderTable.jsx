import { Eye, Trash2 } from 'lucide-react'
import { formatCurrency, formatDate } from '../../utils/format'
import { SkeletonRow } from '../ui/Skeleton'

export default function OrderTable({ orders, customersById, loading, onView, onDelete }) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Items</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} cols={6} />)
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                  No orders yet.
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium">#{o.id}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {customersById[o.customer_id]?.full_name || `Customer #${o.customer_id}`}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{o.items.length}</td>
                  <td className="px-4 py-3 font-semibold">{formatCurrency(o.total_amount)}</td>
                  <td className="px-4 py-3 text-slate-500">{formatDate(o.created_at)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => onView(o)} className="btn btn-secondary px-2.5 py-1.5">
                        <Eye size={15} />
                      </button>
                      <button onClick={() => onDelete(o)} className="btn btn-danger px-2.5 py-1.5">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
