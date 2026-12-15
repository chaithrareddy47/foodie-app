

const Header = () => {
  return (
    <div className="header-component">
      <div>
        <h1>Foodie</h1>
      </div>
      <div>
        <ul className="nav-links">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
      </div>
      <div className="nav-cart">
        <p>Cart</p>
        <button>Login</button>
      </div>
    </div>
  )
}

export default Header
