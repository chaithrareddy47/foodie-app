import Header from "./components/Header"
import Body from "./components/Body"

import Contact from "./components/Contact"
import RestaurantMenu from "./components/RestaurantMenu"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { lazy, Suspense } from "react"

const About = lazy(()=> import("./components/About"))

const App = () => {
  return (
    <BrowserRouter>
    <Header/>
       <Suspense fallback={<h2>Loading...</h2>}>
         <Routes>
          <Route path="/" element={<Body/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/restaurant/:resId" element={<RestaurantMenu/>}/>
        </Routes>
       </Suspense>
    </BrowserRouter>
  )
}

export default App
