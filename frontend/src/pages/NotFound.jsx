import { Link } from 'react-router-dom'
import { Boxes } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-4 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-600 text-white">
        <Boxes size={24} />
      </div>
      <h1 className="text-5xl font-bold text-slate-800">404</h1>
      <p className="text-slate-500">The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="btn btn-primary mt-2">
        Back to Dashboard
      </Link>
    </div>
  )
}
