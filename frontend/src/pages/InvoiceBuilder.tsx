import { useState } from 'react'
import { api } from '../lib/api'
import { useAppSelector } from '../store/store'

type Item = { name: string; price: number; qty: number }

export default function InvoiceBuilder() {
  const token = useAppSelector(s => s.auth.token)
  const [customer, setCustomer] = useState('ACME Pvt Ltd')
  const [items, setItems] = useState<Item[]>([{ name: 'Pen', price: 20, qty: 2 }])

  function update(i: number, key: keyof Item, value: string) {
    const copy = [...items]
    // @ts-ignore
    copy[i][key] = key === 'name' ? value : Number(value)
    setItems(copy)
  }

  async function download() {
    const { data } = await api.post('/api/invoices/pdf',
      { customer: { name: customer }, items },
      { headers: { Authorization: `Bearer ${token}` }, responseType: 'blob' }
    )
    const url = URL.createObjectURL(new Blob([data]))
    const a = document.createElement('a')
    a.href = url; a.download = 'invoice.pdf'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="bg-white shadow rounded-2xl p-4 space-y-4">
      <h2 className="text-xl font-semibold">Invoice Builder</h2>

      <input className="border p-2 rounded w-full" value={customer} onChange={e=>setCustomer(e.target.value)} />

      <table className="w-full">
        <thead><tr><th className="text-left">Item</th><th className="text-left">Price</th><th className="text-left">Qty</th></tr></thead>
        <tbody>
          {items.map((it, i) => (
            <tr key={i} className="border-t">
              <td><input className="border p-1 rounded" value={it.name} onChange={e=>update(i,'name',e.target.value)} /></td>
              <td><input className="border p-1 rounded" type="number" value={it.price} onChange={e=>update(i,'price',e.target.value)} /></td>
              <td><input className="border p-1 rounded" type="number" value={it.qty} onChange={e=>update(i,'qty',e.target.value)} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="bg-black text-white rounded-xl px-4 py-2" onClick={download}>Generate PDF</button>
    </div>
  )
}
