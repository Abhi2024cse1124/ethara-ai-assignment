import { useEffect, useMemo, useState } from 'react'
import { Plus, ShieldAlert } from 'lucide-react'
import { toast } from 'react-toastify'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import CustomerTable from '../components/customers/CustomerTable'
import CustomerForm from '../components/customers/CustomerForm'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import SearchBar from '../components/ui/SearchBar'
import Pagination from '../components/ui/Pagination'
import Button from '../components/ui/Button'
import { PAGE_SIZE } from '../utils/constants'
import { getErrorMessage } from '../utils/errors'

export default function Customers() {
  const { customers, loading, loadCustomers, createCustomer, deleteCustomer } = useData()
  const { isAdmin } = useAuth()

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [confirm, setConfirm] = useState({ open: false, customer: null })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadCustomers()
  }, [loadCustomers])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return customers.filter(
      (c) => c.full_name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q),
    )
  }, [customers, search])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleAdd = async (data) => {
    setSubmitting(true)
    try {
      await createCustomer(data)
      setModalOpen(false)
    } catch (e) {
      toast.error(getErrorMessage(e))
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    try {
      await deleteCustomer(confirm.customer.id)
    } catch (e) {
      toast.error(getErrorMessage(e))
    }
    setConfirm({ open: false, customer: null })
  }

  if (!isAdmin) {
    return (
      <div className="card flex flex-col items-center gap-2 p-12 text-center text-slate-500">
        <ShieldAlert size={32} className="text-amber-500" />
        <p className="font-medium">Admins only</p>
        <p className="text-sm text-slate-400">
          The customer directory is available to administrators.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Customers</h1>
          <p className="text-sm text-slate-500">{filtered.length} customer(s)</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={16} />
          Add Customer
        </Button>
      </div>

      <SearchBar
        value={search}
        onChange={(v) => {
          setSearch(v)
          setPage(1)
        }}
        placeholder="Search by name or email..."
      />

      <CustomerTable
        customers={paged}
        loading={loading.customers}
        onDelete={(c) => setConfirm({ open: true, customer: c })}
      />

      <Pagination page={page} totalPages={totalPages} onPage={setPage} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Customer">
        <CustomerForm
          submitting={submitting}
          onSubmit={handleAdd}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>

      <ConfirmDialog
        open={confirm.open}
        message={`Delete "${confirm.customer?.full_name}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onClose={() => setConfirm({ open: false, customer: null })}
      />
    </div>
  )
}
