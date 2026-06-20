import { useEffect, useMemo, useState } from 'react'
import { Plus, Package } from 'lucide-react'
import { toast } from 'react-toastify'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import ProductCard from '../components/products/ProductCard'
import ProductForm from '../components/products/ProductForm'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import SearchBar from '../components/ui/SearchBar'
import Pagination from '../components/ui/Pagination'
import Button from '../components/ui/Button'
import { SkeletonCard } from '../components/ui/Skeleton'
import { PAGE_SIZE } from '../utils/constants'
import { getErrorMessage } from '../utils/errors'

export default function Products() {
  const { products, loading, loadProducts, createProduct, updateProduct, deleteProduct } = useData()
  const { isAdmin } = useAuth()

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('name')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState({ open: false, product: null })
  const [confirm, setConfirm] = useState({ open: false, product: null })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    const list = products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q),
    )
    return [...list].sort((a, b) => {
      if (sort === 'price') return a.price - b.price
      if (sort === 'stock') return a.quantity_in_stock - b.quantity_in_stock
      return a.name.localeCompare(b.name)
    })
  }, [products, search, sort])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSubmit = async (data) => {
    setSubmitting(true)
    try {
      if (modal.product) await updateProduct(modal.product.id, data)
      else await createProduct(data)
      setModal({ open: false, product: null })
    } catch (e) {
      toast.error(getErrorMessage(e))
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    try {
      await deleteProduct(confirm.product.id)
    } catch (e) {
      toast.error(getErrorMessage(e))
    }
    setConfirm({ open: false, product: null })
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Products</h1>
          <p className="text-sm text-slate-500">{filtered.length} product(s)</p>
        </div>
        {isAdmin && (
          <Button onClick={() => setModal({ open: true, product: null })}>
            <Plus size={16} />
            Add Product
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={(v) => {
            setSearch(v)
            setPage(1)
          }}
          placeholder="Search by name or SKU..."
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="input sm:w-44"
        >
          <option value="name">Sort: Name</option>
          <option value="price">Sort: Price</option>
          <option value="stock">Sort: Stock</option>
        </select>
      </div>

      {loading.products ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : paged.length === 0 ? (
        <div className="card flex flex-col items-center gap-2 p-12 text-center text-slate-400">
          <Package size={32} />
          <p>No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {paged.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              canManage={isAdmin}
              onEdit={(prod) => setModal({ open: true, product: prod })}
              onDelete={(prod) => setConfirm({ open: true, product: prod })}
            />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPage={setPage} />

      <Modal
        open={modal.open}
        onClose={() => setModal({ open: false, product: null })}
        title={modal.product ? 'Edit Product' : 'Add Product'}
      >
        <ProductForm
          initial={modal.product}
          submitting={submitting}
          onSubmit={handleSubmit}
          onCancel={() => setModal({ open: false, product: null })}
        />
      </Modal>

      <ConfirmDialog
        open={confirm.open}
        message={`Delete "${confirm.product?.name}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onClose={() => setConfirm({ open: false, product: null })}
      />
    </div>
  )
}
