import './App.css'
import { Navigate, Route, Routes,  } from 'react-router-dom'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import { Home } from './pages/home'
import { useEffect } from 'react'
import { checkAuth } from './hooks/authhooks'
import { useUser } from './context/authContext'
import TextEditor from './components/TextEditor'
import Document from './pages/Document'
import Test from './pages/Test'



function App() {
  const { authUser, setAuthUser } = useUser()

  useEffect ( () => {
    const init = async () => {

      const validToken = await checkAuth()
      console.log(validToken);
      
      setAuthUser(validToken)
      
    }
    init()
  }, [])
  

  return (
    <Routes>
      <Route path="/login" element={!authUser? <Login/> : <Navigate to="/"/> } />
      <Route path="/signup" element={!authUser? <Signup/> : <Navigate to="/"/> } />
      <Route path="/" element={!authUser? <Login/> : <Test/> } />
      <Route path="workspace/:workspaceId/document/:documentId/edit" element={!authUser? <Login/> : <Document/> } />
      <Route path='/document' element={<Document/>}/>
      <Route path='/test' element={<Test/>}/>
    </Routes>
  )
}

export default App
