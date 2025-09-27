import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route} from 'react-router-dom'
import User from './components/Users/User.jsx'
import Admin from './components/Admin/Admin.jsx'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>   {/* bọc App trong BrowserRouter */}
      <Routes>
        <Route path="/*" element ={<App />}/>
        <Route path="users" element ={<User />}/>
        <Route path="admins" element ={<Admin />}/>
        
      </Routes>
        
    </BrowserRouter>
  </StrictMode>,
)
