import { Trash2, Mail, Phone } from 'lucide-react'
import Badge from '../ui/Badge'
import { SkeletonRow } from '../ui/Skeleton'

export default function CustomerTable({ customers, loading, onDelete }) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} cols={5} />)
            ) : customers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  No customers found.
                </td>
              </tr>
            ) : (
              customers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium">{c.full_name}</td>
                  <td className="px-4 py-3 text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail size={14} className="text-slate-400" />
                      {c.email}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone size={14} className="text-slate-400" />
                      {c.phone || '-'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge color={c.role === 'admin' ? 'indigo' : 'slate'}>{c.role}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {c.role !== 'admin' && (
                      <button
                        onClick={() => onDelete(c)}
                        className="btn btn-danger px-2.5 py-1.5"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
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
