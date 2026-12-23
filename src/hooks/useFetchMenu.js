
import { MENU_URL } from "../utils/data"
import { useState,useEffect } from "react"
const useFetchMenu = (resId)=>{
    const [menuItems,setMenuItems] = useState([])
    
        useEffect(()=>{
            const fetchMenuData=async()=>{
            try {
              const data = await fetch(`${MENU_URL}${resId}`)

              if(!data.ok){
                throw new Error("Something went wrong")
              }
                const response = await data.json()
                

                const menuItems = response.data.cards.find((data) => data?.groupedCard)
                // console.log(menuItems);

                const items = menuItems?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((data) => data?.card?.card["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")
                
                const allItems = items.flatMap((data) => data?.card?.card )
                
                console.log(allItems);
                setMenuItems(allItems)
  
            } catch (error) {
                console.log(error.message);
                
            } 
            }
            fetchMenuData()
        },[])

        return menuItems;
}

export default useFetchMenu;