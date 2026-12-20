
import { useParams } from "react-router-dom"

import { CDN_URL } from "../utils/data"
import useFetchMenu from "../hooks/useFetchMenu"

const RestaurantMenu = () => {
    const {resId}  = useParams() 
    // console.log(resId)

    const menuItems = useFetchMenu(resId)

    
  return (
    <div>
      {
        menuItems.map((data) => {
            const {id,name,imageId,price} = data?.card?.info;
            return(
                 <div key={id} className="menu">
                    <div className="menu-card">
                        <img src={`${CDN_URL}${imageId}`}
                        alt={`${name}`}
                        />
                            <p>{name}</p>
                        <p>{price}</p>
                        
                        <div>
                            <button>Add</button>
                        </div>
                      
                    </div>
                    
                 </div>
            )
        })
      }
    </div>
  )
}

export default RestaurantMenu
