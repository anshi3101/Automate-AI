import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import { me } from './features/auth.js'
import { useDispatch, useSelector } from 'react-redux'
import { setUserData } from './redux/userSlice.js'
import Agents from './pages/Agents.jsx'
import CreateAgent from './pages/CreateAgent.jsx'
import Integration from './pages/integration.jsx'
import { getAllAgents } from './features/agent.js'
import { setAgents, setagentsloading } from './redux/agentSlice.js'


function App() {
  const dispatch = useDispatch()
  const { userData } = useSelector((state) => state.user)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await me()
        dispatch(setUserData(data))
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetch()
  }, [dispatch])

   const fetchAgents = async () => {
      dispatch(setagentsloading(true))
      try {
        const data = await getAllAgents()
        dispatch(setAgents(data))
        dispatch(setagentsloading(false))
        console.log(data)
      } catch (error) {
        dispatch(setagentsloading(false))
        console.log(error)
      }
    }

    useEffect(()=>{
    fetchAgents()
    },[])

  if (loading) return null 

  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={userData ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={!userData ? <Login /> : <Navigate to="/" />} />
        <Route path="/agents" element={userData ? <Agents /> : <Navigate to="/login" />} />
        <Route path="/agents/new" element={userData ? <CreateAgent /> : <Navigate to="/login" />} />
        <Route path="/integrations" element={userData ? <Integration /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App