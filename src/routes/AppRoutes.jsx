import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Onboarding from '../pages/Onboarding'
import './App.css'
import Dashboard from '../pages/dashboard'
import Login from '../pages/login'
import Signup from '../pages/signup'

function App() {
  return (
        <main className="main-content">
          <Routes>
            <Route path="/onboarding" element={<Onboarding/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/> 
          </Routes>
        </main>
    
  )
}

export default App