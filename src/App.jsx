import Header from "./components/Header"
import Body from "./components/Body"
import About from "./components/About"
import Contact from "./components/Contact"
import RestaurantMenu from "./components/RestaurantMenu"
import { BrowserRouter, Route, Routes } from "react-router-dom"

const App = () => {
  return (
    <BrowserRouter>
    <Header/>
        <Routes>
          <Route path="/" element={<Body/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/restaurant/:resId" element={<RestaurantMenu/>}/>
        </Routes>
    </BrowserRouter>
  )
}

export default App
