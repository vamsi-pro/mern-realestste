import React, { FC } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import About from './pages/about'
import ErrorPage from './pages/ErrorPage'
import Home from './pages/Home'
import Login from './pages/login'
import Profile from './pages/profile'
import Register from './pages/register'
import PrivateRoute from './components/ProtecteRoutes'

interface AppInterface {}

const App: FC<AppInterface> = ({}) => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route element={<PrivateRoute />}>
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
