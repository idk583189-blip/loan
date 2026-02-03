import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Dashboard(){
  const [apps, setApps] = useState([])
  const [q, setQ] = useState('')

  useEffect(() => { fetchList() }, [])

  async function fetchList(){
    const token = localStorage.getItem('admin_token')
    const res = await axios.get(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/admin/applications`, { headers: { Authorization: `Bearer ${token}` }, params: { q } })
    setApps(res.data)
  }

  async function updateStatus(id, status){
    const token = localStorage.getItem('admin_token')
    await axios.patch(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/admin/applications/${id}`, { status }, { headers: { Authorization: `Bearer ${token}` } })
    fetchList()
  }

  return (
    <main className="p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Applications</h1>
        <div className="flex items-center gap-2 mb-4">
          <input className="input" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="btn-primary" onClick={fetchList}>Search</button>
        </div>
        <div className="bg-white shadow rounded">
          <table className="min-w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Phone</th>
                <th className="p-2 text-left">Status</th>
                <th className="p-2 text-left">Submitted</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {apps.map(a => (
                <tr key={a.id} className="border-t">
                  <td className="p-2">{a.firstName} {a.lastName}</td>
                  <td className="p-2">{a.email}</td>
                  <td className="p-2">{a.phone}</td>
                  <td className="p-2">{a.status}</td>
                  <td className="p-2">{new Date(a.createdAt).toLocaleString()}</td>
                  <td className="p-2">
                    <select defaultValue={a.status} onChange={(e) => updateStatus(a.id, e.target.value)}>
                      <option value="NEW">NEW</option>
                      <option value="REVIEWED">REVIEWED</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="APPROVED">APPROVED</option>
                      <option value="REJECTED">REJECTED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}