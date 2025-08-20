import React, { FC } from 'react'
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { app } from '../firebase'
import { googleAuth } from '@/services'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginFailure, loginStart, loginSuccess } from '@/redux/slice/userSlice'

const OAuth: FC = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isLoading, error } = useSelector((state) => state.user)
  const handleGoogleClick = async () => {
    try {
      dispatch(loginStart())
      const provider = new GoogleAuthProvider()
      const auth = getAuth(app)

      const result = await signInWithPopup(auth, provider)
      const res = await googleAuth({
        name: result.user.displayName,
        email: result.user.email,
        photoUrl: result.user.photoURL
      })

      if (res.status === 200) {
        dispatch(loginSuccess(res.data))
        navigate('/')
        return
      }

      dispatch(loginFailure(res.message))
      console.log(result, res)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <button
      onClick={handleGoogleClick}
      type="button"
      className="bg-red-700 text-white p-3 rounded-lg uppercase hover:opacity-95 mt-2 w-full"
    >
      {`Continue with google`}
    </button>
  )
}

export default OAuth
