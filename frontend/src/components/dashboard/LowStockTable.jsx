import Badge from '../ui/Badge'
import { Skeleton } from '../ui/Skeleton'

export default function LowStockTable({ products, loading }) {
  return (
    <div className="card p-5">
      <h3 className="mb-4 font-semibold">Low Stock Products</h3>
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-400">Everything is well stocked. 🎉</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {products.map((p) => (
            <div key={p.id} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium">{p.name}</p>
                <p className="text-xs text-slate-400">SKU: {p.sku}</p>
              </div>
              <Badge color={p.quantity_in_stock === 0 ? 'red' : 'amber'}>
                {p.quantity_in_stock} left
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
