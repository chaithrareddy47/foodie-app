import { useEffect, useState } from "react"
import RestaurantCard from "./RestaurantCard"
import { SWIGGY_URL } from "../utils/data"


const Body = () => {
  const [restroList,setRestroList] = useState([])
  const [allRestro,setAllRestro] = useState([])

  

useEffect(()=>{
  const fetchCardData=async()=>{
   const data = await fetch(SWIGGY_URL)
   const response = await data.json()
   const findData = response?.data?.data?.cards.find((data) => (data?.card?.card?.gridElements))
  //  console.log(findData);
   const restaurantData = findData?.card?.card?.gridElements?.infoWithStyle?.restaurants
   console.log(restaurantData);
   setAllRestro(restaurantData)
   setRestroList(restaurantData)
  }
  fetchCardData()
},[])

const handleTopRated = ()=>{
  const topRated = allRestro.filter((data) => (data.info.avgRating > 4.5))
  console.log(topRated);
  setRestroList(topRated)
  
}

const handleClear = ()=>{
  setRestroList(allRestro)
}
  
  return (
    <div className="body-container">
      <div className="search">
        <div>
          <input type="text" placeholder="search"
          
          />
        <button>search</button>
        </div>
      <button onClick={handleTopRated}>Top Rated</button>
      <button onClick={handleClear}>clear</button>
      </div>
      <div className="restro-details">
       {
        restroList.map((data) => (
          <RestaurantCard key={data?.info?.id} resObj={data} />
        ))
       }
      </div>

    </div>
  )
}

export default Body
