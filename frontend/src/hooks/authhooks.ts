import { useNavigate } from "react-router-dom"
import API from "../api/axios"
import { useUser } from "../context/authContext"





export const login = async (email: string, password: string) => {
  const res = await API.post(
    '/auth/login',
    { email, password },
    { withCredentials: true },
  )

  return res.data

}

export const signup = async (
  name: string,
  email: string,
  password: string,
  password_repeat: string,
) => {
  const res = await API.post(
    '/auth/signup',
    { name, email, password, password_repeat },
    { withCredentials: true },
  )

  return res.data
}

export const checkAuth = async() => {

  const res  = await API.get(
    'auth/checkAuth',
    {withCredentials: true}
  )
  return res.data
}

export const useLogout = () => {

  const navigate= useNavigate()
  const {setAuthUser} = useUser()

  const logout = async() =>{ 
      await API.get(
      'auth/logout',
      {withCredentials: true}
    )
    setAuthUser(null)
    navigate('/login')
    console.log("logged out successfully"); 
  }

  

  return logout

}