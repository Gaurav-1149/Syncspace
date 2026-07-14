import './App.css'
import { Navigate, Route, Routes,  } from 'react-router-dom'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import { useEffect } from 'react'
import { checkAuth } from './hooks/authhooks'
import { useUser } from './context/authContext'
import Document from './pages/Document'
import Home from './pages/Home'



function App() {
  const { authUser, setAuthUser } = useUser()

  useEffect ( () => {
    const init = async () => {

      const validToken = await checkAuth()
      setAuthUser(validToken)
      
    }
    init()
  }, [])
  

  return (
    <Routes>
      <Route path="/login" element={!authUser? <Login/> : <Navigate to="/"/> } />
      <Route path="/signup" element={!authUser? <Signup/> : <Navigate to="/"/> } />
      <Route path="/" element={!authUser? <Login/> : <Home/> } />
      <Route path="workspace/:workspaceId/document/:documentId/edit" element={!authUser? <Login/> : <Document/> } />
    </Routes>
  )
}

export default App
