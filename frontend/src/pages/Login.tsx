import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { useAppDispatch } from '../store/store'
import { setToken } from '../store/store'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const nav = useNavigate()
  const dispatch = useAppDispatch()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const { data } = await api.post('/api/auth/login', { email, password })
      dispatch(setToken(data.token))
      setMsg('Login success')
      nav('/products')
    } catch (e: any) {
      setMsg(e?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="bg-white shadow rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="border p-2 rounded w-full" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border p-2 rounded w-full" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="bg-black text-white px-4 py-2 rounded-xl">Login</button>
      </form>
      {msg && <p className="mt-3 text-sm">{msg}</p>}
      <p className="text-sm mt-2">No account? <Link to="/register" className="underline">Register</Link></p>
    </div>
  )
}
