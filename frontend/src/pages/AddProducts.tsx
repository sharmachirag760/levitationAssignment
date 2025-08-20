import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { useAppSelector } from '../store/store'

type Item = { _id?: string; name: string; price: number; qty: number }

export default function AddProducts() {
  const token = useAppSelector(s => s.auth.token)
  const [items, setItems] = useState<Item[]>([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState(0)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (!token) return
    api.get('/api/products', { headers: { Authorization: `Bearer ${token}` }}).then(r => setItems(r.data))
  }, [token])

  async function add() {
    const { data } = await api.post('/api/products', { name, price, qty }, { headers: { Authorization: `Bearer ${token}` }})
    setItems([data, ...items])
    setName(''); setPrice(0); setQty(1)
  }

  async function del(id?: string) {
    await api.delete(`/api/products/${id}`, { headers: { Authorization: `Bearer ${token}` }})
    setItems(items.filter(i => i._id !== id))
  }

  return (
    <div className="space-y-4">
      <div className="bg-white shadow rounded-2xl p-4 space-y-2">
        <h2 className="text-xl font-semibold">Add Products</h2>
        <div className="grid grid-cols-4 gap-2">
          <input className="border p-2 rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="border p-2 rounded" type="number" placeholder="Price" value={price} onChange={e=>setPrice(Number(e.target.value))} />
          <input className="border p-2 rounded" type="number" placeholder="Qty" value={qty} onChange={e=>setQty(Number(e.target.value))} />
          <button className="bg-black text-white rounded-xl" onClick={add}>Add</button>
        </div>
      </div>

      <div className="bg-white shadow rounded-2xl p-4">
        <table className="w-full">
          <thead><tr><th className="text-left">Name</th><th className="text-left">Price</th><th className="text-left">Qty</th><th></th></tr></thead>
          <tbody>
            {items.map(it => (
              <tr key={it._id} className="border-t">
                <td>{it.name}</td><td>₹ {it.price}</td><td>{it.qty}</td>
                <td><button className="underline" onClick={()=>del(it._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
