import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import axios from 'axios'

const schema = yup.object().shape({
  firstName: yup.string().required('Required'),
  lastName: yup.string().required('Required'),
  email: yup.string().email().required('Required'),
  phone: yup.string().required('Required'),
  address: yup.string().required('Required'),
  city: yup.string().required('Required'),
  state: yup.string().length(2).required('Required'),
  zip: yup.string().required('Required'),
  bankName: yup.string().required('Required'),
  consent: yup.bool().oneOf([true], 'Consent required')
})

export default function Home(){
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) })

  const onSubmit = async (data) => {
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/applications`, data)
      window.location.href = '/thank-you'
    } catch (err) {
      alert(err?.response?.data?.message || 'Submission failed')
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <section className="w-full max-w-2xl bg-white shadow rounded-lg p-8">
        <h1 className="text-2xl font-semibold mb-2">Loan Application</h1>
        <p className="text-sm mb-6 text-gray-600">Secure form — we only collect what's necessary.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input className="input" placeholder="First Name" {...register('firstName')} />
              <p className="text-xs text-red-600">{errors.firstName?.message}</p>
            </div>
            <div>
              <input className="input" placeholder="Last Name" {...register('lastName')} />
              <p className="text-xs text-red-600">{errors.lastName?.message}</p>
            </div>
          </div>

          <div>
            <input className="input" placeholder="Email" {...register('email')} />
            <p className="text-xs text-red-600">{errors.email?.message}</p>
          </div>

          <div>
            <input className="input" placeholder="Phone Number" {...register('phone')} />
            <p className="text-xs text-red-600">{errors.phone?.message}</p>
          </div>

          <div>
            <input className="input" placeholder="Address" {...register('address')} />
            <p className="text-xs text-red-600">{errors.address?.message}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <input className="input" placeholder="City" {...register('city')} />
              <p className="text-xs text-red-600">{errors.city?.message}</p>
            </div>
            <div>
              <input className="input" placeholder="State (e.g., NY)" {...register('state')} />
              <p className="text-xs text-red-600">{errors.state?.message}</p>
            </div>
            <div>
              <input className="input" placeholder="ZIP Code" {...register('zip')} />
              <p className="text-xs text-red-600">{errors.zip?.message}</p>
            </div>
          </div>

          <div>
            <input className="input" placeholder="Bank Name" {...register('bankName')} />
            <p className="text-xs text-red-600">{errors.bankName?.message}</p>
          </div>

          <label className="flex items-start space-x-2 text-sm">
            <input type="checkbox" {...register('consent')} />
            <span>I consent to the <a href="/privacy" className="underline">Privacy Policy</a> and the <a href="/fair-lending" className="underline">ECOA disclosure</a>.</span>
          </label>
          <p className="text-xs text-red-600">{errors.consent?.message}</p>

          <div className="flex justify-end">
            <button type="submit" disabled={isSubmitting} className="btn-primary">Submit Application</button>
          </div>
        </form>
      </section>
    </main>
  )
}