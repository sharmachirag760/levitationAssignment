import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../lib/api'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const nav = useNavigate()

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!emailRegex.test(email)) return setMsg('Invalid email format')
    try {
      await api.post('/api/auth/register', { name, email, password })
      setMsg('Registered. Please login.')
      nav('/login')
    } catch (e: any) {
      setMsg(e?.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="bg-white shadow rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="border p-2 rounded w-full" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="border p-2 rounded w-full" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border p-2 rounded w-full" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="bg-black text-white px-4 py-2 rounded-xl">Register</button>
      </form>
      {msg && <p className="mt-3 text-sm">{msg}</p>}
      <p className="text-sm mt-2">Have an account? <Link to="/login" className="underline">Login</Link></p>
    </div>
  )
}
