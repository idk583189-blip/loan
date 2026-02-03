import React from 'react'
import axios from 'axios'

export default function Login(){
  const [username, setUsername] = React.useState('')
  const [password, setPassword] = React.useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/admin/login`, { username, password })
      localStorage.setItem('admin_token', res.data.token)
      window.location.href = '/admin/dashboard'
    } catch (err) {
      alert('Login failed')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <form onSubmit={onSubmit} className="bg-white p-8 shadow rounded w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Admin Login</h2>
        <input className="input mb-2" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input type="password" className="input mb-4" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="btn-primary w-full" type="submit">Sign in</button>
      </form>
    </main>
  )
}