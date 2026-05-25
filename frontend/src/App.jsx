import './App.css'
import {BrowserRouter, Route, Routes, Navigate, Router} from 'react-router-dom'
import GoogleLogin from './GoogleLogin.jsx'
import Dashboard from './Dashboard.jsx'
import PageNotFound from './PageNotFound.jsx'
import {GoogleOAuthProvider} from '@react-oauth/google'
import RefreshHandler from './RefreshHandler.jsx'
import { useState } from 'react'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const GoogleAuthWrapper = () => {
    return (
        <GoogleOAuthProvider clientId={import.meta.env.CLIENT_ID}> 
            <GoogleLogin></GoogleLogin>
        </GoogleOAuthProvider>
    )
  }
  const PrivateRoute = ({element}) => {
    return isAuthenticated ? element : <Navigate to="/login" />;
  }
  return (
    <BrowserRouter>
      <RefreshHandler setIsAuthenticated={setIsAuthenticated} />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<GoogleAuthWrapper />} />
        <Route path="/dashboard" element={<PrivateRoute element={<Dashboard />} />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
