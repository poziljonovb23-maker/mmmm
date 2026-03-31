import { Link } from 'react-router-dom'
import { FaGamepad, FaUserCircle } from 'react-icons/fa'

function Navbar() {
  return (
    <onnn>
      <div className="bg-[gray] w-full h-[60px] flex items-center px-4 justify-between relative bottom-[555px]">
        
      
        <div className="flex items-center">
          <FaGamepad className="text-white text-3xl mr-4" />
        </div>

      
        <div className="flex space-x-[90px]">
          <Link to="/about" className="font-bold text-white">About</Link>
          <Link to="/Qurollar" className="font-bold text-white">Qurollar</Link>
          <Link to="/Malumot" className="font-bold text-white">Malumot</Link>
          <Link to="/Dawnload" className="font-bold text-white">Dawnload</Link>
          <Link to="/Registratsya" className="font-bold text-white text-1xl">Registratsya</Link>
        </div>

        
        <div className="flex items-center">
          <FaUserCircle className="text-white text-3xl ml-4" />
        </div>

      </div>
    </onnn>
  )
}

export default Navbar;