import { Link, Route, Routes } from "react-router-dom"
import About from "./Components/About"
import Login from "./Components/Login"
import Home from "./Components/Home"


const App = () => {
  return (
    <>

    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <div className="text-2xl font-bold tracking-wide">
        MyWebsite
      </div>

      <div className="hidden md:flex gap-6 text-lg">
        <Link to={"/"} className="hover:text-gray-200 cursor-pointer transition">Home</Link>
        <Link to={"/about"} className="hover:text-gray-200 cursor-pointer transition">About</Link>
        <Link to={"/login"} className="hover:text-gray-200 cursor-pointer transition">Login</Link>
      </div>

      <button className="md:hidden text-2xl focus:outline-none">
        ☰
      </button>
    </nav>

    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/about" element={<About/>}/>
    </Routes>

    </>
      
  )
}

export default App
