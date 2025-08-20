import axios from 'axios'

export const postUser = async (userData) => {
  try {
    const result = await axios.post('/api/auth/register', userData)
    return result
  } catch (error) {
    return error
  }
}

export const loginUser = async (userData) => {
  try {
    const result = await axios.post('/api/auth/login', userData)
    return result
  } catch (err) {
    return err
  }
}

export const googleAuth = async (userData) => {
  try {
    const result = await axios.post('/api/auth/google', userData)
    return result
  } catch (error) {
    return error
  }
}


export const deleteAccount =  async (id:string) => {
  try {
    const result = await axios.delete(`/api/user/delete/${id}`)
    return result
  } catch(err) {
    return err
  }
}