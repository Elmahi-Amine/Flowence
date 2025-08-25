//import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import  Login  from './pages/Login'
import Dashboard from './pages/Dashboard'
import InvoiceEditor from './pages/InvoiceEditor'

function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path="/"      element={<Login />} />
          <Route path="/help"  element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/invoice-editor" element={<InvoiceEditor />} />
          <Route path="*"     element={<Login />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
