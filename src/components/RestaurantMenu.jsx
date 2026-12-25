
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
      menuItems.map((category) => {
        
        const {title} = category?.card?.card
        
        return (
          <div>
           <div className="accor">
             <h1>{title}</h1>
            <p>⬇️</p>
           </div>
            {
              category.card.card.itemCards.map((item)=>{
                return(
                  <div key={item.card.info.id}>
                  <p>{item.card.info.name}</p>
                  </div>
                )
              })
            }
          </div>
        )
      })
    }

     
    </div>
  )
}

export default RestaurantMenu
