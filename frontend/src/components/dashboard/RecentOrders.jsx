import { formatCurrency, formatDate } from '../../utils/format'
import { Skeleton } from '../ui/Skeleton'

export default function RecentOrders({ orders, customersById, loading }) {
  const recent = [...orders]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5)

  return (
    <div className="card p-5">
      <h3 className="mb-4 font-semibold">Recent Orders</h3>
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      ) : recent.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-400">No orders yet.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {recent.map((o) => (
            <div key={o.id} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium">Order #{o.id}</p>
                <p className="text-xs text-slate-400">
                  {customersById[o.customer_id]?.full_name || `Customer #${o.customer_id}`} ·{' '}
                  {formatDate(o.created_at)}
                </p>
              </div>
              <span className="text-sm font-semibold">{formatCurrency(o.total_amount)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
