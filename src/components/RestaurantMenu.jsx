import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { MENU_URL } from "../utils/data"
import { CDN_URL } from "../utils/data"

const RestaurantMenu = () => {
    const {resId}  = useParams() 
    console.log(resId)

    const [menuItems,setMenuItems] = useState([])

    useEffect(()=>{
        const fetchMenuData=async()=>{
            const data = await fetch(`${MENU_URL}${resId}`)
            const response = await data.json()
            // console.log(response);
            const menuData = response?.data?.cards?.find((data) => (data?.groupedCard?.cardGroupMap?.REGULAR?.cards))
            
            const menuCard = menuData?.groupedCard?.cardGroupMap?.REGULAR?.cards?.find((data) => data?.card?.card?.itemCards)
            // console.log(menuCard);

            const items = menuCard?.card?.card?.itemCards
            console.log(items);
            setMenuItems(items)  
        }
        fetchMenuData()
    },[])
    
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
