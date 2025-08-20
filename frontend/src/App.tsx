import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import AddProducts from './pages/AddProducts'
import InvoiceBuilder from './pages/InvoiceBuilder'
import { useAppSelector } from './store/store'

function Protected({ children }: { children: JSX.Element }) {
  const token = useAppSelector(s => s.auth.token)
  return token ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <header className="flex items-center justify-between mb-8">
        <Link to="/" className="text-xl font-semibold">PDF Generator</Link>
        <nav className="space-x-4">
          <Link to="/products">Products</Link>
          <Link to="/invoice">Invoice</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Protected><AddProducts /></Protected>} />
        <Route path="/invoice" element={<Protected><InvoiceBuilder /></Protected>} />
      </Routes>
    </div>
  )
}
