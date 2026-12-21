import { Link } from "react-router-dom"
import useOnlineStatus from "../hooks/useOnlineStatus"


const Header = () => {
  const isOnlineStatus = useOnlineStatus()
  return (
    <div className="header-component">
      <div>
        <h1>Foodie</h1>
      </div>
      <div>
        <ul className="nav-links">
            <Link to="/">
            <li>Home</li>
            </Link>
            <Link to="/about">
            <li>About</li>
            </Link>
            <Link to="/contact">
            <li>Contact</li>
            </Link>
        </ul>
      </div>
      <div className="nav-cart">
         {
        isOnlineStatus ? "🟢" : "🚫"
      }
        <p>Cart</p>
        <button>Login</button>
      </div>
    </div>
  )
}

export default Header
