
import { useParams } from "react-router-dom"

import { CDN_URL } from "../utils/data"
import useFetchMenu from "../hooks/useFetchMenu"

const RestaurantMenu = () => {
    const {resId}  = useParams() 
    // console.log(resId)


    const menuItems = useFetchMenu(resId)
    console.log(menuItems);
    
    

    

    
  return (
    <div>
     {
      menuItems.map((data) => {
        return (
          <h1>{data.title}</h1>
        )
      })
     }
    </div>
  )
}

export default RestaurantMenu
