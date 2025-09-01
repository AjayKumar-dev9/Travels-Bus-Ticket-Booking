import React from 'react'
import { Link } from 'react-router-dom'


const Wrapper = ({token,handleLogout,children}) => {
    const logout =() =>{
        handleLogout()
    }
  return (
    <div className="min-h-screen flex flex-col">
  <header className="bg-indigo-700 p-4 text-white flex justify-between items-center shadow-md">
    <h1 className="text-xl font-extrabold tracking-wide"><Link to='/'>BusTravels</Link></h1>
    {token ? (
      <button
        onClick={logout}
        className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
      >
        Logout
      </button>
    ) : (
      <Link to="/login">
        <button className="bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600 transition">
          Login
        </button>
      </Link>
    )}
  </header>

  <main className="flex-grow">{children}</main>

  <footer className="bg-gray-100 text-center p-4 text-gray-500 text-sm">
    © {new Date().getFullYear()} BusTravels — Book your journey with comfort
  </footer>
</div>
  )
}

export default Wrapper
