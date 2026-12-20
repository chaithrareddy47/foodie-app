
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
                // console.log(response);
                const menuData = response?.data?.cards?.find((data) => (data?.groupedCard?.cardGroupMap?.REGULAR?.cards))
                
                const menuCard = menuData?.groupedCard?.cardGroupMap?.REGULAR?.cards?.find((data) => data?.card?.card?.itemCards)
                // console.log(menuCard);
    
                const items = menuCard?.card?.card?.itemCards
                console.log(items);
                setMenuItems(items)   
            } catch (error) {
                console.log(error.message);
                
            } 
            }
            fetchMenuData()
        },[])

        return menuItems;
}

export default useFetchMenu;