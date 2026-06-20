import { Skeleton } from '../ui/Skeleton'

// Lightweight CSS bar chart (no chart library) showing stock by product.
export default function InventoryChart({ products, loading }) {
  const top = [...products]
    .sort((a, b) => b.quantity_in_stock - a.quantity_in_stock)
    .slice(0, 6)
  const max = Math.max(1, ...top.map((p) => p.quantity_in_stock))

  return (
    <div className="card p-5">
      <h3 className="mb-4 font-semibold">Inventory Summary</h3>
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-full" />
          ))}
        </div>
      ) : top.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-400">No products to chart.</p>
      ) : (
        <div className="space-y-3">
          {top.map((p) => (
            <div key={p.id}>
              <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span className="truncate">{p.name}</span>
                <span>{p.quantity_in_stock}</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all"
                  style={{ width: `${(p.quantity_in_stock / max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
