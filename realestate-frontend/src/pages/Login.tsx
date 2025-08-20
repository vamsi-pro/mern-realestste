import { loginUser } from '@/services'
import { FC, useState } from 'react'
import { data, Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  loginFailure,
  loginStart,
  loginSuccess
} from '../redux/slice/userSlice.js'
import OAuth from '../components/OAuth'
interface LoginPage {}

const Login: FC<LoginPage> = () => {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const dispatch = useDispatch()
  const { isLoading, error } = useSelector((state) => state.user)
  const navigate = useNavigate()
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (Object.keys(formData)?.length !== 0) {
      dispatch(loginStart())
      const res = await loginUser(formData)

      if (res.status === 200) {
        console.log(res)
        dispatch(loginSuccess(res.data))
        navigate('/')
        return
      }
      dispatch(loginFailure('User not found!'))
    }
  }

  return (
    <div className="p-3 max-w-lg mx-auto">
      <h1 className="text-3xl text-center font-semibold my-7">Sign In</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
          {isLoading ? 'loading...' : 'Sign In'}
        </button>
      </form>

      <OAuth />

      <div className="flex gap-2 mt-5">
        <p>Dont have an account?</p>
        <Link to={'/register'}>
          <span className="text-blue-700">Sign up</span>
        </Link>
      </div>

      {error && <p className="text-red">{error}</p>}
    </div>
  )
}

export default Login
