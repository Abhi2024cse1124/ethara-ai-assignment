import { Pencil, Trash2, Package } from 'lucide-react'
import Badge from '../ui/Badge'
import { formatCurrency } from '../../utils/format'
import { LOW_STOCK_THRESHOLD } from '../../utils/constants'

export default function ProductCard({ product, onEdit, onDelete, canManage }) {
  const low = product.quantity_in_stock < LOW_STOCK_THRESHOLD
  return (
    <div className="card p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
          <Package size={20} />
        </div>
        {low ? <Badge color="red">Low stock</Badge> : <Badge color="green">In stock</Badge>}
      </div>
      <h3 className="mt-3 font-semibold text-slate-800">{product.name}</h3>
      <p className="text-xs text-slate-400">SKU: {product.sku}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-lg font-semibold">{formatCurrency(product.price)}</span>
        <span className="text-sm text-slate-500">{product.quantity_in_stock} in stock</span>
      </div>
      {canManage && (
        <div className="mt-4 flex gap-2">
          <button onClick={() => onEdit(product)} className="btn btn-secondary flex-1 py-1.5">
            <Pencil size={15} />
            Edit
          </button>
          <button onClick={() => onDelete(product)} className="btn btn-danger px-3 py-1.5">
            <Trash2 size={15} />
          </button>
        </div>
      )}
    </div>
  )
}
