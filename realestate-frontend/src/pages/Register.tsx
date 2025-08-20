import { postUser } from '@/services'
import React, { FC, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import OAuth from '../components/OAuth'

interface RegisterPage {}

const Register: FC<RegisterPage> = () => {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    console.log('formData', formData)
    const res = await postUser(formData)

    if (res.status === 204) {
      navigate('/login')
    }
  }

  return (
    <div className="p-3 max-w-lg mx-auto">
      <h1 className="text-3xl text-center font-semibold my-7">Sign Up</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="username"
          className="border p-3 rounded-lg"
          id="username"
          onChange={handleChange}
        />
        <input
          type="email"
          placeholder="email"
          className="border p-3 rounded-lg"
          id="email"
          onChange={handleChange}
        />
        <input
          type="password"
          placeholder="password"
          className="border p-3 rounded-lg"
          id="password"
          onChange={handleChange}
        />

        <button className="bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-80">
          {'Sign Up'}
        </button>
      </form>

      <OAuth />

      <div className="flex gap-2 mt-5">
        <p>Have an account?</p>
        <Link to={'/login'}>
          <span className="text-blue-700">Sign in</span>
        </Link>
      </div>
    </div>
  )
}

export default Register
